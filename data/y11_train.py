from ultralytics import YOLO


model = YOLO("model/yolo11n.pt", task="detect")
# resume=True,
model.train(data=r"slider.yaml", epochs=50, cache=True, imgsz=320, batch=30, workers=0, device='0')