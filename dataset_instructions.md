# Dataset Preparation Instructions

To train YOLOv8 on your custom dataset, it should follow the standard YOLO PyTorch format (which easily converts from/to COCO format).

## 1. Directory Structure

Your dataset should be organized into images and labels, split by train and val sets:

```
dataset/
├── images/
│   ├── train/
│   │   ├── img1.jpg
│   │   ├── img2.jpg
│   │   └── ...
│   └── val/
│       ├── img3.jpg
│       └── ...
└── labels/
    ├── train/
    │   ├── img1.txt
    │   ├── img2.txt
    │   └── ...
    └── val/
        ├── img3.txt
        └── ...
```

## 2. Label Format

Each `.txt` file in the `labels` folder corresponds to an image in the `images` folder (with the same base name). Each line in the text file represents one bounding box and follows this format:

```text
<class_index> <x_center> <y_center> <width> <height>
```

- **`class_index`**: Integer starting from 0 (e.g., 0 for person, 1 for car).
- **Coordinates**: The bounding box coordinates MUST be normalized to be between 0 and 1.
  - `x_center = box_center_x / image_width`
  - `y_center = box_center_y / image_height`
  - `width = box_width / image_width`
  - `height = box_height / image_height`

## 3. Dataset Configurations `data.yaml`

A `data.yaml` file defines the dataset paths and classes. Place it at the root of your project or specify the path during training.

```yaml
# data.yaml example

train: ./dataset/images/train  # path to training images
val: ./dataset/images/val      # path to validation images

# number of classes
nc: 2

# class names
names: ['person', 'car']
```

## 4. Converting from COCO to YOLO (Optional)

If your dataset is in native COCO format (a single `annotations.json`), you can use the `ultralytics` COCO to YOLO converter, or the written `prepare_dataset.py` script provided in `model_training/`.

For example, using ultralytics tools:
```python
from ultralytics.data.converter import convert_coco

convert_coco(labels_dir='../path/to/coco/annotations/', use_segments=False)
```
