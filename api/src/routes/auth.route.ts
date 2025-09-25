import {Router} from 'express'
import { loginController, refreshController } from '../controllers/auth.controller.ts'

const authRoute:Router = Router()

authRoute.post('/login', loginController)
authRoute.post('/refresh', refreshController)

export default authRoute