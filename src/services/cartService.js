import createHttpError from "http-errors";
import { Cart } from "../models/cart.js";
import { Order } from "../models/ordres.js";
import { Customer } from "../models/user.js";

export const getCartService = async (userId) => {
  const cart = await Cart.findOne({
    userId,
  });
  if (!cart) {
    return await Cart.create({ userId });
  }

  return cart;
};

export const updateCartService = async (payload) => {
  const { userId, productId, quantity = 1, isRemoving } = payload;
  if (isRemoving) {
    const updatedCart = await Cart.findOneAndUpdate(
      {
        userId,
      },
      {
        $pull: { items: { productId } },
      },
      {
        returnDocument: "after",
      },
    );
    if (!updatedCart) throw createHttpError(404, "Cart not found");
    return updatedCart;
  }

  let cart = await Cart.findOne({ userId });
  if (!cart) {
    cart = await Cart.create({ userId, items: [{ productId, quantity }] });
    return cart;
  }

  const itemIndex = cart.items.findIndex(
    (item) => item.productId.toString() === productId.toString(),
  );

  if (itemIndex > -1) {
    cart.items[itemIndex].quantity = quantity;
  } else {
    cart.items.push({ productId, quantity });
  }
  await cart.save();
  return cart;
};

export const checkoutService = async (payload) => {
  const { userId, address } = payload;
  const cart = await Cart.findOne({ userId }).populate("items.productId");
  if (!cart) throw createHttpError(404, "Cart not found");

  const user = await Customer.findById(userId);
  if (!user) {
    throw createHttpError(404, "User not found");
  }

  const totalPrice = cart.items.reduce((acc, item) => {
    const price = item.productId?.price || 0;
    return acc + price * item.quantity;
  }, 0);

  const order = await Order.create({
    userId,
    userInfo: {
      email: user.email,
      photo: user.photo,
      phone: user.phone,
      name: user.name,
      address,
    },
    products: cart.items,
    price: totalPrice,
    status: "Pending",
  });

  await Cart.deleteOne({ userId });

  return order;
};
