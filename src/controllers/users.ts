import { Request, Response, NextFunction } from "express";

export const getUserController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // req.user is available thanks to authenticate middleware
    const userId = req.user?.userId;

    // Fetch user data from database
    // const user = await getUserById(userId);

    res.status(200).json({
      success: true,
      data: {
        userId,
        email: req.user?.email,
        // ...other user data
      },
    });
  } catch (error) {
    next(error);
  }
};
