import {more} from './more'
import {extra} from './extra'
// Each row: prompt | numeric result | explanation
export const units=[
['四则运算','先乘除，再加减。遇到括号，先算里面。','7 + 3 × 4|19|先算 3 × 4 = 12，再加 7。','(12 − 4) ÷ 2|4|括号里是 8，再除以 2。','−3 + 8|5|从 −3 向右数 8 格。','6 − (−2)|8|减去负数相当于加上它的相反数。','3 − 2 × 5|−7|先算 2 × 5 = 10，再用 3 减 10。'],
['分数与幂','分数线代表除法。平方表示自己乘自己。','1/2 + 1/4|0.75|通分成 2/4 + 1/4 = 3/4。','3/5 × 10|6|先把 10 除以 5，再乘 3。','(−4)²|16|两个负数相乘是正数。','−2²|−4|平方只作用于 2，再加负号。','2³ − 3²|−1|8 − 9 = −1。'],
['一元方程','等号两边同时做同样的运算，直到 x 单独留在一边。','x + 7 = 12，求 x|5|两边同时减 7。','3x = 18，求 x|6|两边同时除以 3。','3x + 7 = 22，求 x|5|先减 7，再除以 3。','2(x − 3) = 8，求 x|7|先除以 2，再加 3。','5x − 2 = 3x + 6，求 x|4|移项后 2x = 8。'],
['函数与代入','把函数想成一台机器。把每一个 x 都替换成输入值，负数记得加括号。','f(x) = 2x + 1，求 f(3)|7|2 × 3 + 1 = 7。','f(x) = x²，求 f(−3)|9|(−3) × (−3) = 9。','f(x) = 2x² − 3x + 1，求 f(−2)|15|8 + 6 + 1 = 15。','f(x) = 2ˣ，求 f(3)|8|2 × 2 × 2 = 8。','f(x) = x² + x，求 f(2) − f(1)|4|分别代入得 6 和 2，再相减。'],
['平均变化率','平均变化率 = 输出的变化量 ÷ 输入的变化量。分子分母务必使用同一对端点。','温度由 54°C 升至 60°C，用时 3 分钟。每分钟平均升高几度？|2|(60 − 54) ÷ 3 = 2。','f(x) = x²，求从 1 到 3 的平均变化率|4|(9 − 1) ÷ (3 − 1) = 4。','v(t) = 2t² + 3t，求第 2 到第 4 秒的平均加速度（m/s²）|15|端点是 2 和 4。v(4) = 44，v(2) = 14，所以 (44 − 14) ÷ 2 = 15。','v(t) = 2t² + 3t，求第 2 到第 2.1 秒的平均加速度（m/s²）|11.2|v(2.1) = 15.12，v(2) = 14。1.12 ÷ 0.1 = 11.2。','f(x) = x²，求从 2 到 2.01 的平均变化率|4.01|(4.0401 − 4) ÷ 0.01 = 4.01。'],
['极限初步','极限描述输入靠近某一点时，输出靠近的数。分母为零时先尝试化简。','当 x → 2 时，3x + 1 趋近于几？|7|代入 2 即可。','当 x → 0 时，x² + 5 趋近于几？|5|平方项趋近于 0。','当 x → 3 时，(x² − 9)/(x − 3) 趋近于几？|6|x ≠ 3 时约去 x − 3，剩下 x + 3。','当 h → 0 时，(4h + h²)/h 趋近于几？|4|约去 h 后得到 4 + h。','当 x → +∞ 时，1/x 趋近于几？|0|分子固定，分母越来越大，商越来越接近零。'],
['导数入门','导数就是瞬时变化率。常数的导数是 0，xⁿ 的导数是 n·xⁿ⁻¹。','f(x) = 8，求 f′(2)|0|常数没有变化。','f(x) = 3x + 7，求 f′(0)|3|直线斜率为 3。','f(x) = x²，求 f′(3)|6|导数是 2x，代入 3。','f(x) = x³，求 f′(−2)|12|导数是 3x²，代入 −2。','v(t) = 2t² + 3t，求 t = 2 时的瞬时加速度（m/s²）|11|v′(t) = 4t + 3，代入 2。比较上一关的平均加速度。'],
['定积分初步','定积分可以表示累积量。找到导数等于被积函数的原函数，用上限值减下限值。','∫₀² 3 dx|6|常数乘区间长度，3 × 2 = 6。','∫₀² x dx|2|原函数是 x²/2，代入 2 和 0 后相减。','∫₁³ 2x dx|8|原函数 x²，9 − 1 = 8。','∫₀¹ 3x² dx|1|原函数 x³，1 − 0 = 1。','∫₋₁¹ x dx|0|原函数 x²/2 在两个端点取值相同。'],
['线性代数初步','向量是有序的一组数。点积是对应分量相乘再相加。二阶行列式按主对角线乘积减副对角线乘积。','向量 (2, 3) + (1, 4) 的第二个分量是几？|7|第二个分量为 3 + 4。','向量 (1, 2) 与 (3, 4) 的点积|11|1 × 3 + 2 × 4 = 11。','向量 (2, −1) 与 (1, 2) 的点积|0|2 × 1 − 1 × 2 = 0。','矩阵两行为 (2, 1)、(3, 4)，求行列式|5|2 × 4 − 1 × 3 = 5。','矩阵两行为 (1, 2)、(2, 4)，求行列式|0|1 × 4 − 2 × 2 = 0。'],
...extra,...more
]
export const papers:Record<string,string[]>={
 '2026-12':['求 x → 0 时 1/x − ln(1+x)/(x sin x) 的极限。','1/2','通分后分子是 sin x − ln(1+x)，主项为 x²/2。分母 x sin x 与 x² 等价，相除得 1/2。','极限'],
 '2026-13':['曲线 x² + 2√3 xy + y² = 1 在 (0, 1) 的曲率半径是多少？','4','隐式求导得 x + √3 y + (√3 x + y)y′ = 0。代入得 y′ = −√3，再求导得 y″ = 2。半径为 (1 + 3)^(3/2) / 2 = 4。','曲率'],
 '2026-16':['矩阵 A 的两行为 (1, b, −1)、(a+2, 3, −3)。若 xᵀAAᵀx 的规范形为 y₁²，求 a + b。','2','规范形说明 A 的秩为 1。比较末列可知第二行是第一行的 3 倍，故 a + 2 = 3 且 3b = 3。','二次型'],
 '2025-11':['从 1 到 +∞ 积分 a/[x(2x+a)] dx，结果为 ln 2。求 a。','2','收敛要求 a > −2。拆为 1/x − 2/(2x+a)，积分得到 ln((2+a)/2)。令它等于 ln 2，解得 a = 2。','反常积分'],
 '2025-13':['当 n → ∞ 时，求 (1/n²) Σₖ₌₁ⁿ⁻¹ k ln(k/n) 的极限。','-1/4','写成步长 1/n 的黎曼和，对应 ∫₀¹ t ln t dt。分部积分得 [t² ln(t)/2 − t²/4]，下端取极限为 0。','黎曼和'],
 '2024-16':['向量 (a,1,−1,1)、(1,1,b,a)、(1,a,−1,1) 两两线性无关，三个一起线性相关。求 ab。','-4','a ≠ 1。把第二个向量表示为另两个的线性组合，前两行说明系数相等，末行给出系数各为 a/2。于是 a(a+1)=2，得 a=−2，b=−a=2。','线性相关'],
 '2023-14':['曲线 3x³ = y⁵ + 2y³ 在 x = 1 处的法线斜率是多少？','-11/9','此时 y = 1。对两边求导得 9x² = (5y⁴ + 6y²)y′。切线斜率为 9/11，取负倒数。','法线'],
 '2023-15':['连续函数满足 f(x+2) − f(x) = x，且 ∫₀² f(x) dx = 0。求 ∫₁³ f(x) dx。','1/2','减去已知的零积分，重叠部分抵消。把 [2,3] 平移到 [0,1]，就只需求 ∫₀¹ x dx。','定积分'],
 '2023-16':['三元方程组的四行系数为 r₁ 到 r₄，右端依次为 1、0、0、2，方程组有解。若 det(r₁,r₂,r₃) = 4，求 det(r₂,r₃,r₄)。','8','把 r₄ 按前三行展开。由右端得 r₁ 的系数为 2，另两项产生重复行。循环换行不变号，故为 2 × 4。','行列式'],
 '2022-12':['方程 x² + xy + y³ = 3 确定 y(x)。求 y″(1)。','-31/32','y(1)=1。对两边求导得 2x+y+(x+3y²)y′=0，故 y′(1)=−3/4。再求导得 2+2y′+6y(y′)²+(x+3y²)y″=0，代入即可。','隐函数']
}
export const drills=Object.fromEntries(units.flatMap((u,i)=>u.slice(2).map((s,j)=>[i+'-'+j,s.split('|')])))
export const questions:Record<string,string[]>={...drills,...papers}
export const test=['0-4','1-2','2-3','3-0','4-1']
export const ids=(i:number)=>Array.from({length:5},(_,j)=>i+'-'+j)
export function correct(input:string,key:string){
 const parts=input.trim().replaceAll('−','-').split('/')
 if(parts.length>2||!parts.every(p=>/^-?(?:\d+\.?\d*|\.\d+)$/.test(p)))return false
 return Math.abs(Number(parts[0])/Number(parts[1]??1)-key.replace('−','-').split('/').map(Number).reduce((x,y)=>x/y))<1e-8
}
import {variants} from './variety'
import {english} from './english'
const translate:Record<string,string>={'连续时':'for continuity, find','时':'when','处':'at this point, find','极小点的':'local minimizer','处切线的纵截距':'tangent y-intercept','处法线斜率':'normal slope','处切线斜率':'tangent slope','为':'is','的列数':'column count','有解时':'for consistency, find','较小特征值':'smaller eigenvalue','为二阶':'is 2×2','最大值':'maximum','最小整数':'smallest integer','最大整数':'largest integer','补成连续函数时':'for a continuous extension, find','间断点个数':'number of discontinuities','在':'at','处的线性近似值':'linear approximation','内':'inside','的根数':'number of roots','割线斜率':'secant slope','中值点':'mean value point','区间':'interval','最大可能值':'largest possible','展开的':'expansion, find','系数':'coefficient','拐点个数':'number of inflection points','拐点横坐标':'inflection x-coordinate','拐点处斜率':'slope at inflection','斜渐近线斜率':'oblique asymptote slope','时的斜渐近线斜率':'slope of oblique asymptote','斜渐近线截距':'oblique asymptote intercept','曲率半径':'radius of curvature','曲率':'curvature','上的平均值':'average value','与':'and','之间的面积':'area between curves','轴在':'axis on','围成的总面积':'total enclosed area','绕':'rotate around','轴':'axis','功':'work','的路径极限':'limit along this path','面积':'area','常数解':'constant solution','重根':'double root','正角频率':'positive angular frequency','项系数':'coefficient','特解':'particular solution','代数余子式':'cofactor','为三阶':'is 3×3','交换两行两次':'two row swaps','为可逆四阶矩阵':'is invertible of order four','为三阶零阵':'is a 3×3 zero matrix','三维空间中线性无关向量的最大个数':'maximum number of independent vectors in 3D','单位化后的第二分量':'second coordinate after normalization','投影系数':'projection coefficient','替换第一列后的行列式':'determinant after replacing column one by the RHS','有':'has','列':'columns','可逆':'invertible','自由变量数':'number of free variables','相似于':'similar to','实对称':'real symmetric','对称':'symmetric','的特征值为':'has eigenvalues','的交叉项系数':'cross coefficient','对称矩阵的行列式':'determinant of the symmetric matrix','负惯性指数':'negative index of inertia','负特征值个数':'number of negative eigenvalues','正定':'positive definite','第二个顺序主子式':'second leading principal minor'}
export const traps:Record<number,string[]>={}
for(const row of variants){
 const i=+row[0]
 traps[i]=[row[10],row[11],row[12],row[13],row[14]]
 for(let j=0;j<4;j++){
 const [p,a,w]=row.slice(1+3*j,4+3*j),q=i+'-'+(j+5)
 const title=j===3?'判断正误 · '+p:'求值 · '+p
 questions[q]=drills[q]=[title,a,w]
 english[q]=j===3?['True or false? '+row[13],row[14]]:['Evaluate · '+p.replace(/[一-龥]+/g,x=>' '+(translate[x]||x)+' ').replaceAll('，',', '),'Work through the expressions in order. The result is '+a+'.']
 }
}
import {limits} from './limits'
for(const [q,[p,a,w,e,v]] of Object.entries(limits)){
 questions[q]=drills[q]=[p,a,w]; english[q]=[e,v]
}
export const routeIds=(i:number)=>i<9?ids(i):(limits[i+'-9']?[0,9,10,11,8]:[0,5,6,7,8]).map(n=>i+'-'+n)
export const practiceIds=(i:number)=>limits[i+'-9']?[...routeIds(i),i+'-5',i+'-6',i+'-7']:routeIds(i)
export const isJudge=(q:string)=>q.endsWith('-8')&&!papers[q]
export function selectMixed(pool:number[],latest:Record<string,{t:number,ok:boolean}>,n=5){
 const rows=pool.flatMap(i=>practiceIds(i).map(q=>({q,i,t:latest[q]?.t||0,random:Math.random()})))
 rows.sort((a,b)=>a.t-b.t||a.random-b.random)
 const out:string[]=[],seen=new Set<number>()
 for(const a of rows)if(!seen.has(a.i)){seen.add(a.i);out.push(a.q);if(out.length===n)return out}
 return out.concat(rows.map(x=>x.q).filter(q=>!out.includes(q))).slice(0,n)
}
export function credit(i:number,latest:Record<string,{ok:boolean}>){
 const n=practiceIds(i).filter(q=>latest[q]?.ok).length
 if(i<9)return n
 const old=ids(i).filter(q=>latest[q]?.ok).length
 return Math.min(5,n+old-Number(!!latest[i+'-0']?.ok))
}

