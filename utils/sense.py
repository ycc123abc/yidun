import random


def get_sense_trace():
    t=1
    sign=random.randint(0, 1) 
    if sign==0:
        point1=[0,random.randint(0, 38)]
    else:
        point1=[random.randint(0, 318),0]

    
    point2=[random.randint(100, 250),random.randint(10, 25)]
    trace=[]
    num=random.randint(20, 30)
    for i in range(0, num+1):
        n=i / num
        x=(1 - n) * point1[0] + n * point2[0]
        y=(1 - n) * point1[1] + n * point2[1]
        
        if i==num-1:
            trace.append([int(x), int(y), t+random.randint(20, 25)])
        if i==num:
            trace.append([int(x), int(y), t+random.randint(30, 40)])
        else:
            trace.append([int(x), int(y), t])
        t=t+random.randint(7, 10)
    return trace



    

        