import { sql } from "drizzle-orm"
import { refreshTokens, usersTable } from "../db/schema.ts"
import db from "../libs/db/index.ts"
import jwt from 'jsonwebtoken'
import type {JwtPayload} from 'jsonwebtoken'
import { getRefreshTokenByToken } from "./auth.service.ts"

export const getUserByEmail = async (email:string) => {
    const foundUsers =  await db.select().from(usersTable).where(sql`${usersTable.email} = ${email}`)
    return foundUsers[0] || null
}

export const getUserById = async (id:string) => {
    const foundUsers = await db.select().from(usersTable).where(sql`${usersTable.id} = ${id}`)
    return foundUsers[0] || null
}

export const getUserByRefreshToken = async (token:string) => {
    const foundRefreshToken = await getRefreshTokenByToken(token)

    if(!foundRefreshToken) throw new Error('Not found refresh token!')

    const foundUser = await getUserById(foundRefreshToken.userId)

    return foundUser || null
}

export const existsUserById = async (id:string) => {
    const foundUsers = await db.select().from(usersTable).where(sql`${usersTable.id} = ${id}`)
    return foundUsers[0] ? true : false
}


export const addUserRefreshToken = async (userId: string, refreshToken:string) => {
    const existsUser = await existsUserById(userId)

    if(!existsUser){
        throw new Error('User not founded!')
    }

    const verifyedToken = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET || "") as JwtPayload

    if(!verifyedToken.exp){
        throw new Error('Refresh Token ExpiresAt is undefined!')
    }

    const addedRefreshTokens = await db.insert(refreshTokens).values({
        expiresAt: new Date((verifyedToken.exp) * 1000),
        token: refreshToken,
        userId: userId
    }).returning({id: refreshTokens.id})
    
    if(!addedRefreshTokens[0]){
        throw new Error('Cannot added refresh token in RefreshTokens table!')
    }
}