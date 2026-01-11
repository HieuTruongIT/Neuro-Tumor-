import os
import numpy as np
import cv2
import tensorflow as tf

MODEL_PATH = r"C:\Users\strong\Desktop\Work\Brain_Tumor_MRI\source\model\brain_tumor_detection_model\brain_tumor_detection_model.keras"
if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError(f"Model file not found at {MODEL_PATH}")
MODEL = tf.keras.models.load_model(MODEL_PATH)

def brain_tumor_detected_predict(image_bytes: bytes) -> dict:
    file_array = np.frombuffer(image_bytes, np.uint8)
    img = cv2.imdecode(file_array, cv2.IMREAD_COLOR)

    resized = cv2.resize(img, (50, 50))
    input_array = np.expand_dims(resized, axis=0)

    prediction = MODEL.predict(input_array)
    confidence = float(prediction[0][0])
    tumor_detected = confidence >= 0.5

    return {"tumor_detected": tumor_detected, "confidence": confidence}
