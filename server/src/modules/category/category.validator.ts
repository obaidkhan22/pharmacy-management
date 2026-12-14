import { body, validationResult } from "express-validator";
import { Request, Response, NextFunction } from "express";
export const categoryValidator = [
  body("name")
    .exists()
    .withMessage("Name is required.")
    .bail()
    .isString()
    .withMessage("Name must be string value.")
    .bail()
    .trim()
    .isLength({ min: 3 })
    .withMessage("Name must be minimum of 3 characters.")
    .bail(),
  body("description")
    .exists()
    .withMessage("Description is required.")
    .bail()
    .isString()
    .withMessage("Description must be string value.")
    .bail()
    .trim()
    .isLength({ min: 25 })
    .withMessage("Description must be minimum of 25 characters."),
  body("isActive")
    .exists()
    .withMessage("IsActive is required.")
    .bail()
    .isBoolean()
    .withMessage("IsActive must be a boolean value.")
    .bail(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({
        message: "Invalid category data.",
        success: false,
        errors: errors.array(),
      });
    next();
  },
];
