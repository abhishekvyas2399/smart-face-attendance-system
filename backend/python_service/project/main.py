# main.py
import os
import io
from typing import List, Optional
from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import numpy as np
import face_recognition

BASE_DIR = os.path.dirname(__file__)
EMBED_DIR = os.path.join(BASE_DIR, "embeddings")
os.makedirs(EMBED_DIR, exist_ok=True)

app = FastAPI(title="Face Recognition Server")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def load_imagefile_to_numpy(upload_file: UploadFile) -> np.ndarray:
    data = upload_file.file.read()
    upload_file.file.seek(0)
    img = Image.open(io.BytesIO(data)).convert("RGB")
    return np.array(img)


def get_face_encoding_from_image_np(img_np: np.ndarray) -> Optional[np.ndarray]:
    encs = face_recognition.face_encodings(img_np)
    if len(encs) == 0:
        return None
    return encs[0]  # 128-d float64


# TRAIN ENDPOINT
@app.post("/train")
async def train(userId: str = Form(...), images: List[UploadFile] = File(...)):
    """
    Store multiple encodings per user: embeddings/<userId>/0.npy, 1.npy, ...
    """

    if not userId:
        raise HTTPException(status_code=400, detail="userId is required")

    if not images or len(images) == 0:
        raise HTTPException(status_code=400, detail="At least one image is required")

    user_folder = os.path.join(EMBED_DIR, userId)
    os.makedirs(user_folder, exist_ok=True)

    saved_count = 0

    for index, img in enumerate(images):
        try:
            img_np = load_imagefile_to_numpy(img)
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Invalid image file: {e}")

        enc = get_face_encoding_from_image_np(img_np)
        if enc is None:
            continue

        enc = enc.astype("float32")
        np.save(os.path.join(user_folder, f"{index}.npy"), enc)
        saved_count += 1

    if saved_count == 0:
        raise HTTPException(status_code=400, detail="No faces found in any supplied image")

    return JSONResponse({
        "message": "Encodings stored",
        "userId": userId,
        "saved_files": saved_count
    })


# RECOGNIZE ENDPOINT
@app.post("/recognize")
async def recognize(frame: UploadFile = File(...), threshold: float = 0.45):
    """
    Compare frame encoding with all stored encodings of all users.
    """

    try:
        frame_np = load_imagefile_to_numpy(frame)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Invalid frame image: {e}")

    frame_enc = get_face_encoding_from_image_np(frame_np)
    if frame_enc is None:
        return JSONResponse({"matched": False, "message": "No face detected in frame"})

    frame_enc = frame_enc.astype("float32")

    best_dist = 999.0
    best_user = None
    best_file = None

    # search every folder
    for user_folder in os.listdir(EMBED_DIR):
        path = os.path.join(EMBED_DIR, user_folder)
        if not os.path.isdir(path):
            continue

        for fname in os.listdir(path):
            if not fname.endswith(".npy"):
                continue

            stored_path = os.path.join(path, fname)
            stored_enc = np.load(stored_path).astype("float32")

            dist = float(face_recognition.face_distance([stored_enc], frame_enc)[0])

            if dist < best_dist:
                best_dist = dist
                best_user = user_folder
                best_file = fname

    if best_user is None:
        return JSONResponse({"matched": False, "message": "No embeddings found"})

    if best_dist <= threshold:
        return JSONResponse({
            "matched": True,
            "userId": best_user,
            "file": best_file,
            "distance": best_dist
        })

    else:
        return JSONResponse({
            "matched": False,
            "message": "No match within threshold",
            "best_match": {
                "userId": best_user,
                "file": best_file,
                "distance": best_dist
            }
        })


@app.get("/health")
def health():
    return {"status": "ok"}