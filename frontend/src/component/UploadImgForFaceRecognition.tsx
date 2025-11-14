import React, { useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import type { ReduxDispatchType, ReduxStoreType } from "../redux/store";
import { addUserEmbedding } from "../redux/slice/usersDataSlice";

interface ImageUploaderProps {
  userId: string;
}

const UploadImgForFaceRecognition: React.FC<ImageUploaderProps> = ({ userId }) => {
  const authorization=useSelector((state:ReduxStoreType)=>state.organizationData.OrganizationInfo.token);
  const dispatch=useDispatch<ReduxDispatchType>();
  const [images, setImages] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);
    if (files.length + images.length > 5) {
      alert("You can upload a maximum of 5 images.");
      return;
    }

    setImages((prev) => [...prev, ...files]);
    setPreviewUrls((prev) => [
      ...prev,
      ...files.map((file) => URL.createObjectURL(file)),
    ]);
  };

  const handleUpload = async () => {
    if (images.length === 0) {
      alert("Please select at least one image.");
      return;
    }

    const formData = new FormData();
    images.forEach((img) => formData.append("images", img));
    formData.append("id",userId);

    try {
      setUploading(true);
      await axios.post(`http://localhost:3000/api/attendence/imagesForCreateAttendenceIdentity`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",authorization
        },
      });
      // console.log(response.data);
      dispatch(addUserEmbedding(userId))

      alert("Images uploaded successfully!");
      setImages([]);
      setPreviewUrls([]);
    } catch (error) {
      console.error(error);
      alert("Failed to upload images.");
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setPreviewUrls((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-gray-100 rounded-2xl shadow-md w-full max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4 text-gray-700">
        Upload 4–5 Images
      </h2>

      <input type="file" accept="image/*" multiple onChange={handleFileChange} className="mb-4"/>

      {/* Preview section */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {previewUrls.map((url, idx) => (
          <div key={idx} className="relative">
            <img src={url} alt={`preview-${idx}`} className="w-24 h-24 object-cover rounded-lg border"/>
            <button onClick={() => removeImage(idx)} className="absolute top-1 right-1 bg-red-500
            text-white rounded-full px-1 text-xs">✕</button>
          </div>
        ))}
      </div>

      <button onClick={handleUpload} disabled={uploading} className={`w-full py-2 text-white font-medium rounded-lg 
      transition ${ uploading? "bg-gray-400 cursor-not-allowed": "bg-blue-600 hover:bg-blue-700"}`}>
      {uploading ? "Uploading..." : "Upload Images"}</button>
    </div>
  );
};

export default UploadImgForFaceRecognition;