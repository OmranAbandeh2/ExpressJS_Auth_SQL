require("dotenv").config();
import express, { Request, Response, NextFunction } from "express";
import { connectToDatabase } from "./db/dbConfig";
import { router as authRouter } from "./routes/routes";
import swaggerUi from "swagger-ui-express";
import { swaggerDocument } from "./swagger";

const app = express();

// midleware
app.use(express.json());
app.use((req: Request, res: Response, next: NextFunction) => {
  console.log(req.path, req.method);
  next();
});

// Swagger docs endpoint
app.use("/api", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use("/auth", authRouter);

connectToDatabase()
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log("Server is running on port:", process.env.PORT);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to the database. Server not started.");
  });
