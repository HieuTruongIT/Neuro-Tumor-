from fastapi import APIRouter, UploadFile, File
from typing import List
import uuid
from PIL import Image
import io
from server.predict.classification_predict import brain_tumor_classifier_predict, model as clf_model
from server.predict.detection_predict import brain_tumor_detected_predict
from server.predict.segmentation_predict import brain_tumor_segmentation_predict

from server.data.database import prediction_collection

router = APIRouter(prefix="/api/v1", tags=["Brain Tumor Models"])


@router.post("/brain-tumor/predict/detection")
async def predict_brain_tumor_detection(files: List[UploadFile] = File(...)):
    results = []
    for file in files:
        image_bytes = file.file.read()
        prediction = brain_tumor_detected_predict(image_bytes)
        results.append({
            "filename": file.filename,
            "detection_result": prediction
        })
    return {"count": len(results), "results": results}

@router.post("/brain-tumor/predict/classification")
async def predict_brain_tumor_classifier(files: List[UploadFile] = File(...)):
    results = []
    for file in files:
        image_bytes = file.file.read()
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        prediction = brain_tumor_classifier_predict(image, clf_model)
        results.append({
            "filename": file.filename,
            "classification_result": prediction
        })
    return {"count": len(results), "results": results}


@router.post("/brain-tumor/predict/segmentation")
async def predict_brain_tumor_segmentation(files: List[UploadFile] = File(...)):
    results = []
    for file in files:
        prediction = brain_tumor_segmentation_predict(file)
        results.append({
            "filename": file.filename,
            "segmentation_result": prediction
        })
    return {"count": len(results), "results": results}


@router.post("/data-services/brain-tumor/results/save")
async def save_brain_tumor_result(payload: dict):
    """
    Lưu kết quả bất kỳ (classifier/detection/segmentation) xuống MongoDB
    payload nên chứa: {filename, type, result}
    """
    uid = str(uuid.uuid4())
    record = {
        "uuid": uid,
        **payload
    }
    prediction_collection.insert_one(record)
    return {"message": "Result saved successfully!", "uuid": uid}
