import { Request, Response, NextFunction } from "express";

import * as childService from "../services/child.service";
import { createChildSchema } from "../validators/child.validator";
import { AppError } from "../utils/AppError";
import { success } from "zod";

export const createChild = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try{
        if(!req.parentId){
            throw new AppError("Authentication required", 401);
        }

        const validatedData = createChildSchema.parse(req.body)

        const child = await childService.createChild(
            validatedData,
            req.parentId
        );

        res.status(201).json({
            success : true,
            message: "Child created successfully",
            data: child
        });
    } catch (error) {
        next(error)
    }
};

export const getMyChildren = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try{
        if(!req.parentId){
            throw new AppError("Authentication required", 401);
        }

        const children  = await childService.getMyChildren(
            req.parentId
        );

        res.status(200).json({
            success: true,
            message: "Children fetched successfully",
            data: children,
        });
    } catch (error) {
        next(error);
    }
}