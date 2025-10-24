import type { NextFunction , Request , Response } from "express";
import { RegisterDTO , VerifyAccountDTO } from "./auth.dto";
import {User} from "../../DB/model/user/user.model";
import {BadRequestException, ConflictException , NotFoundException } from "../../utiliti";
import { AbstractRepository } from "../../DB/abstract.repository";
import { IUser } from "../../utiliti/common/interface";
import { UserRepository } from "../../DB";
import { AuthFactoryService } from "./factory";
import { sendMail } from "../../utiliti/email";
import { authProvider } from "./provider/auth.provider";



class AuthService {

  // private dbPostService= new DBService<IUser>(User);
  private userRepository = new UserRepository();
private authFactoryService = new AuthFactoryService();
  constructor() {
    
  }

   register = async (req: Request , res: Response , next: NextFunction) =>{

const registerDTO:RegisterDTO = req.body;





const userExist = await this.userRepository.exist({email: registerDTO.email,});
if(userExist){
  throw new ConflictException ("user already exist");
  }
  
const user = await this.authFactoryService.createdUser(registerDTO);
  
await this.userRepository.create(user);
// await this.userRepository.getAllUsers();
// // this.dbPostService.getAllUsers();
delete user.password;
delete user.otp;
delete user.otpExpireAt;
// const user = new User(registerDTO);
// const createdUser = await user.save();
return res.status(201).json({
  message:"user created successfully",
  success:true,
  data:{user},
}); 
  
};
verifyAccount =  async (req: Request , res: Response , next: NextFunction) =>{

const verifyAccountDTO:VerifyAccountDTO = req.body;

await authProvider.checkOTP(verifyAccountDTO);
await this.userRepository.update({
  email: verifyAccountDTO.email},{isVerified: true, $unset:{otp:"",otpExpireAt:""}});

return res.status(204).json({
  message:"account verified successfully",
  success:true,
});
};

}
export default new AuthService();



