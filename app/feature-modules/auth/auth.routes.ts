import { Router } from "express";
import { ResponseHandler } from "../../utilities/response-handler.js";
import authServices from "./auth.services.js";
import { Route } from "../../routes/routes.types.js";

const router = Router();

router.post('/request-otp',async(req,res,next)=>{
  try{
    const userID= req.body.userID;
    const result = await authServices.generateOTP(userID);

    res.send(new ResponseHandler(result, null));



  }catch(e){
    // next(e);
  console.log(e);

  }
})

router.post('/verify-otp', async (req, res, next) => {
  try {
    const { userID, otp } = req.body;
    
    const { accessToken, refreshToken } = await authServices.verifyOTP(userID, otp);

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: true, 
      sameSite: 'strict', 
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
    });

    return res.status(200).send(new ResponseHandler(null, "user verified"));

  } catch (e) {
    next(e); 
  }
});






router.post("/login",async(req,res,next)=>{
  try{

    const { id ,name,email}  =await authServices.login(req.body.email );
    res.send(new ResponseHandler({id,name,email}));

  }catch(e){
    next(e);
  }
})

export default new Route("/auth",router)