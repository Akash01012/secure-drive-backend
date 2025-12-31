import express from "express";
import cors from "cors";
import fileRoutes from "./routes/file.routes.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get('/ping', (req, res) => {
  res.status(200).json({ status: 'OK' });
});

app.use("/api/files", fileRoutes);
app.use(errorMiddleware);

export default app;
