import type { JwtPayload } from "jsonwebtoken";
import jwt from "jsonwebtoken"

export const createAccessToken = (payload: JwtPayload) => {
    const token = jwt.sign(payload,  process.env.ACCESS_TOKEN_SECRET || "", {
        algorithm: "HS256",
        expiresIn: "2h",
    })
    return token
}

export const createRefreshToken = (payload: JwtPayload) => {
    const token = jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET || "", {
        algorithm: "HS256",
        expiresIn: "1y",
    })
    return token
}
