import { Router } from "express";
import * as US from "./user.service.js";


const userRouter =  Router();
userRouter.post("/signup", US.createUser());
userRouter.post("/login", US.loginUser());
userRouter.patch("/", US.updateUser());
userRouter.delete("/", US.deleteUser());
userRouter.get("/", US.getUserData());

export default userRouter