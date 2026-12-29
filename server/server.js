require("dotenv").config();
const nodemailer = require("nodemailer");
const crypto = require("crypto");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const pdfParse = require("pdf-parse");
const fs = require("fs");
const CoreSubject = require("./models/CoreSubject");
const User = require("./models/User");
const Topic = require("./models/Topic");
const Internship = require("./models/Internship");


const upload = multer({
  dest: "uploads/",
  limits: { fileSize: 5 * 1024 * 1024 },
});
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});



const app = express();
app.use(cors());
app.use(express.json());

const SECRET_KEY = process.env.JWT_SECRET || "mysecretkey";

// ================= DATABASE =================
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/placementDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("DB Error:", err));

// ================= EMAIL CONFIG =================

// ================= AUTH MIDDLEWARE =================
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.userId = decoded.id;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// ================= REGISTER & AUTH =================



    app.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      email,
      password: hashedPassword,
      isVerified: true
    });

    await newUser.save();

    res.json({
      message: "Account created successfully."
    });

  } catch (err) {
    console.log("Register Error:", err);

    res.status(500).json({
      message: "Registration failed"
    });
  }
});


app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });


    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    const token = jwt.sign({ id: user._id }, SECRET_KEY, { expiresIn: "1h" });
    res.json({ token });
  } catch {
    res.status(500).json({ message: "Login failed" });
  }
});

 // ================= PROFILE ROUTES =================

app.get("/my-profile", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select(
      "name college branch graduationYear email isVerified"
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    console.error("Fetch Profile Error:", err);
    res.status(500).json({ message: "Could not fetch profile" });
  }
});

app.put("/my-profile", authMiddleware, async (req, res) => {
  try {
    const { name, college, branch, graduationYear } = req.body;

    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        name: String(name ?? "").trim(),
        college: String(college ?? "").trim(),
        branch: String(branch ?? "").trim(),
        graduationYear: String(graduationYear ?? "").trim(),
      },
      { new: true, runValidators: true }
    ).select("name college branch graduationYear email isVerified");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "Profile saved successfully",
      user,
    });
  } catch (err) {
    console.error("Update Profile Error:", err);
    res.status(500).json({ message: "Could not save profile" });
  }
});
// ================= TOPICS TRACKER =================
app.post("/add-topic", authMiddleware, async (req, res) => {
  try {
    const newTopic = new Topic({ ...req.body, userId: req.userId });
    await newTopic.save();
    res.json({ message: "Topic Added" });
  } catch {
    res.status(500).json({ message: "Add failed" });
  }
});

app.get("/topics", authMiddleware, async (req, res) => {
  try {
    const topics = await Topic.find({ userId: req.userId });
    res.json(topics);
  } catch {
    res.status(500).json({ message: "Fetch failed" });
  }
});

// ================= UPDATE TOPIC =================

app.put("/update-topic/:id", authMiddleware, async (req, res) => {
  try {
    const { name, solved, total } = req.body;

    const updatedTopic = await Topic.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.userId,
      },
      {
        name,
        solved,
        total,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedTopic) {
      return res.status(404).json({
        message: "Topic not found",
      });
    }

    res.json({
      message: "Topic Updated Successfully",
      topic: updatedTopic,
    });

  } catch (err) {
    console.error("Update Topic Error:", err);

    res.status(500).json({
      message: "Failed to update topic",
    });
  }
});


