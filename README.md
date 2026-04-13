# AI Object Detection Project

A complete, end-to-end Object Detection system using **YOLOv8** with a custom **FastAPI** backend and a premium modern **HTML/CSS/JS** frontend.

## Features
- **Modern Web UI**: Premium design, drag-and-drop interface.
- **FastAPI Backend**: Fast, asynchronous `POST /predict` endpoints.
- **YOLOv8 Inference**: Real-time object detection with bounding boxes and labels rendered perfectly on the client side.
- **Custom Model Training**: Provided helper scripts and instructions to train your own YOLOv8 models.

## Project Structure
```text
object_detection/
├── backend/
│   ├── app.py          # FastAPI application
│   └── model.py        # YOLO model wrapper
├── frontend/
│   ├── index.html      # UI layout
│   ├── style.css       # Premium styling
│   └── main.js         # API integration & Canvas drawing
├── model_training/
│   ├── train.py        # YOLOv8 training script
│   └── prepare_dataset.py # Script mapping COCO-to-YOLO
├── dataset_instructions.md # Guide to create a custom dataset
├── requirements.txt
├── Dockerfile
└── docker-compose.yml
```

## Getting Started

### 1. Run Locally (Python 3.10+)

**Install Dependencies:**
```bash
python -m venv .venv
# On Windows use:
.venv\Scripts\activate
# On Mac/Linux use:
# source .venv/bin/activate  

pip install -r requirements.txt
```

**Start the Backend API:**
```bash
uvicorn backend.app:app --reload --host 0.0.0.0 --port 8000
```
> The API will run at `http://localhost:8000`

**Start the Frontend:**
You can just double click `frontend/index.html` to open it in your browser. Alternatively, run a simple python HTTP server:
```bash
cd frontend
python -m http.server 8080
```
Then visit `http://localhost:8080`

### 2. Run with Docker Compose
If you have Docker installed, simply run:
```bash
docker-compose up --build
```
- The **Frontend** will be available at `http://localhost:8080`
- The **Backend API** will run at `http://localhost:8000`

## Training on a Custom Dataset
To train a model on your own dataset instead of the default COCO-pretrained weights (`yolov8n.pt`), see `dataset_instructions.md` for formatting your data, and use `model_training/train.py`.

Once trained, simply replace `yolov8n.pt` with your new `best.pt` file inside `backend/model.py`.
