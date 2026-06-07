import jwt from "jsonwebtoken"
import { JWTpayload } from "@/types/user.types"

export const GenerateToken = (payload: JWTpayload): string => {
    return jwt.sign(payload, process.env.JWT_SECRET!, {
        expiresIn: '1h'
    })
}

export const VerifyToken = (token: string): unknown => {
    return jwt.verify(token, process.env.JWT_SECRET!)
}