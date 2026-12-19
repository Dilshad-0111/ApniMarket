
import express from 'express'
import useRoutes from './routes/userRoutes.js'
import morgan from 'morgan';
import productRoute from './routes/productRoutes.js'
import { mongoDB } from './config/db.js'
import dotenv from 'dotenv'
import cors from 'cors'
import orderRoutes from './routes/orderRoutes.js'
//connection error with mongodb
import dns from 'node:dns'
dns.setServers(["8.8.8.8", "1.1.1.1"]);

dotenv.config()

const app=express(); // express is initilized

app.use(
    cors({
        origin:"http://localhost:5173",
        credentials:true
    })
)

app.use(express.json())// Build-in middleware (parse the incoming data from the from the frontend)

const PORT=process.env.PORT;

mongoDB() // mongodb connection

app.use(morgan('tiny')) // third party middleware 

app.use('/api/user',useRoutes)
app.use('/api/product',productRoute)
app.use('/api/cart',orderRoutes)

app.listen(PORT,()=>{
    console.log(`Server is running on PORT ${PORT}`)
})


