import createHttpError from "http-errors";
import bcrypt from "bcrypt";
import { Customer } from "../models/user.js";

export const loginService = async (payload) => {
  const user = await Customer.findOne({
    email: payload.email,
  });
  if (!user) createHttpError(401, "Invalid email or password");
  const isEqualPassword = await bcrypt.compare(payload.password, user.password);
  if (!isEqualPassword) createHttpError(401, "Invalid email or password");

  return user;
};

export const registerService = async (payload) => {
  const { email, password, phone, name } = payload;

  const isUserExists = await Customer.findOne({
    email,
  });
  if (isUserExists) createHttpError(409, "This email is already in use");

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await Customer.create({
    email,
    name,
    password: hashedPassword,
    phone,
  });

  return newUser;
};
