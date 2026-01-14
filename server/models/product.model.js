import mongoose from "mongoose";

const productSchema = new mongoose.model(
  {
    name: {
      type: String,
      required: true,
    },
    image: {
        type:Array,
        default:[]
    },
    category: {
      type: mongoose.Schema.ObjectId,
      ref: "Category",
    },
    sub_category: {
      type: mongoose.Schema.ObjectId,
      ref: "SubCategory",
    },
    unit: {
      type: String,
      default:""
    },
    stock: {
      type: Number,
      default:0
    },
    price: {
      type: Number,
      default:""
    },
    discount: {
      type: Number,
      default:null
    },
    description: {
      type: String,
      default:""
    },
    more_details: {
        type:Object,
        default:{}
    },
    publish: {
      type: Boolean,
      default:true
    },
  },
  {
    timestamp: true,
  }
);

export const Product = mongoose.model("Product",productSchema)