app.delete("/delete-topic/:id", authMiddleware, async (req, res) => {
  try {
    await Topic.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    res.json({ message: "Deleted" });
  } catch {
    res.status(500).json({ message: "Delete failed" });
  }
});

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// ================= RESUME ANALYZER (PDF) =================
app.post("/upload-resume", authMiddleware, upload.single("resume"), async (req, res) => {
  let filePath;
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    filePath = req.file.path;
    const buffer = fs.readFileSync(filePath);
    const pdfData = await pdfParse(buffer);

    let rawText = pdfData.text || "";
    let binaryStream = buffer.toString("binary").toLowerCase();

    let text = rawText
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replace(/[\r\n\t]+/g, " ")
      .replace(/\s+/g, " ")
      .toLowerCase();

    if (!text || text.trim().length < 40)
      return res.status(400).json({ message: "PDF text could not be extracted properly." });

    const hasGithubNew = text.includes("github") || binaryStream.includes("github.com") || binaryStream.includes("github");
    const hasLinkedinNew = text.includes("linkedin") || text.includes("lnkd.in") || binaryStream.includes("linkedin.com") || binaryStream.includes("linkedin");

    const skillList = [
      "java", "python", "c", "c++", "javascript", "typescript",
      "html", "css", "react", "react.js", "node", "node.js", "express", "express.js", "spring boot", "django", "flask",
      "mongodb", "mysql", "sql", "postgresql", "oracle",
      "data structures", "algorithms", "dsa", "oops", "dbms", "operating system", "computer networks",
      "git", "github", "postman", "docker", "aws", "kubernetes", "rest api", "jwt"
    ];

    const foundSkillsSet = new Set();
    skillList.forEach((skill) => {
      const escapedSkill = escapeRegExp(skill);
      const regex = new RegExp(`(?:^|\\s|\\b)${escapedSkill}(?:$|\\s|\\b)`, "i");
      if (regex.test(text)) foundSkillsSet.add(skill);
    });

    const foundSkillsNew = Array.from(foundSkillsSet);

    let skillsScore = 0;
    const skillCount = foundSkillsNew.length;
    if (skillCount >= 10) skillsScore = 25;
    else if (skillCount >= 7) skillsScore = 20;
    else if (skillCount >= 5) skillsScore = 15;
    else if (skillCount >= 3) skillsScore = 10;
    else skillsScore = 5;

    let projectScore = 0;
    const hasProjectsSection = /projects?|key projects|selected projects/.test(text);
    const metricsMatch = text.match(/\d+%\b|\d+\+\s*(users|clients|requests|downloads|records|customers|queries|apis|ms|fps|gb|mb)|reduced|increased|improved|optimized by \d+/gi) || [];
    const projectImpact = metricsMatch.length > 0;

    if (hasProjectsSection) projectScore += 10;
    if (projectImpact) projectScore += 8;
    if (hasGithubNew) projectScore += 7;
    projectScore = Math.min(projectScore, 25);

    let experienceScore = 0;
    const hasExperienceSection = /experience|internship|work history|employment|practical experience/.test(text);
    if (hasExperienceSection) {
      if (text.includes("intern") || text.includes("developer") || text.includes("engineer")) {
        experienceScore = 20;
      } else {
        experienceScore = 12;
      }
    }

    let educationScore = 0;
    const hasEducation = /education|academic|b\.tech|btech|bachelor|degree/.test(text);
    if (hasEducation) educationScore += 7;

    const sectionsCheck = [
      /education|academic/,
      /skills|technical skills/,
      /projects?/,
      /experience|internship/,
      /certifications?|certificates?/,
      /achievements?|honors?/,
    ];
    let foundSections = sectionsCheck.filter((rgx) => rgx.test(text)).length;
    let sectionScore = Math.round((foundSections / 6) * 8);
    educationScore += sectionScore;

    let formattingScore = 0;
    const wordCount = text.split(/\s+/).length;
    if (wordCount >= 250 && wordCount <= 750) formattingScore += 5;
    else if (wordCount >= 150) formattingScore += 3;

    const hasEmail = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(text) || binaryStream.includes("mailto:");
    const hasPhone = /(\+91[\s-]?)?[6-9]\d{9}|\d{10}/.test(text);

    if (hasEmail) formattingScore += 3;
    if (hasPhone) formattingScore += 3;

    const actionVerbs = ["developed", "designed", "implemented", "created", "built", "optimized", "improved", "managed", "led", "architected", "deployed", "scaled"];
    const foundActionVerbs = actionVerbs.filter((verb) => text.includes(verb));
    if (foundActionVerbs.length >= 3) formattingScore += 4;

    let totalScore = skillsScore + projectScore + experienceScore + educationScore + formattingScore;
    if (!hasEmail || !hasPhone) totalScore -= 10;
    if (foundSkillsNew.length < 3) totalScore -= 10;
    if (!hasProjectsSection && !hasExperienceSection) totalScore -= 15;

    if (totalScore > 100) totalScore = 100;
    if (totalScore < 20) totalScore = 20;
    totalScore = Math.round(totalScore);

    let feedback = [];
    let strengths = [];
    let weaknesses = [];

    if (foundSkillsNew.length >= 7) {
      strengths.push("Strong technical keyword diversity recognized by ATS.");
    } else {
      weaknesses.push("Technical skill keyword density is low.");
      feedback.push("Add core technologies and frameworks explicitly under a dedicated 'Skills' section.");
    }

    if (projectImpact) {
      strengths.push("Quantified project achievements detected (e.g., metrics, percentages).");
    } else {
      weaknesses.push("Missing quantifiable metrics in bullet points.");
      feedback.push("Add numerical results to project bullet points (e.g., 'Improved performance by 30%').");
    }

    if (hasGithubNew) {
      strengths.push("GitHub profile link verified.");
    } else {
      weaknesses.push("No GitHub profile link found.");
      feedback.push("Add your full GitHub profile or project URL.");
    }

    if (hasLinkedinNew) {
      strengths.push("LinkedIn profile link verified.");
    } else {
      weaknesses.push("LinkedIn link missing.");
      feedback.push("Include a link to your active LinkedIn profile.");
    }

    let role = "Software Engineer";
    if (text.includes("java") || text.includes("spring boot")) role = "Java Developer";
    else if (text.includes("react") || text.includes("node") || text.includes("express") || text.includes("mongodb")) role = "Full Stack Developer";
    else if (text.includes("python") || text.includes("django") || text.includes("flask")) role = "Python Developer";

    const roleSkills = {
      "Java Developer": ["java", "spring boot", "mysql", "git", "rest api", "dbms", "oops"],
      "Full Stack Developer": ["react", "node", "express", "mongodb", "javascript", "git", "postman", "rest api"],
      "Python Developer": ["python", "django", "mysql", "git", "data structures", "sql"],
      "Software Engineer": ["data structures", "algorithms", "dbms", "git", "oops", "sql"],
    };

    const missingSkills = (roleSkills[role] || roleSkills["Software Engineer"]).filter((s) => !foundSkillsNew.includes(s));

    res.json({
      score: totalScore,
      formattingScore,
      skillsScore,
      projectScore,
      experienceScore,
      educationScore,
      strengths,
      weaknesses,
      foundSkills: foundSkillsNew,
      role,
      missingSkills,
      github: hasGithubNew,
      linkedin: hasLinkedinNew,
      feedback,
    });
  } catch (err) {
    console.log("Resume Error:", err);
    res.status(500).json({ message: "Resume analysis failed" });
  } finally {
    if (filePath && fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
});

// ================= TEXT RESUME ANALYZER =================
app.post("/analyze-text-resume", authMiddleware, async (req, res) => {
  try {
    const text = req.body.text?.toLowerCase();
    if (!text || text.length < 30) return res.status(400).json({ message: "Resume text required" });

    let score = 0;
    let feedback = [];
    const techSkills = ["react", "node", "mongodb", "express", "sql", "java", "python", "c++", "data structures", "algorithms"];

    const strongSkills = techSkills.filter((s) => text.includes(s));
    score += strongSkills.length * 2;
    if (strongSkills.length < 5) feedback.push("Improve technical stack depth.");

    const projectCount = (text.match(/project/g) || []).length;
    if (projectCount >= 3) score += 20;
    else score += projectCount * 5;

    if (text.includes("github.com")) score += 10;
    else feedback.push("Add GitHub profile link.");

    if (score > 100) score = 100;
    res.json({ score, feedback });
  } catch {
    res.status(500).json({ message: "Analysis failed" });
  }
});

// ================= FORGOT / RESET PASSWORD =================
// ================= FORGOT PASSWORD =================

app.post("/forgot-password", async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    if (!email || !newPassword) {
      return res.status(400).json({
        message: "Email and new password are required"
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "User not found"
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;

    await user.save();

    res.json({
      message: "Password changed successfully"
    });

  } catch (error) {
    console.error("Forgot Password Error:", error);

    res.status(500).json({
      message: "Failed to change password"
    });
  }
});

      
// ================= AI MOCK INTERVIEW =================

app.post("/interview-questions", async (req, res) => {
  try {
    const { topic = "DSA", askedQuestions = [] } = req.body;

    if (typeof topic !== "string" || !topic.trim()) {
      return res.status(400).json({
        message: "Please select a topic"
      });
    }


const prompt = `
Act as an MNC technical interviewer.

Generate 5 important fresher interview MCQs.

Topic: ${JSON.stringify(topic)}
Avoid repeated questions: ${JSON.stringify(askedQuestions)}

Include conceptual and practical questions with mixed difficulty.
Provide 4 distinct options and exactly one correct answer.
Keep explanations short and simple.
The correctAnswer must exactly match one option.

Return only a valid JSON array:
[
  {
    "question": "",
    "options": ["", "", "", ""],
    "correctAnswer": "",
    "explanation": ""
  }
]
`;


    const text = await callGoogleGeminiAPI(prompt);

    const cleanText = text
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    const questions = JSON.parse(cleanText);

    if (
      !Array.isArray(questions) ||
      questions.length !== 5 ||
      !questions.every(q =>
        q &&
        typeof q.question === "string" &&
        Array.isArray(q.options) &&
        q.options.length === 4 &&
        q.options.every(o => typeof o === "string") &&
        new Set(q.options).size === 4 &&
        q.options.includes(q.correctAnswer) &&
        typeof q.explanation === "string"
      )
    ) {
      throw new Error("Invalid AI question format");
    }

    return res.json(questions);

  } catch (err) {
    console.error("AI Interview Error:", err);

    res.status(500).json({
      message: "Failed to generate AI interview questions"
    });
  }
});


// ================= INTERVIEW EVALUATOR =================
app.post("/evaluate-interview", (req, res) => {
  try {
    const { questions, userAnswers } = req.body;
    let scoreCount = 0;

    const results = questions.map((q, index) => {
      const selectedOption = (userAnswers[index] || "Not Answered").trim();
      const isCorrect = selectedOption.toLowerCase() === q.correctAnswer.trim().toLowerCase();

      if (isCorrect) scoreCount++;

      return {
        question: q.question,
        selectedOption,
        correctAnswer: q.correctAnswer,
        isCorrect,
        explanation: q.explanation,
      };
    });

    const finalScore = Math.round((scoreCount / questions.length) * 100);

    res.json({
      score: finalScore,
      correctCount: scoreCount,
      totalCount: questions.length,
      results,
    });
  } catch (err) {
    console.error("Evaluation Error:", err);
    res.status(500).json({ message: "Evaluation failed" });
  }
});

// ================= DIRECT GEMINI REST API CALL (gemini-2.5-flash) =================
// ================= FIXED GEMINI API CALL =================


async function callGoogleGeminiAPI(promptText) {
  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: promptText,
        config: {
          responseMimeType: "application/json",
        },
      });

      const text = response.text;

      if (!text) {
        throw new Error("Gemini returned empty response");
      }

      return text;

    } catch (error) {
      console.error(`Gemini Attempt ${attempt}:`, error.message);

      const retryable = [429, 500, 502, 503, 504]
        .includes(Number(error.status));

      if (!retryable || attempt === maxAttempts) {
        throw error;
      }

      await new Promise(resolve =>
        setTimeout(resolve, 2000 * attempt)
      );
    }
  }
}

