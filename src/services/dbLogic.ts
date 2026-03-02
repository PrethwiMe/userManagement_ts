import { response } from "express";
import user,{type IUser} from "../models/user.js";

export class userService{
  async createUser(data: Partial<IUser>) {
  try {
    return await user.create(data);
  } catch (error: any) {
    if (error.code === 11000) {
      throw new Error("EMAIL_ALREADY_EXISTS");
    }
    throw error;
  }
}
      async getAllUsers() {
    let response = await user.find();

    return response
  }

  async removeOneUser(email:string){
    const deletedUser = await user.findOneAndDelete({email});
       if (!deletedUser) {
      throw new Error("USER_NOT_FOUND");
    }

    return deletedUser;
}
}