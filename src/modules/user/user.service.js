

import userModel from "../../DB/models/user.model.js";
import jwt from "jsonwebtoken";

// 1. Signup (make sure that the email does not exist before) (Don’t forget to hash the password and encrypt the phone). (0.5
// Grade)

export const createUser = () => async (req, res, next) => {
  try {
    const user = new userModel(req.body);
    await user.save();
    res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    res.status(500).json({ message: error.message, stack: error.stack });
  }
};

// 2. Create an API for authenticating users (Login) and return a JSON Web Token (JWT) that contains the userId and will expire
// after “1 hour”. (Get the email and the password from the body). (0.5 Grade) • URL: POST /users/login

export const loginUser = () => async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    } 
    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid password" });
    }
    const token = jwt.sign({ userId: user._id }, "secretKey", { expiresIn: "1h" });
    res.status(200).json({ message: "Login successful", token });
  } catch (error) {
    res.status(500).json({ message: error.message, stack: error.stack });
  }
};

//3. Update logged-in user information (Except Password). (If user want to update the email, check the new email
// doesn’t exist before. (Get the id for the logged-in user (userId) from the token not the body) (send the token in the
// headers) (0.5 Grade)
// • URL: PATCH/users

export const updateUser = () => async (req, res, next) => {
  try {
    const token = req.headers.token;  
    const decoded = jwt.verify(token, "secretKey");
    const userId = decoded.userId;
    const { email, name, phone, age } = req.body;
    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    } 
    if (email && email !== user.email) {
      const emailExists = await userModel.findOne({ email });
      if (emailExists) {
        return res.status(400).json({ message: "Email already exists" });
      }
    }
    user.email = email || user.email;
    user.name = name || user.name;
    user.phone = phone || user.phone;
    user.age = age || user.age;
    await user.save();
    res.status(200).json({ message: "User updated successfully", user });
  } catch (error) {
    res.status(500).json({ message: error.message, stack: error.stack });
  }
};

//4. Delete logged-in user. (Get the id for the logged-in user (userId) from the token not the body) (send the token in
// the headers) (0.5 Grade)
// • URL: DELETE /users

export const deleteUser = () => async (req, res, next) => {
  try {
    const token = req.headers.token;
    const decoded = jwt.verify(token, "secretKey");
    const userId = decoded.userId;
    const user = await userModel.findByIdAndDelete(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message, stack: error.stack });
  }
};

//5. Get logged-in user data by his ID. (Get the id for the logged-in user (userId) from the token not the body) (send the
// token in the headers) (0.5 Grade)
// • URL: GET /users

export const getUserData = () => async (req, res, next) => {
  try {
    const token = req.headers.token;
    const decoded = jwt.verify(token, "secretKey");
    const userId = decoded.userId;
    const user = await userModel.findById(userId).select("-password -__v");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User data retrieved successfully", user });
  } catch (error) {
    res.status(500).json({ message: error.message, stack: error.stack });
  }
};







