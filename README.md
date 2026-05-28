# VisionDetect - AI Object Detection

VisionDetect is a web-based object detection application built with **YOLOv8**, **FastAPI**, and a static **HTML/CSS/JavaScript** frontend. Upload an image, run inference through the backend API, and inspect detected objects with bounding boxes, labels, and confidence scores drawn on a canvas.

## Features

- YOLOv8 object detection using the included `yolov8n.pt` model
- FastAPI backend with image upload and prediction endpoints
- Modern drag-and-drop frontend for image analysis
- Canvas-based bounding box and label rendering
- Detection summary with object classes and confidence scores
- Light and dark theme toggle
- Custom training helper scripts for your own YOLO dataset

## Tech Stack

- Python
- FastAPI
- Ultralytics YOLOv8
- PyTorch
- Pillow
- HTML, CSS, and JavaScript

## Project Structure

```text
object_detection/
|-- backend/
|   |-- app.py              # FastAPI app and API routes
|   `-- model.py            # YOLOv8 model loading and prediction logic
|-- frontend/
|   |-- index.html          # Web interface
|   |-- style.css           # Frontend styling
|   `-- main.js             # Upload handling, API calls, and canvas drawing
|-- model_training/
|   |-- prepare_dataset.py  # Dataset preparation helper
|   `-- train.py            # YOLOv8 custom training script
|-- dataset_instructions.md # Custom dataset guide
|-- requirements.txt        # Python dependencies
|-- yolov8n.pt              # Pretrained YOLOv8 nano weights
`-- README.md
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/object_detection.git
cd object_detection
```

Replace `your-username` with your GitHub username after you create the repository.

### 2. Create a Virtual Environment

```bash
python -m venv .venv
```

On Windows:

```bash
.venv\Scripts\activate
```

On macOS/Linux:

```bash
source .venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the Application

```bash
uvicorn backend.app:app --reload --host 0.0.0.0 --port 8000
```

Open the app in your browser:

```text
http://localhost:8000
```

The backend API will also be available at:

```text
http://localhost:8000/api
```

## API Endpoints

### Health Check

```http
GET /api/health
```

Returns:

```json
{
  "status": "ok"
}
```

### Object Detection

```http
POST /api/predict
```

Send an image file using multipart form data with the field name `file`.

Example response:

```json
{
  "predictions": [
    {
      "class": "person",
      "confidence": 0.9134,
      "box": {
        "x_min": 120.5,
        "y_min": 80.2,
        "x_max": 300.8,
        "y_max": 420.6
      }
    }
  ]
}
```

## Training a Custom Model

To train on your own dataset, follow the formatting guide in `dataset_instructions.md`, then run:

```bash
python model_training/train.py
```

The training script expects a `data.yaml` file in the project root. After training, update the model path in `backend/model.py` to point to your trained weights, for example:

```python
model = YOLO("runs/detect/custom_train/weights/best.pt")
```

## Notes

- The default model is `yolov8n.pt`, which is lightweight and suitable for quick demos.
- Larger YOLOv8 models may improve accuracy but require more compute.
- The frontend currently calls `http://localhost:8000/api/predict`, so keep the backend running on port `8000` unless you update `frontend/main.js`.

## License

This project is for educational and demonstration purposes. Add a license file before publishing if you want to define reuse terms clearly.
