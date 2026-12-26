export const sets = [
 {name:'苏州大学 · 2025 年 842',kind:'真题拆解',note:'第 1 题，转向伺服系统。依据第三方预览重述，拆为 4 问，解析为独立推导。',url:'https://kyanway.com/329/',text:'转向指令经比较器、放大器和伺服电机驱动工作台。测量元件读取工作台转角。',eng:'A comparator, amplifier and servo drive a rotary table. A sensor measures its angle.',rows:[
 [0,'怎样补全信号通路，才能形成负反馈？','How should the loop be closed?','测量值接比较器负端~测量值接比较器正端~测量值只接显示器~指令直接接测量端','把指令接正端，测得的角度接负端。工作台转过头时，偏差会变小甚至反向，使电机纠偏。','Subtract the measured angle from the reference so overshoot reverses the correction.'],
 [0,'若工作台为被控对象，直接把电信号转换为机械运动的元件是哪一个？','Which actuator converts an electrical signal into motion?','伺服电机~比较器~放大器~角度传感器','沿能量传递方向找执行元件。比较器求差，放大器提高驱动能力，电机输出转矩，工作台接受转矩。','The comparator forms an error. The amplifier drives the motor, which supplies torque to the table.'],
 [1,'若要闭环跟踪工作台的角位置，应反馈哪个量？','What signal should be fed back for angular position control?','工作台转角的测量值~放大器电源电压~电机指令值~目标转角本身','先确定被控量是工作台转角。测量元件把实际转角换成可比较的信号，目标值和它相减。','Measure the table angle and scale it to the same units as the command.'],
 [12,'假定回路为零型，位置阶跃下仍有静差。若能保证校正后稳定，哪项可消除该静差？','For a type-0 loop, what removes step offset if stability is preserved?','在前向通道引入积分作用~只增大有限比例增益~只增加微分作用~降低测量分辨率','稳定零型系统的阶跃误差为 A/(1+Kₚ)。有限增益只能缩小误差。加入未被抵消的积分环节可使低频增益趋于无穷，需重新验稳。','Integral action raises the type by one. Check stability before applying the final value theorem.']
 ]},
 {name:'苏州大学 · 2025 年第 2 题改编',kind:'同型练习',note:'按预览中的六环节结构改编。上方回路符号不清，本练习统一按负反馈处理。',url:'https://kyanway.com/329/',text:'前向串联 G₁ 至 G₆。把 G₂、G₅、G₆ 的输出分别记为 x、v、y。三个比较点的输入分别为 r−x、G₁(r−x)−v、G₄G₃x−y。',eng:'Six cascaded blocks. Outputs x, v and y after blocks 2, 5 and 6 are subtracted before blocks 1, 2 and 5 respectively.',rows:[
 [6,'只合并最右侧局部回路，求 v/x。','Find v/x for the right-hand loop.','G₃G₄G₅/(1+G₅G₆)~G₃G₄G₅G₆/(1+G₅G₆)~G₃G₄/(1+G₅)~G₃G₄G₅/(1−G₅G₆)','由 v = G₅(G₄G₃x−y) 和 y = G₆v，移项得 (1+G₅G₆)v = G₃G₄G₅x。取样点在 G₆ 之前。','Substitute y = G₆v and collect v. The numerator stops before G₆.'],
 [6,'若令 F = v/x，整理后 x/r 的分母是什么？分子取 G₁G₂。','For F = v/x, find the denominator of x/r with numerator G₁G₂.','1+G₁G₂+G₂F~1+G₁G₂+F~1+G₂F~1+G₁G₂−G₂F','写 x = G₂[G₁(r−x)−Fx]。展开后将 x 项收在左侧，得到 (1+G₁G₂+G₂F)x = G₁G₂r。','Expand x = G₂[G₁(r−x)−Fx]. Both feedback terms move to the left.'],
 [7,'若所有 Gᵢ 均为 1，求 y/r。','Find y/r when every block has gain one.','1/5','此时 v = x−y 且 y = v，所以 v = x/2。再由 x = r−x−v 得 5x/2 = r。故 y/r = 1/5。','With v = y = x/2, the first two summing points give 2.5x = r.']
 ]},
 {name:'武汉工程大学 · 2022 年 831',kind:'外校真题拆解',note:'选取简答一、三、五，选择四、六、八及第四大题。按原题条件重述，分步判分。',url:'https://m-jixun.iqihang.com/index.php?a=show&c=index&catid=370&id=201321&m=content',text:'',eng:'',rows:[
 [0,'一（1）恒温箱由电热丝加热，控制目标是维持箱内温度。被控量是什么？','What variable is regulated in a thermostatic chamber?','箱内温度~加热电流~加热时间~温度设定值','先找对象，再找希望保持稳定的物理量。箱体及内部热过程是对象，温度是输出，加热电流可作为操纵量。','The thermal process is the plant. Temperature is the output and current can be manipulated.'],
 [9,'一（3）闭环为 9/(s²+3s+9)，单位阶跃响应有何特点？','Describe the unit step response of 9/(s²+3s+9).','衰减振荡~等幅振荡~单调收敛~发散振荡','ωₙ = 3，2ζωₙ = 3，故 ζ = 0.5。极点实部为 −1.5，虚部非零，所以振荡并逐渐衰减。','The damping ratio is 0.5. A complex pair in the left half-plane gives decaying oscillation.'],
 [17,'一（5）给定三阶实现，G = (s+b)/(s³+6s²+11s+6)。要使实现能控且能观，b 应避开哪组数？','Which b values cause cancellation in the given third-order realization?','1、2、3~−1、−2、−3~0、1、2~2、4、6','分母分解为 (s+1)(s+2)(s+3)。若 b 为 1、2 或 3 就会相消，传递函数的最小阶数低于三，原三阶实现不可能同时能控能观。','A third-order realization is minimal only when the numerator cancels none of the three poles.'],
 [11,'二（4）特征多项式为 s⁴−2s³+5s+4，判断稳定性。','Assess stability for s⁴−2s³+5s+4.','不稳定~渐近稳定~临界稳定~无法判断','由韦达定理，四根之和为 2。若所有实部都不大于零，实部之和也不会为正，因此至少有一个右半平面根。','The roots sum to 2, so at least one has positive real part.'],
 [15,'二（6）最小相位系统的开环对数幅频曲线，低频段主要反映哪方面的性能？','What does the low-frequency magnitude plot mainly indicate?','稳态跟踪精度~峰值时间~传感器量程~高频噪声抑制','低频斜率可以反映积分环节数，位置可以估计静态误差系数。两者共同决定对典型输入的稳态误差。','Low-frequency slope and gain determine system type and static error constants.'],
 [12,'二（8）稳定单位反馈系统，低频渐近线斜率 −20 dB/dec，延长线在 ω = 1 处过 0 dB。对 r = 2t，求稳态误差。','The low-frequency −20 dB/dec asymptote crosses 0 dB at 1 rad/s. Find error for r = 2t.','2','低频幅值约为 Kᵥ/ω。延长线在 ω = 1 时幅值为 1，故 Kᵥ = 1。斜率为 2 的输入产生误差 2/Kᵥ = 2。','At unity on the extrapolated line, Kᵥ = 1. Divide the ramp slope by Kᵥ.'],
 [13,'四（1）单位负反馈，L = K(s+3)/[s(s+1)]，K > 0。实轴根轨迹落在哪些区间？','Locate the real-axis locus for K(s+3)/[s(s+1)], K > 0.','(−∞,−3) 和 (−1,0)~仅 (−3,−1)~仅 (−1,0)~(−3,0)','实奇点从左至右是 −3、−1、0。依次检查右侧数量，最左段有 3 个，最右两极点之间有 1 个，均为奇数。','A point lies on the positive-gain locus when an odd number of real poles and zeros lie to its right.'],
 [11,'四（2）单位负反馈，L = K(s+3)/[s(s+1)]。闭环渐近稳定要求什么？','Find the stable gain interval for unity feedback with K(s+3)/[s(s+1)].','K > 0~K ≥ 0~−1 < K < 0~K > 3','闭环特征式为 s²+(1+K)s+3K。两个系数都要严格为正，取交集得 K > 0。K = 0 时有原点根。','Both 1+K and 3K must be positive. A pole at zero excludes equality.'],
 [9,'四（3）单位负反馈，L = K(s+3)/[s(s+1)]。欠阻尼区间的两个端点之和是多少？','Find the sum of the gain limits for underdamping with K(s+3)/[s(s+1)].','10','二次方程出现共轭根需要 (1+K)²−12K < 0，即 K²−10K+1 < 0。区间为 (5−2√6, 5+2√6)，两端之和为 10。','Set the discriminant below zero. The two boundary gains solve K²−10K+1 = 0 and sum to 10.']
 ]},
 {name:'中国科学技术大学 · 双回路反馈',kind:'外校真题拆解',url:'https://www.tup.tsinghua.edu.cn/upload/books/yz/074741-01.pdf#page=51',note:'清华大学出版社《自动控制原理（双语教材）》第 2 版，题 3-21。书中未标考试年份。',text:'外环为单位负反馈，前向通路为 10/[(s+10)s²]。输出另经 Kᵦs 负反馈到前向通路入口，与外环误差信号相减。',eng:'The forward plant is 10/[(s+10)s²]. Subtract both unity and rate feedback Kᵦs at the input.',rows:[
 [11,'求使闭环渐近稳定的 Kᵦ 的下界（填边界数值）。','Find the lower stability boundary of Kᵦ.','0.1','由 1+G(1+Kᵦs) = 0 得 s³+10s²+10Kᵦs+10 = 0。劳斯首列为 1、10、10Kᵦ−1、10，故 Kᵦ > 0.1。','The Routh first column is 1, 10, 10Kᵦ−1, 10. The lower endpoint is excluded.'],
 [7,'若 −5 是闭环极点，求 Kᵦ。','Find Kᵦ for a pole at −5.','2.7','将 −5 代入 s³+10s²+10Kᵦs+10 = 0，得 −125+250−50Kᵦ+10 = 0，因此 Kᵦ = 135/50。','Evaluate the characteristic polynomial at −5 and solve 135−50Kᵦ = 0.'],
 [3,'若已知闭环极点之一为 −5，其余两根是什么？','Find the other two roots given a pole at −5.','(−5 ± √17)/2~−1 和 −2~(−5 ± √33)/2~−2 和 −3','由已知根解得 Kᵦ = 2.7。用 s+5 除特征式，商为 s²+5s+2。判别式 25−8 = 17，两根都小于零。','Factor out s+5. The remaining quadratic s²+5s+2 has two negative roots.']
 ]}
] as const

