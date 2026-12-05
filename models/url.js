import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
    shorturl: {
        type: String,
        required: true,
        unique: true
    },
    longurl: {
        type: String,
        required: true
    }
});

export default mongoose.model('url', urlSchema);