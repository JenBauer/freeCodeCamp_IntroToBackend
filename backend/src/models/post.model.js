import mongoose, { Schema } from "mongoose";

const postSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,  //removes whitespace
        },
        description: {
            type: String,
            required: true,
            trim: true,  //removes whitespace
        },
        age: { //can add email formatting here also
            type: Number,
            required: true,
            minimum: 1,
            maximum: 150,
        }
    },
    { 
        timestamps: true
    }
);

export const Post = mongoose.model('Post', postSchema)