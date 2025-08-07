window=global;




// var Z = X['sample'](this['traceData'], q)
/////z 为token
// var z = this['$store']['state']['token']
////this['$jigsaw']['style']['left'] '129.5px'
// var H = R(j(z, parseInt(this['$jigsaw']['style']['left'], 0xa) / this['width'] * 0x64 + ''))


function get_data(token,distance,trace){

    function j(fR, fj) {
        function fG(U) {
            function V(U, R, j) {

                    for (var N = 0x0, Q = []; N < U['length']; ) {
                        if (!(N + 0x3 <= U['length'])) {
                            var m = U['slice'](N);
                            Q['push'](Y(m, R, j));
                            break;
                        }
                        var k = U['slice'](N, N + 0x3);
                        Q['push'](Y(k, R, j)),
                        N += 0x3;
                    }
                    return Q['join']('');
                
            }

            function Y(U, R, j) {
                var N = void 0x0
                  , Q = void 0x0
                  , m = void 0x0
                  , k = [];
                switch (U['length']) {
                case 0x1:
                    N = U[0x0],
                    Q = m = 0x0,
                    k['push'](R[N >>> 0x2 & 0x3f], R[(N << 0x4 & 0x30) + (Q >>> 0x4 & 0xf)], j, j);
                    break;
                case 0x2:
                    N = U[0x0],
                    Q = U[0x1],
                    m = 0x0,
                    k['push'](R[N >>> 0x2 & 0x3f], R[(N << 0x4 & 0x30) + (Q >>> 0x4 & 0xf)], R[(Q << 0x2 & 0x3c) + (m >>> 0x6 & 0x3)], j);
                    break;
                case 0x3:
                    N = U[0x0],
                    Q = U[0x1],
                    m = U[0x2],
                    k['push'](R[N >>> 0x2 & 0x3f], R[(N << 0x4 & 0x30) + (Q >>> 0x4 & 0xf)], R[(Q << 0x2 & 0x3c) + (m >>> 0x6 & 0x3)], R[0x3f & m]);
                    break;
                default:
                    return '';
                }
                return k['join']('');
            }


            var R = ['i', '/', 'x', '1', 'X', 'g', 'U', '0', 'z', '7', 'k', '8', 'N', '+', 'l', 'C', 'p', 'O', 'n', 'P', 'r', 'v', '6', '\x5c', 'q', 'u', '2', 'G', 'j', '9', 'H', 'R', 'c', 'w', 'T', 'Y', 'Z', '4', 'b', 'f', 'S', 'J', 'B', 'h', 'a', 'W', 's', 't', 'A', 'e', 'o', 'M', 'I', 'E', 'Q', '5', 'm', 'D', 'd', 'V', 'F', 'L', 'K', 'y']
              , j = '3';
            return V(U, R, j);
        }
        function fs(b) {
            function B(b) {
                return b < -0x80 ? B(0x100 + b) : b > 0x7f ? B(b - 0x100) : b;
            }

            function q(b) {
                b = '' + b;
                for (var C = [], T = 0x0, I = 0x0, O = b['length'] / 0x2; T < O; T++) {
                    var Z = parseInt(b['charAt'](I++), 0x10) << 0x4
                      , z = parseInt(b['charAt'](I++), 0x10);
                    C[T] = B(Z + z);
                }
                return C;
            }


            b = window['encodeURIComponent'](b);
            for (var C = [], w = 0x0, E = b['length']; w < E; w++)
                '%' === b['charAt'](w) ? w + 0x2 < E && C['push'](q('' + b['charAt'](++w) + b['charAt'](++w))[0x0]) : C['push'](B(b['charCodeAt'](w)));
            return C;
        }

        function fu() {
            function B(b) {
                return b < -0x80 ? B(0x100 + b) : b > 0x7f ? B(b - 0x100) : b;
            }
            function P(b, C) {
                return B(B(b) ^ B(C));
            }
            for (var b = arguments['length'] > 0x0 && void 0x0 !== arguments[0x0] ? arguments[0x0] : [], C = arguments['length'] > 0x1 && void 0x0 !== arguments[0x1] ? arguments[0x1] : [], w = [], E = C['length'], T = 0x0, I = b['length']; T < I; T++)
                w[T] = P(b[T], C[T % E]);
            return w;
        }
        var fn = fs(fj)
          , fN = fs(fR);
        return fG(fu(fn, fN));
    }
    function R(fR) {
        function fs(b) {
            function B(b) {
                return b < -0x80 ? B(0x100 + b) : b > 0x7f ? B(b - 0x100) : b;
            }

            function q(b) {
                
                var b = '' + b;
                for (var C = [], T = 0x0, I = 0x0, O = b['length'] / 0x2; T < O; T++) {
                    var Z = parseInt(b['charAt'](I++), 0x10) << 0x4
                      , z = parseInt(b['charAt'](I++), 0x10);
                    C[T] = B(Z + z);
                }
                return C;
            }
            b = window['encodeURIComponent'](b);
            for (var C = [], w = 0, E = b['length']; w < E; w++)
                '%' === b['charAt'](w) ? w + 0x2 < E && C['push'](q('' + b['charAt'](++w) + b['charAt'](++w))[0]) : C['push'](B(b['charCodeAt'](w)));
            return C;
            } 
        function f7() {
            function Z() {
                
                function B(b) {
                    return b < -0x80 ? B(0x100 + b) : b > 0x7f ? B(b - 0x100) : b;
                }
    
                for (var fR = [], fj = 0; fj < 4; fj++) 
                    fR[fj] = B(Math.floor(256 * Math.random()));
                return fR;
              }
    
            function K(fR) {
    
                function fB(b) {
                    function V(b, C) {
                        for (var w = [], E = 0; E < b; E++)
                            w['push'](C);
                        return w;
                    }
    
                    return V(b, 0);
                }
    
    
            var fj = [];
            if (!fR.length) return fB(64);
            if (fR.length >= 64) return fR.splice(0, 64);
            for (var fn = 0; fn < 64; fn++) fj[fn] = fR[fn % fR.length];
            return fj;
            }
    
            function fu() {
                function P(b, C) {
                    function B(b) {
                        return b < -0x80 ? B(0x100 + b) : b > 0x7f ? B(b - 0x100) : b;
                    }
                    return B(B(b) ^ B(C));
                }
                for (var b = arguments['length'] > 0x0 && void 0x0 !== arguments[0x0] ? arguments[0x0] : [], C = arguments['length'] > 0x1 && void 0x0 !== arguments[0x1] ? arguments[0x1] : [], w = [], E = C['length'], T = 0x0, I = b['length']; T < I; T++)
                    w[T] = P(b[T], C[T % E]);
                return w;
            }
            var fU='fd6a43ae25f74398b61c03c83be37449';
            var fR = fs(fU)
              , fj = Z();
            return fR = K(fR),
            fR = fu(fR, K(fj)),
            fR = K(fR),
            [fR, fj];
        }
    
        function fv(fj, fn) {
            if (Array['isArray'](fj))
                return fj;
            if (Symbol['iterator']in Object(fj))
                return fR(fj, fn);
        }
    
        function fD(b) {
            function j(b) {
                function S(b) {
                    function B(b) {
                        return b < -0x80 ? B(0x100 + b) : b > 0x7f ? B(b - 0x100) : b;
                    }
                    var C = [];
                    return C[0x0] = B(b >>> 0x18 & 0xff),
                    C[0x1] = B(b >>> 0x10 & 0xff),
                    C[0x2] = B(b >>> 0x8 & 0xff),
                    C[0x3] = B(0xff & b),
                    C;
                }
                function R(b) {
                    function F(b) {
                        var C = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e', 'f'];
                        return '' + C[b >>> 0x4 & 0xf] + C[0xf & b];
                    }
                    return b['map'](function(C) {
                        return F(C);
                    })['join']('');
                }
                return R(S(b));
            }
            for (var C = 
                [0x0, 0x77073096, 0xee0e612c, 0x990951ba, 0x76dc419, 0x706af48f, 0xe963a535, 0x9e6495a3, 0xedb8832, 0x79dcb8a4, 0xe0d5e91e, 0x97d2d988, 0x9b64c2b, 0x7eb17cbd, 0xe7b82d07, 0x90bf1d91, 0x1db71064, 0x6ab020f2, 0xf3b97148, 0x84be41de, 0x1adad47d, 0x6ddde4eb, 0xf4d4b551, 0x83d385c7, 0x136c9856, 0x646ba8c0, 0xfd62f97a, 0x8a65c9ec, 0x14015c4f, 0x63066cd9, 0xfa0f3d63, 0x8d080df5, 0x3b6e20c8, 0x4c69105e, 0xd56041e4, 0xa2677172, 0x3c03e4d1, 0x4b04d447, 0xd20d85fd, 0xa50ab56b, 0x35b5a8fa, 0x42b2986c, 0xdbbbc9d6, 0xacbcf940, 0x32d86ce3, 0x45df5c75, 0xdcd60dcf, 0xabd13d59, 0x26d930ac, 0x51de003a, 0xc8d75180, 0xbfd06116, 0x21b4f4b5, 0x56b3c423, 0xcfba9599, 0xb8bda50f, 0x2802b89e, 0x5f058808, 0xc60cd9b2, 0xb10be924, 0x2f6f7c87, 0x58684c11, 0xc1611dab, 0xb6662d3d, 0x76dc4190, 0x1db7106, 0x98d220bc, 0xefd5102a, 0x71b18589, 0x6b6b51f, 0x9fbfe4a5, 0xe8b8d433, 0x7807c9a2, 0xf00f934, 0x9609a88e, 0xe10e9818, 0x7f6a0dbb, 0x86d3d2d, 0x91646c97, 0xe6635c01, 0x6b6b51f4, 0x1c6c6162, 0x856530d8, 0xf262004e, 0x6c0695ed, 0x1b01a57b, 0x8208f4c1, 0xf50fc457, 0x65b0d9c6, 0x12b7e950, 0x8bbeb8ea, 0xfcb9887c, 0x62dd1ddf, 0x15da2d49, 0x8cd37cf3, 0xfbd44c65, 0x4db26158, 0x3ab551ce, 0xa3bc0074, 0xd4bb30e2, 0x4adfa541, 0x3dd895d7, 0xa4d1c46d, 0xd3d6f4fb, 0x4369e96a, 0x346ed9fc, 0xad678846, 0xda60b8d0, 0x44042d73, 0x33031de5, 0xaa0a4c5f, 0xdd0d7cc9, 0x5005713c, 0x270241aa, 0xbe0b1010, 0xc90c2086, 0x5768b525, 0x206f85b3, 0xb966d409, 0xce61e49f, 0x5edef90e, 0x29d9c998, 0xb0d09822, 0xc7d7a8b4, 0x59b33d17, 0x2eb40d81, 0xb7bd5c3b, 0xc0ba6cad, 0xedb88320, 0x9abfb3b6, 0x3b6e20c, 0x74b1d29a, 0xead54739, 0x9dd277af, 0x4db2615, 0x73dc1683, 0xe3630b12, 0x94643b84, 0xd6d6a3e, 0x7a6a5aa8, 0xe40ecf0b, 0x9309ff9d, 0xa00ae27, 0x7d079eb1, 0xf00f9344, 0x8708a3d2, 0x1e01f268, 0x6906c2fe, 0xf762575d, 0x806567cb, 0x196c3671, 0x6e6b06e7, 0xfed41b76, 0x89d32be0, 0x10da7a5a, 0x67dd4acc, 0xf9b9df6f, 0x8ebeeff9, 0x17b7be43, 0x60b08ed5, 0xd6d6a3e8, 0xa1d1937e, 0x38d8c2c4, 0x4fdff252, 0xd1bb67f1, 0xa6bc5767, 0x3fb506dd, 0x48b2364b, 0xd80d2bda, 0xaf0a1b4c, 0x36034af6, 0x41047a60, 0xdf60efc3, 0xa867df55, 0x316e8eef, 0x4669be79, 0xcb61b38c, 0xbc66831a, 0x256fd2a0, 0x5268e236, 0xcc0c7795, 0xbb0b4703, 0x220216b9, 0x5505262f, 0xc5ba3bbe, 0xb2bd0b28, 0x2bb45a92, 0x5cb36a04, 0xc2d7ffa7, 0xb5d0cf31, 0x2cd99e8b, 0x5bdeae1d, 0x9b64c2b0, 0xec63f226, 0x756aa39c, 0x26d930a, 0x9c0906a9, 0xeb0e363f, 0x72076785, 0x5005713, 0x95bf4a82, 0xe2b87a14, 0x7bb12bae, 0xcb61b38, 0x92d28e9b, 0xe5d5be0d, 0x7cdcefb7, 0xbdbdf21, 0x86d3d2d4, 0xf1d4e242, 0x68ddb3f8, 0x1fda836e, 0x81be16cd, 0xf6b9265b, 0x6fb077e1, 0x18b74777, 0x88085ae6, 0xff0f6a70, 0x66063bca, 0x11010b5c, 0x8f659eff, 0xf862ae69, 0x616bffd3, 0x166ccf45, 0xa00ae278, 0xd70dd2ee, 0x4e048354, 0x3903b3c2, 0xa7672661, 0xd06016f7, 0x4969474d, 0x3e6e77db, 0xaed16a4a, 0xd9d65adc, 0x40df0b66, 0x37d83bf0, 0xa9bcae53, 0xdebb9ec5, 0x47b2cf7f, 0x30b5ffe9, 0xbdbdf21c, 0xcabac28a, 0x53b39330, 0x24b4a3a6, 0xbad03605, 0xcdd70693, 0x54de5729, 0x23d967bf, 0xb3667a2e, 0xc4614ab8, 0x5d681b02, 0x2a6f2b94, 0xb40bbe37, 0xc30c8ea1, 0x5a05df1b, 0x2d02ef8d], 
                w = 0xffffffff, E = 0x0, T = b['length']; E < T; E++)
                w = w >>> 0x8 ^ C[0xff & (w ^ b[E])];
            return j(0xffffffff ^ w);
        }
        function F(fR) {
            function fL(b, C, w, E, T) {
                for (var I = 0x0, O = b['length']; I < T; I++)
                    C + I < O && (w[E + I] = b[C + I]);
                return w;
            }
    
            function fV(b) {
                function B(b) {
                    return b < -0x80 ? B(0x100 + b) : b > 0x7f ? B(b - 0x100) : b;
                }
                var C = [];
                return C[0x0] = B(b >>> 0x18 & 0xff),
                C[0x1] = B(b >>> 0x10 & 0xff),
                C[0x2] = B(b >>> 0x8 & 0xff),
                C[0x3] = B(0xff & b),
                C;
            }
            if (!fR['length'])
                {return [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];}
            var fj = []
              , fn = fR['length']
              , fN = fn % 0x40 <= 0x3c ? 0x40 - fn % 0x40 - 0x4 : 0x80 - fn % 0x40 - 0x4;
            fL(fR, 0x0, fj, 0x0, fn);
            for (var fQ = 0x0; fQ < fN; fQ++)
                fj[fn + fQ] = 0x0;
            return fL(fV(fn), 0x0, fj, fn + fN, 0x4),
            fj;
        }
        function G(fR) {
    
            if (Array['isArray'](fR)) {
                for (var fj = 0x0, fn = Array(fR['length']); fj < fR['length']; fj++)
                    fn[fj] = fR[fj];
                return fn;
            }
            return Array['from'](fR);
        }
    
        function Q(fR) {
            if (fR['length'] % 0x40 !== 0x0)
                return [];
            for (var fj = [], fn = fR['length'] / 0x40, fN = 0x0, fQ = 0x0; fN < fn; fN++) {
                fj[fN] = [];
                for (var fl = 0x0; fl < 0x40; fl++)
                    fj[fN][fl] = fR[fQ++];
            }
            return fj;
        }
    
        function P(b, C) {
            return B(B(b) ^ B(C));
        }
        function B(b) {
            return b < -0x80 ? B(0x100 + b) : b > 0x7f ? B(b - 0x100) : b;
        }
        function fu() {
            for (var b = arguments['length'] > 0x0 && void 0x0 !== arguments[0x0] ? arguments[0x0] : [], C = arguments['length'] > 0x1 && void 0x0 !== arguments[0x1] ? arguments[0x1] : [], w = [], E = C['length'], T = 0x0, I = b['length']; T < I; T++)
                w[T] = P(b[T], C[T % E]);
            return w;
        }
    
        function f6(fR) {
            function fM(b, C) {
                return B(B(b) ^ B(C));
            }
            function fJ(b, C) {
                return B(b + C);
            }
            function B(b) {
                return b < -0x80 ? B(0x100 + b) : b > 0x7f ? B(b - 0x100) : b;
            }
            function f5(fR) {
                var fj = arguments['length'] > 0x1 && void 0x0 !== arguments[0x1] ? arguments[0x1] : 0x0;
                return fj + 0x100 >= 0x0 ? fR : [];
            }
            function f0(fR, fj) {
                if (!fR['length'])
                    return [];
                fj = B(fj);
                for (var fn = [], fN = 0x0, fQ = fR['length']; fN < fQ; fN++)
                    fn['push'](fM(fR[fN], fj++));
                return fn;
            }
            function H(fR, fj) {
                if (!fR['length'])
                    return [];
                fj = B(fj);
                for (var fn = [], fN = 0x0, fQ = fR['length']; fN < fQ; fN++)
                    fn['push'](fM(fR[fN], fj));
                return fn;
            }
            function f1(fR, fj) {
                if (!fR['length'])
                    return [];
                fj = B(fj);
                for (var fn = [], fN = 0x0, fQ = fR['length']; fN < fQ; fN++)
                    fn['push'](fM(fR[fN], fj--));
                return fn;
            }
            function f2(fR, fj) {
    
                if (!fR['length'])
                    return [];
                fj = B(fj);
                for (var fn = [], fN = 0x0, fQ = fR['length']; fN < fQ; fN++)
                    fn['push'](fJ(fR[fN], fj));
                return fn;
            }
            function f4(fR, fj) {
    
    
                if (!fR['length'])
                    return [];
                fj = B(fj);
                for (var fn = [], fN = 0x0, fQ = fR['length']; fN < fQ; fN++)
                    fn['push'](fJ(fR[fN], fj--));
                return fn;
            }
            function f3(fR, fj) {
                if (!fR['length'])
                    return [];
                fj = B(fj);
                for (var fn = [], fN = 0x0, fQ = fR['length']; fN < fQ; fN++)
                    fn['push'](fJ(fR[fN], fj++));
                return fn;
            }
            function fY(b) {
                function B(b) {
                    return b < -0x80 ? B(0x100 + b) : b > 0x7f ? B(b - 0x100) : b;
                }
    
                var b = '' + b;
                var E = parseInt(b['charAt'](0x0), 0x10) << 0x4
                  , T = parseInt(b['charAt'](0x1), 0x10);
                return B(E + T);
            }
            var fc="037606da0296055c"
            for (var fj = [f5, H, f2, f0, f3, f1, f4], fn = fc, fN = 0x0, fQ = fn['length']; fN < fQ; ) {
                var fl = fn['substring'](fN, fN + 0x4)
                  , ft = fY(fl['substring'](0x0, 0x2))
                  , fm = fY(fl['substring'](0x2, 0x4));
                fR = fj[ft](fR, fm),
                fN += 0x4;
            }
            return fR;
        }
    
        function J(b, C) {
            return B(b + C);
        }
    
        function fX() {
            for (var b = arguments['length'] > 0x0 && void 0x0 !== arguments[0x0] ? arguments[0x0] : [], C = arguments['length'] > 0x1 && void 0x0 !== arguments[0x1] ? arguments[0x1] : [], w = [], E = C['length'], T = 0x0, I = b['length']; T < I; T++)
                w[T] = J(b[T], C[T % E]);
            return w;
        }
    
    
        function W(fR) {
            function fy(b) {
                
                var b = '' + b;
                for (var C = [], T = 0x0, I = 0x0, O = b['length'] / 0x2; T < O; T++) {
                    var Z = parseInt(b['charAt'](I++), 0x10) << 0x4
                      , z = parseInt(b['charAt'](I++), 0x10);
                    C[T] = B(Z + z);
                }
                return C;
            }
            var fF="a7be3f3933fa8c5fcf86c4b6908b569ba1e26c1a6d7cfbf60ae4b00e074a194dac4b73e7f898541159a39d08183b76eedee3ed341e6685d2357440158394b1ff03a9004cbbb5ca7dcb7f41489a16e03dcc9c71eb3c9796685b1d01b4d56193a6e1f1a2470445c191ae49c5d82765dc82c350f263387a24a502fcbf442e2dddaad0e936d9ea22b89275307b42518fbc3a626ba806d4ecd6d725f50cc8c72fefa4551ccd6fc9b2b7ab954f815c7264c6e51f4eaf99885a79892b1b60a0b3526e57ba5d178d370958847eb9fd28f9ce0bc023f4148a2adfe632126769057043d3bd8eda0df7872629f3809ef05310e83113216afe202c460fc23e789f77d1addb5e";
            var fj = fy(fF)
              , fn = function(ft) {
                return fj[0x10 * (ft >>> 0x4 & 0xf) + (0xf & ft)];
            };
            if (!fR['length'])
                return [];
            for (var fN = [], fQ = 0x0, fl = fR['length']; fQ < fl; fQ++)
                fN[fQ] = fn(fR[fQ]);
            return fN;
        }
    
    
    function fL(b, C, w, E, T) {
        for (var I = 0x0, O = b['length']; I < T; I++)
            C + I < O && (w[E + I] = b[C + I]);
        return w;
    }
    
    
    function fe(U, R, j) {
        function V(U, R, j) {
            function Y(U, R, j) {
                var N = void 0x0
                  , Q = void 0x0
                  , m = void 0x0
                  , k = [];
                switch (U['length']) {
                case 0x1:
                    N = U[0x0],
                    Q = m = 0x0,
                    k['push'](R[N >>> 0x2 & 0x3f], R[(N << 0x4 & 0x30) + (Q >>> 0x4 & 0xf)], j, j);
                    break;
                case 0x2:
                    N = U[0x0],
                    Q = U[0x1],
                    m = 0x0,
                    k['push'](R[N >>> 0x2 & 0x3f], R[(N << 0x4 & 0x30) + (Q >>> 0x4 & 0xf)], R[(Q << 0x2 & 0x3c) + (m >>> 0x6 & 0x3)], j);
                    break;
                case 0x3:
                    N = U[0x0],
                    Q = U[0x1],
                    m = U[0x2],
                    k['push'](R[N >>> 0x2 & 0x3f], R[(N << 0x4 & 0x30) + (Q >>> 0x4 & 0xf)], R[(Q << 0x2 & 0x3c) + (m >>> 0x6 & 0x3)], R[0x3f & m]);
                    break;
                default:
                    return '';
                }
                return k['join']('');
            }
            if (!U || 0x0 === U['length'])
                return '';
    
            for (var N = 0x0, Q = []; N < U['length']; ) {
                if (!(N + 0x3 <= U['length'])) {
                    var m = U['slice'](N);
                    Q['push'](Y(m, R, j));
                    break;
                }
                var k = U['slice'](N, N + 0x3);
                Q['push'](Y(k, R, j)),
                N += 0x3;
            }
            return Q['join']('');
            
        }
    
        var N = void 0x0 !== R && null !== R ? R : 'MB.CfHUzEeJpsuGkgNwhqiSaI4Fd9L6jYKZAxn1/Vml0c5rbXRP+8tD3QTO2vWyo'
          , Q = void 0x0 !== j && null !== j ? j : '7';
        return V(U, N['split'](''), Q);
    }
    //////////////////////    
    for (var fj = fs(fR), fn = f7(), fN = fv(fn, 2), fQ = fN[0], fl = fN[1], ft = fs(fD(fj)), fm = F([].concat(G(fj), G(ft))), fk = Q(fm), fW = []['concat'](G(fl)), fb = fQ, fC = 0, fw = fk.length; fC < fw; fC++) {
        var fE = fu(f6(fk[fC]), fQ);
        var fT = fX(fE, fb);
        fE = fu(fT, fb);
        fb = W(W(fE));
        fL(fb, 0, fW, 64 * fC + 4, 64);
    }
    return fe(fW);
    }

    function sample(J, X) {
        var P = J['length'];
        if (P <= X)
            return J;
        for (var s = [], M = 0x0, S = 0x0; S < P; S++)
            S >= M * (P - 0x1) / (X - 0x1) && (s['push'](J[S]),
            M += 0x1);
        return s;
    }

    function unique2DArray(X) {

        var P = arguments['length'] > 0x1 && void 0x0 !== arguments[0x1] ? arguments[0x1] : 0x0;
        if (!Array['isArray'](X))
            return X;
        for (var s = {}, M = [], S = 0x0, q = X['length']; S < q; S++) {
            var G = X[S][P];
            null === G || void 0x0 === G || s[G] || (s[G] = !0x0,
            M['push'](X[S]));
        }
        return M;
    }

    function P() {
        
        function P(F, U) {

            for (var R = [], j = [], N = 0x0; N < F['length'] - 0x1; N++)
                R['push'](F[N + 0x1] - F[N]),
                j['push'](U[N + 0x1] - U[N]);
            for (var Q = [], m = 0x0; m < j['length']; m++)
                Q['push'](j[m] / R[m]);
            return Q;
        }
        function M() {
            var F = arguments['length'] > 0x0 && void 0x0 !== arguments[0x0] ? arguments[0x0] : []
              , U = []
              , R = []
              , j = [];
            if (!Array['isArray'](F) || F['length'] <= 0x2)
                return [U, R, j];
            for (var N = 0x0; N < F['length']; N++) {
                var Q = F[N];
                U['push'](Q[0x0]),
                R['push'](Q[0x1]),
                j['push'](Q[0x2]);
            }
            return [U, R, j];
        }

        function S(F, U, R) {


            for (var j = P(R, F), N = P(R, U), Q = [], m = 0x0; m < F['length']; m++) {
                var k = Math['sqrt'](Math['pow'](F[m], 0x2) + Math['pow'](U[m], 0x2));
                Q['push'](k);
            }
            var W = P(R, Q);
            return [j, N, W];
        }

        function K(U, R) {
            function F(U, R) {
                var rA = v
                  , j = []
                  , N = !0x0
                  , Q = !0x1
                  , m = void 0x0;
                try {
                    for (var k, W = U[Symbol[rA(0x6a6)]](); !(N = (k = W[rA(0x5ab)]())[rA(0x400)]) && (j[rA(0x375)](k[rA(0x103)]),
                    !R || j[rA(0x418)] !== R); N = !0x0)
                        ;
                } catch (b) {
                    Q = !0x0,
                    m = b;
                } finally {
                    try {
                        !N && W[rA(0x3b7)] && W[rA(0x3b7)]();
                    } finally {
                        if (Q)
                            throw m;
                    }
                }
                return j;
            }
            if (Array['isArray'](U))
                return U;
            if (Symbol['iterator']in Object(U))
                return F(U, R);
        }

        function q(F, U, R, j) {

            
            var N = j['slice'](0x0, -0x1)
              , Q = P(N, F)
              , m = P(N, U)
              , k = P(N, R);
            return [Q, m, k];
        }


        function Y(F) {
            for (var U = [], R = F['length'], j = 0x0; j < R; j++)
                U['indexOf'](F[j]) === -0x1 && U['push'](F[j]);
            return U;
        }

        function J(F) {
            return parseFloat(F['toFixed'](0x4));
        }

        function V(F) {
            for (var U = 0x0, R = F['length'], j = 0x0; j < R; j++)
                U += F[j];
            return U / R;
        }
        
        function B(F) {

            for (var U = V(F), R = F['length'], j = [], N = 0x0; N < R; N++) {
                var Q = F[N] - U;
                j['push'](Math['pow'](Q, 0x2));
            }
            for (var m = 0x0, k = 0x0; k < j['length']; k++)
                j[k] && (m += j[k]);
            return Math['sqrt'](m / R);
        }

        function D(F) {
            if (Array['isArray'](F)) {
                for (var U = 0x0, R = Array(F['length']); U < F['length']; U++)
                    R[U] = F[U];
                return R;
            }
            return Array['from'](F);
        }

        function X(F, U) {
            var R = F['sort'](function(m, k) {
                return m - k;
            });
            if (U <= 0x0)
                return R[0x0];
            if (U >= 0x64)
                return R[R['length'] - 0x1];
            var j = Math['floor']((R['length'] - 0x1) * (U / 0x64))
              , N = R[j]
              , Q = R[j + 0x1];
            return N + (Q - N) * ((R['length'] - 0x1) * (U / 0x64) - j);
        }



        var f0 = arguments['length'] > 0x0 && void 0x0 !== arguments[0x0] ? arguments[0x0] : [];
        if (!Array['isArray'](f0) || f0['length'] <= 0x2)
            return [];
        var f1 = M(f0)
          , f2 = K(f1, 0x3)
          , f3 = f2[0x0]
          , f4 = f2[0x1]
          , f5 = f2[0x2]
          , f6 = S(f3, f4, f5)
          , f7 = K(f6, 0x3)
          , f8 = f7[0x0]
          , f9 = f7[0x1]
          , ff = f7[0x2]
          , fv = q(f8, f9, ff, f5)
          , fA = K(fv, 0x3)
          , fL = fA[0x0]
          , fD = fA[0x1]
          , fY = fA[0x2]
          , fy = Y(f3)['length']
          , fV = Y(f4)['length']
          , fB = J(V(f4))
          , fJ = J(B(f4))
          , fX = f3['length']
          , fP = J(Math['min']['apply'](Math, D(f8)))
          , fs = J(Math['max']['apply'](Math, D(f8)))
          , fr = J(V(f8))
          , fM = J(B(f8))
          , fu = Y(f8)['length']
          , fS = J(X(f8, 0x19))
          , fq = J(X(f8, 0x4b))
          , fG = J(Math['min']['apply'](Math, D(f9)))
          , fe = J(Math['max']['apply'](Math, D(f9)))
          , fK = J(V(f9))
          , fF = J(B(f9))
          , fU = Y(f9)['length']
          , fc = J(X(f9, 0x19))
          , fR = J(X(f9, 0x4b))
          , fj = J(Math['min']['apply'](Math, D(ff)))
          , fn = J(Math['max']['apply'](Math, D(ff)))
          , fN = J(V(ff))
          , fQ = J(B(ff))
          , fl = Y(ff)['length']
          , ft = J(X(ff, 0x19))
          , fm = J(X(ff, 0x4b))
          , fk = J(Math['min']['apply'](Math, D(fL)))
          , fW = J(Math['max']['apply'](Math, D(fL)))
          , fb = J(V(fL))
          , fC = J(B(fL))
          , fw = Y(fL)['length']
          , fE = J(X(fL, 0x19))
          , fT = J(X(fL, 0x4b))
          , fI = J(Math['min']['apply'](Math, D(fD)))
          , fO = J(Math['max']['apply'](Math, D(fD)))
          , fo = J(V(fD))
          , fd = J(B(fD))
          , fp = Y(fD)['length']
          , fZ = J(X(fD, 0x19))
          , fg = J(X(fD, 0x4b))
          , fz = J(Math['min']['apply'](Math, D(fY)))
          , fa = J(Math['max']['apply'](Math, D(fY)))
          , fH = J(V(fY))
          , fh = J(B(fY))
          , fx = Y(fY)['length']
          , v0 = J(X(fY, 0x19))
          , v1 = J(X(fY, 0x4b));
        return [fy, fV, fB, fJ, fX, fP, fs, fr, fM, fu, fS, fq, fG, fe, fK, fF, fU, fc, fR, fj, fn, fN, fQ, fl, ft, fm, fk, fW, fb, fC, fw, fE, fT, fI, fO, fo, fd, fp, fZ, fg, fz, fa, fH, fh, fx, v0, v1];
    }






    ////////////////////
    this['atomTraceData']=trace
    this['traceData']=[]
    for(i=0;i<this['atomTraceData'].length;i++)
        this['traceData'].push(j(token, this['atomTraceData'][i] + ''))
    

    var Z = sample(this['traceData'], 50)
    var f0 = P(unique2DArray(this['atomTraceData'], 0x2));

    var z=token;
    var H = R(j(z, parseInt(distance, 10) / 320 * 100 + ''))

    return JSON['stringify']({
        'd': R(Z['join'](':')),
        'm': '',
        'p': H,
        'f': R(j(z, f0['join'](','))),
        'ext': R(j(z, 1 + ',' + this['traceData']['length']))
    })

}



