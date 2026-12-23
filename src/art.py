import random
random.seed(5)
def qr(x,y,s,n=21,c='#cdd2d8',dots=False):
    q=s/n; o=''
    fin=lambda a,b: 0<=a<7 and 0<=b<7 and ((a in(0,6)) or (b in(0,6)) or (2<=a<=4 and 2<=b<=4))
    zone=lambda i,j:(i<8 and j<8) or (i>n-9 and j<8) or (i<8 and j>n-9)
    for i in range(n):
        for j in range(n):
            if fin(i,j) or fin(n-1-i,j) or fin(i,n-1-j) or (not zone(i,j) and random.random()>.5): o+=f'<rect x="{x+i*q:.2f}" y="{y+j*q:.2f}" width="{q*(.82 if dots else 1.02):.2f}" height="{q*(.82 if dots else 1.02):.2f}"/>'
    return f'<g fill="{c}">{o}</g>'
W='#d3d6da'
def t(s,x,y,z,w=400,c=W,ls=0,f='',a='start',extra=''): return f'<text x="{x}" y="{y}" font-size="{z}" font-weight="{w}" fill="{c}" letter-spacing="{ls}" text-anchor="{a}" {f and f"font-family=\'{f}\'"} {extra}>{s}</text>'
def fit(s,x,y,z,width,w=400,c=W): return f'<text x="{x}" y="{y}" font-size="{z}" font-weight="{w}" fill="{c}" textLength="{width}" lengthAdjust="spacingAndGlyphs">{s}</text>'
def recycle(cx,cy,r,c=W,sw=2.6):
    import math; o=''
    for k in range(3):
        o+=f'<g transform="rotate({k*120} {cx} {cy})"><path d="M{cx-r*.34} {cy-r*.36} L{cx-r*.02} {cy-r*.92} L{cx+r*.3} {cy-r*.92} L{cx+r*.62} {cy-r*.36} M{cx+r*.34} {cy-r*.3} L{cx+r*.64} {cy-r*.34} L{cx+r*.72} {cy-r*.68}" fill="none" stroke="{c}" stroke-width="{sw}" stroke-linejoin="round"/></g>'
    return o
def bin_(x,y,k,c=W,sw=1.7): # crossed-out bin, k = scale
    return f'<g transform="translate({x} {y}) scale({k})" fill="none" stroke="{c}" stroke-width="{sw/k}" stroke-linejoin="round"><path d="M-17 -20H17M-13 -20L-10 20H10L13 -20M-6 -20V-25H8V-20M-19 -20H-17M-11 -8H11"/><rect x="-9" y="-13" width="18" height="6"/><circle cx="9" cy="22" r="4.4"/><path d="M-34 -31L34 31M34 -31L-34 31" stroke-width="{sw*1.15/k}"/></g>'
def ce(x,y,h,c=W): # the CE mark from arcs
    r=h/2; s=h*.15; return f'<g fill="none" stroke="{c}" stroke-width="{s}"><path d="M{x+r} {y-r+s/2}A{r-s/2} {r-s/2} 0 0 0 {x+r} {y+r-s/2}"/><path d="M{x+r*2.75} {y-r+s/2}A{r-s/2} {r-s/2} 0 0 0 {x+r*2.75} {y+r-s/2}M{x+r*1.85} {y}H{x+r*2.6}"/></g>'
