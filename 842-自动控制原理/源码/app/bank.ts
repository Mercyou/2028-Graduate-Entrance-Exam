const data=`电镀槽温控|Bath temperature control|目标 r 减去测量值 y 得到偏差 e。控制器根据偏差改变加热功率，这就形成闭环。|Error e = setpoint r − measurement y. Adjusting heat from this error closes the loop.
设定 60 ℃，传感器读数 54 ℃。偏差 e 是多少 ℃？|Setpoint 60 °C, reading 54 °C. Find the error in °C.|6|60 − 54 = 6，正值表示温度偏低。|60 − 54 = 6. A positive error means the bath is too cold.
设定 60 ℃，实测 63 ℃。偏差是多少 ℃？|Target 60 °C, measured 63 °C. Find e in °C.|-3|60 − 63 = −3。要保留负号。|60 − 63 = −3. Keep the sign.
加热 10 分钟就停，完全不看温度。属于哪种控制？|Heating stops after ten minutes regardless of temperature. Which control scheme?|开环/Open loop~闭环/Closed loop|没有用温度修正加热动作。|The measured output never affects the heating command.
温控系统中，哪个是被控量？|Which variable is controlled in the bath?|槽液温度/Bath temperature~加热功率/Heater power~温度探头/Probe|目标是让槽液温度接近设定值。功率是操纵量。|Temperature is the quantity to regulate. Power is the manipulated input.
哪种方案能自动调节温度？|Which scheme regulates temperature automatically?|根据温差调功率/Adjust power from error~只显示报警/Show an alarm only~只记录温度/Log temperature only|执行器必须根据反馈采取动作。仅报警仍需人干预。|Feedback must change the actuator command. An alarm alone requires intervention.

负反馈与扰动|Negative feedback|先分清实际输出和测量值。控制器只能根据收到的信号计算偏差。|Separate actual output from measurement. The controller sees the sensor signal.
哪一项是外部扰动？|Which is an external disturbance?|突然补入冷水/Cold water enters~修改设定值/Setpoint change~读取传感器/Sensor reading|补水改变热平衡，却不属于控制指令。|Cold water changes the heat balance independently of the command.
实际 58 ℃，探头固定偏高 2 ℃，显示多少 ℃？|Actual temperature is 58 °C with a +2 °C sensor bias. Find the reading.|60|读数 = 58 + 2 = 60。|Reading = 58 + 2 = 60.
目标 60 ℃，实际 58 ℃，传感器显示 60 ℃。控制器看到的偏差是多少？|Target 60 °C, actual 58 °C, reading 60 °C. What error does the controller see?|0|比较器用读数计算，60 − 60 = 0。|The comparator uses the reading, so 60 − 60 = 0.
比例环节 u = 4e，若 e = 3，输出是多少？|For u = 4e and e = 3, find the output.|12|比例增益乘偏差，4 × 3 = 12。|Multiply error by gain, 4 × 3 = 12.
在正常加热模型中，温度升高时负反馈应怎样改变加热功率？|In a normal heater model, how should negative feedback react to rising temperature at a fixed target?|减小/Decrease~增大/Increase|测量值上升，偏差减小，比例加热指令随之减小。|Rising feedback reduces the error and hence the proportional heating command.

变化率与建模|Rates and models|平均变化率 = 输出变化量 ÷ 时间。简化热模型 C·dT/dt = 输入功率 − 散热功率。|Average rate is change over time. In a thermal model, C·dT/dt = input power − heat loss.
5 分钟从 50 ℃ 升至 60 ℃，平均每分钟升温几度？|From 50 to 60 °C in 5 min. Find the average rate in °C/min.|2|(60 − 50) ÷ 5 = 2。|Divide the 10-degree rise by 5 minutes.
4 秒内从 12 降至 6，平均变化率是多少？|A signal falls from 12 to 6 in 4 s. Find its average rate.|-1.5|(6 − 12)/4 = −1.5。|Final minus initial, divided by time, gives −1.5.
若 T(t) = 3t + 20，瞬时升温速率是多少？|For T(t) = 3t + 20, find the instantaneous rate.|3|直线的斜率恒为 3。|The slope of this line is always 3.
若 5·dT/dt = 12 − 2，求 dT/dt。|Solve 5·dT/dt = 12 − 2 for dT/dt.|2|净输入为 10，再除以 5。|Divide the net input of 10 by 5.
系统达到恒温，输入功率为 8 kW，散热功率为多少 kW？|At constant temperature with 8 kW input, find heat loss in kW.|8|变化率为零，所以输入等于散热。|At equilibrium net power is zero, so loss equals input.

复数与极点|Complex numbers|j² = −1。复数 a + bj 的模是 √(a² + b²)，实部 a 决定指数包络的增长或衰减。|j² = −1. The magnitude of a + bj is √(a² + b²). The real part sets growth or decay.
−2 + 3j 的实部是多少？|Find the real part of −2 + 3j.|-2|不含 j 的部分是 −2。|The term without j is −2.
4 − 5j 的虚部是多少？|Find the imaginary part of 4 − 5j.|-5|取 j 的系数，包含符号。|Use the signed coefficient of j.
求 3 + 4j 的模。|Find the magnitude of 3 + 4j.|5|√(9 + 16) = 5。|The magnitude is √25 = 5.
(2 + j)(2 − j) 等于多少？|Evaluate (2 + j)(2 − j).|5|平方差得到 4 − j² = 5。|Difference of squares gives 4 − (−1) = 5.
极点 −1 ± 2j 对应的振荡包络如何变化？|How does the envelope for poles −1 ± 2j evolve?|衰减/Decays~增大/Grows~不变/Constant|实部为 −1，包络与 exp(−t) 成正比。|The real part is −1, so the envelope decays as exp(−t).

拉普拉斯变换|Laplace transform|单位阶跃变为 1/s，exp(−at) 变为 1/(s+a)。初值为零时，求导对应乘 s。|A unit step maps to 1/s and exp(−at) to 1/(s+a). With zero initial values, differentiation multiplies by s.
单位阶跃的变换是什么？|What is the transform of a unit step?|1/s~s~1|常数 1 从 t = 0 起持续作用，变换为 1/s。|Integrating exp(−st) from zero to infinity gives 1/s for Re(s) > 0.
幅值为 5 的阶跃变换为 A/s。A 是多少？|A step of height 5 transforms to A/s. Find A.|5|线性变换保留常数倍。|Linearity preserves the multiplier 5.
exp(−3t) 的变换为 1/(s+a)，求 a。|The transform of exp(−3t) is 1/(s+a). Find a.|3|指数中的 −3 对应分母中的 +3。|The decay rate 3 gives s+3.
若 y(0) = 0，y′ 的变换是什么？|With y(0) = 0, what is the transform of y′?|sY(s)~Y(s)/s~Y(s)|一般式 sY(s) − y(0) 中初值项为零。|The initial term vanishes in sY(s) − y(0).
若 y(0) = 4，y′ 的变换为 sY(s) + b，求 b。|If y(0) = 4 and the transform of y′ is sY(s) + b, find b.|-4|代入 sY(s) − y(0)，所以 b = −4。|Substitution gives sY(s) − 4.

传递函数|Transfer functions|零初值下，传递函数 G(s) = Y(s)/U(s)。分母的根是极点，分子的根是零点，先约去公因子。|With zero initial conditions, G(s) = Y(s)/U(s). After cancellation, denominator roots are poles and numerator roots are zeros.
2y′ + y = 3u 的传递函数是什么？|Find the transfer function for 2y′ + y = 3u.|3/(2s+1)~(2s+1)/3~3/(s+2)|整理得 (2s+1)Y = 3U，再除以 U 和 2s+1。|Rearrange (2s+1)Y = 3U to isolate Y/U.
G(s) = 5/(s+4) 的极点是多少？|Find the pole of 5/(s+4).|-4|令 s+4 = 0。|Solve s+4 = 0.
G(s) = (s+2)/(s+5) 的零点是多少？|Find the zero of (s+2)/(s+5).|-2|令分子 s+2 = 0。|Set the numerator to zero.
G(s) = 6/(2s+3)，求直流增益 G(0)。|Find the DC gain of 6/(2s+3).|2|代入 s = 0 得 6/3。|At s = 0 the ratio is 6/3.
G(s) = 4/(s²+3s+2)，系统是几阶？|What is the order of 4/(s²+3s+2)?|2|分母最高次数为 2，无约消。|The denominator has degree two with no cancellations.

方框图化简|Block diagrams|串联相乘，并联按符号相加。负反馈闭环传递函数为 G/(1+GH)。|Multiply cascaded blocks, add parallel branches with their signs, and use G/(1+GH) for negative feedback.
增益 2 和 5 串联，总增益是多少？|Gains 2 and 5 are in series. Find the total gain.|10|信号依次放大，2 × 5 = 10。|The multipliers act successively, giving 10.
增益 3 和 4 并联相加，总增益是多少？|Gains 3 and 4 are added in parallel. Find the gain.|7|同一输入的两路输出相加，3 + 4 = 7。|Add the two outputs for the same input.
并联相减，正支路 8，负支路 3，等效增益是多少？|The positive branch has gain 8 and the negative branch 3. Find the net gain.|5|按加减号得到 8 − 3 = 5。|Apply the signs to get 8 − 3 = 5.
单位负反馈，G = 4，闭环增益是多少？|With unity negative feedback and G = 4, find the closed-loop gain.|4/5|H = 1，代入 4/(1+4)。|Set H = 1 to get 4/(1+4).
负反馈，G = 6，H = 1/2，闭环增益是多少？|For negative feedback with G = 6 and H = 1/2, find the closed-loop gain.|1.5|6/(1+6×0.5) = 6/4。|The loop gain is 3 so the result is 6/4.

闭环传递函数|Closed-loop models|单位负反馈下，若 G = K/(s+a)，则 T = K/(s+a+K)。|With unity negative feedback, G = K/(s+a) gives T = K/(s+a+K).
G = 3/(s+2)，单位负反馈后分母为 s+b，求 b。|For G = 3/(s+2) with unity negative feedback, find b in s+b.|5|分母加分子，s+2+3 = s+5。|Add 3 to the denominator s+2.
G = 3/(s+2)，单位负反馈后的极点是多少？|Find the closed-loop pole for G = 3/(s+2) with unity negative feedback.|-5|特征方程 s+5 = 0。|Solve the characteristic equation s+5 = 0.
G = 3/(s+2)，单位负反馈后的直流增益是多少？|Find the unity negative feedback DC gain for G = 3/(s+2).|3/5|闭环 3/(s+5) 在 s = 0 时为 3/5。|Evaluate 3/(s+5) at zero.
G = K/(s+2)，单位负反馈后极点为 −8，求 K。|G = K/(s+2) has a unity negative feedback pole at −8. Find K.|6|2 + K = 8，所以 K = 6。|The pole is −(2+K), giving K = 6.
若改为正反馈，闭环公式是哪一个？|Which expression describes positive feedback?|G ÷ (1−GH)~G ÷ (1+GH)~GH|从 Y = G(R+HY) 移项得 (1−GH)Y = GR。|Rearrange Y = G(R+HY) to get (1−GH)Y = GR.

一阶阶跃响应|First-order response|G = K/(Ts+1) 的单位阶跃响应为 K[1−exp(−t/T)]，T > 0。一个时间常数后达到终值的约 63.2%。|For T > 0, the unit step response is K[1−exp(−t/T)]. At time T it reaches about 63.2% of the final value.
G = 2/(5s+1)，时间常数是多少秒？|Find the time constant in seconds for 2/(5s+1).|5|分母常数为 1，s 的系数即 T。|The normalized coefficient of s is 5.
G = 6/(4s+2)，时间常数是多少秒？|Find the time constant in seconds for 6/(4s+2).|2|分子分母同除以 2，得到 3/(2s+1)。|Normalize to 3/(2s+1).
G = 3/(2s+1)，单位阶跃的终值是多少？|Find the final value for a unit step into 3/(2s+1).|3|稳定系统的单位阶跃终值等于直流增益 3。|For this stable system the final value equals its DC gain.
单位增益一阶惯性环节在 t = T 时，达到终值的百分之几？保留一位小数。|For a first-order lag at t = T, find the percentage of the final value to one decimal place.|63.2|100 × (1 − 1/e) ≈ 63.2。|Evaluate 100 × (1 − exp(−1)).
T = 4 秒，按 2% 误差带近似公式 4T，调节时间约多少秒？|For T = 4 s, estimate the 2% settling time using 4T.|16|4 × 4 = 16 秒。|Multiply the time constant by four.

二阶系统与阻尼|Second-order damping|标准分母 s² + 2ζωₙs + ωₙ² 中，ωₙ 是自然频率，ζ 是阻尼比。|In s² + 2ζωₙs + ωₙ², ωₙ is natural frequency and ζ is the damping ratio.
分母 s² + 4s + 16，求 ωₙ。|For s² + 4s + 16, find ωₙ.|4|ωₙ² = 16，取正根。|Take the positive square root of 16.
分母 s² + 4s + 16，求 ζ。|For s² + 4s + 16, find ζ.|1/2|2ζ × 4 = 4，得到 ζ = 0.5。|Solve 8ζ = 4.
ζ = 0.3 时属于哪种阻尼？|Classify ζ = 0.3.|欠阻尼/Underdamped~临界阻尼/Critical~过阻尼/Overdamped|0 < ζ < 1，响应包含衰减振荡项。|A ratio between zero and one gives decaying oscillations.
临界阻尼对应的 ζ 是多少？|What is ζ at critical damping?|1|ζ = 1 时两个实极点重合。|At ζ = 1 the two real poles coincide.
ζ = 0.6，ωₙ = 5，求阻尼振荡频率 ωd。|For ζ = 0.6 and ωₙ = 5, find the damped frequency.|4|ωd = 5√(1−0.6²) = 4。|Multiply 5 by √(1−0.36) = 0.8.

动态性能指标|Transient performance|超调量看峰值超过终值的比例。调节时间看响应何时进入误差带并始终留在里面。|Overshoot compares the peak with the final value. Settling time requires the response to stay inside the tolerance band.
从零起步，终值 50，峰值 60，超调百分数是多少？|Starting at zero, the peak is 60 and final value 50. Find percent overshoot.|20|(60−50)/50 × 100 = 20。|Divide the excess of 10 by 50 and multiply by 100.
终值 100，2% 误差带的下界是多少？|For a final value of 100, find the lower 2% limit.|98|100 × 0.98 = 98。|Subtract 2% of 100.
响应在 2 秒进入误差带，3 秒又离开，5 秒起始终留在带内。调节时间是多少秒？|The response enters the band at 2 s, exits at 3 s and stays inside from 5 s. Find settling time in seconds.|5|须从此以后不再越界。|Only the last entry is permanent.
ωd = π rad/s，按 tp = π/ωd，首次峰值时间是多少秒？|For ωd = π rad/s, find peak time in seconds using tp = π/ωd.|1|π/π = 1。|The factors of π cancel.
ζ = 0.5，ωₙ = 4，按 4/(ζωₙ) 估算 2% 调节时间，单位秒。|Estimate 2% settling time in seconds with 4/(ζωₙ) for ζ = 0.5 and ωₙ = 4.|2|4/(0.5 × 4) = 2。这是近似值。|The estimate is 4/2 = 2, not an exact crossing time.

稳定性与劳斯判据|Stability and Routh test|连续系统渐近稳定要求全部特征根实部为负。劳斯表第一列符号变化次数等于右半平面根数，特殊情形需先处理。|Asymptotic stability requires all roots in the open left half-plane. After handling special cases, Routh first-column sign changes count right-half-plane roots.
特征根为 −2 和 −5，是否渐近稳定？|Are roots −2 and −5 asymptotically stable?|稳定/Stable~不稳定/Unstable|两个实部均为负。|Both roots lie strictly to the left.
特征根为 1 和 −4，有几个右半平面根？|For roots 1 and −4, how many lie in the right half-plane?|1|只有 1 的实部为正。|Only the root at 1 has a positive real part.
特征根为 ±j，系统是否渐近稳定？|With roots ±j, is the system asymptotically stable?|否/No~是/Yes|虚轴上的简单根对应持续振荡，不会衰减至零。|Simple imaginary poles produce persistent oscillation.
劳斯表第一列为 1，3，−2，4。有几个右半平面根？|Routh first column is 1, 3, −2, 4. Count right-half-plane roots.|2|正变负一次，负变正一次。|There are two sign changes.
s³ + 2s² + 3s + K 稳定时 0 < K < b，求 b。|For s³ + 2s² + 3s + K, stability requires 0 < K < b. Find b.|6|第一列为 1，2，(6−K)/2，K，必须同为正。|All entries 1, 2, (6−K)/2 and K must be positive.

稳态误差|Steady-state error|稳定的单位负反馈系统中，阶跃误差为 A/(1+Kp)，单位斜坡误差为 1/Kv。Kp = lim G，Kv = lim sG，均取 s→0。|For stable unity negative feedback, step error is A/(1+Kp) and unit ramp error is 1/Kv. Evaluate G and sG at the limit s→0.
G = 6/(s+2)，位置误差系数 Kp 是多少？|For G = 6/(s+2), find the position constant Kp.|3|代入 s = 0 得 6/2。|Evaluate 6/2 at zero.
Kp = 3，单位阶跃稳态误差是多少？|For Kp = 3, find unit step steady-state error.|1/4|1/(1+3) = 1/4。|The error is one quarter of the input.
Kp = 4，阶跃幅值为 10，稳态误差是多少？|For Kp = 4 and step height 10, find steady-state error.|2|10/(1+4) = 2。|Scale the unit step error by ten.
G = 8/[s(s+2)]，速度误差系数 Kv 是多少？|Find Kv for G = 8/[s(s+2)].|4|sG = 8/(s+2)，取 s→0。|Cancel s and evaluate 8/(s+2) at zero.
Kv = 4，单位斜坡稳态误差是多少？|For Kv = 4, find the unit ramp error.|1/4|单位斜坡误差为 1/Kv。|Take the reciprocal of Kv.

根轨迹基础|Root locus|正增益根轨迹从开环极点出发，走向开环零点或无穷远。实轴上测试点右侧的实零点与实极点总数为奇数时，该点在轨迹上。|For positive gain, branches start at open-loop poles and end at zeros or infinity. On the real axis, count real poles and zeros to the right with multiplicity. An odd count qualifies.
开环有 4 个极点、1 个零点，根轨迹有几条分支？|There are four open-loop poles and one zero. Count the branches.|4|分支数等于开环极点数。|One branch starts at each pole.
4 个极点、1 个零点，有几条分支通向无穷远？|With four poles and one zero, how many branches end at infinity?|3|极点数减零点数为 4 − 1。|Subtract finite zeros from poles.
开环极点为 0、−4，无零点。−2 在正增益根轨迹上吗？|Poles at 0 and −4, no zeros. Is −2 on the positive-gain locus?|在/Yes~不在/No|−2 右侧只有 0，一个是奇数。|Only the pole at zero lies to the right.
开环极点为 0、−4，无零点。−5 在正增益根轨迹上吗？|Poles at 0 and −4, no zeros. Is −5 on the positive-gain locus?|不在/No~在/Yes|右侧有两个极点，数量为偶数。|Two poles lie to the right, an even count.
K/[s(s+4)] 单位负反馈，两个实根重合时的 s 是多少？|With unity negative feedback and K/[s(s+4)], where do the real roots meet?|-2|s²+4s+K = (s+2)²+K−4，K = 4 时重根为 −2。|Complete the square. At K = 4 both roots equal −2.

频率响应|Frequency response|令 s = jω。幅值看模，相位看角度，分贝值为 20 log₁₀ 幅值。|Set s = jω. Magnitude is the modulus, phase is the angle, and gain in dB is 20 log₁₀ of the magnitude.
G = 1/(s+1)，ω = 0 时幅值是多少？|Find the magnitude of 1/(s+1) at ω = 0.|1|代入 s = 0 得 1。|At zero frequency G = 1.
G = 1/(s+1)，ω = 1 时相位为多少度？|Find the phase of 1/(s+1) at ω = 1 in degrees.|-45|1+j 的相角是 45°，取倒数后变为 −45°。|The reciprocal negates the 45° angle of 1+j.
幅值为 10，对应多少 dB？|Convert magnitude 10 to dB.|20|20 log₁₀ 10 = 20。|The base-ten logarithm of ten is one.
幅值为 0.1，对应多少 dB？|Convert magnitude 0.1 to dB.|-20|20 log₁₀ 0.1 = −20。|The logarithm is −1.
G = 1/s，在正频率下相位为多少度？|Find the phase of 1/s in degrees at positive frequency.|-90|1/(jω) = −j/ω，指向负虚轴。|The response points down the imaginary axis.

伯德图与稳定裕度|Bode plots and margins|一阶极点使渐近斜率减少 20 dB/dec。常规单交越系统在 0 dB 处的相位裕度为 180° + 开环相位。|Each first-order pole lowers the asymptotic slope by 20 dB/dec. For a standard single crossover, phase margin equals 180° plus phase at 0 dB.
1/(0.2s+1) 的转折频率是多少 rad/s？|Find the corner frequency of 1/(0.2s+1) in rad/s.|5|转折频率为时间常数的倒数。|Compute 1/0.2.
两个一阶惯性环节串联，高频渐近斜率是多少 dB/dec？|Two first-order lags in series. Find the high-frequency slope in dB/dec.|-40|每个贡献 −20，两者相加。|Add two slopes of −20.
0 dB 处相位为 −135°，相位裕度是多少度？|Phase at 0 dB is −135°. Find phase margin in degrees.|45|180 − 135 = 45。|Add 180° to −135°.
0 dB 处相位为 −195°，相位裕度是多少度？|Phase at 0 dB is −195°. Find phase margin in degrees.|-15|180 − 195 = −15，负号要保留。|The phase is 15° below −180°.
相位为 −180° 时增益为 −8 dB，增益裕度是多少 dB？|At −180° the gain is −8 dB. Find the gain margin in dB.|8|从 −8 dB 到 0 dB 还差 8 dB。|It takes an 8 dB increase to reach unity gain.

PID 与校正|PID and compensation|P 看当前偏差，I 累加过去偏差，D 看偏差变化率。用理想模型 u = Kp·e + Ki·∫e dt + Kd·de/dt。|P uses current error, I accumulates it, and D uses its rate of change. The ideal output is the sum of these terms.
Kp = 3，当前偏差为 −2，比例项是多少？|Kp = 3 and error is −2. Find the proportional term.|-6|3 × (−2) = −6。|Multiply gain by signed error.
积分初值为零，偏差恒为 2，持续 4 秒，Ki = 0.5，积分项是多少？|Zero initial integral, error 2 for 4 s, Ki = 0.5. Find the I term.|4|积分面积为 8，乘 0.5 得 4。|The area is 8. Multiply by 0.5.
偏差变化率为 −3，Kd = 2，微分项是多少？|Error rate is −3 and Kd = 2. Find the D term.|-6|微分增益乘变化率。|Multiply the rate by 2.
哪一项对高频测量噪声最敏感？|Which ideal term is most sensitive to high-frequency measurement noise?|微分/D~积分/I~比例/P|快速变化会产生很大的导数。|Fast fluctuations produce large derivatives.
希望在交越频率附近增加正相位，通常使用哪种校正？|Which compensator typically adds positive phase near crossover?|超前/Lead~滞后/Lag|超前网络能在选定频段提供正相位。|Lead compensation adds phase over a selected band.

状态空间入门|State space|连续线性系统 x′ = Ax + Bu，y = Cx + Du。n 个状态、m 个输入、p 个输出对应不同矩阵维度。|For x′ = Ax + Bu and y = Cx + Du, dimensions depend on n states, m inputs and p outputs.
3 个状态，状态矩阵 A 有几行？|For three states, how many rows does A have?|3|每个状态对应一条状态方程，A 为 3 × 3。|Each state needs one equation, so A is 3 by 3.
3 个状态、2 个输入，B 有几列？|With three states and two inputs, how many columns does B have?|2|B 为 n × m，列数等于输入数。|B has one column per input.
3 个状态、1 个输出，C 有几列？|With three states and one output, how many columns does C have?|3|C 为 p × n，所以是 1 × 3。|C maps three states to one output.
若 x′ = −2x + 3u，x = 4，u = 1，求 x′。|For x′ = −2x + 3u, x = 4 and u = 1, find x′.|-5|−8 + 3 = −5。|Substitute the state and input to get −5.
A 为对角矩阵，对角元是 −1、−3。零输入时状态趋向哪里？|A is diagonal with entries −1 and −3. With zero input, where does the state tend?|原点/Origin~无穷远/Infinity~持续振荡/Oscillation|两个特征值都为负，两项指数都衰减至零。|Both eigenvalues are negative, so both modes decay to zero.

综合一 · 温控回路|Case A · Temperature loop|教学模型 G = 2/(5s+1)，比例控制器 K = 2，单位负反馈。输入为 10 ℃ 的阶跃增量，初始偏差变量均为零。|The plant is 2/(5s+1), proportional gain 2, unity negative feedback. Apply a 10 °C step change from zero initial deviations.
前向通道 KG 的直流增益是多少？|Find the DC gain of KG.|4|K × G(0) = 2 × 2 = 4。|Multiply both DC gains.
闭环传递函数分母写作 5s+b，分子为 4。求 b。|Write the closed loop as 4/(5s+b). Find b.|5|4/(5s+1) 经过负反馈得到 4/(5s+1+4)。|Unity feedback adds 4 to the denominator.
闭环时间常数是多少秒？|Find the closed-loop time constant in seconds.|1|4/(5s+5) 化为 0.8/(s+1)，所以 T = 1。|Normalize the denominator to s+1.
槽温最终增加多少 ℃？|Find the final temperature rise in °C.|8|闭环直流增益为 0.8，乘以阶跃幅值 10。|The closed-loop DC gain is 0.8, so the rise is 8.
稳态偏差是多少 ℃？|Find the steady-state error in °C.|2|目标增量 10 减去实际增量 8。|Subtract the actual rise of 8 from the requested rise of 10.

综合二 · 伺服定位|Case B · Position servo|单位负反馈，开环传递函数 L = 16/[s(s+4)]。按标准二阶模型分析单位阶跃响应。|With unity negative feedback and open-loop L = 16/[s(s+4)], analyze the unit step using a standard second-order model.
闭环特征多项式写成 s² + 4s + b，求 b。|Write the characteristic polynomial as s² + 4s + b. Find b.|16|由 1+L = 0 得 s(s+4)+16 = 0。|Clear the denominator in 1+L = 0.
自然频率 ωₙ 是多少 rad/s？|Find the natural frequency in rad/s.|4|由 ωₙ² = 16 得 4。|Take the positive square root of 16.
阻尼比 ζ 是多少？|Find the damping ratio.|1/2|2ζωₙ = 4，所以 ζ = 4/8。|Match the linear term, giving 4/8.
两个闭环极点的实部各是多少？|Find the real part shared by the two closed-loop poles.|-2|两根为 −2 ± j√12，实部为 −2。|Completing the square gives (s+2)²+12, so the real part is −2.
单位阶跃稳态误差是多少？|Find the unit step steady-state error.|0|闭环稳定，直流增益为 16/16 = 1，误差为 1−1。|The stable closed loop has unity DC gain, so the error vanishes.`
export const units=data.split('\n\n').map(part=>part.split('\n')[0].split('|'))
export const ids=(i:number)=>Array.from({length:5},(_,j)=>i+'-'+j)
export const questions:Record<string,string[]>={}
data.split('\n\n').forEach((p,i)=>p.split('\n').slice(1).forEach((q,j)=>questions[i+'-'+j]=q.split('|')))
export const pool=Object.keys(questions)
export function num(input:string){
 const s=input.trim().replace(/[−－]/g,'-').replace(/[／]/g,'/').replace(/[０-９]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)).replace(/\s*\/\s*/g,'/')
 const a=s.split('/')
 if(a.length>2||a.some(x=>!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(x)))return NaN
 return Number(a[0])/Number(a[1]??1)
}
export function correct(a:string,b:string){return b.includes('~')?a===b.split('~')[0]:Math.abs(num(a)-num(b))<1e-7}
