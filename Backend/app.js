import 'dotenv/config';

import express, { json, urlencoded } from 'express';

const app = express();
import cookieParser from 'cookie-parser';
import connectDB from './server/config/db.js';
const port = process.env.PORT || 3000;

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// import route files
import mainRouter from './server/routes/main.js';


//Routes
app.use('/', mainRouter);

// --- SERVER LISTENER ---
app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});