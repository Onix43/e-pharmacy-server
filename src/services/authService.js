import createHttpError from "http-errors";
import bcrypt from "bcrypt";
import { Customer } from "../models/user.js";
import { Session } from "../models/session.js";
import { createSession } from "../controllers/authController.js";

export const loginService = async (payload) => {
  const user = await Customer.findOne({
    email: payload.email,
  });
  if (!user) throw createHttpError(401, "Invalid email or password");
  const isEqualPassword = await bcrypt.compare(payload.password, user.password);
  if (!isEqualPassword) throw createHttpError(401, "Invalid email or password");

  return user;
};

export const registerService = async (payload) => {
  const { email, password, phone, name } = payload;

  const isUserExists = await Customer.findOne({
    email,
  });
  if (isUserExists) throw createHttpError(409, "This email is already in use");

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await Customer.create({
    email,
    name,
    password: hashedPassword,
    phone,
  });

  return newUser;
};

export const refreshTokenService = async ({ sessionId, refreshToken }) => {
  const session = await Session.findOne({ _id: sessionId, refreshToken });
  if (!session) throw createHttpError(401, "Session not found");

  const isRefreshTokenExpired =
    new Date() > new Date(session.refreshTokenValidUntil);
  if (isRefreshTokenExpired)
    throw createHttpError(401, "Refresh token expired");

  await Session.deleteOne({ _id: sessionId, refreshToken });
  const newSession = await createSession(session.userId);
  return newSession;
};

export const logoutService = async (sessionId) => {
  await Session.findOneAndDelete({ _id: sessionId });
};

export const userInfoService = async (userId) => {
  const user = await Customer.findById(userId);
  if (!user) throw createHttpError(404, "User not found");
  return { name: user.name, email: user.email };
};
