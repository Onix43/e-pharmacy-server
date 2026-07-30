import {
  checkoutService,
  getCartService,
  updateCartService,
} from "../services/cartService.js";

export const getCartController = async (req, res) => {
  const { id: userId } = req.user;

  const cart = await getCartService(userId);

  res.status(200).json({
    data: cart,
  });
};

export const updateCartController = async (req, res) => {
  const { id: userId } = req.user;
  const { productId, quantity = 1, isRemoving = false } = req.body;

  const cart = await updateCartService({
    userId,
    productId,
    quantity,
    isRemoving,
  });
  res.status(200).json({
    data: cart,
  });
};

export const checkoutController = async (req, res) => {
  const { id: userId } = req.user;
  const { address } = req.body;

  const order = await checkoutService({ userId, address });

  res.status(200).json({
    message: "Order placed successfully!",
    data: order,
  });
};
