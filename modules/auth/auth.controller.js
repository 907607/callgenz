import { asyncHandler } from "../../utils/asyncHandler.js";
import AppError from "../../utils/AppError.js";
import * as authService from "./auth.service.js";

export const sendOtp = asyncHandler(async (req, res) => {
  const { phone } = req.body;

  if (!phone) {
    throw new AppError("Phone number is required", 400);
  }

  await authService.sendOtp(phone);
  res.json({ success: true, message: "OTP sent" });
});

export const verifyOtp = asyncHandler(async (req, res) => {
  const { phone, otp } = req.body;

  if (!phone || !otp) {
    throw new AppError("Phone and OTP are required", 400);
  }

  const result = await authService.verifyOtp(phone, otp);
  res.json(result);
});
