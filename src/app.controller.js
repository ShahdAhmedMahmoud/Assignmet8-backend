import express from "express";
import checkConnectionDB from "./DB/connectionBD.js";
import userModel from "./DB/models/user.model.js";
import noteModel from "./DB/models/note.model.js";
import userRouter from "./modules/user/user.controller.js";
import noteRouter from "./modules/note/note.controller.js";
const app = express();
const port = 3000;

const bootstrap = () => {
  app.use(express.json());
  app.get("/", (req, res) => res.send("Hello World!"));
  checkConnectionDB();
  userModel();
  noteModel();
  app.use("/users", userRouter);
  app.use("/notes", noteRouter);

  app.use("{/*demo}", (req, res, next) => {
    res.status(404).json({ message: "Route not found" });
  });
  app.listen(port, () => console.log(`Example app listening on port ${port}!`));
};

export default bootstrap;
