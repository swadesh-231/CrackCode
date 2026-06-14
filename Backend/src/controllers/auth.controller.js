import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";

export const register = asyncHandler(async (req, res) => {
  const user = await User.create(req.body);

  res.status(201).json({
    success: true,
    data: user,
  });
});
