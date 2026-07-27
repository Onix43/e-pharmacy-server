import { model, Schema } from "mongoose";

export const productSchema = new Schema(
  {
    id: {
      type: String,
      required: true,
      trim: true,
    },
    photo: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    suppliers: {
      required: true,
      type: String,
    },
    stock: {
      type: Number,
      default: 0,
      min: 0,
    },
    price: {
      type: Number,
      min: 0,
    },
    category: {
      type: String,
      required: true,
    },
  },
  {
    versionKey: false,
  },
);

export const Product = model("Product", productSchema, "products");
