import axios from "axios";
import FormData from "form-data";

// Define a type for the uploaded file (similar to Multer's file object)
interface UploadedFile {
  buffer: Buffer;
  originalname: string;
  mimetype?: string;
}

export const sendImagesToPythonToTrain = async (userId:Number,files: UploadedFile[]): Promise<any> => {
  try {
    const formData = new FormData();

    formData.append("userId", userId);

    files.forEach((file) => {
      formData.append("images", file.buffer, {
        filename: file.originalname,
        contentType: file.mimetype || "image/jpeg",
      });
    });

    const response = await axios.post(`${process.env.PYTHON_SERVER_URL}/train`,formData,
    {headers: formData.getHeaders(),timeout: 30000,});

    return response.data;
  } catch (err: any) {
    console.error("Error contacting Python server:", err.message);
    throw new Error("Python server not reachable or returned error");
  }
};

export const sendFrameToPython=async (file:UploadedFile): Promise<any> => {
  try {
    const formData = new FormData();

    // files.forEach((file) => {
    //   formData.append("frame", file.buffer, {
    //     filename: file.originalname,
    //     contentType: file.mimetype || "image/jpeg",
    //   });
    // });

    formData.append("frame", file.buffer, {
      filename: file.originalname,
      contentType: file.mimetype || "image/jpeg",
    });

    const response = await axios.post(`${process.env.PYTHON_SERVER_URL}/recognize`,formData,
    {headers: formData.getHeaders(),timeout: 30000,});

    return response.data;
  } catch (err: any) {
    console.error("Error contacting Python server:", err.message);
    throw new Error("Python server not reachable or returned error");
  }
}