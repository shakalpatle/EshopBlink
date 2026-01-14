import mongoose from 'mongoose'

const cartProdcutSchema = new mongoose.Schema(
{
    productId:
    {
        type:mongoose.Schema.ObjectId,
        ref:"Product"
    },
    quantity:
    {
        type:Number,
        default:1,
    },
    userId:
    {
        type:mongoose.Schema.ObjectId,
        ref:"User"
    },
},
{
    timestamp:true
}
)


export const CartProduct = new mongoose.model("CartProduct", cartProdcutSchema);
