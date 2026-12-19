import express from "express";
import { config } from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connection } from "./database/connection.js";
import { errorMiddleware } from "./middlewares/error.js";
import fileUpload from "express-fileupload";
import userRouter from "./routes/userRouter.js";
import jobRouter from "./routes/jobRouter.js";
import applicationRouter from "./routes/applicationRouter.js";
import { newsLetterCron } from "./automation/newsLetterCron.js";

const app = express();
config({ path: "./config/config.env" });

// Allow both local dev and production URLs
const allowedOrigins = [
  process.env.FRONTEND_URL,
  "http://localhost:5173",
  "https://job-portal-seven-lake.vercel.app"
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
  }),
);

app.get("/", (req, res) => {
  res.status(200).json({ message: "Job Portal API is running" });
});

app.use("/api/v1/user", userRouter);
app.use("/api/v1/job", jobRouter);
app.use("/api/v1/application", applicationRouter);

newsLetterCron();
connection();
app.use(errorMiddleware);
export default app;

// import express from "express";
// import { config } from "dotenv";
// import cors from "cors";
// import cookieParser from "cookie-parser";
// import { connection } from "./database/connection.js";
// import errorMiddleware from './middlewares/error.js';

// import fileUpload from "express-fileupload";
// import userRouter from "./routes/userRouter.js";

// const app = express();
// // configuration of dotenv file
// config({ path: './config/config.env' })

// // connecting frontend and backend
// app.use(cors({
//     origin: [process.env.FRONTEND_URL],
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     credentials: true,

// }));
// // Acess jwt
// app.use(cookieParser());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // file uploader
// app.use(fileUpload({
//     useTempFiles: true,
//     tempFileDir: "/temp/",
// })
// );
// app.use("/api/v1/user", userRouter);

// connection();
// app.use(errorMiddleware);

// export default app;
