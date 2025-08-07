import requests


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
params = {
    "referer": "https://dun.163.com/trial/sense",
    "zoneId": "CN31",
    "dt": "lGTOjK8OO7tEEwRBVVaCJB/CM6ejKqR9",
    "id": "74b1d03fcaf944b4aa3a862b2a1893e1",
    "version": "2.28.0",
    "cb": "Q2m2coPOtwpl9pMntftHW/d/HrDvv1CX05M+98Wik0zmv9at0bjiI3+aPrZjaFihPC1+Gj5kxH2+5u.8OBSAp6YMl/v7",
    "user": "",
    "extraData": "",
    "bf": "0",
    "runEnv": "10",
    "sdkVersion": "undefined",
    "loadVersion": "2.5.1",
    "iv": "4",
    "token": "dfaf8cb9428740dcaa4f351e3506eb3d",
    "type": "5",
    "width": "320",
    "data": "{\"d\":\"\",\"m\":\"khm1SVE0lkuvje8er.fSQQsxkAhqfZ+28h.z3+d+Y6GkZlzwwF+0mR++UIOHpGrYGVQhEyO0cif5bFwZmsa.HJq.Fj0rMULvaPLqek4bEA3UZg2GnAqrStQGAmOQIVf9incPZ8Mf9ahqpLyGbFAqM.iDfYP/bXZWzVQeVlIGmcG0ZAqBoA09ga86F/p5oP80l2rtMH93a2XMp3ognQVtvEq4JUKyvj+O8P5OXJTayVAodTAcE4WluF9VFhn1Pdcc+Ha2bQO5l6hOZEZxk.9GTBU2Z9Dx1L1aggnpWRkUKA9+ndSanSBzp/8j/3PoI0V0HKROdepSFBbhHpPnGzSM8OyzB5Bmtu19PW8XJV4d6pTKbpZEtEe.QFvEi4hP/WaVVgefdUL/J5nb8GWnvXI45ceYf5fBhRE3S53qX5n0On.LMbP1\",\"p\":\"Dv6gxFROMHEdbBLx4JGP2tTLncHBRsHSLn4h4f10W4WeQoCtNVq0U0lMXKVpOykYOVF.+KCCexPnhp3KmeL20OwSriq7\",\"ext\":\"/IBbH1op0XZbkS1PvUZ3cAAOx/diFTICgjKtfUi4TIijfzuZEMJVR5OeZWm/nRVZ/KkGtH1VSpTRTm3BL655ITxB0Wx7\"}",
    "callback": "__JSONP_dvagcym_57"
}
response = requests.get(url, headers=headers, cookies=cookies, params=params)

print(response.text)
print(response)