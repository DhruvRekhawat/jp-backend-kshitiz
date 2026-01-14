import express, { Application } from 'express';
import { configDotenv } from 'dotenv';
import { connectDB } from './Lib/Utils/Connection';
import Route from './Routes/Index';
import logger from 'morgan';
import cors from "cors";

configDotenv();

const app: Application = express();
const port = process.env.PORT ?? 5000;

connectDB();

app.use(cors());
app.options("*", cors()); // 🔥 REQUIRED FIX

// Configure morgan to log all requests in 'dev' format
app.use(
  logger('dev', {
    immediate: true
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/api/v1', Route);

app.listen(port, () => {
  console.log(`Server is running on port http://127.0.0.1:${port}`);
});
