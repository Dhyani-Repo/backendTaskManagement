import type { NextFunction, Response } from "express";
import { verifyAccessToken, verifyRefreshToken, generateTokens } from "../utils/jwt.ts";
import type {RequestWithUser} from "../utils/request.ts";

export const validateUser = async (req: RequestWithUser, res: Response, next: NextFunction) => {
  const { accessToken, refreshToken } = req.cookies;
  const bearerToken = req.headers["authorization"]?.split(" ")[1]
  console.log(accessToken)
  console.log(refreshToken)
  console.log(bearerToken)
  if (!accessToken && !refreshToken && !bearerToken) {
    return res.status(401).json({ message: "Unauthorized: No tokens provided. Please login." });
  }
  if(bearerToken){
    const accessPayload = await verifyAccessToken(bearerToken);
    if (accessPayload) {
      req.user = accessPayload;
      return next();
    }
  }
  if (accessToken) {
    const accessPayload = await verifyAccessToken(accessToken);
    if (accessPayload) {
      req.user = accessPayload;
      return next();
    }
  }

  if (refreshToken) {
    const refreshPayload = await verifyRefreshToken(refreshToken);
    if (!refreshPayload) return res.status(401).json({ message: "Unauthorized: Invalid refresh token. Please login again." })
    const { accessToken: newAccessToken, refreshToken: newRefreshToken } = await generateTokens(refreshPayload);
    // res.cookie("accessToken", newAccessToken, {
    //   httpOnly: true,
    //   secure: process.env.NODE_ENV === "production",
    //   maxAge: 900000, 
    // });

    // res.cookie("refreshToken", newRefreshToken, {
    //   httpOnly: true,
    //   secure: process.env.NODE_ENV === "production",
    //   maxAge: 604800000, 
    // });

    // req.user = refreshPayload; 
    // return next();
    res.json({refereshToken:newRefreshToken,accessToken:newAccessToken})
  }

};


export const getTokenFromRequest = (req: RequestWithUser): string | null => {
  // 1. Check Authorization header (Bearer token)
  const authHeader = req.headers["authorization"];
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.split(" ")[1]; // return the token part
  }

  // 2. Check cookies
  const accessToken = req.cookies?.accessToken;
  if (accessToken) return accessToken;

  // 3. Optionally, check query params
  // const tokenFromQuery = req.query.token as string;
  // if (tokenFromQuery) return tokenFromQuery;

  // No token found
  return null;
};
