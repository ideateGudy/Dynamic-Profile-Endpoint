import type { Request, Response, NextFunction } from "express";
import { customApiError } from "../utils/apiError.ts";

export const errorHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";
    const environment = process.env.NODE_ENV || "production";

    if (err instanceof customApiError) {
        res.status(statusCode).json({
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
            statusCode = 504;
            message = "Connection to the external API timed out or was aborted";
        } else if (err.code === "ERR_NETWORK" || err.code === "ENOTFOUND") {
            statusCode = 503;
            message = "Network error while trying to reach the external API.";
        } else if (err.code === "ERR_BAD_REQUEST") {
            statusCode = 400;
            message = "Bad request, please check the request parameters.";
        } else if (err.response) {
            statusCode = 502;
            message = "Bad Gateway: Error response from external API.";
        }else {
            statusCode = 500;
            message = "An unexpected error occurred while processing the request.";
        }


        res.status(statusCode || 500).json({
            code: err.code,
            status: "error",
            message,
            stack: environment === "development" ? err.stack : undefined,
        });

        return;
    }

    res.status(statusCode || 500).json({
        code: err.code,
        status: "error",
        message : message || "Internal Server Error",
        stack: environment === "development" ? err.stack : undefined,
    });
};
