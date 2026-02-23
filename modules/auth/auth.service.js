import prisma from "../../config/db.js";
import twilioClient from "../../config/twilio.js";
import bcrypt from "bcryptjs";
import AppError from "../../utils/AppError.js";
import { generateOtp, otpExpiry, isValidOtpFormat } from "../../utils/otp.js";
import { signJwt } from "../../utils/jwt.js";

export async function sendOtp(phone) {
  const otp = generateOtp();
  const otpHash = await bcrypt.hash(otp, 10);

  await prisma.otpLog.create({
    data: {
      phone,
      otpHash,
      expiresAt: otpExpiry(5),
    },
  });

  await twilioClient.messages.create({
    body: `bsdk otp ghe ${otp}`,
    from: process.env.TWILIO_PHONE,
    to: phone,
  });

  return true;
}

export async function verifyOtp(phone, otp) {
  if (!isValidOtpFormat(otp)) {
    throw new AppError("Invalid OTP format", 400);
  }

  const record = await prisma.otpLog.findFirst({
    where: {
      phone,
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: "desc" },
  });

  if (!record) {
    throw new AppError("OTP expired or invalid", 401);
  }

  const match = await bcrypt.compare(otp, record.otpHash);
  if (!match) {
    throw new AppError("Invalid OTP", 401);
  }

  let user = await prisma.user.findUnique({ where: { phone } });

  if (!user) {
    user = await prisma.user.create({ data: { phone } });
  }

  const token = signJwt({ userId: user.id });

  return { token, user };
}
