import type { Request, Response } from "express"
import { login, refresh } from "../services/auth.service.ts"

export const loginController = async (req: Request, res: Response) => {
    try {

        const {email,password} = req.body
    
        const {accessToken, refreshToken} = await login(email,password)

        return res.status(200).cookie("refreshToken",refreshToken,{
            httpOnly: true,
            secure:  process.env.NODE_ENV === "production",
            sameSite: 'strict',
            maxAge: 1000 * 60 * 60 * 24 * 365
        }).json({
            message: "Login successful!",
            data: {
               accessToken
            },
            success: true
        })

    }
    catch (e) {
        console.error("Login Controller Error: ", e)
        return res.status(500).send({
            error: e instanceof Error ? e.message : e,
            success: false
        })
    }
}

export const refreshController = async (req: Request, res: Response) => {
    try {

        const token = req.cookies.refreshToken

    
        const {accessToken} = await refresh(token)

        return res.status(200).json({
            message: "Access token refreshed!",
            data: {
               accessToken
            },
            success: true
        })

    }
    catch (e) {
        console.error("Login Controller Error: ", e)
        return res.status(500).send({
            error: e instanceof Error ? e.message : e,
            success: false
        })
    }
}