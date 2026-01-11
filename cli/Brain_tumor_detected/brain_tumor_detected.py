import streamlit as st
import numpy as np
import cv2
import tensorflow as tf
import os

@st.cache_resource
def load_model():
    model_path = r"C:\Users\strong\Desktop\Work\Brain_Tumor_MRI\source\model\brain_tumor_detection_model\brain_tumor_detection_model.keras"  
    if not os.path.exists(model_path):
        st.error(f"Model file not found at {model_path}")
        return None
    model = tf.keras.models.load_model(model_path)
    return model
st.title("Brain Tumor Detection")
st.write("Upload an MRI image to detect brain tumors.")

uploaded_file = st.file_uploader("Upload MRI Image", type=["png", "jpg", "jpeg"])
if uploaded_file:
    file_bytes = np.frombuffer(uploaded_file.read(), np.uint8)
    img = cv2.imdecode(file_bytes, cv2.IMREAD_COLOR)
    st.image(img, caption="Uploaded Image", use_column_width=True)

    if st.button("Analyze"):
        model = load_model()
        if model is None:
            st.warning("Model not loaded!")
        else:
            resized = cv2.resize(img, (50, 50))
            input_array = np.array([resized])

            prediction = model.predict(input_array)
            confidence = prediction[0][0]

            if confidence >= 0.5:
                st.success(f"Tumor detected! Confidence: {confidence*100:.2f}%")
            else:
                st.info(f"No tumor detected. Confidence: {(1-confidence)*100:.2f}%")
