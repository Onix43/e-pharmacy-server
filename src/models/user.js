import { Schema, model } from "mongoose";

const customerSchema = new Schema(
  {
    photo: {
      type: String,
      default: "https://ac.goit.global/fullstack/react/default-avatar.jpg",
    },
    name: {
      required: true,
      minlength: 2,
      maxlength: 32,
      type: String,
    },
    email: {
      required: true,
      trim: true,
      unique: true,
      maxlength: 64,
      type: String,
    },
    password: {
      required: true,
      minlength: 8,
      maxlength: 128,
      type: String,
    },
    spent: {
      default: 0,
      type: Number,
      min: 0,
    },
    phone: {
      required: true,
      type: String,
    },
    address: {
      default: "",
      type: String,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

customerSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

export const Customer = model("customers", customerSchema);
