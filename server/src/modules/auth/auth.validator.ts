import { NextFunction, Request, Response } from 'express';
import {body,validationResult} from 'express-validator'



export const loginValidator = [
  body("email").isEmail().withMessage("Invalid email address"),
  body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters"),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message:"Invalid login data",errors: errors.array() });
    }
    next();
  }
];
