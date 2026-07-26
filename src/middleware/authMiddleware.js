import createHttpError from "http-errors";
import { Session } from "../models/session.js";
import { Customer } from "../models/user.js";

export const authMiddleware = async (req, res, next) => {
  const { accessToken } = req.cookies;
  if (!accessToken) throw createHttpError(401, "Missing access token");

  const session = await Session.findOne({ accessToken });
  if (!session) throw createHttpError(401, "Session not found");

  const isAccessTokenExpired =
    new Date() > new Date(session.accessTokenValidUntil);
  if (isAccessTokenExpired) throw createHttpError(401, "Access token expired");

  const user = await Customer.findById(session.customerId);
  req.user = user;
  next();
};
