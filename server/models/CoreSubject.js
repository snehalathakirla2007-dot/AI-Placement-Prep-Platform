const mongoose = require("mongoose");

const topicSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    // YouTube tutorial link
    videoUrl: {
        type: String,
        default: ""
    },

    // Short notes displayed inside our application
    notes: {
        type: String,
        default: ""
    },

    // Full notes/article link
    notesUrl: {
        type: String,
        default: ""
    },

    // Interview questions
    questions: {
        type: [String],
        default: []
    }
});

const coreSubjectSchema = new mongoose.Schema({
    subject: {
        type: String,
        required: true,
        unique: true
    },

    topics: {
        type: [topicSchema],
        default: []
    }
});

module.exports = mongoose.model(
    "CoreSubject",
    coreSubjectSchema
);