import express from "express"
import cors from "cors"
import connectdb from "./config/dbconnect.js"
import cookieparser from "cookie-parser"
import allRoutes from './router/index.js'

const app = express()

app.use(cors({
     origin: 'http://localhost:5173',
    credentials:true
}))
 
app.use(express.json())
app.use(cookieparser())
connectdb()

app.use('/api',allRoutes)
app.listen(5000, () => {
    console.log("Backend is running")
})