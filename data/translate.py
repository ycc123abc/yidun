import json
import os
import random
import shutil


def shape2id(json_folder:str):
    classes2id={}
    classes_all=set()
    num=0
    jsons=os.listdir(json_folder)

    for i in jsons:
        json_apth=os.path.join(json_folder,i)
        with open(json_apth,'r',encoding="utf8") as f:
            json_data=json.load(f)
            for j in json_data['shapes']:
                if j['label'] not in classes2id:
                    classes2id[j['label']]=num
                    num+=1
                    classes_all.add(j['label'])
    print (classes2id)
    print("所有分类",classes_all)
    return classes2id


def json2yolo(json_folder:str,class_dic:dict):
    file_list=os.listdir(json_folder)
    txt_folder=os.path.join(os.path.dirname(json_folder),"labels_txt")
    if not os.path.exists(txt_folder):
        os.makedirs(txt_folder)
    json_file_list=[x for x in file_list if x.endswith('.json')]
    for json_file in json_file_list:
        json_path=os.path.join(json_folder,json_file)
        with open(json_path,'r',encoding="utf8") as f:
            json_data=json.load(f)
            f.close()
        img_w=json_data['imageWidth']
        img_h=json_data['imageHeight']
        all_line=""
        for i in json_data['shapes']:
             # 归一化坐标点。并得到cx,cy,w,h
            [[x1, y1], [x2, y2]] = i['points']
            x1, x2 = x1 / img_w, x2 / img_w
            y1, y2 = y1 / img_h, y2 / img_h
            cx = (x1 + x2) / 2
            cy = (y1 + y2) / 2
            w = abs(x2 - x1)
            h = abs(y2 - y1)
            # 将数据组装成yolo格式
            line = f"%s %.4f %.4f %.4f %.4f\n" % (class_dic[i['label']], cx, cy, w, h)  # 生成txt文件里每行的内容
            all_line += line
        # print(all_line)
        txt_file = os.path.join(txt_folder, json_file.replace('json', 'txt'))
        with open(txt_file, 'w', encoding='utf-8') as fh:
            fh.write(all_line)
            fh.close()





# classes2id=shape2id("data/json")
# json2yolo("data/json",classes2id)

def split_images_floder(img_dir, label_dir, img_suffix='.jpg'):
    datasetimg_dir = img_dir  # 1.确定原图片数据集路径
    datasetlabel_dir = label_dir   # 确定原label数据集路径
    _f = os.path.dirname(img_dir) # 2.确定数据集划分后保存的路径
    split_dir = os.path.join(_f, "dataset")
    train_dir = os.path.join(split_dir, "train")
    valid_dir = os.path.join(split_dir, "valid")
    test_dir = os.path.join(split_dir, "test")
    dir_list = [train_dir, valid_dir, test_dir]
    image_label = ['images', 'labels']
    for i in range(len(dir_list)):
        for j in range(len(image_label)):
            new_dir = os.path.join(dir_list[i], image_label[j])
            if not os.path.exists(new_dir):
                os.makedirs(new_dir)
    
    # 3.确定将数据集划分为训练集，验证集，测试集的比例
    train_pct = 0.8
    valid_pct = 0.1
    test_pct = 0.1

    imgs = os.listdir(datasetimg_dir)  # 展示目标文件夹下所有的文件名
    imgs = list(filter(lambda x: x.endswith(img_suffix), imgs))  # 取到所有以.jpg结尾的文件，如果改了图片格式，这里需要修改

    random.shuffle(imgs) 
    img_count = len(imgs)  # 计算图片数量
    train_point = int(img_count * train_pct)  # 0:train_pct
    valid_point = int(img_count * (train_pct + valid_pct))  # train_pct:valid_pct
    for i in range(img_count):
        if i < train_point:  # 保存0-train_point的图片到训练集
            out_dir = os.path.join(train_dir, 'images')
            label_out_dir = os.path.join(train_dir, 'labels')
        elif i < valid_point:  # 保存train_point-valid_point的图片到验证集
            out_dir = os.path.join(valid_dir, 'images')
            label_out_dir = os.path.join(valid_dir, 'labels')
        else:  # 保存test_point-结束的图片到测试集
            out_dir = os.path.join(test_dir, 'images')
            label_out_dir = os.path.join(test_dir, 'labels')
        target_path = os.path.join(out_dir, imgs[i])  # 指定目标保存路径
        src_path = os.path.join(datasetimg_dir, imgs[i])  # 指定目标原图像路径
        label_target_path = os.path.join(label_out_dir, imgs[i][0:-4] + '.txt')
        label_src_path = os.path.join(datasetlabel_dir, imgs[i][0:-4] + '.txt')
        shutil.copy(src_path, target_path)  # 复制图片
        shutil.copy(label_src_path, label_target_path)  # 复制txt
    print('train:{}, valid:{}, test:{}'.format(train_point, valid_point - train_point, img_count - valid_point))

# split_images_floder(r"data/images", r"data/labels_txt")



def make_yolo_yaml(yaml_name,image_dir,class_names):

    nums=len(class_names)

    # 生成数据集配置.yaml
    with open(yaml_name, "w", encoding='utf-8') as f:
        f.write(f"train: {image_dir}/train/images\n")
        f.write(f"val: {image_dir}/valid/images\n")
        f.write(f"test: {image_dir}/test/images\n")
        f.write("\n")
        f.write(f"nc: {nums}\n")
        f.write(f"names: {class_names}\n")

make_yolo_yaml("data/dataset/slider.yaml", 'data/dataset', ['库', '验', '全', '安', '体', '来', '元', '扩', '类', '特'])


