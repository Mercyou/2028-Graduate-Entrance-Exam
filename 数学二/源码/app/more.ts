import {english,names,tips} from './english'
export const more:string[][]=[]
function lesson(topic:string,rule:string,prompt:string,why:string,answer:(a:number,b:number)=>number){
 const i=30+more.length
 const [cn,en]=topic.split('~'),[tip,help]=rule.split('~')
 names[i]=en;tips[i]=help
 const qs=[[2,3],[3,2],[4,5],[5,3],[6,1]].map(([a,b],j)=>{
 const fmt=(s:string)=>s.replaceAll('@',String(a)).replaceAll('#',String(b)).replaceAll('①',String(a*a)).replaceAll('②',String(2*a)).replaceAll('③',String(a+b)).replaceAll('④',String(a*b)).split('~')
 const [p,e]=fmt(prompt),[w,v]=fmt(why)
 english[i+'-'+j]=[e,v]
 const x=answer(a,b)
 for(let d=1;d<=200;d++){const n=Math.round(d*x);if(Math.abs(n-d*x)<1e-8)return [p,d===1?n:n+'/'+d,w].join('|')}
 throw Error(cn)
 })
 more.push([cn,tip,...qs])
}
// 30
lesson('定义域~Domains','实数平方根里的量不能为负。~A real square root needs a nonnegative input.','√(@x − #) 的定义域左端点？~Find the left endpoint of the domain of √(@x − #).','解 @x ≥ #，得到 x ≥ #/@。~Divide @x ≥ # by positive @ to get x ≥ #/@.',(a,b)=>b/a)
lesson('复合函数~Composition','先算内层，再把结果送进外层。~Evaluate the inner function first.','f(x)=x²，g(x)=x+#，求 f(g(@))。~Given f(x)=x² and g(x)=x+#, find f(g(@)).','g(@)=③，再算 ③²。~The inner value is ③. Square it.',(a,b)=>(a+b)**2)
lesson('反函数~Inverse functions','反函数从输出找回输入。~An inverse recovers the input from the output.','f(x)=@x+#，求 f⁻¹(④)。~For f(x)=@x+#, find f⁻¹(④).','解 @x+#=④，先减 # 再除以 @。~Solve @x+#=④. Subtract # and divide by @.',(a,b)=>b-b/a)
lesson('数列极限~Sequence limits','分子分母同除以最高次幂。~Divide both parts by the highest power.','n → ∞ 时，(@n²+1)/(#n²+n) 的极限？~Find the limit of (@n²+1)/(#n²+n) as n → ∞.','同除以 n²，含 1/n 和 1/n² 的项都趋于零。~Divide by n². Both 1/n and 1/n² vanish.',(a,b)=>a/b)
lesson('夹逼准则~Squeeze theorem','若上下界趋于同一值，中间的量也趋于该值。~Matching limits of upper and lower bounds force the middle limit.','求 x → 0 时 @ + #x sin(1/x) 的极限。~Find the limit of @ + #x sin(1/x) as x → 0.','振荡项的绝对值不超过 #·abs(x)，趋于 0。~The oscillating term has magnitude at most # times the absolute value of x, which vanishes.',a=>a)
lesson('指数型极限~Exponential limits','先取对数，把幂变成乘积。~Take a log to turn a power into a product.','求 n → ∞ 时 ln[(1 + @/n)^(#n)] 的极限。~Find the limit of ln[(1 + @/n)^(#n)] as n → ∞.','ln(1+t) 与 t 等价，故 #n ln(1+@/n) 趋于 # × @。~Since ln(1+t)/t tends to 1, the limit is # times @.',(a,b)=>a*b)
lesson('等价无穷小~Equivalent infinitesimals','当 t 趋于 0，1−cos t 与 t²/2 等价。~Near zero, 1−cos t behaves like t²/2.','求 x → 0 时 (1−cos(@x))/(#x²) 的极限。~Find the limit of (1−cos(@x))/(#x²) as x → 0.','用 ①x²/2 代替分子，再消去 x²。~Replace the numerator by ①x²/2 and cancel x².',(a,b)=>a*a/(2*b))
lesson('间断点~Discontinuities','左右极限存在但不相等时为跳跃间断。~A jump occurs when the two finite one-sided limits differ.','x<0 时 f=x−@，否则 f=x+#。求 0 处右极限减左极限。~f=x−@ for x<0 and x+# otherwise. Subtract the left limit at zero from the right limit.','右边趋于 #，左边趋于 −@，相减即 #+@。~The limits are # on the right and −@ on the left. Subtract.',(a,b)=>a+b)
// 38
lesson('微分与近似~Differentials','dy=f′(x)dx 给出一阶近似。~The linear approximation is dy=f′(x)dx.','y=x²，x=@，dx=#/100。求 dy。~Given y=x², x=@ and dx=#/100, find dy.','dy = ② × #/100。平方的小量不计入微分。~Multiply the slope ② by #/100. The quadratic term is excluded.',(a,b)=>2*a*b/100)
lesson('参数方程~Parametric derivatives','dy/dx = (dy/dt)/(dx/dt)，分母须非零。~Divide dy/dt by a nonzero dx/dt.','x=@t，y=t²，求 t=# 时 dy/dx。~For x=@t and y=t², find dy/dx at t=#.','先求导，再用 2 × # 除以 @。~Differentiate both coordinates. Divide 2 × # by @.',(a,b)=>2*b/a)
lesson('反函数求导~Inverse derivatives','对应点处的斜率互为倒数。~At corresponding points the slopes are reciprocals.','f(x)=x²，x>0。求 (f⁻¹)′(①)。~For f(x)=x² on x>0, find (f⁻¹)′(①).','f(@)=①，f′(@)=②，所以斜率为 1/②。~Since f(@)=① and f′(@)=②, take 1/②.',a=>1/(2*a))
lesson('罗尔定理~Rolle’s theorem','闭区间连续、开区间可导且两端等值，则内部有水平切线。~Continuity on the closed interval, differentiability inside and equal endpoint values guarantee a horizontal tangent inside.','f(x)=x(x−②)，求 (0,②) 内使 f′(c)=0 的 c。~For f(x)=x(x−②), find c in (0,②) where f′(c)=0.','两端函数值均为零，解 2c−②=0。~Both endpoints give zero. Solve 2c−②=0.',a=>a)
lesson('拉格朗日中值定理~Mean value theorem','在定理条件下，某点切线斜率等于割线斜率。~Under the theorem’s hypotheses, some tangent has the secant slope.','f(x)=x² 在 [#,③] 上满足中值定理的 c 是多少？~Find the mean value point c for x² on [#,③].','平方差约分，割线斜率是 #+③。令 2c 等于此值。~Factor the difference of squares. Set 2c equal to the secant slope #+③.',(a,b)=>b+a/2)
lesson('洛必达法则~L’Hôpital’s rule','先确定未定式并检查求导条件，再分别求导。~Check for an indeterminate form and the derivative conditions before differentiating both parts.','求 x → 0 时 (exp(@x)−1)/(#x) 的极限。~Find the limit of (exp(@x)−1)/(#x) as x → 0.','这是 0/0 型。求导后为 @ exp(@x)/#，再代入零。~This is 0/0. Evaluate @ exp(@x)/# at zero.',(a,b)=>a/b)
lesson('泰勒展开~Taylor expansion','在零点展开到第一个不相消的项。~Expand at zero through the first surviving term.','求 x → 0 时 (exp(@x)−1−@x)/x² 的极限。~Find the limit of (exp(@x)−1−@x)/x² as x → 0.','常数和一次项抵消，二次项是 ①x²/2。~The constant and linear terms cancel, leaving ①x²/2 to leading order.',a=>a*a/2)
lesson('凹凸与拐点~Inflection points','检查二阶导数是否变号。~Check that the second derivative changes sign.','y=(x−@)³+#x 的拐点横坐标？~Find the x-coordinate of the inflection point of y=(x−@)³+#x.','y″=6(x−@)，在 @ 两侧异号。~The sign of 6(x−@) changes at @.',a=>a)
lesson('斜渐近线~Slant asymptotes','将函数写成直线加趋零项。~Separate a line and a remainder tending to zero.','求 (x²+@x+#)/x 在正无穷处斜渐近线的截距。~Find the intercept of the slant asymptote of (x²+@x+#)/x at positive infinity.','拆成 x+@+#/x，最后一项趋于零。~Write x+@+#/x and drop the vanishing last term.',a=>a)
lesson('曲率半径~Radius of curvature','半径 R=(1+y′²)^(3/2)/abs(y″)。~Use R=(1+y′²)^(3/2)/abs(y″).','y=@x²+# 在 x=0 处的曲率半径？~Find the radius of curvature of y=@x²+# at zero.','一阶导数为零，二阶导数为 ②，所以 R=1/②。~At zero the slope vanishes and the second derivative is ②. Take its reciprocal.',a=>1/(2*a))
// 48
function math(topic:string,rule:string,expr:string,why:string,answer:(a:number,b:number)=>number){
 lesson(topic,rule,'求 '+expr+'。~Evaluate '+expr+'.',why,answer)
}
math('有理函数积分~Rational integrals','用部分分式化简。~Split into partial fractions.','∫₀¹ @/[(x+1)(x+2)] dx ÷ ln(4/3)','分式拆成 @/(x+1)−@/(x+2)，积分得 @ ln(4/3)。~Integrate @/(x+1)−@/(x+2) to get @ ln(4/3).',a=>a)
math('三角积分~Trigonometric integrals','先用倍角公式降幂。~Reduce the power with a double-angle identity.','(∫₀^π @ sin²(x) dx) / π','sin²x=(1−cos(2x))/2，余弦积分为 0。~Use sin²x=(1−cos(2x))/2. The cosine integrates to zero.',a=>a/2)
math('根式积分~Radical integrals','把根号改写成分数次幂。~Write the root as a fractional power.','∫₀¹ @√x dx','原函数为 (②/3)x^(3/2)，代入上下限。~Evaluate (②/3)x^(3/2) at the bounds and subtract.',a=>2*a/3)
math('反常积分~Improper integrals','先用有限上限 R，算完取极限。~Use a finite upper bound R, then take a limit.','∫₁^∞ @/x² dx','原函数为 −@/x，上限取极限为零，减去 −@。~The antiderivative −@/x tends to zero. Subtract its value −@ at 1.',a=>a)
lesson('面积与平均值~Area and average value','函数平均值是积分除以区间长度。~Divide the integral by the interval length.','求 y=@x 在 [0,#] 的平均值。~Find the average value of y=@x on [0,#].','三角形面积为 # × ④ / 2，再除以 #。~Divide the triangle area # × ④ / 2 by #.',(a,b)=>a*b/2)
lesson('旋转体体积~Volumes of revolution','圆盘截面积等于 π 乘半径平方。~A disk has area π times the squared radius.','将 0≤y≤@x，0≤x≤1 的区域绕 x 轴旋转。求体积除以 π。~Rotate 0≤y≤@x, 0≤x≤1 about the x-axis. Find the volume divided by π.','积分 ①x²，原函数为 ①x³/3。~Integrate ①x² from 0 to 1 using ①x³/3.',a=>a*a/3)
lesson('变力做功~Work by a variable force','力沿位移方向时，对位移积分。~Integrate force along the displacement.','力 F(x)=②x N，将物体从 0 移到 # m，做功多少焦耳？~A force F(x)=②x N moves a body from 0 to # m. Find the work in joules.','原函数为 @x²，代入 # 后减去零。~Evaluate @x² at # and subtract zero.',(a,b)=>a*b*b)
// 55
math('二元极限~Limits in two variables','用 x²+y² 控制各项，避免只试一条路径。~Bound the error using x²+y² rather than testing just one path.','lim (x,y)→(0,0) [@ + x³/(x²+y²)]','分式的绝对值不超过 abs(x)，因此趋于零。~The fraction is bounded in magnitude by abs(x), so it vanishes.',a=>a)
lesson('全微分~Total differentials','dz = zₓ dx + zᵧ dy。~Add the two linear contributions dz = zₓ dx + zᵧ dy.','z=xy，在 (@,#) 取 dx=1/10，dy=1/5，求 dz。~For z=xy at (@,#), find dz if dx=1/10 and dy=1/5.','dz = #/10 + @/5。~The partials are # and @, so dz = #/10 + @/5.',(a,b)=>b/10+a/5)
lesson('混合偏导~Mixed partial derivatives','求一次偏导后，对另一变量再求导。~Differentiate in one variable and then the other.','z=@x²y³，在 (1,#) 求 zₓᵧ。~Find zₓᵧ for z=@x²y³ at (1,#).','先得 ②xy³，再得 ② × 3xy²，代入坐标。~Differentiate ②xy³ in y to get ② × 3xy². Substitute the point.',(a,b)=>6*a*b*b)
lesson('多元隐函数~Implicit partials','F(x,y,z)=0 且 Fz 非零时，zₓ=−Fx/Fz。~When Fz is nonzero, zₓ=−Fx/Fz for F(x,y,z)=0.','@x+yz=1，在 y=# 处求 zₓ。~For @x+yz=1 at y=#, find zₓ.','固定 y，解 @ + #zₓ=0。~Hold y fixed and solve @ + #zₓ=0.',(a,b)=>-a/b)
lesson('二元极值~Two-variable extrema','平方和非负，各项同时为零时最小。~A sum of squares is smallest when all terms vanish.','求 x²−②x+y²+# 的最小值。~Minimize x²−②x+y²+#.','写成 (x−@)²+y²+#−①，取 (@,0)。~Complete the square to obtain (x−@)²+y²+#−① and use (@,0).',(a,b)=>b-a*a)
lesson('条件极值~Lagrange multipliers','约束梯度非零时，令目标梯度与其平行。~At a regular constrained extremum the gradients are parallel.','已知 x+y=②，求 x²+y² 的最小值。~Minimize x²+y² subject to x+y=②.','2x=2y=λ，故 x=y=@。代回得 2 × ①，这是约束线上二次函数的最小值。~From 2x=2y=λ obtain x=y=@. The upward quadratic on this line has minimum 2 × ①.',a=>2*a*a)
lesson('极坐标积分~Polar coordinates','面积元为 r dr dθ。~Include the area factor r in r dr dθ.','在 x²+y²≤① 上积分 x²+y²，结果除以 π 是多少？~Integrate x²+y² over the disk x²+y²≤① and divide by π.','角度积分得 2π，径向积分 r³ 从 0 到 @ 得 ①²/4。~The angle contributes 2π. Integrating r³ from 0 to @ gives ①²/4.',a=>a**4/2)
// 62
lesson('齐次一阶方程~Homogeneous first-order ODEs','设 u=y/x，故 y′=u+xu′。~Set u=y/x so that y′=u+xu′.','y′=y/x+@，y(1)=#。求 y(e)/e。~Given y′=y/x+@ and y(1)=#, find y(e)/e.','xu′=@，所以 u=# + @ ln x，取 x=e。~Integrate u′=@/x to get u=# + @ ln x at x=e.',(a,b)=>a+b)
lesson('一阶线性方程~Integrating factors','乘积分因子使左边成为乘积的导数。~Use an integrating factor to obtain a product derivative.','y′+y=@，y(0)=#。求 y(ln 2)。~Given y′+y=@ and y(0)=#, find y(ln 2).','乘 eˣ 得 y=@+(#−@)e^(−x)，代入后指数项为 1/2。~Multiplying by eˣ gives y=@+(#−@)e^(−x). The exponential equals 1/2.',(a,b)=>(a+b)/2)
lesson('降阶与初值~Order reduction','设 v=y′，先解 v 再积分。~Solve for v=y′ first and then integrate.','y″=②，y′(0)=#，y(0)=0。求 y(2)。~If y″=②, y′(0)=# and y(0)=0, find y(2).','积分两次得 y=@x²+#x，代入 2。~Integrating twice gives y=@x²+#x. Set x=2.',(a,b)=>4*a+2*b)
lesson('常系数齐次方程~Characteristic roots','特征根决定对应的指数解。~Each distinct real root gives an exponential solution.','y″−③y′+④y=0 的较大特征根是多少？~Find the larger characteristic root of y″−③y′+④y=0.','特征多项式分解成 (r−@)(r−#)，取较大根。~Factor as (r−@)(r−#) and take the larger root.',(a,b)=>Math.max(a,b))
lesson('常系数非齐次方程~Particular solutions','通解由齐次通解加一个特解组成。~Add one particular solution to the homogeneous general solution.','y″+@y=# 的常数特解是多少？~Find a constant particular solution of y″+@y=#.','常数的二阶导数为零，解 @y=#。~The second derivative vanishes. Solve @y=#.',(a,b)=>b/a)
// 67
lesson('行列式展开~Cofactor expansion','沿零多的行展开，注意交替符号。~Expand along a sparse row and alternate signs.','求三阶行列式，三行依次为 (0,@,0)、(1,2,0)、(0,1,#)。~Find the determinant with rows (0,@,0), (1,2,0), (0,1,#).','第一行第二列符号为负，余子式为 #。~The sign at (1,2) is negative and the minor is #. Multiply by −@.',(a,b)=>-a*b)
lesson('行变换~Row operations','交换两行变号，某行乘常数则行列式同倍变化。~A row swap changes sign. Scaling a row scales the determinant.','det A=@，交换两行后再把第一行乘 #，求新行列式。~If det A=@, swap two rows and scale the first by #. Find the new determinant.','先变成 −@，再乘 #。~First negate @, then multiply by #.',(a,b)=>-a*b)
lesson('逆矩阵与伴随~Matrix inverses','可逆时 A⁻¹=adj(A)/det(A)。~For invertible A use A⁻¹=adj(A)/det(A).','A 两行为 (@,#)、(0,1)。求 A⁻¹ 的第 1 行第 2 列元素。~A has rows (@,#) and (0,1). Find entry (1,2) of A⁻¹.','行列式为 @，伴随矩阵该项为 −#。~Divide the adjugate entry −# by the determinant @.',(a,b)=>-b/a)
lesson('秩与消元~Rank and pivots','消元后非零行数就是秩。~Count pivot rows after elimination.','两行 (@,1)、(k,#) 的矩阵秩为 1，求 k。~The matrix with rows (@,1) and (k,#) has rank one. Find k.','第二行只能为第一行的 # 倍，故 k=④。~Row two must be # times row one, so k=④.',(a,b)=>a*b)
lesson('分块矩阵~Block matrices','分块对角矩阵的秩等于各块的秩之和。~Ranks add along a block diagonal.','A 和 B 的秩为 @ 和 #。求分块对角矩阵 diag(A,B) 的秩。~A and B have ranks @ and #. Find the rank of diag(A,B).','两块的主元互不干扰，总数为 @+#。~The blocks have separate pivots, giving @+# in total.',(a,b)=>a+b)
lesson('线性表示~Linear combinations','按分量建立方程。~Match corresponding components.','(@,#)=c(1,1)+d(0,1)，求 d。~If (@,#)=c(1,1)+d(0,1), find d.','第一分量给出 c=@，第二分量给出 d=#−@。~The first component gives c=@. The second gives d=#−@.',(a,b)=>b-a)
lesson('线性相关与秩~Linear dependence','极大无关组的向量个数等于秩。~A maximal independent subset has size equal to the rank.','@ 个无关向量再加 # 个由它们线性表示的向量，秩是多少？~Start with @ independent vectors and add # vectors in their span. Find the rank.','新增向量不扩大张成空间，秩仍为 @。~The additional vectors leave the span unchanged, so its dimension stays @.',a=>a)
lesson('施密特正交化~Gram–Schmidt','减掉在已有方向上的投影。~Subtract the projection onto the previous direction.','把 (@,#) 对 (1,1) 正交化，未单位化前第一分量是多少？~Orthogonalize (@,#) against (1,1). Find the first component before normalization.','投影系数为 ③/2，第一分量为 @−③/2。~The projection coefficient is ③/2. Subtract it from @.',(a,b)=>(a-b)/2)
lesson('克拉默法则~Cramer’s rule','把对应列换成常数列，再除以原行列式。~Replace the relevant column by the right side and divide determinants.','det A=@，将第 2 列替换后行列式为 #。求 x₂。~If det A=@ and replacing column 2 gives determinant #, find x₂.','分子是替换后的行列式，故 x₂=#/@。~The replaced determinant goes on top, giving #/@.',(a,b)=>b/a)
lesson('基础解系~Null spaces','齐次方程解空间的维数等于未知数个数减秩。~Nullity equals the number of variables minus rank.','Ax=0 有 ③ 个未知数，秩为 #，基础解系有几个向量？~Ax=0 has ③ variables and rank #. How many vectors form a basis of the solution space?','主元占 # 列，剩余 ③−# 个自由变量。~Remove # pivot columns. This leaves ③−# free variables.',a=>a)
lesson('非齐次解结构~Affine solutions','两个特解之差满足对应齐次方程。~The difference of two solutions lies in the null space.','若 Au=Av=b 且 b 的首项为 #，求 A(@u−v) 的首项。~If Au=Av=b and the first entry of b is #, find the first entry of A(@u−v).','按线性展开得 (@−1)b，再取首项。~Expand to (@−1)b and take the first component.',(a,b)=>(a-1)*b)
lesson('特征向量~Eigenvectors','非零向量 v 满足 Av=λv。~A nonzero eigenvector satisfies Av=λv.','v 首项为 @，Av 首项为 ④，v 是特征向量。求 λ。~An eigenvector v starts with @ and Av starts with ④. Find λ.','对应分量相除得 ④/@。~Divide corresponding entries to get ④/@.',(a,b)=>b)
lesson('相似与对角化~Diagonalization','相似矩阵有相同的迹和行列式。~Similarity preserves the trace and determinant.','A 相似于 diag(@,#)。求 tr(A²)。~A is similar to diag(@,#). Find tr(A²).','平方后仍相似，迹为 ①+#²。~Square the diagonal entries and sum them to obtain ①+#².',(a,b)=>a*a+b*b)
lesson('实对称矩阵~Symmetric matrices','不同特征值的特征向量互相正交。~Eigenvectors for distinct eigenvalues are orthogonal for real symmetric matrices.','实对称矩阵的两个不同特征值对应向量为 (1,@) 和 (k,#)，求 k。~A real symmetric matrix has eigenvectors (1,@) and (k,#) for distinct eigenvalues. Find k.','内积为零，解 k+④=0。~The dot product vanishes. Solve k+④=0.',(a,b)=>-a*b)
lesson('二次型矩阵~Quadratic forms','交叉项由两个对称位置共同贡献。~Both symmetric off-diagonal entries contribute to a cross term.','x²+②xy+#y² 的对称矩阵中，求第 1 行第 2 列元素。~Find entry (1,2) of the symmetric matrix for x²+②xy+#y².','将交叉项系数 ② 平分。~Divide the cross coefficient ② by two.',a=>a)
lesson('配方与标准形~Completing squares','先把含 x 的项凑成一个平方。~Collect the x terms into one square.','x²+②xy+#y²=(x+@y)²+ky²，求 k。~Find k in x²+②xy+#y²=(x+@y)²+ky².','展开右边，对比 y² 的系数得 k=#−①。~Expand and compare the y² terms to get k=#−①.',(a,b)=>b-a*a)
lesson('正定性~Positive definiteness','实对称矩阵正定当且仅当所有顺序主子式为正。~A real symmetric matrix is positive definite exactly when all leading principal minors are positive.','矩阵两行为 (1,@)、(@,k)。使其正定的最小整数 k？~For rows (1,@) and (@,k), find the least integer k giving positive definiteness.','首个主子式为 1，另一个为 k−①，故 k 必须大于 ①。~The first minor is 1. The determinant k−① must be positive, so take the next integer.',a=>a*a+1)

