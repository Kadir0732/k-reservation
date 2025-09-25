import { error } from "console"
import express from "express"
import authRoute from "./routes/auth.route.ts"
import bodyParser from "body-parser"
import cookieParser from "cookie-parser"

const app = express()

app.use(cookieParser())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }));
app.use('/auth', authRoute)

app.listen(process.env.APPLICATION_PORT,(e)=>{
    if(e instanceof Error){
        throw error('Application listening error:', e) 
    }

    console.log('>---Application-Started---<')
})