window=globalThis;
function fR() {
    function fu(fH) {
        for (var fh = [], fx = 0; fx < fH; fx++) {
            var v0 = Math['random']() * 62;
            v0 = Math['floor'](v0),
            fh['push']('aZbY0cXdW1eVf2Ug3Th4SiR5jQk6PlO7mNn8MoL9pKqJrIsHtGuFvEwDxCyBzA'['charAt'](v0));
        }
        return fh['join']('');
    }

    function fq(fH) {
        fh = ['v', 'fp', 'u', 'h', 'ec', 'em', 'icp']
        fx = '';
  
        fx += '{';
        for (var v0 =0; v0 < fh['length']; v0++)
            if (fH['hasOwnProperty'](fh[v0])) {
                var v1 = "'" + fh[v0] + "':'"
                    , v2 = '' + fH[fh[v0]];
                v2 = null == v2 || void 0x0 == v2 ? v2 : v2['replace'](/'/g, "\\'")['replace'](/"/g, '"'),
                fx += v1 + v2 + "',";
            }
        return fx['charAt'](fx['length'] - 1) == ',' && (fx = fx['substring'](0, fx['length'] - 1)),
        fx += '}';
    }

    function f7(fH) {
        function f8(fH) {
            function fL(fH) {
                if (fH < -128)
                    return fL(fH);
                if (fH >= -128 && fH <= 127)
                    return fH;
                if (fH > 127)
                    return fL(-129 + fH - 127);
            }

            if (null == fH || fH['length'] == 0)
                return [];
            fH = new String(fH);
            for (var fh = [], fx = fH['length'] / 2, v0 = 0, v1 = 0; v1 < fx; v1++) {
                var v2 = parseInt(fH['charAt'](v0++), 16) << 4
                  , v3 = parseInt(fH['charAt'](v0++), 16);
                fh[v1] = fL(v2 + v3);
            }
            return fh;
        }


        fH = encodeURIComponent(fH);
        for (var fh = [], fx = fH['length'], v0 = 0; v0 < fx; v0++)
            if (fH['charAt'](v0) == '%') {
                fh['push'](f8(fH['charAt'](++v0) + '' + fH['charAt'](++v0))[0]);
            } else
                fh['push'](fH['charCodeAt'](v0));
        return fh;
    }



    function f2(fH) {
        function f9(fH) {
            var fk=['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e', 'f'];
            var fh = [];
            return fh['push'](fk[fH >>> 4 & 15]),
            fh['push'](fk[fH & 15]),
            fh['join']('');
        }
            
            
        function f6(fH) {
            var fh = [];
            return fh[0x0] = fH >>> 24 & 255,
            fh[0x1] = fH >>> 16 & 255,
            fh[0x2] = fH >>> 8 & 255,
            fh[0x3] = fH & 255,
            fh;
        }
            var fh = 4294967295;
            fW=[
                0,
                1996959894,
                3993919788,
                2567524794,
                124634137,
                1886057615,
                3915621685,
                2657392035,
                249268274,
                2044508324,
                3772115230,
                2547177864,
                162941995,
                2125561021,
                3887607047,
                2428444049,
                498536548,
                1789927666,
                4089016648,
                2227061214,
                450548861,
                1843258603,
                4107580753,
                2211677639,
                325883990,
                1684777152,
                4251122042,
                2321926636,
                335633487,
                1661365465,
                4195302755,
                2366115317,
                997073096,
                1281953886,
                3579855332,
                2724688242,
                1006888145,
                1258607687,
                3524101629,
                2768942443,
                901097722,
                1119000684,
                3686517206,
                2898065728,
                853044451,
                1172266101,
                3705015759,
                2882616665,
                651767980,
                1373503546,
                3369554304,
                3218104598,
                565507253,
                1454621731,
                3485111705,
                3099436303,
                671266974,
                1594198024,
                3322730930,
                2970347812,
                795835527,
                1483230225,
                3244367275,
                3060149565,
                1994146192,
                31158534,
                2563907772,
                4023717930,
                1907459465,
                112637215,
                2680153253,
                3904427059,
                2013776290,
                251722036,
                2517215374,
                3775830040,
                2137656763,
                141376813,
                2439277719,
                3865271297,
                1802195444,
                476864866,
                2238001368,
                4066508878,
                1812370925,
                453092731,
                2181625025,
                4111451223,
                1706088902,
                314042704,
                2344532202,
                4240017532,
                1658658271,
                366619977,
                2362670323,
                4224994405,
                1303535960,
                984961486,
                2747007092,
                3569037538,
                1256170817,
                1037604311,
                2765210733,
                3554079995,
                1131014506,
                879679996,
                2909243462,
                3663771856,
                1141124467,
                855842277,
                2852801631,
                3708648649,
                1342533948,
                654459306,
                3188396048,
                3373015174,
                1466479909,
                544179635,
                3110523913,
                3462522015,
                1591671054,
                702138776,
                2966460450,
                3352799412,
                1504918807,
                783551873,
                3082640443,
                3233442989,
                3988292384,
                2596254646,
                62317068,
                1957810842,
                3939845945,
                2647816111,
                81470997,
                1943803523,
                3814918930,
                2489596804,
                225274430,
                2053790376,
                3826175755,
                2466906013,
                167816743,
                2097651377,
                4027552580,
                2265490386,
                503444072,
                1762050814,
                4150417245,
                2154129355,
                426522225,
                1852507879,
                4275313526,
                2312317920,
                282753626,
                1742555852,
                4189708143,
                2394877945,
                397917763,
                1622183637,
                3604390888,
                2714866558,
                953729732,
                1340076626,
                3518719985,
                2797360999,
                1068828381,
                1219638859,
                3624741850,
                2936675148,
                906185462,
                1090812512,
                3747672003,
                2825379669,
                829329135,
                1181335161,
                3412177804,
                3160834842,
                628085408,
                1382605366,
                3423369109,
                3138078467,
                570562233,
                1426400815,
                3317316542,
                2998733608,
                733239954,
                1555261956,
                3268935591,
                3050360625,
                752459403,
                1541320221,
                2607071920,
                3965973030,
                1969922972,
                40735498,
                2617837225,
                3943577151,
                1913087877,
                83908371,
                2512341634,
                3803740692,
                2075208622,
                213261112,
                2463272603,
                3855990285,
                2094854071,
                198958881,
                2262029012,
                4057260610,
                1759359992,
                534414190,
                2176718541,
                4139329115,
                1873836001,
                414664567,
                2282248934,
                4279200368,
                1711684554,
                285281116,
                2405801727,
                4167216745,
                1634467795,
                376229701,
                2685067896,
                3608007406,
                1308918612,
                956543938,
                2808555105,
                3495958263,
                1231636301,
                1047427035,
                2932959818,
                3654703836,
                1088359270,
                936918000,
                2847714899,
                3736837829,
                1202900863,
                817233897,
                3183342108,
                3401237130,
                1404277552,
                615818150,
                3134207493,
                3453421203,
                1423857449,
                601450431,
                3009837614,
                3294710456,
                1567103746,
                711928724,
                3020668471,
                3272380065,
                1510334235,
                755167117
            ] 
            for (var fx = 0; fx < fH['length']; fx++)
                fh = fh >>> 8 ^ fW[(fh ^ fH[fx]) & 255];
    
            if (fH = f6(fh ^ 4294967295),
            fh = fH['length'],
            null == fH || fh < 0)
                fH = new String('');
            else {
                fx = [];
                for (var v0 = 0; v0 < fh; v0++)
                    fx['push'](f9(fH[v0]));
                fH = fx['join']('');
            }
            return fH;
        }

    
    function fL(fH) {
        if (fH < -128)
            return fL(128 - (-128 - fH));
        if (fH >= -128 && fH <= 127)
            return fH;
        if (fH > 127)
            return fL(-129 + fH - 127);
    }

    function f1(fH) {
        var fh = [];
        if (null == fH || void 0x0 == fH || fH['length'] == 0)
            return f4(64);
        if (fH['length'] >= 64) {
            fh = 0;
            var fx = [];
            if (null != fH && fH['length'] != 0) {
                for (var v0 = 0; v0 < 64; v0++)
                    fx[v0] = fH[fh + v0];
            }
            return fx;
        }
        for (fx = 0; fx < 64; fx++)
            fh[fx] = fH[fx % fH['length']];
        return fh;
    }

    function ff(fH, fh) {
        function fv(fH, fh) {

            function fL(fH) {
                if (fH < -128)
                    return fL(128 - (-128 - fH));
                if (fH >= -128 && fH <= 127)
                    return fH;
                if (fH > 127)
                    return fL(-129 + fH - 127);
            }

            return fH = fL(fH),
            fh = fL(fh),
            fL(fH ^ fh);
        }

        if (null == fH || null == fh || fH['length'] != fh['length'])
            return fH;
        for (var fx = [], v0 = 0, v1 = fH['length']; v0 < v1; v0++)
            fx[v0] = fv(fH[v0], fh[v0]);
        return fx;
    }

    function f5(fH, fh, fx, v0, v1) {
        if (null == fH || fH['length'] == 0)
            return fx;
        for (var v2 = 0; v2 < v1; v2++)
            fx[v0 + v2] = fH[fh + v2];
        return fx;
    }

    function fv(fH, fh) {
        return fH = fL(fH),
        fh = fL(fh),
        fL(fH ^ fh);
    }
    function f6(fH) {
        var fh = [];
        return fh[0x0] = fH >>> 24 & 255,
        fh[0x1] = fH >>> 16 & 255,
        fh[0x2] = fH >>> 8 & 255,
        fh[0x3] = fH & 255,
        fh;
    }

    function fA(fH, fh) {
        return fL(fH + fh);
    }

    function f0(fH) {
        fb=[
            -9,
            -84,
            -50,
            59,
            115,
            102,
            57,
            125,
            94,
            -15,
            15,
            2,
            -72,
            -98,
            -79,
            38,
            -56,
            -49,
            76,
            -26,
            -117,
            60,
            90,
            9,
            -107,
            -12,
            -71,
            -100,
            63,
            42,
            -18,
            28,
            -120,
            -11,
            33,
            45,
            79,
            92,
            37,
            97,
            4,
            58,
            98,
            84,
            -97,
            -88,
            95,
            -104,
            -13,
            -89,
            78,
            -90,
            119,
            -66,
            13,
            -5,
            29,
            -116,
            -4,
            -81,
            27,
            40,
            -59,
            -43,
            85,
            48,
            -74,
            109,
            -64,
            26,
            67,
            -33,
            -115,
            0,
            -37,
            -102,
            88,
            -48,
            127,
            -86,
            41,
            105,
            -2,
            122,
            -42,
            112,
            -94,
            81,
            -31,
            -65,
            -101,
            -14,
            65,
            49,
            -67,
            -114,
            -103,
            -87,
            -19,
            104,
            66,
            -73,
            -34,
            -78,
            -45,
            -27,
            -109,
            -108,
            47,
            61,
            86,
            43,
            -54,
            25,
            64,
            -35,
            -44,
            53,
            -112,
            36,
            73,
            89,
            -82,
            51,
            -32,
            39,
            -83,
            80,
            -85,
            -111,
            12,
            -58,
            103,
            -76,
            -46,
            -127,
            34,
            1,
            -99,
            14,
            -57,
            110,
            106,
            93,
            -52,
            11,
            113,
            20,
            -106,
            75,
            62,
            -69,
            -39,
            -55,
            -119,
            126,
            114,
            123,
            10,
            77,
            -121,
            -8,
            74,
            21,
            -93,
            17,
            -61,
            -21,
            -105,
            -126,
            18,
            124,
            -17,
            52,
            -10,
            -77,
            -24,
            -22,
            120,
            -95,
            -25,
            96,
            -110,
            22,
            -23,
            69,
            -125,
            -128,
            -47,
            -38,
            -1,
            3,
            -20,
            100,
            68,
            101,
            5,
            117,
            -122,
            44,
            -51,
            -36,
            -41,
            24,
            -80,
            30,
            82,
            -63,
            -40,
            -92,
            91,
            -6,
            -53,
            -124,
            -62,
            -28,
            111,
            19,
            50,
            108,
            70,
            -68,
            -29,
            -75,
            99,
            -91,
            -60,
            -70,
            71,
            -118,
            -3,
            83,
            87,
            -7,
            32,
            55,
            31,
            -123,
            121,
            107,
            -113,
            46,
            -30,
            118,
            54,
            23,
            116,
            -16,
            7,
            6,
            35,
            16,
            -96,
            56,
            72,
            8
        ]
        for (var fh = [], fx = 0, v0 = fH['length']; fx < v0; fx++) {
            var v1 = fH[fx];
            fh[fx] = fb[(v1 >>> 4 & 15) * 16 + (v1 & 15)];
        }
        return fh;
    }

    function f3(fH, fh, fx) {
        
        var v0 = [
            "2",
            "4",
            "0",
            "a",
            "Y",
            "H",
            "i",
            "Q",
            "x",
            "L",
            "\\",
            "Z",
            "u",
            "f",
            "V",
            "l",
            "g",
            "8",
            "s",
            "P",
            "M",
            "R",
            "6",
            "d",
            "G",
            "k",
            "X",
            "v",
            "O",
            "/",
            "C",
            "b",
            "w",
            "9",
            "W",
            "D",
            "j",
            "1",
            "E",
            "T",
            "y",
            "I",
            "S",
            "c",
            "m",
            "e",
            "o",
            "J",
            "z",
            "3",
            "7",
            "q",
            "t",
            "h",
            "B",
            "r",
            "U",
            "+",
            "K",
            "N",
            "A",
            "5",
            "p",
            "n"
        ]
          , v1 = 'F'
          , v2 = [];
        if (fx == 1) {
            fx = fH[fh];
            var v3 = 0;
            v2['push'](v0[fx >>> 2 & 63]),
            v2['push'](v0[(fx << 4 & 48) + (v3 >>> 4 & 15)]),
            v2['push'](v1),
            v2['push'](v1);
        } else {
            if (fx == 2)
                fx = fH[fh],
                v3 = fH[fh + 1],
                fH = 0,
                v2['push'](v0[fx >>> 2 & 63]),
                v2['push'](v0[(fx << 4 & 48) + (v3 >>> 4 & 15)]),
                v2['push'](v0[(v3 << 2 & 60) + (fH >>> 6 & 3)]),
                v2['push'](v1);
            else {
                fx = fH[fh],
                v3 = fH[fh + 1],
                fH = fH[fh + 2],
                v2['push'](v0[fx >>> 2 & 63]),
                v2['push'](v0[(fx << 4 & 48) + (v3 >>> 4 & 15)]),
                v2['push'](v0[(v3 << 2 & 60) + (fH >>> 6 & 3)]),
                v2['push'](v0[fH & 63]);
            }
        }
        return v2['join']('');
    }

    function fD(fH) {
        function fB(fH, fh) {
            if (fH <= 0)
                return [0];
            for (var fx = [], v0 = 0; v0 < fH; v0++)
                fx['push'](fh);
            return fx;
        }
        function fV(fH, fh, fx, v0) {
            if (fH = '' + fH,
            fH['length'] > fx)
                throw Error('1111');
            if (fH['length'] == fx)
                return fH;
            var v1 = [];
            fh || v1['push'](fH);
            for (var v2 = fH['length']; v2 < fx; v2++)
                v1['push'](v0);
            return fh && v1['push'](fH),
            v1['join']('');
        }
        function fY(fH) {
            function fy(fH, fh) {
                fh = fB(fh, '0'),
                fH = '' + fH;
                for (var fx = 0, v0 = 0; fx < fh['length'] && v0 < fH['length']; v0++)
                    fH['charAt'](v0) != '.' && (fh[fx++] = fH['charAt'](v0));
                return parseInt(fh['join'](''));
            }



            var fh, fx = 31, v0 = fH['length'] & 3, v1 = fH['length'] - v0, v2 = fx;
            fx = 3432918353;
            var v3 = 461845907;
            for (fh = 0; fh < v1; ) {
                var v4 = fH['charCodeAt'](fh) & 255 | (fH['charCodeAt'](++fh) & 255) << 8 | (fH['charCodeAt'](++fh) & 255) << 16 | (fH['charCodeAt'](++fh) & 255) << 24;
                ++fh,
                v4 = (v4 & 65535) * fx + (((v4 >>> 16) * fx & 65535) << 16) & 4294967295,
                v4 = v4 << 15 | v4 >>> 17,
                v4 = (v4 & 65535) * v3 + (((v4 >>> 16) * v3 & 65535) << 16) & 4294967295,
                v2 ^= v4,
                v2 = v2 <<13 | v2 >>> 19,
                v2 = (v2 & 65535) * 5 + (((v2 >>> 16) * 5 & 65535) << 16) & 4294967295,
                v2 = (v2 & 65535) + 27492+ (((v2 >>> 16) + 58964 & 65535) << 16);
            }
            switch (v4 = 0,
            v0) {
            case 3:
                v4 ^= (fH['charCodeAt'](fh + 2) & 255) << 16;
            case 2:
                v4 ^= (fH['charCodeAt'](fh + 1) & 255) << 8;
            case 1:
                v4 ^= fH['charCodeAt'](fh) & 255,
                v4 = (v4 & 65535) * fx + (((v4 >>> 16) * fx & 65535) << 16) & 4294967295,
                v4 = v4 << 15 | v4 >>> 17,
                v4 = (v4 & 65535) * v3 + (((v4 >>> 16) * v3 & 65535) << 16) & 4294967295,
                v2 ^= v4;
            }
            v2 ^= fH['length'],
            v2 ^= v2 >>> 16,
            v2 = (v2 & 65535) * 2246822507 + (((v2 >>> 16) * 2246822507 & 65535) << 16) & 4294967295,
            v2 ^= v2 >>> 13,
            v2 = (v2 & 65535) * 3266489909 + (((v2 >>> 16) * 3266489909 & 65535) << 16) & 4294967295,
            v2 ^= v2 >>> 16,
            fH = v2 >>> 0,
            v0 = [],
            v0['push'](fH);

            for (var v5, v6 = fH + '', v7 = 0, v8 = 0, v9 = 0; v9 < v6['length']; v9++)
                try {
                    var vf = parseInt(v6['charAt'](v9) + '');
                    v7 = vf || vf === 0 ? v7 + vf : v7 + 1,
                    v8++;
                } catch (vX) {
                    v7 += 1,
                    v8++;
                }
            v8 = v8 == 0 ? 1 : v8,
            v5 = fy(v7 * 1 / v8, 2);
            for (var vv, vA = Math['floor'](v5 / Math['pow'](10, 2 - 1)), vL = fH + '', vD = 0, vY = 0, vy = 0, vV = 0, vB = 0; vB < vL['length']; vB++)
                try {
                    var vJ = parseInt(vL['charAt'](vB) + '');
                    vJ || vJ === 0 ? vJ < vA ? (vY++,
                    vD += vJ) : (vV++,
                    vy += vJ) : (vV++,
                    vy += vA);
                } catch (vP) {
                    vV++,
                    vy += vA;
                }
            vV = vV == 0 ? 1 : vV,
            vY = vY == 0 ? 1 : vY,
            vv = fy(vy * 1 / vV - vD * 1 / vY, 2),
            v0['push'](fV(v5, !0x0, 2, 0)),
            v0['push'](fV(vv, !0x0, 2, 0));
            return v0['join']('');
            
        }
        this["get"] = function() {
            var vD = []
              , vY = [];
            var vL={
                "o": true,
                "l": true,
                "j": true,
                "b": true,
                "a": true
            };
                vD['push'](true),
                vD['push'](true),
                vD['push'](true),
                vD['push']('undefined') ,
                vD['push']('undefined'),
                vD['push']('undefined'),
                vD['push']('Win32');
                var vy;
                vy = true;
                
                vD['push']('data:image/png;base64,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'),
                vL['b'] && vD['push']('ANGLE_instanced_arrays,EXT_blend_minmax,EXT_clip_control,EXT_color_buffer_half_float,EXT_depth_clamp,EXT_disjoint_timer_query,EXT_float_blend,EXT_frag_depth,EXT_polygon_offset_clamp,EXT_shader_texture_lod,EXT_texture_compression_bptc,EXT_texture_compression_rgtc,EXT_texture_filter_anisotropic,EXT_texture_mirror_clamp_to_edge,EXT_sRGB,KHR_parallel_shader_compile,OES_element_index_uint,OES_fbo_render_mipmap,OES_standard_derivatives,OES_texture_float,OES_texture_float_linear,OES_texture_half_float,OES_texture_half_float_linear,OES_vertex_array_object,WEBGL_blend_func_extended,WEBGL_color_buffer_float,WEBGL_compressed_texture_s3tc,WEBGL_compressed_texture_s3tc_srgb,WEBGL_debug_renderer_info,WEBGL_debug_shaders,WEBGL_depth_texture,WEBGL_draw_buffers,WEBGL_lose_context,WEBGL_multi_draw,WEBGL_polygon_mode;33474427384529');

                vD['push']('ActiveBorder:rgb(0, 0, 0):ActiveCaption:rgb(0, 0, 0):AppWorkspace:rgb(255, 255, 255):Background:rgb(255, 255, 255):ButtonFace:rgb(240, 240, 240):ButtonHighlight:rgb(240, 240, 240):ButtonShadow:rgb(240, 240, 240):ButtonText:rgb(0, 0, 0):CaptionText:rgb(0, 0, 0):GrayText:rgb(109, 109, 109):Highlight:rgb(0, 120, 215):HighlightText:rgb(255, 255, 255):InactiveBorder:rgb(0, 0, 0):InactiveCaption:rgb(255, 255, 255):InactiveCaptionText:rgb(128, 128, 128):InfoBackground:rgb(255, 255, 255):InfoText:rgb(0, 0, 0):Menu:rgb(255, 255, 255):MenuText:rgb(0, 0, 0):Scrollbar:rgb(255, 255, 255):ThreeDDarkShadow:rgb(0, 0, 0):ThreeDFace:rgb(240, 240, 240):ThreeDHighlight:rgb(0, 0, 0):ThreeDLightShadow:rgb(0, 0, 0):ThreeDShadow:rgb(0, 0, 0):Window:rgb(255, 255, 255):WindowFrame:rgb(0, 0, 0):WindowText:rgb(0, 0, 0)'),
                vL['a'] && vY['push']('Agency FB;Arial Black;Bauhaus 93;Bell MT;Bodoni MT;Bookman Old Style;Broadway;Calibri;Californian FB;Castellar;Centaur;Century Gothic;Colonna MT;Copperplate Gothic Light;Engravers MT;FangSong;Forte;Franklin Gothic Heavy;French Script MT;Gabriola;Gigi;Goudy Old Style;Haettenschweiler;Harrington;Impact;Informal Roman;Lucida Bright;Lucida Fax;Magneto;Malgun Gothic;Matura MT Script Capitals;MingLiU-ExtB;MS Reference Sans Serif;Niagara Solid;Palace Script MT;Papyrus;Perpetua;Playbill;Rockwell;Segoe Print;Showcard Gothic;SimHei;Snap ITC;Vladimir Script;Wide Latin;仿宋;华文中宋;华文仿宋;华文宋体;华文彩云;华文新魏;华文楷体;华文琥珀;华文细黑;华文行楷;华文隶书;宋体;幼圆;微软雅黑;新宋体;方正姚体;方正舒体;楷体;隶书;黑体'),
                vY['push']('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'),
                vY['push']('zh-CN'),
                vY['push'](24),
                vL['o'] && ([1067], 1707 ,'undefined'),
                vY['push'](new Date()['getTimezoneOffset']()),
                vY['push'](null),
                vY['push']('PDF Viewer::Portable Document Format::application/pdf~pdf,text/pdf~pdf$Chrome PDF Viewer::Portable Document Format::application/pdf~pdf,text/pdf~pdf$Chromium PDF Viewer::Portable Document Format::application/pdf~pdf,text/pdf~pdf$Microsoft Edge PDF Viewer::Portable Document Format::application/pdf~pdf,text/pdf~pdf$WebKit built-in PDF::Portable Document Format::application/pdf~pdf,text/pdf~pdf;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;');
            
            return vy = [],
            vL['g'] ? (vy['push'](vL['g'](vD['join']('###'))),
            vy['push'](vL['g'](vY['join']('###')))) : (vy['push'](fY(vD['join']('###'))),
            vy['push'](fY(vY['join']('###')))),
            vy;
        }
        ;
    }

    var fh = {
        'v': 'v1.1'
    }
      , fx = null;
    fx && (fh['icp'] = fx),
    fx = null,
    fh['h'] = 'dun.163.com';
    var v0 = new window['Date']()['getTime']() + 900000
    fh['u'] = fu(3) + v0 + fu(3);

    var v2 = new fD({
        'b': !0x1,
        'a': !0x1
    })['get']();
    fh['fp'] = v2['join'](',')
    //////////////////
        var v3 = fx = fq(fh);
        var fh = fi='14731255234d414cF91356d684E4E8F5F56c8f1bc'
        v2 = v3;
        var v4 = f2(f7(v3))
          , v5 = f7(v2 + v4)
          , v6 = f7(fh);
        null == v5 && (v5 = []),
        v4 = [];
        for (var v7 = 0; v7 < 4; v7++) {
            var v8 = Math['random']() * 256;
            v8 = Math['floor'](v8),
            v4[v7] = fL(v8);
        }
        if (v6 = f1(v6),
        v6 = ff(v6, f1(v4)),
        v7 = v6 = f1(v6),
        v8 = v5,
        null == v8 || void 0x0 == v8 || v8['length'] == 0)
            var v9 = f4(64);
        else {
            var vf = v8['length']
              , vv = vf % 64 <= 64 - 4 ? 64 - vf % 64 - 4 : 64 * 2 - vf % 64 - 4;
            v5 = [],
            f5(v8, 0, v5, 0, vf);
            for (var vA = 0; vA < vv; vA++)
                v5[vf + vA] = 0;
            var vL = f6(vf);
            f5(vL, 0, v5, vf + vv, 4),
            v9 = v5;
        }
        vf = v9;
        v9 = [];
        for (var vD = 0, vY = vf['length'] / 64, vy = 0; vy < vY; vy++) {
            v9[vy] = [];
            for (var vV = 0; vV < 64; vV++)
                v9[vy][vV] = vf[vD++];
        }
        vD = [],
        f5(v4, 0, vD, 0, 4);
        for (var vB = v9['length'], vJ = 0; vJ < vB; vJ++) {
            var vX = v9[vJ];
            if (null == vX)
                var vP = null;
            else {
                var vs = fL(37);
                vY = [];
                for (var vr = vX['length'], vM = 0; vM < vr; vM++)
                    vY['push'](fv(vX[vM], vs));
                vP = vY;
            }
            if (vY = vP,
            null == vY)
                var vu = null;
            else {
                var vS = fL(35);
                vy = [];
                for (var vq = vY['length'], vG = 0; vG < vq; vG++)
                    vy['push'](fv(vY[vG], vS--));
                vu = vy;
            }
            if (vY = vu,
            null == vY)
                var ve = null;
            else {
                var vK = fL(-44);
                vy = [];
                for (var vF = vY['length'], vU = 0; vU < vF; vU++)
                    vy['push'](fA(vY[vU], vK++));
                ve = vy;
            }
            var vc = ff(ve, v6);
            if (vY = vc,
            vy = v7,
            null == vY)
                var vR = null;
            else {
                if (null == vy)
                    vR = vY;
                else {
                    vV = [];
                    for (var vj = vy['length'], vn = 0, vN = vY['length']; vn < vN; vn++)
                        vV[vn] = fL(vY[vn] + vy[vn % vj]);
                    vR = vV;
                }
            }
            vc = ff(vR, v7);
            var vQ = f0(vc);
            vQ = f0(vQ),
            f5(vQ, 0, vD, vJ * 64 + 4, 64),
            v7 = vQ;
        }
        if (null == vD || void 0x0 == vD)
            var vl = null;
        else {
            if (vD['length'] == 0)
                vl = '';
            else {
                var vt = 3;

                vB = [];
                for (var vm = 0; vm < vD['length']; ) {
                    if (!(vm + vt <= vD['length'])) {
                        vB['push'](f3(vD, vm, vD['length'] - vm));
                        break;
                    }
                    vB['push'](f3(vD, vm, vt)),
                    vm += vt;
                }
                vl = vB['join']('');

            }
        }
        fx = vl;

    ///////////////////////////////////

    fx = fx + ':' + v0

    return fx;
}

console.log(fR())
// console.log(window.gdxidpyhxde)