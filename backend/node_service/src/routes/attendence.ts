import {Router} from "express";
import multer from "multer";
import { userJwtAuth } from "../middlewares/authentication.middleware";
import { createIdentityForAttendenceMatch, createUserController, getAllUserAttendenceSummary, getAttendence, getUsersController, markAttendanceByFrameController } from "../controllers/attendence.controller";

const router=Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/user',userJwtAuth,createUserController);
router.get('/users',userJwtAuth,getUsersController);
router.get('/',userJwtAuth,getAllUserAttendenceSummary);
router.get('/:userId',getAttendence);
router.post('/imagesForCreateAttendenceIdentity',userJwtAuth,upload.array("images",5),createIdentityForAttendenceMatch);
router.post('/faceFrameForMarkAttendence',userJwtAuth,upload.single("frame"),markAttendanceByFrameController);

export default router;