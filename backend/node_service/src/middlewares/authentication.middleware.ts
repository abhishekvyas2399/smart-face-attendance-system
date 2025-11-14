import {Request,Response,NextFunction} from "express"
import jwt from "jsonwebtoken"
import prisma from "../prisma"


export interface authRequest extends Request{
    organization?:any;
}

export const userJwtAuth=async (req:authRequest,res:Response,next:NextFunction)=>{
    try{
        const authHeader=req.headers.authorization;
        if(!authHeader) return res.status(401).json({message:"unauthorized"});
        const token=authHeader.split(" ")[1] as string;
        const payload:any=jwt.verify(token,process.env.JWT_SECRET as string);
        const organization=await prisma.organization.findUnique({where:{id:payload.id}});
        if(!organization)   return res.status(401).json({message:"organization not found"});
        req.organization=organization;
        next();
    }catch(e){
        return res.status(401).json({message:"unauthorized"});
    }
}