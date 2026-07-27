import { CustomerReviews } from "../models/customer-reviews.js";
import { NearestStore } from "../models/nearestStores.js";
import { Pharmacies } from "../models/pharmacies.js";
import { Product } from "../models/products.js";

export const getNearestStoreService = async () => {
  return await NearestStore.find();
};

export const getReviewsService = async () => {
  return await CustomerReviews.find();
};

export const getPharmaciesService = async () => {
  return await Pharmacies.find();
};

export const getProductsService = async (payload) => {
  const { page, perPage, search, category } = payload;

  const skip = perPage * (page - 1);
  const filter = {};
  if (category) {
    filter.category = category;
  }
  if (search) {
    filter.$or = [
      { name: { $regex: search || "", $options: "i" } },
      { description: { $regex: search || "", $options: "i" } },
    ];
  }

  const [totalProducts, products] = await Promise.all([
    Product.countDocuments(filter),
    Product.find(filter).skip(skip).limit(perPage),
  ]);
  const totalPages = Math.ceil(totalProducts / perPage);

  return { totalPages, totalProducts, products, page, perPage };
};

export const getProductByIdService = async (id) => {
  return await Product.findById(id);
};
