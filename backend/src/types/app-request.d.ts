import { Request } from "express";
import { UserDoc } from "../models/userModel"

declare interface ProtectedRequest extends Request {
    user: UserDoc
}