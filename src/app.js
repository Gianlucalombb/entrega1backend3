import express from "express";
import mongoose from "mongoose";
import "dotenv/config";

import mocksRouter from "./routes/mocks.router.js";

const app = express();

app.use(express.json());
app.use("/api/mocks", mocksRouter);

const PORT = process.env.PORT || 8080;

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Mongo conectado");
    app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
  })
  .catch((err) => console.log("Error Mongo:", err));
