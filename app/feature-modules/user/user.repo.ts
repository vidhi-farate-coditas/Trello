import type { CreateUser } from "../auth/auth.types.js";
import { Users } from "./user.schemas.js";
import type { User } from "./user.types.js";

const findOne=async(user:Partial<User>)=> await Users.findOne({where:user});

const create = async(user:CreateUser)=>await Users.create({...user, pwd_version: 0});

export default{findOne, create}