import mongoose from 'mongoose'

const subCategorySchema = new mongoose.Schema(
    {
        name:{
            type: String,
            default: ""
        },
        image: {
            type: String,
            default: ""
        },
        category:{
            type:mongoose.Schema.ObjectId,
            ref:"Category"
        }
    },
    {timestamp:true}
)


export default subcategory = mongoose.model("SubCategory",subCategorySchema)