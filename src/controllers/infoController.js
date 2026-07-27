import createHttpError from "http-errors";
import {
  getNearestStoreService,
  getPharmaciesService,
  getProductByIdService,
  getProductsService,
  getReviewsService,
} from "../services/infoService.js";

export const getNearestStoreController = async (req, res) => {
  const stores = await getNearestStoreService();
  if (!stores)
    throw createHttpError(404, "Sorry, there's no stores available near you!");

  res.status(200).json({
    data: stores,
  });
};

export const getReviewsController = async (req, res) => {
  const reviews = await getReviewsService();
  if (!reviews) throw createHttpError(404, "There is no reviews found");

  res.status(200).json({
    data: reviews,
  });
};

export const getPharmaciesController = async (req, res) => {
  const pharmacies = await getPharmaciesService();
  if (!pharmacies) throw createHttpError(404, "Pharmacies not found");

  res.status(200).json({
    data: pharmacies,
  });
};

export const getProductsController = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const perPage = Number(req.query.perPage) || 10;
  const { search, category } = req.query;

  const response = await getProductsService({
    page,
    perPage,
    search,
    category,
  });

  res.status(200).json({
    data: response,
  });
};

export const getProductByIdController = async (req, res) => {
  const { id } = req.params;

  const product = await getProductByIdService(id);

  return res.status(200).json({
    data: product,
  });
};
