import { NextFunction, Response, Request } from "express";
import { createCategory } from "./category.services";

export const createCategoryController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const category = await createCategory(req.body);
    return res
      .status(201)
      .json({
        message: "Category added successfully.",
        success: true,
        data: { category },
      });
  } catch (error) {
    next(error);
  }
};
