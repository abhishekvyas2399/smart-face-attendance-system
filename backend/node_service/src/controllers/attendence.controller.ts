import { Request, Response } from "express"
import { sendImagesToPythonToTrain , sendFrameToPython } from "../service/attendence.service";
import prisma from "../prisma";
import { authRequest } from "../middlewares/authentication.middleware";
import multer from "multer";

interface organization {
  id: number;
}
interface AuthRequest extends Request {
  organization?: organization;
}

interface user{
  name:string,
  rollNumber:string,
  email:string,
  userClass:string
}

export const createUserController=async (req:AuthRequest,res:Response)=>{
  if (!req.organization) return res.status(401).json({ message: "Unauthorized" });
  const {name,rollNumber,email,userClass}:user=req.body;
  // use zod instead of that line but before controller as middleware
  if(!name.trim() || !rollNumber.trim() || !email.trim() || !userClass.trim())  return res.status(401).json({ message: "Unauthorized" });
  try{
    const user= await prisma.user.create(
      {data:{name,rollNumber,email,userClass,organizationId:Number(req.organization.id)}}
    );
    res.status(200).json({ message: "user created successfully" ,user});
  } catch (err) {
      res.status(500).json({ message: "Server error while creating user" });
  }
}

export const getUsersController=async (req:authRequest,res:Response)=>{
  if (!req.organization) return res.status(401).json({ message: "Unauthorized" });
  const organizationId=Number(req.organization.id);
  if (!organizationId) return res.status(401).json({ message: "Unauthorized" });
  try{
    const users=await prisma.user.findMany({where:{organizationId}});
    res.status(200).json(users);
  }catch(err){
    res.status(500).json({ message: "Server error while creating user" });
  }
}

export const getAllUserAttendenceSummary=async (req: AuthRequest, res: Response) => {
  if (!req.organization) return res.status(401).json({ message: "Unauthorized" });
  const organizationId=Number(req.organization.id);
  if (!organizationId) return res.status(401).json({ message: "Unauthorized" });
  try{
    // optimize unnecessary fetch from DB
    const totalRecord = await prisma.attendanceRecord.groupBy({ by: ['date'], where: {  organizationId }, _count: {date: true}});
    const totalDays=totalRecord.length;
    const users=await prisma.user.findMany({where:{organizationId}});
    // given map not transforming user it just taking user and seprate summary obj array for each user summary by map.
    let summary= await Promise.all(
      users.map(async user=>{
        const present=await prisma.attendanceRecord.count({where:{userId:user.id}});
        const absent= totalDays-present;
        const percentPresent= present*100/totalDays;
        const {id,name,rollNumber}=user;
        return {id,name,rollNumber,totalDays,present,absent,percentPresent};
      })
    );
    res.status(200).json(summary);
  }catch(e:any){
    res.status(500).json({ message: "Server error while getting user attendence summary" });
  }
}

export const getAttendence=async (req: AuthRequest, res: Response) => {
  const userId=Number(req.params.userId);
  if(!userId)  return res.status(400).json({ message: "invalid student" });
  const startDate=req.query.startDate;
  const endDate=req.query.endDate;
  try{
    const records=await prisma.attendanceRecord.findMany({where:{userId}});
    const organizationId=Number(records[0]?.organizationId);
    const result = await prisma.attendanceRecord.groupBy({ by: ['date'], where: {  organizationId }, _count: {date: true}});
    const totalDays = result.length
    const present = records.length
    const absent= totalDays-present;
    const percentPresent= present*100/totalDays;
    const summary={totalDays,present,absent,percentPresent};
    return  res.status(200).json({records,summary});
  }catch(err){
    res.status(500).json({ message: "Server error while fetching attendnece" });
  }
}


export const createIdentityForAttendenceMatch=async (req: AuthRequest, res: Response) => {
    if (!req.organization) return res.status(401).json({ message: "Unauthorized" });
    const userId=req.body.id;
    if(!userId) return res.status(400).json({ message: "missing user Id" });

    try {
        const files = req.files as Express.Multer.File[];
        if (!files || files.length === 0)
        return res.status(400).json({ message: "No images uploaded" });
        const result = await sendImagesToPythonToTrain(userId, files);
        if (result?.message?.includes("stored")) {
            await prisma.user.update({where:{id:Number(userId)},data:{embeddingCreated:true}})
            return res.status(200).json({
                success: true,
                message: "Face identity created successfully",
                pythonResponse: result.message,
            });
        }
        return res.status(500).json({
        success: false,
        message: "Python server did not confirm training",
        pythonResponse: result,
        });
    } catch (err) {
        res.status(500).json({ message: "Server error while training face identity" });
    }
}

export const markAttendanceByFrameController=async (req: AuthRequest, res: Response) => {
    if (!req.organization) return res.status(401).json({ message: "Unauthorized" });
    const organizationId=Number(req.organization.id);
    if(!organizationId)  return res.status(401).json({ message: "Unauthorized" });

    try {
      const file = req.file as Express.Multer.File;
      if (!file)
        return res.status(400).json({ message: "No frame image uploaded" });

      const result = await sendFrameToPython(file);
      if (result?.matched){
        const userId=Number(result.userId);
        const date = new Date();
        date.setUTCHours(0, 0, 0, 0); // so unique key hold for one date
        const confidence=result.distance;
        await prisma.attendanceRecord.create({data:{userId,organizationId,date,status:"PRESENT",confidence}});
        return res.status(200).json({
          success: true,
          message: `Face matched! Attendance marked for user ${result.userId}`,
        });
      }else{
        return res.status(200).json({
          success: false,
          message: "Face not recognized — attendance not marked",
        });
      }
    } catch (err:any) {
      // if(err.code="P2002")
      res.status(500).json({ message: "Server error while marking attendance" });
    }
}