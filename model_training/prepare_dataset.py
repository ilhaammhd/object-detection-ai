import json
import os
import shutil

def coco_to_yolo(coco_json_path, output_dir="dataset", images_dir="images"):
    """
    A basic conceptual script to convert COCO dataset JSON to YOLO .txt format.
    Assumes all images are existing in 'images_dir' parallel to the json.
    """
    with open(coco_json_path, 'r') as f:
        coco_data = json.load(f)
        
    labels_dir = os.path.join(output_dir, "labels", "train")
    os.makedirs(labels_dir, exist_ok=True)
    
    # Create category mapping
    categories = {cat['id']: i for i, cat in enumerate(coco_data['categories'])}
    
    # Store images dict for dimension lookup
    images = {img['id']: {'file_name': img['file_name'], 'width': img['width'], 'height': img['height']} for img in coco_data['images']}
    
    for ann in coco_data['annotations']:
        img_info = images[ann['image_id']]
        img_width = img_info['width']
        img_height = img_info['height']
        
        # COCO bbox: [x_min, y_min, width, height]
        bbox = ann['bbox']
        
        # YOLO bbox: [x_center, y_center, width, height] normalized
        x_center = (bbox[0] + bbox[2] / 2) / img_width
        y_center = (bbox[1] + bbox[3] / 2) / img_height
        w = bbox[2] / img_width
        h = bbox[3] / img_height
        
        class_id = categories[ann['category_id']]
        
        txt_filename = os.path.splitext(img_info['file_name'])[0] + ".txt"
        txt_filepath = os.path.join(labels_dir, txt_filename)
        
        with open(txt_filepath, 'a') as txt_file:
            txt_file.write(f"{class_id} {x_center:.6f} {y_center:.6f} {w:.6f} {h:.6f}\n")
            
    print(f"Extraction complete! Labels saved to {labels_dir}")

if __name__ == "__main__":
    print("This is a helper script to optionally convert COCO JSON to YOLO format.")
    print("Replace 'annotations.json' with your file.")
    # coco_to_yolo('annotations.json')
