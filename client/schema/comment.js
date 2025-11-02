import mongoose, { Mongoose } from "mongoose";

const CommentSchema = new mongoose.Schema({
    comment: {
        type: String,
        required: true
    },
    commentorID: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Author",
    },
    timeOfComment: {
        type: Date,
        default: Date.now
    }
});

export const Comment = mongoose.model('Comment', CommentSchema);