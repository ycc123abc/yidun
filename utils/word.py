from ultralytics import YOLO
import requests
import random
def get_yolo_result(model,words,bg):
    bg=requests.get(bg)
    with open('utils/picture/bg.jpg',"wb") as f:
        f.write(bg.content)
        f.close()
    results = model.predict(source=r"utils/picture/bg.jpg", show=False, save=True)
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
    result =[[cls[word]["box_mid_xy"][0],cls[word]["box_mid_xy"][1]] for word in words if word in cls]
    return result




def Bezier(points):
    """
    一阶贝塞尔函数，由P0至P1的连续点描述的一条线段
    :param p0:  起始点
    :param p1:  终点
    :param t:   时间
    :return:    返回对应时间点的中间坐标值
    """
    trace=[]
    all_count=random.randint(100, 150)
    first_count=random.randint(40,60)
    second_count=random.randint(60, 80)
    third_count=all_count-first_count-second_count
    new_points=[]
    s=0
    for t in range(0, first_count + 1): 
        n = t / first_count
        x=(1 - n) * 0 + n * points[0][0]
        y=(1 - n) * 100 + n * points[0][1]
        s+=random.randint(100,150)
        trace.append([int(round(x)), int(round(y)),s])
        if t==first_count:
            new_points.append([int(round(x)), int(round(y)),s])
    for t in range(0, second_count + 1): 
        n = t / second_count
        x=(1 - n) * points[0][0] + n * points[1][0]
        y=(1 - n) * points[0][1] + n * points[1][1]
        s+=random.randint(100,150)
        if t==0:continue
        trace.append([int(round(x)), int(round(y)),s])
        if t==second_count:
            new_points.append([int(round(x)), int(round(y)),s])
    for t in range(0, third_count + 1): 
        n = t / (third_count)
        x=(1 - n) * points[1][0] + n * points[2][0]
        y=(1 - n) * points[1][1] + n * points[2][1]
        s+=random.randint(100,150)
        if t==0:continue
        trace.append([int(round(x)), int(round(y)),s])
        if t==third_count:
            new_points.append([int(round(x)), int(round(y)),s])
    return trace,new_points



# if __name__ == '__main__':
#     points=[[ 62, 40], [ 172,  111], [ 276,  85]]
#     print(Bezier(points))
