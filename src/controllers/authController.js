import crypto from "crypto";
import { Session } from "../models/session.js";
import { loginService, registerService } from "../services/authService.js";
import { FIFTEEN_MINUTES, ONE_DAY } from "../constants/time.js";
import { setupSession } from "../utils/setupSession.js";

export const createSession = async (userId) => {
  const accessToken = crypto.randomBytes(30).toString("base64");
  const refreshToken = crypto.randomBytes(30).toString("base64");

  return Session.create({
    userId,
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
