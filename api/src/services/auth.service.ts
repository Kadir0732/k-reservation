import z from "zod"
import { addUserRefreshToken, getUserByEmail, getUserByRefreshToken } from "./user.service.ts"
import { compare } from "bcrypt"
import { createAccessToken, createRefreshToken } from "./token.service.ts"
import db from "../libs/db/index.ts"
import { refreshTokens } from "../db/schema.ts"
import { sql } from "drizzle-orm"
import jwt, { type JwtPayload } from 'jsonwebtoken'

export const login = async (email: string, password: string): Promise<{accessToken: string, refreshToken: string}> => {
    const userSchema = z.object({
        email: z.email().max(255),
        password: z.string().max(255)
    })

    const user = userSchema.parse({ email, password })

    const foundUser = await getUserByEmail(email)

    if (!foundUser) {
        throw new Error(JSON.stringify({
            message: "E-mail not found!",
        }))
    }

    if (!(await compare(user.password, foundUser.password))) {
        throw new Error(JSON.stringify({
            message: "E-Mail or Password is not equaled!",
        }))
    }

    const accessToken = createAccessToken({
            sub: foundUser.id,
            email: foundUser.email,
        })

    const refreshToken = createRefreshToken({sub:foundUser.id})

    await addUserRefreshToken(foundUser.id,refreshToken)

    return {
        accessToken,
        refreshToken
    }
} 

export const getRefreshTokenByToken = async (token:string) => {
    const foundUsers = await db.select().from(refreshTokens).where(sql`${refreshTokens.token} = ${token}`)
    return foundUsers[0] || null
}


export const existsRefreshTokenByToken = async (token:string) => {
    const foundUsers = await db.select().from(refreshTokens).where(sql`${refreshTokens.token} = ${token}`)
    return foundUsers[0] ? true : false
}

export const refresh = async (refreshToken:string): Promise<{accessToken: string}> => {
   
    jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET || "") as JwtPayload
    const foundUser = await getUserByRefreshToken(refreshToken)

    if(!foundUser) throw new Error('Not found user!')

    const accessToken = createAccessToken({
            sub: foundUser.id,
            email: foundUser.email,
        })



    return {
        accessToken
    }
}