export const mocks = [
 {name:'模拟 A · 建模与时域',note:'负反馈、阶跃响应、稳定性与稳态误差',rows:[
 [1,'传感器输出 yₘ = 0.8y+2，给定信号为 42。若比较器偏差为零，求实际输出 y。','Solve 0.8y+2 = 42 at zero error.','50','零偏差意味着反馈读数等于 42。先减偏置 2，再除以 0.8，得 50。','Remove the bias before dividing by the sensor gain.'],
 [2,'液槽截面积为 2 m²。某时刻入流为 0.07 m³/s，出流为 0.09 m³/s。液位变化率为多少 m/s？','Find the level rate for area 2 and net flow −0.02 in SI units.','-0.01','单位时间体积变化等于入流减出流，即 −0.02。用面积乘液位变化率等于体积变化率，故再除以 2。','Divide the net volume rate by area. A negative sign denotes a falling level.'],
 [4,'y′+4y=8，y(0)=3。若解写作 y(t)=a+b exp(−4t)，求 b。','Find the exponential coefficient for y′+4y=8 with y(0)=3.','1','先令导数为零得 a=2。再用 y(0)=a+b=3，解得 b=1。','The equilibrium is 2, so the transient starts at 3−2.'],
 [5,'零初值下，3y″+12y′+9y=6u′+12u。求传递函数的有限零点。','Find the finite zero of (6s+12)/(3s²+12s+9).','-2','分母为 3(s+1)(s+3)，分子为 6(s+2)，两者无公因子。令分子为零得 −2。','The numerator vanishes at −2 with no pole cancellation.'],
 [6,'前向为 2/(s+1) 与 3/(s+2) 串联，反馈系数为 2，负反馈。闭环首一特征多项式的常数项为多少？','Find the monic characteristic constant for 6/[(s+1)(s+2)] with negative feedback gain 2.','14','串联分子为 6。闭环从 1+GH=0 出发，展开得 (s+1)(s+2)+12=s²+3s+14。','Multiply the forward numerator by the feedback gain before adding it to the denominator.'],
 [7,'偏差 e=r−y，控制量 u=3e。对象满足 Y=(U+D)/(s+2)。令 r=0，扰动为幅值 10 的阶跃，求输出终值。','Find the final output for a step disturbance of 10 before 1/(s+2), with controller gain 3.','2','代入 u=−3y 得 (s+5)Y=D。闭环极点为 −5，扰动到输出的直流增益为 1/5，故终值为 2。','The disturbance path is 1/(s+5). Multiply its DC gain by 10.'],
 [8,'G=12/(8s+4)，零初值，施加幅值 3 的阶跃。求初始斜率 y′(0⁺)。','Find the initial slope of 12/(8s+4) for a step of size 3.','4.5','还原为 8y′+4y=12u。刚开始时 y=0，故 8y′=36，斜率为 4.5。','Use the differential equation at zero with u=3 and y=0.'],
 [9,'闭环特征式 4s²+16s+64。求阻尼比。','Find the damping ratio of 4s²+16s+64.','0.5','先除以 4，得到 s²+4s+16。ωₙ=4，2ζωₙ=4，所以 ζ=1/2。','Normalize the leading coefficient. Divide 4 by twice the natural frequency.'],
 [10,'从零起步的阶跃响应峰值为 6.9，终值为 6。求超调量（填百分数的数值）。','Find percent overshoot for a peak of 6.9 and final value of 6.','15','超出终值 0.9，用终值 6 作分母，0.9/6=0.15。转为百分数填 15。','Divide the excess by the final value and multiply by 100.'],
 [3,'特征根为 −2、−1±j5、−8，且各模态均存在。衰减最慢的模态对应的实部为多少？','Find the real part of the slowest mode among −2, −1±j5 and −8.','-1','比较包络 e⁻²ᵗ、e⁻ᵗ、e⁻⁸ᵗ。最接近虚轴的共轭根对应最慢衰减。','The least negative real part gives the slowest exponential decay.'],
 [11,'特征式为 s³+6s²+5s+2K，K>0。求渐近稳定区间的上界。','Find the upper stability boundary for s³+6s²+5s+2K.','15','首列为 1、6、(30−2K)/6、2K。第三项要求 K<15，第四项要求 K>0。','Enforce a strictly positive Routh column, giving 0<K<15.'],
 [11,'特征式 s³+2s²+3s+10 有几个右半平面根？','Count right half-plane roots of s³+2s²+3s+10.','2','首列为 1、2、−2、10。从正到负再从负到正，共改变两次。','The signs +,+,−,+ change twice.'],
 [12,'单位负反馈，L=5/(s+3)，输入为幅值 8 的阶跃。稳态误差是多少？','Find the error for a step of 8 with L=5/(s+3).','3','闭环极点为 −8。Kₚ=5/3，因此误差为 8/(1+5/3)=3。','The position constant is 5/3. Divide 8 by one plus that constant.'],
 [12,'单位负反馈，L=20/[s(s+5)]，r(t)=3+6t。求稳态误差。','Find the final error for 3+6t with L=20/[s(s+5)].','1.5','闭环 s²+5s+20 稳定。Ⅰ型系统对常值无静差，斜坡部分用 Kᵥ=20/5=4，得 6/4。','Only the ramp contributes. Its slope is 6 and the velocity constant is 4.'],
 [16,'单位负反馈，对象 1/(s+4)，控制器 Kₚ+Kᵢ/s。希望闭环特征根为 −2、−5，求 Kᵢ。','For plant 1/(s+4), choose the PI integral gain for poles −2 and −5.','10','实际特征式为 s²+(4+Kₚ)s+Kᵢ。目标式 (s+2)(s+5)=s²+7s+10。比较得到 Kₚ=3、Kᵢ=10。','Expand the desired polynomial and match its constant term.']
 ]},
 {name:'模拟 B · 根轨迹与校正',note:'根轨迹、频率响应、稳定裕度、校正与状态空间',rows:[
 [13,'单位负反馈 L=K/[s(s+2)(s+7)]，正增益根轨迹的渐近线交点实部是多少？','Find the asymptote centroid for K/[s(s+2)(s+7)].','-3','极点和为 −9，无有限零点。交点为 (极点和−零点和)/(3−0)=−3。','Divide the sum of poles by the three excess poles.'],
 [13,'L=K(s+5)/[s(s+2)(s+4)]，K>0。下列哪个点在常规根轨迹上？','Which test point lies on the positive-gain locus for poles 0,−2,−4 and zero −5?','−4.5~−6~−3~1','−4.5 右侧有 −4、−2、0 三个极点。其余测试点右侧分别有 4、2、0 个实奇点。','Exactly three real singularities lie to the right of −4.5.'],
 [13,'单位负反馈 L=K/[(s+1)(s+9)]，两条实轴分支相遇时 K 为多少？','Find the breakaway gain for K/[(s+1)(s+9)].','16','令 K=−(s+1)(s+9)，求导得 −2s−10=0，因此 s=−5。代回 K=−(−4)×4=16。','Differentiate K(s), solve s=−5 and evaluate the gain there.'],
 [11,'单位负反馈，L=K/[s(s+1)(s+4)]。K 从正值增至首次出现非零虚轴根时，振荡频率为多少 rad/s？','Find the imaginary-axis crossing frequency for K/[s(s+1)(s+4)].','2','闭环式为 s³+5s²+4s+K。代 s=jω，虚部 −ω³+4ω=0。取正根 2，实部给出 K=20。','Set the imaginary part to zero. The positive frequency is 2 and the corresponding gain is 20.'],
 [14,'G=15/(s+4)，输入 2sin(3t)，稳态输出幅值是多少？','Find the steady amplitude for 2sin(3t) through 15/(s+4).','6','分母模为 √(4²+3²)=5，增益为 15/5=3。再乘输入幅值得 6。','Multiply the input amplitude by the gain 15/5.'],
 [14,'一段串联通道的两级幅值分别为 0.2 和 0.5，总幅值折算成多少 dB？','Convert cascaded magnitudes 0.2 and 0.5 to dB.','-20','串联先乘得 0.1，再算 20 log₁₀(0.1)=−20 dB。','The product is one tenth, corresponding to −20 dB.'],
 [15,'L=10(1+s/5)/[s(1+s/2)(1+s/20)]。在 5<ω<20 时，渐近斜率为多少 dB/dec？','Find the asymptotic slope between 5 and 20 with an integrator, poles at 2 and 20, and a zero at 5.','-20','积分提供 −20，过 2 后降至 −40，过 5 后零点使斜率回升至 −20。20 处的极点尚未生效。','Sum the active slope contributions −20−20+20.'],
 [15,'单交越开环在幅值为 1 时相位为 −142°，求相位裕度（度）。','Find the phase margin for −142° at unity gain.','38','幅值为 1 即 0 dB，对应增益交越点。距 −180° 还差 38°。','Add 180 degrees to the phase at unity gain.'],
 [15,'在唯一的 −180° 相位交越处，开环幅值为 0.25。求增益裕度（倍数）。','Find the gain margin factor at a phase crossing of magnitude 0.25.','4','放大至临界幅值 1 所需倍数是 1/0.25=4。题目要求倍数，无需转分贝。','Take the reciprocal of the magnitude at the phase crossover.'],
 [16,'校正环节 C=(1+0.5s)/(1+0.05s) 属于哪类？','Classify (1+0.5s)/(1+0.05s).','超前校正~滞后校正~纯积分~纯比例','零点频率 2 低于极点频率 20。正频率下 arctan(0.5ω)−arctan(0.05ω)>0，所以相位超前。','The zero precedes the pole and the net added phase is positive.'],
 [16,'校正网络 C=(1+s)/(1+s/16)，求最大相位超前对应的角频率（rad/s）。','Find the frequency of peak lead for a zero at 1 and pole at 16.','4','对单级超前网络，最大超前位于两个转折频率的几何平均值，即 √(1×16)=4。','Take the geometric mean of the two corner frequencies.'],
 [16,'理想 PID 的三个系数分别为 2、3、0.5。某时刻偏差为 2，偏差积分为 4，变化率为 −6。求输出。','Evaluate an ideal PID with gains 2,3,0.5, error 2, integral 4 and derivative −6.','13','比例项为 4，积分项为 12，微分项为 −3。相加得 13，微分项要保留负号。','Add the three signed terms 4, 12 and −3.'],
 [17,'状态矩阵 A=[[0,1],[−6,−5]]。求较靠近虚轴的特征值。','Find the slower eigenvalue of A=[[0,1],[−6,−5]].','-2','det(sI−A)=s(s+5)+6=(s+2)(s+3)，其中 −2 离虚轴更近。','The roots are −2 and −3. The former decays more slowly.'],
 [17,'A=[[0,1],[−2,−3]]，B=[0,1]ᵀ，求能控矩阵 [B,AB] 的行列式。','Compute det[B,AB] for A=[[0,1],[−2,−3]], B=[0,1]ᵀ.','-1','计算 AB=[1,−3]ᵀ。列拼接为 [[0,1],[1,−3]]，行列式 0×(−3)−1×1=−1，故满秩。','The second column is [1,−3]ᵀ. The nonzero determinant implies controllability.'],
 [17,'A=[[−1,0],[0,−4]]，C=[1,0]。求两行分别为 C、CA 的能观矩阵的秩。','Find the observability rank for diagonal A with entries −1,−4 and C=[1,0].','1','CA=[−1,0]，两行相差一个负号，仅有一行线性独立。第二个状态无法从输出恢复。','Both rows are proportional. The second state is unobservable.']
 ]}
] as const
export const papers=[...sets,...mocks]
export const more:Record<string,string[]>={}
export const topic:Record<string,number>={}
export const paperIds=papers.map((paper,i)=>paper.rows.map(([unit,cn,en,key,why,whyEN],j)=>{
 const id=(20+i)+'-'+j
 more[id]=[cn,en,key,why,whyEN]
 topic[id]=unit
 return id
}))
export function context(id:string){
 const i=Number(id.split('-')[0])-20
 return i>=0&&i<sets.length?sets[i]:null
}

