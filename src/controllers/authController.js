import crypto from "crypto";
import { Session } from "../models/session.js";
import {
  loginService,
  logoutService,
  refreshTokenService,
  registerService,
  userInfoService,
} from "../services/authService.js";
import { FIFTEEN_MINUTES, ONE_DAY } from "../constants/time.js";
import { setupSession } from "../utils/setupSession.js";
import createHttpError from "http-errors";

export const createSession = async (customerId) => {
  const accessToken = crypto.randomBytes(30).toString("base64");
  const refreshToken = crypto.randomBytes(30).toString("base64");

  return Session.create({
    customerId,
    accessToken,
    refreshToken,
    accessTokenValidUntil: new Date(Date.now() + FIFTEEN_MINUTES),
    refreshTokenValidUntil: new Date(Date.now() + ONE_DAY),
  });
};

export const loginController = async (req, res) => {
  const { email, password } = req.body;

  const user = await loginService({ email, password });

  await Session.deleteOne({ customerId: user._id });

  const newSession = await createSession(user._id);
  setupSession(res, newSession);

  res.json({
    status: 200,
    message: "Successfully logged in!",
    data: user,
  });
};

export const registerController = async (req, res) => {
  const user = await registerService(req.body);

  const newSession = await createSession(user._id);
  setupSession(res, newSession);

  res.json({
    status: 201,
    message: "Successfully registred!",
    data: user,
  });
};

export const refreshTokenController = async (req, res) => {
  const session = await refreshTokenService({
    sessionId: req.cookies.sessionId,
    refreshToken: req.cookies.refreshToken,
  });

  setupSession(session);
  res.json({
    status: 200,
    message: "Session refreshed",
  });
};

export const logoutController = async (req, res) => {
  if (req.cookies.sessionId) {
    console.log(req.cookies.sessionId);
    await logoutService(req.cookies.sessionId);
  }

  const isProd = process.env.NODE_ENV === "production";
  const cookieOptions = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    path: "/",
  };

  res.clearCookie("accessToken", cookieOptions);
  res.clearCookie("refreshToken", cookieOptions);
  res.clearCookie("sessionId", cookieOptions);

  res.sendStatus(204);
};

export const userInfoController = async (req, res) => {
  const { _id: userId } = req.user;
  const userInfo = await userInfoService(userId);
  if (!userInfo) throw createHttpError(404, "User not found");
  res.json({
    status: 200,
    data: userInfo,
  });
};
