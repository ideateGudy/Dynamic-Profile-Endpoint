import type { Request, Response, NextFunction } from "express";
import { customApiError } from "../utils/apiError.ts";

export const errorHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";
    const environment = process.env.NODE_ENV || "production";

    if (err instanceof customApiError) {
        res.status(statusCode).json({
            code: statusCode,
            status: "error",
            message,
            stack: environment === "development" ? err.stack : undefined,
        });
        return;
    }

    //Axios errors handling
    if (err.isAxiosError) {
        // console.error('Axios Error:', err);

        if (err.code === "ECONNABORTED" || err.code === "ETIMEDOUT") {
            message = "Failed to fetch a cat fact due to a network timeout.";
        } else if (err.code === "ERR_NETWORK") {
            message = "Network error occurred while trying to fetch a cat fact.";
        } else if (err.code === "ERR_BAD_REQUEST") {
            message = "Bad request, error occurred while fetching a cat fact.";
        } else if (err.response) {
            message = "The Cat Facts API returned an error.";
        } else {
            message = "There was an unknown issue fetching a cat fact.";
        }

        res.status(err.response?.status || 502).json({
            code: err.response?.status || 502,
            status: "error",
            message: message || "Bad Gateway: Error in external API request",
            stack: environment === "development" ? err.stack : undefined,
        });

        return;
    }

    res.status(statusCode).json({
        code: statusCode,
        status: "error",
        message,
        stack: environment === "development" ? err.stack : undefined,
    });
};
