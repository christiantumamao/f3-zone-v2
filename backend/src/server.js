import express from "express";
import dotenv from "dotenv";
import connectDB  from "../src/config/db.js"
import userRoutes from "./routes/userRoute.js"
import cors from "cors";

dotenv.config();

const app = express();

// app.use(cors({
//   origin: "http://localhost:5177",
//   methods: ["GET", "POST", "PUT", "DELETE"],
//   credentials: true
// }));


app.use(cors())
app.use(express.json());

app.use('/api/users', userRoutes);


connectDB().then(() => {
      app.listen(5000, () => {
      console.log("the server running in 5000 port")
  })
  }
)


