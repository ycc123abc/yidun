from ultralytics import YOLO

# yolo predict model=D:/Yzmtrain/ultralyolo8/models/yolov8n.pt source=D:/Yzmtrain/ultralyolo8/images/bus.jpg
# model = YOLO(r"./models/yolov8n.pt", task="detect")   # build a new model from scratch
# results = model.predict(source=r"./images/bus.jpg", show=False, save=True)

model = YOLO(r"runs/detect/train2/weights/last.pt", task="detect")   # build a new model from scratch
results = model.predict(source=r"0f36d63af5cb4ac69d964cf9cbc47e52.jpg", show=False, save=True)
# 输出坐标信息
print(f"标签名字：{results[0].names}, \n目标类：{ results[0].boxes.cls.tolist()}")
cls_dict = results[0].names
cls_all = results[0].boxes.cls.tolist()
xyxy_all = results[0].boxes.xyxy.tolist()
conf_all=results[0].boxes.conf.tolist()
for i in range(len(cls_all)):
    label_name = cls_dict[int(cls_all[i])]
    box_xyxy = xyxy_all[i]
    box_mid_xy = [(box_xyxy[0] + box_xyxy[2])/2, (box_xyxy[1] + box_xyxy[3])/2]
    
    print(f"目标点{i} ：标签名字：{label_name}, 中心坐标：{box_mid_xy}， xyxy坐标： {box_xyxy}")