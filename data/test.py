
from ultralytics import YOLO
model = YOLO(r"runs/detect/train2/weights/last.pt", task="detect")   # build a new model from scratch
results = model.predict(source=r"70401d3800ad4de3841058f661e490eb.jpg", show=False, save=True)
words="库来安"
# 输出坐标信息
print(f"标签名字：{results[0].names}, \n目标类：{ results[0].boxes.cls.tolist()}")
cls_dict = results[0].names
cls_all = results[0].boxes.cls.tolist()
xyxy_all = results[0].boxes.xyxy.tolist()
l=[]
conf_all=results[0].boxes.conf.tolist()
cls={}
for i in range(len(cls_all)):
    label_name = cls_dict[int(cls_all[i])]
    box_xyxy = xyxy_all[i]
    box_mid_xy = [int((box_xyxy[0] + box_xyxy[2])/2), int((box_xyxy[1] + box_xyxy[3])/2)]
    conf_score = conf_all[i]
    if label_name not in cls or (conf_score>cls[label_name]["conf_score"]):
        cls[label_name]={"box_mid_xy":box_mid_xy,"conf_score":conf_score}
        print(f"目标点{i} ：标签名字：{label_name}, 中心坐标：{box_mid_xy}， xyxy坐标： {box_xyxy}")
result =[{"left":cls[word]["box_mid_xy"][0],"top":cls[word]["box_mid_xy"][1]} for word in words if word in cls]

print(result)


