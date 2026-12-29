const mongoose = require("mongoose");
require("dotenv").config();

const Internship = require("./models/Internship");

const internships = [
  {
    listingId: "AMAZON-SDE-2027-10480388",

    company: "Amazon",

    role: "Software Developer Intern",

    graduationYears: ["2028"],

    degree: [
      "B.Tech",
      "B.E."
    ],

    branches: [
      "Computer Science",
      "Computer Engineering",
      "Information Technology",
      "Data Science",
      "Related STEM"
    ],

    skills: [
      "Java",
      "Python",
      "C++",
      "Data Structures",
      "Algorithms",
      "OOPS",
      "SQL",
      "AWS"
    ],

    location: "Bangalore",

    workMode: "On-site",

    duration: "2 months",

    stipend: "Not specified",

    postedDate: new Date(),

    deadline: null,

    source: "Amazon Jobs",

    applyUrl:
      "https://www.amazon.jobs/en/jobs/10480388/software-development-engineer-intern-may-2027-2-month-amazon-university-talent-acquisition"
  },

  {
    listingId: "AMAZON-SDE-INTERN-3122806",

    company: "Amazon",

    role: "Software Developer Intern",

    graduationYears: ["2027", "2028"],

    degree: [
      "B.Tech",
      "B.E."
    ],

    branches: [
      "Computer Science",
      "Information Technology",
      "Related Technical Fields"
    ],

    skills: [
      "Java",
      "Python",
      "C++",
      "Data Structures",
      "Algorithms",
      "OOPS",
      "Operating Systems",
      "DBMS"
    ],

    location: "Bangalore",

    workMode: "On-site",

    duration: "Internship",

    stipend: "Not specified",

    postedDate: new Date(),

    deadline: null,

    source: "Amazon Jobs",

    applyUrl:
      "https://www.amazon.jobs/en/jobs/3122806/sde-i-intern-amazon-university-talent-acquisition"
  },

  {
    listingId: "AMAZON-PROGRAMMER-ANALYST-3039232",

    company: "Amazon",

    role: "Programmer Analyst Intern",

    graduationYears: ["2026", "2027", "2028"],

    degree: [
      "Bachelor's Degree",
      "B.Tech",
      "B.E."
    ],

    branches: [
      "Computer Science",
      "Information Technology",
      "Related Technical Fields"
    ],

    skills: [
      "Java",
      "Web Technologies",
      "AWS",
      "SQL",
      "Networking",
      "Multithreading"
    ],

    location: "Hyderabad",

    workMode: "On-site",

    duration: "Up to 12 weeks",

    stipend: "Not specified",

    postedDate: new Date(),

    deadline: null,

    source: "Amazon Jobs",

    applyUrl:
      "https://www.amazon.jobs/en-gb/jobs/3039232/programmer-analyst-6m-h1-intern-fy26"
  },

  {
    listingId: "AMAZON-AFE-INTERN-3207507",

    company: "Amazon",

    role: "Software Development Intern",

    graduationYears: ["2028", "2029"],

    degree: [
      "Bachelor's Degree"
    ],

    branches: [
      "Computer Science",
      "Related Technical Field"
    ],

    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "Software Development"
    ],

    location: "Bangalore / Hyderabad / Chennai / Delhi NCR",

    workMode: "On-site",

    duration: "8 weeks",

    stipend: "Not specified",

    postedDate: new Date(),

    deadline: null,

    source: "Amazon Jobs",

    applyUrl:
      "https://www.amazon.jobs/en/jobs/3207507/amazon-future-engineer-intern-amazon-university-talent-acquisition"
  }
];

async function seedInternships() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    await Internship.deleteMany({});

    await Internship.insertMany(internships);

    console.log(
      "Internships inserted successfully!"
    );

    console.log(
      `Total internships: ${internships.length}`
    );

    process.exit(0);

  } catch (error) {

    console.error(
      "INTERNSHIP SEED ERROR:",
      error
    );

    process.exit(1);
  }
}

seedInternships();