app.get("/test-gemini", async (req, res) => {

  try {

    const text = await callGoogleGeminiAPI(`
Return JSON only:

{
  "status": "success",
  "message": "Gemini is working"
}
`);

    res.send(text);

  } catch (error) {

    console.error("TEST GEMINI ERROR:", error);

    res.status(500).json({
      status: "failed",
      message: error.message
    });
  }
});

// ================= COMPANY PREPARATION =================

app.post("/company-preparation", async (req, res) => {
  try {
    const { company } = req.body;

    if (!company) {
      return res.status(400).json({
        message: "Company is required",
      });
    }

    const prompt = `
You are an AI placement preparation assistant.

Create a company-specific interview preparation guide for:
"${company}"

The student wants:
1. Company overview
2. Interview rounds
3. Important DSA topics
4. Important Core CS topics
5. Previous-year / previously reported interview questions
6. Frequently asked topics

IMPORTANT:
- Do NOT invent a specific question and claim that it definitely appeared in a particular year.
- For previous-year questions, use questions that are commonly reported for ${company}.
- If the exact year is uncertain, use "Reported" instead of inventing a year.
- Clearly treat these as candidate-reported/interview-experience questions, not guaranteed questions.
- Return ONLY valid JSON.
- Do NOT use markdown.
- Do NOT use code fences.

Return exactly this structure:

{
  "company": "${company}",
  "overview": "Short company overview relevant to software placements.",

  "interviewRounds": [
    {
      "name": "Online Assessment",
      "description": "Description of this round."
    },
    {
      "name": "Technical Interview",
      "description": "Description of this round."
    },
    {
      "name": "HR / Managerial",
      "description": "Description of this round."
    }
  ],

  "dsaTopics": [
    "Arrays",
    "Strings",
    "Linked Lists",
    "Trees",
    "Graphs",
    "Dynamic Programming"
  ],

  "coreTopics": [
    "OOPS",
    "DBMS",
    "Operating Systems",
    "Computer Networks",
    "SQL"
  ],

  "previousYearQuestions": [
    {
      "question": "Question text",
      "topic": "DSA",
      "year": "Reported",
      "round": "Technical Interview"
    }
  ],

  "frequentlyAsked": [
    "Topic 1",
    "Topic 2",
    "Topic 3",
    "Topic 4",
    "Topic 5"
  ]
}

Generate at least 8 previous-year/reported questions.
Generate at least 6 DSA topics.
Generate at least 5 Core CS topics.
Generate at least 5 frequently asked topics.
`;


    // Use the SAME Gemini function that is already working
    // in your server.js
    const text = await callGoogleGeminiAPI(prompt);

    const cleanText = text
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    const result = JSON.parse(cleanText);

    res.json(result);

  } catch (error) {
    console.error(
      "COMPANY PREPARATION ERROR:",
      error
    );

    res.status(500).json({
      message: "Failed to generate company preparation",
      error: error.message,
    });
  }
});
// ================= AI ROADMAP GENERATOR =================

