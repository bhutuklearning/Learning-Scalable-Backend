import type { Response } from "express"

export enum ErrorType {
    BAD_REQUEST = "BadRequest",
    NOT_FOUND = "NotFound",
    UNAUTHORIZED = "Unauthorized",
    FORBIDDEN = "Forbidden",
    INTERNAL = "Internal",
    TOKEN_EXPIRED = "TokenExpired",
    BAD_TOKEN = "BadToken",
    ACCESS_TOKEN_ERROR = "AccessTokenError"
}


export class ApiError extends Error {
    type: ErrorType
    statuscode: number
    constructor(error: ErrorType, statuscode: number, message: string) {
        super(message)
        this.type = error
        this.statuscode = statuscode
        Object.setPrototypeOf(this, new.target.prototype)
        Error.captureStackTrace(this, this.constructor)
    }

    static handle(err: ApiError, res: Response) {
        res.status(err.statuscode || 500).json({
            type: err.type || ErrorType.INTERNAL,
            message: err.message || "Internal Server Error"
        })
    }
}