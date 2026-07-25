export const setupSession = async (res, session) => {
  const isProd = process.env.NODE_ENV === "production";

  const cookieOptions = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    path: "/",
  };

  res.cookie("accessToken", session.accessToken, {
    ...cookieOptions,
    expiresAt: session.accessTokenValidUntil,
  });
  res.cookie("refreshToken", session.refreshToken, {
    ...cookieOptions,
    expiresAt: session.refreshTokenValidUntil,
  });
  res.cookie("sessionId", session._id, {
    ...cookieOptions,
    expiresAt: session.refreshTokenValidUntil,
  });
};
