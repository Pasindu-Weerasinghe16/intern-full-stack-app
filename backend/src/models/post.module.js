import mangoose , { Schema } from "mongoose";

const postSchema = new Schema()

export const Post = mongoose.model('Post' , postSchema)({
    name: {
        type: String,
        required: true,
        trim: true,
    },

    discription: {
        type: String,
        required: true,
        trim: true,
    },

    age : {
        type: Number,
        required: true,
        min : 1 ,
        max : 150,
    }

}, 
{
    timestamps: true,
}
)

export const Post = mongoose.model('Post', postSchema);