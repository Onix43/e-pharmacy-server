import { model, Schema } from "mongoose";

export const nearestStoreSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
    },
    phone: {
      required: true,
      type: String,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
  },
  {
    versionKey: false,
  },
);

export const NearestStore = model(
  "NearestStore",
  nearestStoreSchema,
  "nearest-pharmacies",
);
