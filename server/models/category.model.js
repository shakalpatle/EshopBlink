import mongoose from 'mongoose'

const categorySchema = new mongoose.model(
    {
        name:
        {
            type:String,
            default:"",
        },
        image:
        {
            type:String,
            default:"",
        },
    },
    {
        timestamp:true,
    }
)

export const Category = mongoose.model("Category",categorySchema);
