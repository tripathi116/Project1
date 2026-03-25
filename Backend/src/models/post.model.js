const mongoose = require('mongoose');


const postSchema = new mongoose.Schema({
    image: { type: String, required: true },
    caption: { type: String, required: false, default: "" }, // ✅
});

const postModel = mongoose.model("post", postSchema);

module.exports = postModel;