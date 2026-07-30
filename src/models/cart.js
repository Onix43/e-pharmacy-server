import { model, Schema } from "mongoose";

export const cartSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Customer",
      unique: true,
    },
    items: [
      {
        _id: false,
        productId: {
          type: Schema.Types.ObjectId,
          required: true,
          ref: "Product",
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
          max: 10,
          default: 1,
        },
      },
    ],
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const Cart = model("Cart", cartSchema);
