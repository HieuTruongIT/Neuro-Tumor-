import io
import torch
import torchvision.transforms as transforms
from PIL import Image
import numpy as np
import cv2
import segmentation_models_pytorch as smp
import base64
from fastapi import UploadFile

model_path = r"C:\Users\strong\Desktop\Work\Brain_Tumor_MRI\source\model\brain_tumor_segmentation_model\brain_tumor_segmentation_model.pth"

model = smp.Unet(
    encoder_name="resnet34",
    encoder_weights=None,
    in_channels=3, 
    classes=1
)

try:
    torch.serialization.add_safe_globals([
        smp.encoders.resnet.ResNetEncoder,
        smp.decoders.unet.decoder.DecoderBlock,
        smp.decoders.unet.model.Unet
    ])
except AttributeError:
    pass

model.load_state_dict(torch.load(model_path, map_location="cpu", weights_only=False))
model.eval()

def preprocess_image(image: Image.Image):
    image = image.resize((256, 256))
    image = image.convert("RGB")
    transform = transforms.Compose([
        transforms.ToTensor(),
        transforms.Normalize([0.5,0.5,0.5],[0.5,0.5,0.5])
    ])
    img_tensor = transform(image).unsqueeze(0)
    return img_tensor

def predict_mask(image_tensor):
    with torch.no_grad():
        output = model(image_tensor)
        mask = torch.sigmoid(output).squeeze().cpu().numpy()
        mask = (mask > 0.5).astype(np.uint8) * 255
    return mask

def brain_tumor_segmentation_predict(uploaded_file: UploadFile):
    image_bytes = uploaded_file.file.read()
    image = Image.open(io.BytesIO(image_bytes))

    img_tensor = preprocess_image(image)
    mask = predict_mask(img_tensor)

    original_np = np.array(image.resize((256, 256))).astype(np.uint8)
    if original_np.ndim == 2:
        original_np = cv2.cvtColor(original_np, cv2.COLOR_GRAY2BGR)

    mask_uint8 = mask.astype(np.uint8)
    mask_color = cv2.applyColorMap(mask_uint8, cv2.COLORMAP_JET)
    overlay = cv2.addWeighted(original_np, 0.7, mask_color, 0.3, 0)

    _, buffer = cv2.imencode(".png", overlay)
    overlay_base64 = base64.b64encode(buffer).decode("utf-8")

    return {
        "filename": uploaded_file.filename,
        "segmentation_result": overlay_base64
    }
