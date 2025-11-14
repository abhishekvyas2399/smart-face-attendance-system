import React, { useEffect, useRef } from "react";
import { FilesetResolver, FaceDetector } from "@mediapipe/tasks-vision";
import axios from "axios";
import { useSelector } from "react-redux";
import type { ReduxStoreType } from "../redux/store";

const AtttendenceByFaceFrame: React.FC = () => {
  const authorization=useSelector((state:ReduxStoreType)=>state.organizationData.OrganizationInfo.token);
  const server_url=import.meta.env.VITE_SERVER_URL;
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const faceImgRef = useRef<HTMLImageElement>(null);
  const detectorRef = useRef<FaceDetector | null>(null);

  useEffect(() => {
    const init = async () => {
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
      );

      const modelUrl =
        "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/latest/blaze_face_short_range.tflite";

      const faceDetector = await FaceDetector.createFromModelPath(vision, modelUrl);

      faceDetector.setOptions({ runningMode: "VIDEO" });

      detectorRef.current = faceDetector;
      startCamera();
    };

    init();
  }, []);

  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    if (videoRef.current) {
      videoRef.current.srcObject = stream;
      await new Promise((resolve) => {
        videoRef.current!.onloadedmetadata = () => resolve(true);
      });
      detectLoop();
    }
  };

  const detectLoop = async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const faceImg = faceImgRef.current;
    const detector = detectorRef.current;
    if (!video || !canvas || !detector) return;

    const ctx = canvas.getContext("2d")!;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const frame = async () => {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const result = await detector.detectForVideo(video, performance.now());
      if (result.detections.length > 0) {
        const det = result.detections[0];
        const box = (det as any).boundingBox;
        if (box) {
          ctx.strokeStyle = "lime";
          ctx.lineWidth = 3;
          ctx.strokeRect(box.originX, box.originY, box.width, box.height);

          const faceCanvas = document.createElement("canvas");
          faceCanvas.width = box.width;
          faceCanvas.height = box.height;
          const fctx = faceCanvas.getContext("2d")!;
          fctx.drawImage(video,box.originX,box.originY,box.width,box.height,0,0,box.width,box.height);

          if (faceImg) faceImg.src = faceCanvas.toDataURL("image/png");
          faceCanvas.toBlob(async (blob)=>{
            if (!blob) {
              console.error("Failed to convert canvas to Blob.");
              return;
            }
            const formData=new FormData();
            formData.append("frame",blob,"frame.png");
            try{
              await axios.post(`${server_url}/api/attendence/faceFrameForMarkAttendence`,formData,{headers:{"Content-Type": "multipart/form-data",authorization}});
              console.log("successful call");
            }catch(e){
              console.log(e);
            }
          })
        }
      }
      requestAnimationFrame(frame);
    //   setInterval(frame,100);
    };

    frame();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 ">
      <h1 className="text-2xl font-semibold mb-4"> See here to mark attendence</h1>

      <div className="relative">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="rounded-lg border shadow-md"
          width={540}
          height={380}
        />
        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0"
          width={540}
          height={380}
        />
      </div>

      {/* <div className="mt-6 text-center">
        <h3 className="font-medium text-gray-700 mb-2">Cropped Face</h3>
        <img
          ref={faceImgRef}
          alt="face"
          className="rounded-lg border shadow-md w-40 h-40 object-cover"
        />
      </div> */}
    </div>
  );
};

export default AtttendenceByFaceFrame;