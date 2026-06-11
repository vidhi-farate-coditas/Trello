import crypto from "crypto"
import { redis } from "../../connecions/redis.connection.js";
import type { User } from "../user/user.types.js";
import  {authResponses}  from "./auth.responses.js";
import userRepo from "../user/user.repo.js";
import { generateAccessToken, generateRefreshToken } from "../../utilities/token.js";
import type { CreateUser } from "./auth.types.js";
import { hashPassword } from "../../utilities/hashPassword.js";


export const generateOTP=async(user:Partial<User>)=>{
  try{
    const userexists = await userRepo.findOne(user);
    if(!userexists)throw authResponses.USER_NOT_FOUND;
    const otp = crypto.randomInt(999999).toString();
    const key = `otp:${userexists.id}`;
  //  await reddisCache.set(userID,otp);
    await redis.setEx(key, 600 ,otp);

  console.log(otp);
    return {statusCode: 200, message: 'OTP sent'};
  }catch(e){
    throw e;

  }
}

export const login =async(credentials:Pick<User,"email">)=>{
  try{
    const user = await userRepo.findOne(credentials);
    if(!user)throw  authResponses.USER_NOT_FOUND;
    const userData = user.toJSON();
    const { password, pwd_version, ...userWithoutPassword } = userData;
    
    return userWithoutPassword;

  }catch(e){
    throw(e);

  }
}
export const verifyOTP = async (userID: string, inputOTP: string) => {
  try {
    const userexists = await userRepo.findOne({ id: userID });
    if (!userexists) {
      throw authResponses.USER_NOT_FOUND; 
    }
    const key = `otp:${userexists.id}`;
    const originalOTP = await redis.get(key);
    if (!originalOTP) {
      throw authResponses.INVALID_OTP;
    }
    const validOTP = originalOTP === inputOTP;
    if (!validOTP) {
      throw authResponses.INVALID_OTP; 
    }
    await redis.del(key);
    
    const accessToken = await generateAccessToken(userexists.role_id, userexists.id);
    const refreshToken = await generateRefreshToken(userexists.role_id, userexists.id);
    
    return { accessToken, refreshToken };

  } catch (e) {
    throw e; 
  }
};


export const createUser = async(user:CreateUser)=>{
  try{
    const hashed= await hashPassword(user.password);
    const newUser = await userRepo.create({...user, password: hashed});
    return authResponses.USER_CREATED;
  }catch(e){
    throw(e);
  }
}




  





  export default{generateOTP,verifyOTP,login}