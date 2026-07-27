import { model, Schema } from "mongoose";

export const reviewsSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    testimonial: {
      type: String,
      required: true,
    },
  },
  {
    versionKey: false,
  },
);

export const CustomerReviews = model(
  "CustomerReview",
  reviewsSchema,
  "reviews",
);
