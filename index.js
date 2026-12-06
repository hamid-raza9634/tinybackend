import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import { ConnectMongoDb } from './utils/mongodb.js';
import urlRoutes from './routes/urls.js';
dotenv.config();
const app = express();
const port = process.env.PORT || 3000;
app.use(cors({
    origin: 'https://tinyyurll.netlify.app'
}));
app.use(express.json())

ConnectMongoDb();


app.use('/', urlRoutes);

app.listen(port, ()=>{
    console.log(`server is running on port http://localhost:${port}`);
})


