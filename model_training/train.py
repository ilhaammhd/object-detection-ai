import os
from ultralytics import YOLO

def train_model(data_yaml="data.yaml", epochs=100, batch_size=16, imgsz=640):
    """
    Train a YOLOv8 model on a custom dataset.
    
    Args:
        data_yaml (str): Path to the dataset YAML configuration file.
        epochs (int): Number of training epochs.
        batch_size (int): Training batch size.
        imgsz (int): Image size for training.
    """
    print(f"Starting training with data: {data_yaml}")
    
    # Load a pretrained YOLOv8 model (recommended for custom training)
    # You can choose 'yolov8n.pt' (nano), 'yolov8s.pt' (small), 'yolov8m.pt' (medium), etc.
    model = YOLO("yolov8n.pt")
    
    # Train the model
    # Note: Ultralytics YOLO uses Albumentations internally for data augmentations.
    # We can control augmentation hyperparameters via the train arguments (e.g., hsv_v, degrees, fliplr, etc.)
    results = model.train(
        data=data_yaml,
        epochs=epochs,
        batch=batch_size,
        imgsz=imgsz,
        project="runs/detect", # Where the models will be saved
        name="custom_train",   # Run name
        # --- Data Augmentations ----
        hsv_h=0.015,           # image HSV-Hue augmentation (fraction)
        hsv_s=0.7,             # image HSV-Saturation augmentation (fraction)
        hsv_v=0.4,             # image HSV-Value augmentation (fraction)
        degrees=0.0,           # image rotation (+/- deg)
        translate=0.1,         # image translation (+/- fraction)
        scale=0.5,             # image scale (+/- gain)
        shear=0.0,             # image shear (+/- deg)
        perspective=0.0,       # image perspective (+/- fraction), range 0-0.001
        flipud=0.0,            # image flip up-down (probability)
        fliplr=0.5,            # image flip left-right (probability)
        mosaic=1.0,            # image mosaic (probability)
        mixup=0.0,             # image mixup (probability)
    )
    
    print("Training Complete!")
    print(f"Model saved to: runs/detect/custom_train/weights/best.pt")
    return results

if __name__ == "__main__":
    # Ensure a sample data.yaml exists before running.
    if not os.path.exists("data.yaml"):
        print("Error: data.yaml not found. Please create one following instructions in dataset_instructions.md.")
    else:
        # Train for a few epochs as a test
        train_model(data_yaml="data.yaml", epochs=10)
