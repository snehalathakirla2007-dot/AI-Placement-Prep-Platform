const mongoose = require("mongoose");

const topicSchema = new mongoose.Schema({
  name: String,
  solved: Number,
  total: Number,
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

module.exports = mongoose.model("Topic", topicSchema);