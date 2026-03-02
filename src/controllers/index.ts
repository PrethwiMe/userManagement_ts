import type { Request, Response } from "express";
import { userService } from "../services/dbLogic.js";

const callDb = new userService();
// let users = [
//   { name: 'Priya K', email: 'priya@mail.com', age: 27 },
//   { name: 'Ravi M',  email: 'ravi@mail.com',  age: 31 }
// ];

export const newUser =async (req: Request, res: Response) => {
  let users: object =await callDb.getAllUsers()
  res. render('index.ejs', { users });
};

export const addUser = async (req: Request, res: Response) => {
  try {
    const result = await callDb.createUser(req.body);
    
    return res.status(201).json({
      message: "User created successfully",
      data: result
    });

  } catch (error: any) {

    if (error.message === "EMAIL_ALREADY_EXISTS") {
      return res.status(409).json({
        message: "Email already exists"
      });
    }

    return res.status(500).json({
      message: "Internal server error"
    });
  }
};

export const deleteUserByEmail = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
if (!email || typeof email !== 'string') {
      return res.status(400).json({ message: 'Email is required' });
    }
    const deletedUser = await callDb.removeOneUser(email);
    return res.status(200).json({
      message: "User deleted successfully",
      data: deletedUser
    });

  } catch (error: any) {

    if (error.message === "USER_NOT_FOUND") {
      return res.status(404).json({
        message: "User not found"
      });
    }

    return res.status(500).json({
      message: "Internal server error"
    });
  }
};
