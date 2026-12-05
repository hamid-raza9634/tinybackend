import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import { ConnectMongoDb } from './utils/mongodb.js';
import urlRoutes from './routes/urls.js';
const app = express();
const port = 3000;
app.use(cors());
app.use(express.json())

ConnectMongoDb();


app.use('/', urlRoutes);

app.listen(3000, ()=>{
    console.log(`server is running on port http://localhost:${port}`);
})


