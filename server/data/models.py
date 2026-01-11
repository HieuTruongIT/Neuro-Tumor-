from pydantic_settings import BaseSettings
from typing import Optional

class PredictionResult(BaseModel):
    uuid: str
    filename: str
    classification: Optional[dict]
    detection: Optional[dict]
    segmentation: Optional[dict]
