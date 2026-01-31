import { Server } from "http";
import mongoose = require("mongoose");
import app from "./app";

let server: Server;

const startServer = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://alabirAnik:cbFBSZdqX9aF7gGD@root-cluster.yqkit.mongodb.net/tour-buddy",
    );
    console.log("Connected to DB.");
    server = app.listen(5000, () => {
      console.log("Server is listening to port 5000.");
    });
  } catch (error) {
    console.log(error);
  }
};
startServer();
