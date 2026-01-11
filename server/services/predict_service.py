import uuid
from fastapi import UploadFile
from server.predict.classification_predict import brain_tumor_classifier_predict, model as clf_model
from server.predict.detection_predict import brain_tumor_detected_predict
from server.predict.segmentation_predict import brain_tumor_segmentation_predict
from server.data.database import prediction_collection
from PIL import Image
import io

def handle_predictions(files: list[UploadFile]):
    results = []

    for file in files:
        uid = str(uuid.uuid4())
        image_bytes = file.file.read()
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")

        classification_result = brain_tumor_classifier_predict(image, clf_model)
        detection_result = brain_tumor_detected_predict(image_bytes)
        segmentation_result = brain_tumor_segmentation_predict(file)

        record = {
            "uuid": uid,
            "filename": file.filename,
            "classification": classification_result,
            "detection": detection_result,
            "segmentation": segmentation_result,
        }

        prediction_collection.insert_one(record)
        results.append(record)

    return results
