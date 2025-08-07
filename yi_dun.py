import requests
import execjs
import json
import ddddocr
import random
from captcha_recognizer.recognizer import Recognizer
from utils.captcha import get_orc_distance,Distance_doubling,get_track_list
from utils.word import get_yolo_result,Bezier
from utils.sense import get_sense_trace
from ultralytics import YOLO
import time
class YiDun_request():
    def __init__(self,kind):
        self.kind=kind
        with open("static/fp.js", "r", encoding="utf-8") as f:
            js_code=f.read()
            f.close()
        self.fp=execjs.compile(js_code).call("fR")
        self.token=""
        with open("static/cb.js", "r", encoding="utf-8") as f:
            js_code=f.read()
            f.close()
        self.cb_js=execjs.compile(js_code)
        with open("static/up.js", "r", encoding="utf-8") as f:
            js_code = f.read()
            f.close()
        self.up = execjs.compile(js_code)

        if kind=="captcha":
            self.referer="https://dun.163.com/trial/jigsaw"
            self.type="2"
            self.dpr="1.5"

            self.sizeType="10"
            self.recognizer = Recognizer()
            with open("static/check_captcha.js", "r", encoding="utf-8") as f:
                js_code=f.read()
                f.close()
            self.check=execjs.compile(js_code)
        elif kind=="word":
            self.referer="https://dun.163.com/trial/picture-click"
            self.type="3"
            self.dpr="1"

            self.sizeType="10"
            with open("static/check_word.js", "r", encoding="utf-8") as f:
                js_code=f.read()
                f.close()
            self.model = YOLO(r"utils/best.pt", task="detect") 
            self.check=execjs.compile(js_code)
        elif kind=="sense":
            self.referer="https://dun.163.com/trial/sense"
            self.type="5"
            with open("static/check_sense.js", "r", encoding="utf-8") as f:
                print("static/check_sense.js")
                js_code=f.read()
                f.close()
            self.check=execjs.compile(js_code)
            
        else:
            raise Exception("kind error")
        
    def _get_up(self):
        headers = {
        "Accept": "*/*",
        "Accept-Language": "zh-CN,zh;q=0.9",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
        "Origin": "https://dun.163.com",
        "Pragma": "no-cache",
        "Referer": "https://dun.163.com/",
        "Sec-Fetch-Dest": "empty",
        "Sec-Fetch-Mode": "cors",
        "Sec-Fetch-Site": "same-site",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        "content-type": "text/plain",
        "sec-ch-ua": "\"Google Chrome\";v=\"131\", \"Chromium\";v=\"131\", \"Not_A Brand\";v=\"24\"",
        "sec-ch-ua-mobile": "?0",
        "sec-ch-ua-platform": "\"Windows\""
        }
        url = "https://ir-sdk.dun.163.com/v4/j/up"
        data = {
            "p": "YD00192283058223",
            "v": "2.0.9_yanzhengma",
            "vk": "d44593ca",
            # "n": "6fa8cafd1bfc4a0b9695654164d4f733",
            # "d": "zboqeJj0+0cglH/yRdrJ4/dT2YxdGLxmQI/kyER9V2KOqCXPLGhRbh3pwNNNUGxIBzA4EGsV2.fjVY2iM+K1yo6+RszIxdN9zzywqWL0u3ZfYRxRTrV/t4LRvwI0kDyvuwLvBBA/ZQMNf5O+jvANYDquGjyWk.EgkVsULDRN18k3gOQxtKeaaaYY1I.jBROnpL3x1FNlPgibliCAKNTjmDxJdBn5.6VQioI5nBdfm4Gm83oZU3IxZ8IW0s2DZ55pgJ6h43G6UTep0ykslUniLu5NLMjRUK+1a2J9WG+UvniL6Y+x0rVru3TAU/o34bvNffouc5hswyZKDNHpKFLzEe21kh0eXUldJVSwN+D6XBzPbegGoaOL9hSKJ.vM2da2up.DjzneBOu.EpaxoTeU8bWSXaXUaoUIItTU+918m66bBNpfS5/GP.f0jfkCQlFTLr22TnIfNBa8e1LoFWd+42hOEeM.Z4kWpWec4BmZxi41G4wNwZ2/s/nD0jKXIro0g08.AZGCAyR14LamohLxNtpz9b0q/IUPYpIyL4PPdWmUWBJc3MKPiRwziO3jqMH2dZLNx/kpp1+Wq5vjphjJEoRCJgyywxYbbb6K.Cju41+AjnuidkE1oqYddpztOMowlkkYLqQYe90heOJIeD2SVfHT+WvE+BaWzZhPt+shkrjQEKJRan/AJwyMyF8y6CwTv0OEUXqtM5MA9Bme/luSSRVy8egWo9cHdfR+D/vV0RJS.5yNohoTj123nIQkPG2wdALZLJug4yzMcuqpi8HsbPRxfBM9/Ce2NWxmLC/ry2PqU+BHcXy.40Cap6jxyKCjlWxwt8D8kE3AWM/CkGVf9ms8cjwMI9cPqhSKa6Ztsp5FwlfC6/Uz8rKiipHJJKyav3Y46qexbEW0CeU5VRtf2goZp5NpfdMfcCwiQ5lqNh/qGEL.t0lkcL9kYxD/prcN9VgqpleOft1phjK.0GGReqRGHvnZ9.Ee51pwmoTxsmk+Gete8GEQf44oG0Hv/d4YLMlzSVOy+jG4kbxEdIpVj0t2Fi8zWP4efhEv6WYVeonpl5PCitiAqzLrKuPk0lhTHRnYS6Q6Xw4q3F.Vkr4R4lUSUeUiy.bua/Jad9of890ao1r+KgsZpCflTGS+aa/DB+TcpTsDJmfKbZ5R0M/jC24Nx/ymMvWOFbjvQ0B9s0jvBKh5hw0GAjEhL5HhzqUWYfSPSZp11DIj96hNDXVa5uKXSdOelFLiULniLnHENrQ8OublvnwyJAxyTnmTMmaqwfTvAAifvGzSq8p.+lKN/9x6SlTevn9gET8SZkNxLvp8ZCMe/TS/UDiEUxurkZzjuz0OY22EZeA+ytavCdL+NvDD22UkKuRJCUwWCKEtd1VY+Y+RkAlEXq39VIJVQDJaFooUJd4ConakpxheXhyyLmrjh.1mlDT+nOdHQVXEJAas0WCZIBabnYNsL1zGQBWHNZfbba9ujapRoG0J9LAxsWZA9AHTpsP+uM1M9fG/Zhh8PRi.vCogfq5oSFYjhFvNTUvuEZNsqzHxDmjPprfWvle9ZBckL1YLAS5B68LzBYwJxctIM1If1/fxsjTF4aBBlF86GOZqU613552rC9EEIDpjgKgIvyMjx2iVOw9bIGM18qb+Jp5z+8G8Ce6ZFQoQJJW61JdBniV8DN9hWojSgodpjeNg4sVguj8gmilK9PH./94sBWvTrIjUfZ0LE5IGqMdsZhIJbtxnIaYt.JEG6KlNasmRf21ATiuilpRF1NFv+qeEnIrEs8m.9H0WBGr+QaQdyTMOmmHQOEUnyC4SfIcPuP2rd.6Wu4MZyoxOatsfPmzzygHpBpfubyTNktDduBIn9Ilz4/migrINCaqMIo6Ddt+D.ffzcJHyPITZ3O4C93bX6bxJLFSVwiqE8c4pu/onTMEK9HjEK0VpIWfVChO5ew/GTRxqGiCLKD1I3HCd9ukBFbqHSuEqBsT50eoGXxkjseb36N5HpCW+cTg2BdxrHOavVPhJLeddJ+RrmsATAnWZyOUET+fDeKAkxGDJC9n1FP3AJC9Blfe8aamq6Z/11rt+v5ppyb0fOciXfx3HJdhL+F/WenyjBnP8l5cZZ5GoEH5dEHiXhYir.AVwO.L1o2ffZL0b8KUjJVxOnAumtH02y0PeAwsKHZYR90PcyKPYgW+WSOuTv3znuzDg8rnTqXDphCP5VpbsIP0cNb/3xTBbu+RpqaqhaZpm4XcYf6ufl1kAUPhvF6WkPSPlwo23yE+GokIhL8R9n4osRnmZm9ob0aP8I/pUx6EiQNNC150WJfr9l21GRP.K3TTPx1YW6eryv5HbEW+bns15pxWzTBH2HxtDEX0WDknnsFGQpLz+6kxc5njhpDmEHfoSHUTH8CpWvjx3vU6ovmt6gfDhOoamD5Q8oc/DmirhJpiEfQU4EALWV9nwEpRDU9Z8CDQMOPDOz1Efh5rkiSuUHAJSHXLytf5IzOOBb/.e9tfsPQU3xjl.qZURkDyRj81oBT+rJEFM3kkmz8zr+fXRecu8AJi5muFzOjnswnDNdkrNH8XYndrBiLverFGConJT9NW0PP1WsWA2KU4v119zL1ZkQO0LQGuqjc4kZBuNFr1YuffDdXiZHeKPpYBlC6XMwX3VibY7"
        }


        g=self.up.call("G")
        f=self.up.call("f")

        data["n"]=g
        data["d"]=f
        data = json.dumps(data, separators=(',', ':'))
        response = requests.post(url, headers=headers, data=data).json()
        es=response["data"]["es"]
        td=response["data"]["td"]
        tk=response["data"]["tk"]
        ts=response["data"]["ts"]
        return es,td,tk,ts
    

    #获取图片链接
    def _get_captcha(self):
        es,td,tk,ts=self._get_up()
        cb= self.cb_js.call("f3")
        headers = {
            "Accept": "*/*",
            "Accept-Language": "zh-CN,zh;q=0.9",
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "Pragma": "no-cache",
            "Referer": "https://dun.163.com/",
            "Sec-Fetch-Dest": "script",
            "Sec-Fetch-Mode": "no-cors",
            "Sec-Fetch-Site": "same-site",
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
            "sec-ch-ua": "\"Google Chrome\";v=\"131\", \"Chromium\";v=\"131\", \"Not_A Brand\";v=\"24\"",
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": "\"Windows\""
        }
        cookies = {
            "_ga": "GA.1.2c5bf5b78db86.aeacab7af739d9bcbb3c",
            "_qddaz": "QD.116535737384137",
            "Hm_lvt_4671c5d502135636b837050ec6d716ce": "1735737404",
            "Hm_lpvt_4671c5d502135636b837050ec6d716ce": "1735737404",
            "HMACCOUNT": "675E9285299EE5AE",
            "__root_domain_v": ".163.com"
        }
        url = "https://c.dun.163.com/api/v3/get"
        if self.kind!="sense":
            params = {
                "referer": self.referer,
                "zoneId": "CN31",
                "dt": "D4IcDbS3/1tEVlRQBVaDYE/NNxRGAjr9",
                "irToken": "X9Xkrsozxe5FdhRAUEbXdVhYEQmrRWC3",
                "id": "07e2387ab53a4d6f930b8d9a9be71bdf",
                "fp":r"bfry1\yOafo9V06s0iZ8AfDeDu8hzM/Itkz31iPcdU9gYaEMkSW\Nq74ryV58CPm69JyIbOUZ2fyQfCuOhO2MsmYpJtaARHSWiQSR+mnAWUkprXvavjrCVgvm/bTN2W\3dIVVpSSVuZf544O9QvSjd/osqe9co5DbcTnZx1iqSBaNxOX:1735741665252",
                "https": "true",
                "type": self.type,
                "version": "2.28.0",
                "dpr": self.dpr,
                "dev": "1",
                "cb": "A88J+l5N+y1s3oT/1GVE453OSBtvnQuYEm9kj+HMWqS1mniciu9uI8.q+GCIvwZJAs5BKYJmrsTM105sJPJo0dsAMOf7",
                "ipv6": "false",
                "runEnv": "10",
                "group": "",
                "scene": "",
                "lang": "zh-CN",
                "sdkVersion": "",
                "loadVersion": "2.5.1",
                "iv": "4",
                "user": "",
                "width": self.width,
                "audio": "false",
                "sizeType": self.sizeType,
                "smsVersion": "v3",
                "token": self.token,
                "callback": "__JSONP_vszo0ht_13"
                }                                                                                                                                                  
        else:
            params = {
                "referer": "https://dun.163.com/trial/sense",
                "zoneId": "CN31",
                "dt": "D4IcDbS3/1tEVlRQBVaDYE/NNxRGAjr9",
                "id": "74b1d03fcaf944b4aa3a862b2a1893e1",
                "fp": "omb+GHjE2dP\\AilXeTcy9+Hz5xtfDKy5W+mlwze7tDW5Z9NxMDpT6\\6LTx90wU8efuWYzDQzQOIVLedq0rJr95a4Xkoi\\jGXQGA0CJdJwKAGc3YEPTyPpY2oo3do5Rc8v7Ns12Un44UtPphYLUUnESJhfweX4TGPaIXwbfUAVxJxdL8T:1736146017642",
                "https": "true",
                "type": "",
                "width": "",
                "sizeType": "undefined",
                "version": "2.28.0",
                "dpr": "1",
                "dev": "1",
                "cb": "YoayV9m0OzCIuHjE1QH+csG.+r1Bkj5+zc2.MKrdelRvRZ3/EIBS4FZ4e3Ubp/4ke0MuoVM/gqe/6ScenqulbTi1E0c7",
                "ipv6": "false",
                "runEnv": "10",
                "group": "",
                "scene": "",
                "sdkVersion": "",
                "loadVersion": "2.5.1",
                "iv": "4",
                "user": "",
                "irToken": "YFAlt0ycqW5AdlBRVFLXcUqNI1IgxQRW",
                "smsVersion": "v3",
                "callback": "__JSONP_vszo0ht_13"
            }
        params["irToken"]=tk
        params["cb"]=cb
        params["fp"]=self.fp
        response = requests.get(url, headers=headers, cookies=cookies, params=params)
        JSONP=response.text
        print(JSONP)
        j=JSONP.replace("__JSONP_vszo0ht_13(","").replace(");","")
        data=json.loads(j)
        self.token=data["data"]["token"]
        bg=data["data"]["bg"][0]
        if "front" in data["data"]:
            front=data["data"]["front"]
        front=""
        return bg,front,params["id"],params["dt"]
    
    #验证   
    def check_captcha(self):
        bg,front,_id,dt=self._get_captcha()
        if self.kind=="captcha":
            orc_distance=get_orc_distance(self.recognizer,bg)
            ture_distance=Distance_doubling(orc_distance)
            trace=get_track_list(ture_distance)
            points=orc_distance
        elif self.kind=="word":
            points=get_yolo_result(self.model,front,bg)
            if len(points)<len(front):
                return False
            trace,points=Bezier(points)
        elif self.kind=="sense":
            trace=get_sense_trace()
            points=trace[-1]
        print(self.token,points,trace)
        data=self.check.call("get_data",self.token,points,trace)
        print(type(data))
        headers = {
            "Accept": "*/*",
            "Accept-Language": "zh-CN,zh;q=0.9",
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "Pragma": "no-cache",
            "Referer": "https://dun.163.com/",
            "Sec-Fetch-Dest": "script",
            "Sec-Fetch-Mode": "no-cors",
            "Sec-Fetch-Site": "same-site",
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
            "sec-ch-ua": "\"Google Chrome\";v=\"131\", \"Chromium\";v=\"131\", \"Not_A Brand\";v=\"24\"",
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": "\"Windows\""
        }
        cookies = {
            "_ga": "GA.1.25ceddb68b5b8.059ea7fcaed0c61f3a34",
            "Hm_lvt_4671c5d502135636b837050ec6d716ce": "1736129242",
            "HMACCOUNT": "EBED59841AA00259",
            "__root_domain_v": ".163.com",
            "_qddaz": "QD.603736129242622",
            "Hm_lpvt_4671c5d502135636b837050ec6d716ce": "1736149634"
        }
        url = "https://c.dun.163.com/api/v3/check"
        if  self.kind!="sense":
            params = {
                "referer": self.referer,
                "zoneId": "CN31",
                "dt": dt,
                "id": _id,
                "token": self.token,
                "data": "{\"d\":\"o0OZpGj+fFlzLdaY6MKFc5a5Xuu.AkvReV0aVKJfVVXeXpxD+.eLdshruq4llkkSLf6fMcktsD5vrnypmVjQsGtlvHIk0qqgXLIijxXto1QOZph1P4DBvw+bC0KIfw0a3hs1ASms2QwGuVWMdmkkCSG4QLrKwly2tdWNdCoH0flTMlpW6pQr2dMgXYLDfJ/fS8RQZ//K8rHmsvTkYcaJxyXHsigl+ct/I2uugfY1DKoVJiLMs16nAUUDu4uSb2qqaTYVuE4g.+EyJqqNAoKcEj3rVf9ns5OJqM8V//kz5ppYLgagVxiyT+zK1nTrnhrYke5ha2UPtqh3Gty0Lfe05bTlouD4Tffz8jgDsRYOGaiCaFEvc3jt.jOebk9U2mUoGqSUhmZ3.ipl6eyRl5QvcUaDqtE.wdd9o3bxrXuojJtqA4Qx6b6UBOrksjejX8Y0VHD6.NjqIoxZSGJx.v6VfDCyaBbnvy4QP8sj/URi6d6F3tiEr46N1./SIWmpOJ+WeaD6/tZk3ML6LiHIIbEUcJGjgK4VTFKKTPb+rss+293sn5qR8hA11gF9/oOK6xJzaOvfpmespuicE9fmMO4N4bl.vkyfz.bUQx4E96KYdjKQnVeUE+gmBTlK5uU3r09iGYfk/3q91fw5KShvCaiXsdWPc8jnnUwZENMQFWMLm6b.gJE8T9zjvZNqRuiS9CodmTx0a3ZcJn3OXj66vRTsJt/prNBDBd3Dqr4kQ6VU1W4.BnpM9Eml3H4fKyJzltdWyse/zz4Zm8kW+K+g4N5YwU3mQtQeQ/saI+ojjUsalZOG9S+4HabnfJ.sqWDE14pQaggzzS9BoZboq5cj+ojUmyG9K4oTW+MhuEcyqUnXG13TxclFEnNKbe6CP4hYlH+LNXfmgO9.36insvzmezChDhQsvSnepIEAl3Z12X8YPUXuAu0e\",\"m\":\"\",\"p\":\"dScz2PaBQQD+nLQoSn0Ago48AMHizJk+g0YsKCw4lgBZQNaB26sRRXQGi3otspe6QGM3kbmuq4VfkNz4r9se+oJy.Pq7\",\"f\":\"SL/0p/o0/+BeqiatYwz.AUYCaO1H20rzQv5UnLB5qqaLcSTZ11jM2c3u.2fGPct3yKqDzUkqbTHo4l8x6IWVmI86ol2bPIZawSd.vbbUk2pnPASjJWs6RELC5vfhQm+d83ARFqToSsnRbRufQiDgao+gaZZwLnuxm+PDesF25LUDkRZ0YzmjDx/fSfl3lKdsti94z46bm.vvrR4YKdb.Rq2EA1SJvdes+q2y5A3FNG4RRA4C4KNHrZkfAsDIj13XTD2HNgWK/L4eIXJAM4Hm.min.tlHiJiIuKrbOcgu9Qrn4/gW3P005lgUv6SJKQEYGcjZAFUMHkXAZ.srpBJb2iL34izJndjR3shPTj54tUcwNGWpJ3Wsmn3XE9OxRwibkt.GfgqYSmZpbUVmN8RtugTWHBykSSiVN0H9kvqG2VcdHYpq0bbUf1ppBoJ3mP3xTZGu/wZPtvNbpTBxQSrwbTBivRA8.HuRM95I8.8diwplhMk.PUkxKLiHc9ocKw/AduxbXM77\",\"ext\":\"daMnj+AHie0SVWaMJBkEao43+QLic1R2gn8efhhOs25Z0t1b2NbHIg21KMptVxI1QpGKJbVPcFXfJ8w9rFaXjbeFORM7\"}",
                "width": "320",
                "type": self.type,
                "version": "2.28.0",
                "cb": "Cz0lZ3BKXdBKPhrXd8r6Zvc9cQrHD40ULjVaXwABAkGfX5IYCQ.CBiSg5C4nZ94yT.kq1zF6dPM/1EZZLECagzhpwg97",
                "user": "",
                "extraData": "",
                "bf": "0",
                "runEnv": "10",
                "sdkVersion": "",
                "loadVersion": "2.5.1",
                "iv": "4",
                "callback": "__JSONP_7w1bnkm_3",
            
            }
        else:
            params = {
                "referer": "https://dun.163.com/trial/sense",
                "zoneId": "CN31",
                "dt": dt,
                "id": _id,
                "version": "2.28.0",
                "cb": "Q2m2coPOtwpl9pMntftHW/d/HrDvv1CX05M+98Wik0zmv9at0bjiI3+aPrZjaFihPC1+Gj5kxH2+5u.8OBSAp6YMl/v7",
                "user": "",
                "extraData": "",
                "bf": "0",
                "runEnv": "10",
                "sdkVersion": "undefined",
                "loadVersion": "2.5.1",
                "iv": "4",
                "token": self.token,
                "type": "5",
                "width": "320",
                "data": "{\"d\":\"\",\"m\":\"khm1SVE0lkuvje8er.fSQQsxkAhqfZ+28h.z3+d+Y6GkZlzwwF+0mR++UIOHpGrYGVQhEyO0cif5bFwZmsa.HJq.Fj0rMULvaPLqek4bEA3UZg2GnAqrStQGAmOQIVf9incPZ8Mf9ahqpLyGbFAqM.iDfYP/bXZWzVQeVlIGmcG0ZAqBoA09ga86F/p5oP80l2rtMH93a2XMp3ognQVtvEq4JUKyvj+O8P5OXJTayVAodTAcE4WluF9VFhn1Pdcc+Ha2bQO5l6hOZEZxk.9GTBU2Z9Dx1L1aggnpWRkUKA9+ndSanSBzp/8j/3PoI0V0HKROdepSFBbhHpPnGzSM8OyzB5Bmtu19PW8XJV4d6pTKbpZEtEe.QFvEi4hP/WaVVgefdUL/J5nb8GWnvXI45ceYf5fBhRE3S53qX5n0On.LMbP1\",\"p\":\"Dv6gxFROMHEdbBLx4JGP2tTLncHBRsHSLn4h4f10W4WeQoCtNVq0U0lMXKVpOykYOVF.+KCCexPnhp3KmeL20OwSriq7\",\"ext\":\"/IBbH1op0XZbkS1PvUZ3cAAOx/diFTICgjKtfUi4TIijfzuZEMJVR5OeZWm/nRVZ/KkGtH1VSpTRTm3BL655ITxB0Wx7\"}",
                "callback": "__JSONP_7w1bnkm_3"
            }
        params["cb"]=self.cb_js.call("f3")
        params["data"]=data
        response = requests.get(url, headers=headers, cookies=cookies, params=params)
        print("11111111111111111111",response.text)
        result=response.text.replace("__JSONP_7w1bnkm_3(","").replace(");","")
        json_result=json.loads(result)
        return json_result
    



import os

yi=YiDun_request(kind="sense")
a=yi.check_captcha()
print(a)
# for i in range(2):
#     validate=yi.check_captcha()["data"]["validate"]
#     if validate=="":
#         print("验证失败")
#     else:
#         print("验证成功",validate)

    







