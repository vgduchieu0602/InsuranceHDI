import express from 'express'
import dotenv from 'dotenv'
import { connectDB } from './libs/db.js'
dotenv.config()

const app = express()

const PORT = process.env.PORT || 3000

//middleware
app.use(express.json())

//routes
app.get('/', (req, res) => {
    res.send('Hello World!')
})

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Backend đang chạy trên cổng http://localhost:${PORT}`)
        })
    })


