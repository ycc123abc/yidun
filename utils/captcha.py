import requests 
import random
import os
#获取ocr距离
def get_orc_distance(recognizer,bg):
    bg=requests.get(bg)
    with open('utils/picture/bg.jpg',"wb") as f:
        f.write(bg.content)
        f.close()
    box, confidence = recognizer.identify_gap(source='utils/picture/bg.jpg', verbose=False)
    
    return  box[0]
    

# 计算滑块的真实距离
def Distance_doubling(ORC_DISTANCE):
    '''
    :param ORC_DISTANCE:  OCR识别图片后的距离 【非真实拖动距离】 （此距离是滑块距离缺口的距离，但不是拖动的距离，因为前端在【开头拖动】和【结尾拖动】时进行了【距离换算】，所以会导致此距离并非真实距离）
    :return:  返回 int数据 （要拖动的距离）（这个距离也要加密） 此距离是要直接加密并上传服务器的
    '''
    '''有冗余代码是为了方便大家的观看 可以沉浸到我的代码中去理解'''
    # 拖动块（拼图下面有一个拖动的箭头块） 的距离 【真实要拖动的距离】
    operate_DISTANCE = 0
    # 检测OCR识别出来的距离是否大于14，0-14都为1.5倍距离 （0-14都是1.5倍）
    # 开头拖动的距离是正常拖动的1.5倍，所以我们要把前面的14转换为1.5倍距离，所以要在OCR距离上减去14
    if ORC_DISTANCE >= 14:
        # 计算真实距离 14*1.5倍 就是前面拖动的距离
        operate_DISTANCE += 14 * 1.5
        # 把OCR的距离减去14
        ORC_DISTANCE -= 14
    else:
        # 真实距离 因为OCR的距离没有超过14，所以我们把OCR的全部拖动距离乘以1.5倍
        operate_DISTANCE += ORC_DISTANCE * 1.5
        # 真实距离已经算出来了，所以我们这里把OCR距离直接归零，用于停止后面的计算
        ORC_DISTANCE = 0
    # 检测OCR的距离是否大于237，如果大于237，说明这个距离里面包含了中间段距离和结尾拖动距离  中间距离：（14-258都是1倍） 258-14=237   结尾距离：（258往后的距离都是2倍）
    if ORC_DISTANCE > 237:
        # 计算真实距离 237*1倍 就是中间拖动的距离 （此处没有多计算，没有把开头的拖动距离计算进去）
        operate_DISTANCE += 237 * 1
        # OCR再次减去237
        ORC_DISTANCE -= 237
        # OCR减去237后，剩余的部分就是结尾的拖动距离了，那我们就直接把剩余的距离乘以2倍（258往后的距离都是2倍）
        operate_DISTANCE += ORC_DISTANCE * 2
        # 真实距离已经算出来了，所以我们这里把OCR距离直接归零，用于停止后面的计算
        ORC_DISTANCE = 0
    # 如果此处不等于0，说明剩余的距离是中间距离，没有结尾的距离，那我们就可以直接把中间的距离添加到真实距离内，因为中间的距离：（中间距离*1=真实距离）
    if ORC_DISTANCE != 0:
        # 中间的真实距离
        operate_DISTANCE += ORC_DISTANCE * 1
    return int(operate_DISTANCE)

# 获取轨迹列表
def get_track_list(distance):
    """    distance:滑块距离    return:轨迹列表    """
    trajectory_list = []    
    if distance >= 200:        
        count = random.randint(145, 180)        
        count_x = 2        
        count_x_s = 4    
    elif distance >= 150:        
        count = random.randint(80, 140)        
        count_x = 2        
        count_x_s = 3    
    elif distance < 150:        
        count = random.randint(60, 85)        
        count_x = 3        
        count_x_s = 3    
    else:        
        count = random.randint(60, 180)        
        count_x = 3        
        count_x_s = 4
    mouse_x = 0    
    x = 3    
    y = 0    
    time = random.randint(120, 180)    
    for i in range(count):        
        if mouse_x < distance / 2:            
            x = x + random.randint(1, count_x)            
            y = y + random.randint(-1, 1)            
            time = time + random.randint(8, 15)        
        else:            
            if (mouse_x > distance / 2) and mouse_x < distance - 15:                
                x = x + random.randint(0, count_x_s)                
                y = y + random.randint(-1, 1)                
                time = time + random.randint(10, 20)            
            else:                
                x = x + random.randint(0, 1)                
                y = y + random.randint(-1, 1)                
                time = time + random.randint(10, 20)        
        mouse_x = x        
        trajectory_list.append([x, y, time])        
        if mouse_x >= distance:            
            break    
    return trajectory_list
