from ultralytics import YOLO
from PIL import Image
import io

# Load the pretrained model. 
# In a real scenario, this would be replaced by your custom trained model e.g., 'runs/detect/custom_train/weights/best.pt'
model = YOLO("yolov8n.pt") 

def predict_image(image_bytes):
    """
    Run YOLOv8 inference on image bytes and return formatted results.
    """
    # Open image using PIL
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    
    # Run inference
    results = model(image)
    
    predictions = []
    
    # results is a list of Results objects (one per image, but we only pass one image)
    for result in results:
        boxes = result.boxes
        names = result.names
        
        if boxes is not None:
            for box in boxes:
                # box.xyxy is a tensor of shape (1, 4) -> [x_min, y_min, x_max, y_max]
                # box.conf is a tensor of shape (1,) -> confidence
                # box.cls is a tensor of shape (1,) -> class index
                
                b = box.xyxy[0].tolist()
                conf = box.conf[0].item()
                cls = int(box.cls[0].item())
                name = names[cls]
                
                predictions.append({
                    "class": name,
                    "confidence": round(conf, 4),
                    "box": {
                        "x_min": b[0],
                        "y_min": b[1],
                        "x_max": b[2],
                        "y_max": b[3]
                    }
                })
                
    return predictions