CN='Microsoft YaHei'
# ---- BM4Y, in the pixels of a straight-on photo: 118..482 x 78..562
b=''
b+='<g fill="'+W+'"><path d="M146 122H151.5V142H146ZM156.5 128.5H162V142H156.5ZM146 122H165C171 122 173 125 173 130V142H167.500V131C167.500 128 166.500 127 164 127H146ZM178 122H183.500V142H178Z"/></g>'
b+=fit('IS 16046(Part 2)/IEC 62133-2',293,131.5,13,170,500)
b+=f'<rect x="364" y="136" width="27" height="27" rx="3" fill="none" stroke="{W}" stroke-width="2"/><g fill="none" stroke="{W}" stroke-width="2.4"><circle cx="377.500" cy="143.500" r="4"/><circle cx="377.500" cy="155" r="4.6"/></g>'
b+=fit('R-41154873',341,176,12.5,82,600)+fit('www.bis.gov.in',334,190,13,90,500)
b+=fit('型号/型號/Model: BM4Y',146,176,10.2,106)+fit('锂离子聚合物电池组',146,188,10.2,84)+fit('1ICP5/65/86',240,188,10.2,54)+fit('二次鋰電池組/Rechargeable Li-ion Polymer Battery',146,199.5,10.2,204)
b+=f'<path d="M146 203.500H460" stroke="{W}" stroke-width="1"/>'
for i,(s,w) in enumerate([('充电限制电压/充電限制電壓/ Charging Voltage Limit: 4.45Vdc',250),('额定容量/額定電容量/ Rated Capacity: 4420mAh',200),('典型电容量/Typical Capacity: 4520mAh',164),('17.1/17.4Wh(min/typ)',94),('额定电压/標稱電壓/ Nominal Voltage: 3.87Vdc',190)]): b+=fit(s,146,215+i*10.8,9.8,w)
b+=recycle(424,254,31)+fit('Li-ion 00',386,299,16.5,74,700)
b+=ce(147,284,33)+f'<circle cx="215.500" cy="284" r="14" fill="none" stroke="{W}" stroke-width="2.6" stroke-dasharray="36 8" transform="rotate(20 215.500 284)"/>'+t('5',215.5,290.5,18,700,a='middle')
b+=f'<g fill="none" stroke="{W}" stroke-width="3.6"><path d="M249 268.500H237V299.500H249M237 284H247M254 301V268.500H265.500V301M254 283H265.500M284 268.500H271.500V299.500H284"/></g><path d="M271.500 268.500" />'
b+=f'<g fill="none" stroke="{W}" stroke-width="1.7"><rect x="293.500" y="269" width="25" height="22" rx="2"/><path d="M298 274l5 5m5 0l5-5m-15 13l5-5m5 0l5 5M306 270v7M306 290v-7M294.500 280h7M317.500 280h-7"/></g>'+fit('廢電池請回收',287,301,7.6,38)
b+=f'<g fill="none" stroke="{W}" stroke-width="1.7"><rect x="336" y="263" width="42" height="32"/><path d="M346 263V295"/><circle cx="361" cy="276" r="8"/><path d="M366 281l6 8M361 268v6h6"/></g>'+t('ICT',354,293,6,700)+t('M',338.5,275,6,700)
b+=f'<path d="M147 324L156.500 307.500L166 324Z" fill="none" stroke="{W}" stroke-width="1.7" stroke-linejoin="round"/>'+t('!',156.5,322,12,700,a='middle')
for i,(s,x,w) in enumerate([('请使用原厂指定充电器|浸水后禁止使用|禁止拆解、撞击、挤压或投入火',174,288),('中，若出现膨胀或变形，请勿继续使用 | 勿将电池置于高温區請使用原廠',170,292),('指定充電器 | 禁止拆解、刺破、擠壓、加熱或燃燒 | 詳情請參考說明書',146,270),('Please use Xiaomi-approved adapters only. |  Do not disassemble,',146,312),('punctures, crush, tear or burn the battery.',146,190)]): b+=fit(s,x,314+i*11,9.8,w)
b+=f'<path d="M146 364H460" stroke="{W}" stroke-width="1"/>'
b+=fit('制造商: 飞毛腿（福建）电子有限公司',146,375.5,9.6,152)+fit('执行标准: GB 31241-2014',341,375.5,9.6,119)+fit('Manufacturer: SCUD (Fujian) Electronics Co., Ltd.',146,387,9.8,216)+fit('中国制造 中國製造 Made in China',146,398,9.8,132)
b+=qr(184,411,35,21,dots=True)
for i,s in enumerate(['S/N:SCBM4Y••••','••••••••••••','Date:2021/01/15']): b+=t(s,225,420+i*12.3,11.2,400,ls=.9,f='Consolas')
b+=bin_(421,436,1.12)+f'<g fill="none" stroke="{W}" stroke-width="1.900"><circle cx="418" cy="489" r="10.500"/><path d="M408 486H428M408 492H428M414 479L422 499"/></g>'+fit('R39245',402,508,7.8,31)+fit('3.87Vdc 4420mAh',383,517,8.4,68)
# tape with ladder, and the orange tabs
lad=''.join(f'<rect x="121" y="{113+i*20.6}" width="12.500" height="17" fill="#0b0c0e" fill-opacity=".55"/>' for i in range(20))
tape=f'<path d="M119 92H147V512Q147 526 141 526H119Z" fill="#c9ced6" fill-opacity=".22"/><path d="M119 92H147V512Q147 526 141 526H119" fill="none" stroke="#e6ebf2" stroke-opacity=".5" stroke-width=".9"/>{lad}'
P='M481 92H452L398 160Q391 169 391 182V392Q391 402 387 410L380 424V520Q380 530 390 530H481Z'
dots=''.join(f'<circle cx="{404+i*7.4:.1f}" cy="{100+j*7.4:.1f}" r="1.700"/>' for i in range(11) for j in range(58) if 404+i*7.4 > 397+max(0,(168-(100+j*7.4)))*.8 and not(150<100+j*7.4<330 and False))
sq=''.join(f'<g transform="rotate(-24 {446} {y})"><rect x="{446-13}" y="{y-12}" width="26" height="24"/><path d="M{446-13} {y-4}h-6m32 0h6M{446+3} {y-12}v-5"/></g>' for y in(430,466,502))
O='#ffe9d6'
tab=f'<clipPath id="p"><path d="{P}"/></clipPath><path d="{P}" fill="url(#or)" fill-opacity=".93"/><g clip-path="url(#p)"><g fill="#8f3a10" fill-opacity=".75">{dots}</g><rect x="438" y="232" width="24" height="120" rx="5" fill="#15161a" fill-opacity=".9"/><g fill="none" stroke="{O}" stroke-width="1.500">{sq}</g></g>'
tab+=f'<g fill="none" stroke="{O}" stroke-width="1.500"><circle cx="463" cy="122" r="8"/><circle cx="450" cy="292" r="8"/><circle cx="395" cy="514" r="8"/><path d="M436 158l8-13l8 13z"/></g>'+t('A',463,126.5,12,500,O,a='middle')+t('B',450,296.5,12,500,O,a='middle')+t('A',395,518.5,12,500,O,a='middle')+t('!',444,156.5,9,700,O,a='middle')
for i,s in enumerate(['电池危险！','请勿私自拆卸。','Warning: It’s','dangerous! Do','not dismantle it','by yourself.']): tab+=t(s,410,170+i*8.6-0,6.6,500,O) if i<3 else t(s,404,170+i*8.6,6.6,500,O)
for y,l in((424,['先撕开A和B','First pull out','A and B']),(474,['然后同时拉出A','Then pull','up A'])):
    for i,s in enumerate(l): tab+=t(s,384,y+i*8,6.3,500,O)
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="120 92 361 468" width="1444" height="1872" font-family="Arial, {CN}"><defs><linearGradient id="or" x1="0" x2="1" y2=".15"><stop stop-color="#c9591f"/><stop offset=".45" stop-color="#e8792f"/><stop offset="1" stop-color="#cc5c20"/></linearGradient><linearGradient id="bg" y2="1" x2=".3"><stop stop-color="#202226"/><stop offset=".5" stop-color="#1a1b1f"/><stop offset="1" stop-color="#17181b"/></linearGradient></defs><rect x="118" y="90" width="366" height="474" fill="url(#bg)"/>{b}{tape}{tab}</svg>'
open('battery.html','w',encoding='utf8').write(f'<!doctype html><meta charset=utf-8><style>body{{margin:0;background:#17181b}}svg{{display:block}}</style>{svg}')
# ---- printing on the back glass: 7.64 x 16.37 at 100 px per unit
X=lambda x:382+x*100; Y=lambda y:818.5-y*100; S='#bfc5ce'
g=f'<g transform="translate({X(-2.14)} {Y(-5.46)}) rotate(-90)"><text text-anchor="middle" y="17" font-size="50" font-weight="700" fill="{S}" textLength="146" lengthAdjust="spacingAndGlyphs" font-family="Segoe UI">POCO</text></g>'
g+=f'<g transform="translate({X(-2.14)} {Y(-4.19)}) rotate(-90)"><rect x="-30" y="-19" width="60" height="38" rx="9" fill="none" stroke="{S}" stroke-width="3.600"/><text text-anchor="middle" y="10.500" font-size="29" font-weight="600" fill="{S}" font-family="Segoe UI">5G</text></g>'
S2='#7f8690'
g+=f'<g transform="translate({X(2.38)} {Y(-3.15)}) rotate(-90)" fill="{S2}" font-family="Segoe UI" font-size="14.500"><text x="-104" y="-14">Made in China  Model: M2012K11AG</text><text x="-104" y="6">Xiaomi Communications Co., Ltd.</text><text x="-104" y="26">Designed by POCO</text></g>'
g+=f'<g transform="translate({X(2.38)} {Y(-4.73)}) rotate(-90)">{bin_(0,0,.82,S2,2.2)}</g><g transform="translate({X(2.38)} {Y(-5.74)}) rotate(-90)">{ce(-36,0,50,S2)}</g>'
open('back.html','w',encoding='utf8').write(f'<!doctype html><meta charset=utf-8><style>html,body{{margin:0;background:transparent}}svg{{display:block}}</style><svg xmlns="http://www.w3.org/2000/svg" width="1528" height="3274" viewBox="0 0 764 1637">{g}</svg>')
