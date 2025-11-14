import prisma from "../prisma"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import {appError} from "../utils/appError"

// register organization in DB after hash his password then create a token as well so organization get access of app just after register and without login.
export const registerorganizationService=async (name:string,email:string,password:string)=>{
    const hashedPassword=await bcrypt.hash(password,10);
    const organization=await prisma.organization.create({data:{name,email,password:hashedPassword}});
    const token=jwt.sign({id:organization.id},process.env.JWT_SECRET as string,{expiresIn: "3h"});
    return {organization,token};
}

// find organization from given email , if the organization not exist then throw error 
// but if exist move further and see that do password match if no then throw error
// but if password match create jwt token and return organization , jwt
export const loginorganizationService=async (email:string,password:string)=>{
    const organization=await prisma.organization.findUnique({where:{email}});
    if(!organization)   throw new appError("invalid credentials",401);
    const ok=await bcrypt.compare(password,organization.password);
    if(!ok) throw new appError("invalid credentials",401);
    const token=jwt.sign({id:organization.id},process.env.JWT_SECRET as string,{expiresIn: "3h"});
    return {organization,token};
}