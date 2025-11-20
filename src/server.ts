import "reflect-metadata";
import dotenv from 'dotenv';
import http from 'http';
import express, { json, urlencoded } from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { connectDB } from './infrastructure/db/mongoConnection';
import Routes from './presentation/express/routes/routes'

dotenv.config();

const PORT = process.env.PORT || 3000;

const app = express();

app.use(cookieParser());
app.use(cors({
    origin: [
        'http://localhost:5173',
        'https://movie-app-nine-ashy.vercel.app'
    ],
    credentials: true
}));
app.use(json());
app.use(urlencoded({ extended: true }));

app.use("/api", Routes);

const startServer = async () => {
    try {
        await connectDB();

        const server = http.createServer(app);

        server.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

void startServer();