app.post("/generate-roadmap", async (req, res) => {
    try {
        console.log("=================================");
        console.log("ROADMAP REQUEST");
        console.log("BODY:", req.body);
        console.log("=================================");

        const {
            goal,
            year,
            skills,
            hoursPerDay
        } = req.body;

        console.log("Goal:", goal);
        console.log("Year:", year);
        console.log("Skills:", skills);
        console.log("Hours Per Day:", hoursPerDay);

        if (!goal || !year || !skills || !hoursPerDay) {
            return res.status(400).json({
                message: "Please provide goal, year, skills and hoursPerDay"
            });
        }

        const prompt = `
You are an AI career roadmap generator.

Create a personalized placement preparation roadmap for a college student.

Student Goal:
${goal}

Current Year:
${year}

Current Skills:
${skills}

Available Study Hours Per Day:
${hoursPerDay}

Generate a realistic roadmap based ONLY on the above student information.

Return ONLY valid JSON.

Use exactly this structure:

{
  "goal": "",
  "summary": "",
  "roadmap": [
    {
      "phase": "",
      "duration": "",
      "topics": [],
      "tasks": [],
      "projects": []
    }
  ],
  "importantTopics": [],
  "interviewPreparation": [],
  "nextSteps": []
}

Rules:
1. Do not use markdown.
2. Do not use code fences.
3. Return ONLY JSON.
4. Make the roadmap practical for placements.
5. Consider the student's current skills.
6. Do not assume skills that were not provided.
7. Keep the roadmap suitable for the student's available study hours.
`;

        const text = await callGoogleGeminiAPI(prompt);

        console.log("GEMINI RESPONSE:");
        console.log(text);

        const cleanText = text
            .replace(/^```json\s*/i, "")
            .replace(/^```\s*/i, "")
            .replace(/\s*```$/i, "")
            .trim();

        const result = JSON.parse(cleanText);

        res.json(result);

    } catch (error) {

        console.error("ROADMAP GENERATION ERROR:", error);

        res.status(500).json({
            message: "Failed to generate roadmap",
            error: error.message
        });
    }
});
// ================= CORE SUBJECTS =================

// GET all core subjects
app.get("/core-subjects", async (req, res) => {
    try {
        const subjects = await CoreSubject.find();

        res.json(subjects);

    } catch (error) {
        console.error("CORE SUBJECTS ERROR:", error);

        res.status(500).json({
            message: "Failed to fetch core subjects"
        });
    }
});


// GET one subject
app.get("/core-subjects/:subject", async (req, res) => {
    try {
        const subject = await CoreSubject.findOne({
            subject: req.params.subject
        });

        if (!subject) {
            return res.status(404).json({
                message: "Subject not found"
            });
        }

        res.json(subject);

    } catch (error) {
        console.error("SUBJECT ERROR:", error);

        res.status(500).json({
            message: "Failed to fetch subject"
        });
    }
});


// ADD a new subject
app.post("/core-subjects", async (req, res) => {
    try {
        const { subject, topics } = req.body;

        if (!subject) {
            return res.status(400).json({
                message: "Subject name is required"
            });
        }

        const existingSubject = await CoreSubject.findOne({
            subject
        });

        if (existingSubject) {
            return res.status(400).json({
                message: "Subject already exists"
            });
        }

        const newSubject = new CoreSubject({
            subject,
            topics: topics || []
        });

        await newSubject.save();

        res.status(201).json(newSubject);

    } catch (error) {
        console.error("ADD SUBJECT ERROR:", error);

        res.status(500).json({
            message: "Failed to add subject"
        });
    }
});
app.get("/internships", async (req, res) => {
  try {
    const {
      search,
      graduationYear,
      role,
      location,
      workMode
    } = req.query;

    let query = {};

    // =========================
    // Graduation Year
    // =========================

    if (
      graduationYear &&
      graduationYear !== "all"
    ) {
      query.graduationYears = graduationYear;
    }

    // =========================
    // Role
    // =========================

    if (
      role &&
      role !== "all"
    ) {
      query.$or = [
        {
          role: {
            $regex: role,
            $options: "i"
          }
        },
        {
          skills: {
            $regex: role,
            $options: "i"
          }
        }
      ];
    }

    // =========================
    // Location
    // =========================

    if (
      location &&
      location !== "all"
    ) {
      query.location = {
        $regex: location,
        $options: "i"
      };
    }

    // =========================
    // Work Mode
    // =========================

    if (
      workMode &&
      workMode !== "all"
    ) {
      query.workMode = {
        $regex: workMode,
        $options: "i"
      };
    }

    // =========================
    // Search
    // =========================

    if (search && search.trim()) {

      const searchRegex = {
        $regex: search.trim(),
        $options: "i"
      };

      query.$or = [
        {
          company: searchRegex
        },
        {
          role: searchRegex
        },
        {
          skills: searchRegex
        },
        {
          location: searchRegex
        }
      ];
    }

    const internships =
      await Internship.find(query)
        .sort({
          postedDate: -1
        });

    res.json(internships);

  } catch (error) {

    console.error(
      "Internship fetch error:",
      error
    );

    res.status(500).json({
      message:
        "Failed to fetch internships"
    });
  }
});

// ================= START SERVER =================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
