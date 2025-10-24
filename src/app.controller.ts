import { NextFunction, type Express, Request, Response } from "express";
import { authRouter , userRouter } from "./module";
import { connectDB } from "./DB";
import { AppError } from "./utiliti";

export function bootstrap(app: Express , express: any) {
  app.use(express.json());
  connectDB();
  
  app.use("/auth" , authRouter);
app.use("/user" , userRouter);




  app.use("/{*dummy}", (req , res, next) => {
    return res.status(404).json({message:"invalid router", success:false});
  });
app.use((error:AppError , req :Request, res:Response, next:NextFunction)=>{
  return res.status(error.statusCode || 500).json({message:error.message, success:false});
})
}