import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { UserRouter } from "./src/routes/users.js";
import {MenuRouter} from "./src/routes/menu.js";
import {RestaurantRouter} from "./src/routes/restaurant_info.js"
import {OrderRouter} from "./src/routes/order_info.js"

const app = express();

app.use(express.json());
app.use(cors());

app.use("/auth", UserRouter);
app.use("/api/menu", MenuRouter);
app.use("/api/restaurant", RestaurantRouter);
app.use("/api/orderQueue",OrderRouter)

mongoose.connect("mongodb+srv://clashwithmueez:majorproject_123@swiftbite.k5qxoio.mongodb.net/swiftbite?retryWrites=true&w=majority")

app.listen(3001, () => console.log("Sevrer Started!"));

