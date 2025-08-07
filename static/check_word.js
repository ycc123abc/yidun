


window=global;


var xi=0;
var yi=0;
var distance = 100;
var ydistance = 40;



// var Z = X['sample'](this['traceData'], q)
/////z 为token
// var z = this['$store']['state']['token']
////this['$jigsaw']['style']['left'] '129.5px'
// var H = R(j(z, parseInt(this['$jigsaw']['style']['left'], 0xa) / this['width'] * 0x64 + ''))


function get_data(token,points,trace){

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



    
    ////////////////////
    


    var I=[]
    for(var i=0;i<trace.length;i++)
    {
        I.push(j(token, [trace[i][0], trace[i][1], trace[i][2]] + ''));

    }
    var T=[]
    for(var i=0;i<points.length;i++)
        {
            T.push(j(token, [points[i][0], points[i][1], points[i][2]] + ''));
        }

    return JSON['stringify']({
        'd': '',
        'm': R(sample(I, 50)['join'](':')),
        'p': R(T['join'](':')),
        'ext': R(j(token, 3 + ',' + I['length']))
    })


}



// token="b891de100157408dbf65f7473a33aa60"
// points=[[63, 93, 332], [137, 106, 483], [257, 121, 527]]
// trace=[[0, 100, 245], [3, 99, 246], [7, 98, 248], [10, 97, 250], [14, 95, 251], [17, 94, 253], [20, 93, 254], [24, 92, 257], [27, 91, 258], [30, 90, 259], [34, 89, 261], [37, 88, 264], [41, 86, 267], [44, 85, 269], [47, 84, 271], [51, 83, 272], [54, 82, 274], [57, 81, 276], [61, 80, 279], [64, 78, 281], [68, 77, 283], [71, 76, 286], [74, 75, 288], [78, 74, 291], [81, 73, 292], [84, 72, 294], [88, 71, 297], [91, 69, 300], [95, 68, 303], [98, 67, 304], [101, 66, 305], [105, 65, 307], [108, 64, 308], [111, 63, 309], [115, 61, 312], [118, 60, 313], [122, 59, 315], [125, 58, 317], [128, 57, 320], [132, 56, 322], [135, 55, 324], [138, 54, 327], [142, 52, 329], [145, 51, 331], [149, 50, 332], [152, 49, 335], [154, 50, 340], [156, 51, 342], [157, 52, 344], [159, 53, 345], [161, 54, 346], [163, 55, 348], [165, 56, 350], [166, 58, 353], [168, 59, 355], [170, 60, 356], [172, 61, 357], [174, 62, 359], [175, 63, 362], [177, 64, 365], [179, 65, 366], [181, 66, 368], [183, 67, 370], [184, 68, 372], [186, 69, 375], [188, 70, 376], [190, 71, 379], [192, 72, 381], [193, 74, 384], [195, 75, 386], [197, 76, 388], [199, 77, 391], [201, 78, 392], [202, 79, 395], [204, 80, 397], [206, 81, 398], [208, 82, 399], [210, 83, 400], [212, 84, 402], [213, 85, 405], [215, 86, 407], [217, 87, 409], [219, 88, 410], [221, 89, 412], [222, 91, 415], [224, 92, 417], [226, 93, 419], [228, 94, 420], [230, 95, 422], [231, 96, 423], [233, 97, 425], [235, 98, 426], [237, 99, 427], [239, 100, 430], [240, 101, 432], [242, 102, 433], [244, 103, 435], [246, 104, 437], [248, 105, 438], [249, 107, 439], [251, 108, 442], [253, 109, 443], [255, 110, 445], [257, 111, 447], [258, 112, 450], [260, 113, 451], [262, 114, 453], [255, 113, 458], [247, 113, 460], [240, 112, 461], [232, 112, 462], [225, 111, 465], [218, 111, 467], [210, 110, 470], [203, 110, 472], [196, 109, 475], [188, 109, 478], [181, 108, 480], [173, 108, 482], [166, 107, 485], [159, 106, 488], [151, 106, 491], [144, 105, 494], [136, 105, 495], [129, 104, 496], [122, 104, 497], [114, 103, 500], [107, 103, 503], [100, 102, 505], [92, 102, 508], [85, 101, 511], [77, 101, 512], [70, 100, 515]]
// console.log(get_data(token,points,trace))