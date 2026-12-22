import {useState} from 'react'
import {RotateCcw} from 'lucide-react'
export function response(z:number,w:number,t:number){
 const a=w*t
 if(z===1)return 1-(1+a)*Math.exp(-a)
 if(z>1){let b=Math.sqrt(z*z-1);return 1-((z+b)*Math.exp((-z+b)*a)-(z-b)*Math.exp((-z-b)*a))/(2*b)}
 let b=Math.sqrt(1-z*z)
 return 1-Math.exp(-z*a)*(Math.cos(b*a)+z/b*Math.sin(b*a))
}
export default function Lab(){
 const [z,Z]=useState(.35),[w,W]=useState(3)
 const over=z>=1?0:100*Math.exp(-Math.PI*z/Math.sqrt(1-z*z))
 const end=Math.ceil(Math.max(9/w,6/(z*w),z>1?10*z/w:0))
 const x=(t:number)=>54+648*t/end,y=(v:number)=>270-v*130
 let path='',last=0
 for(let i=0;i<=4000;i++){const t=i/4000*end,v=response(z,w,t);if(Math.abs(v-1)>.02)last=i+1
 if(i%4===0)path+=(i?'L':'M')+x(t).toFixed(2)+' '+y(v).toFixed(2)}
 const settle=last*end/4000
 return <><p className="note">拖动阻尼比 ζ 和自然频率 ωₙ，观察二阶系统对单位阶跃的响应。<span className="translation">Adjust damping and natural frequency to explore the unit step response.</span></p>
 <section className="panel lab"><div className="row"><b>单位阶跃响应 · Step response</b><button onClick={()=>{Z(.35);W(3)}}><RotateCcw size={16}/>重置</button></div>
 <svg className="plot" viewBox="0 0 730 320" role="img" aria-label="二阶阶跃响应曲线，横轴时间，纵轴输出">
 {[0,.5,1,1.5,2].map(a=><g key={a}><path d={'M54 '+y(a)+'h648'} stroke="#e0e7f6"/><text x="41" y={y(a)+6} textAnchor="end">{a}</text></g>)}
 {[0,1,2,3,4].map(i=><g key={i}><path d={'M'+x(i*end/4)+' 10v260'} stroke="#e0e7f6"/><text x={x(i*end/4)} y="301" textAnchor="middle">{i*end/4}s</text></g>)}
 <path d="M54 140H702" stroke="#54bf9b" strokeWidth="6" opacity=".25"/><path d="M54 140H702" stroke="#11825d" strokeDasharray="6 6" strokeWidth="2"/>
 <path d={'M'+x(settle)+' 10v260'} stroke="#de812b" strokeWidth="2" strokeDasharray="6 5"/>
 <path d={path} fill="none" stroke="#3757d6" strokeWidth="4" strokeLinejoin="round"/></svg>
 <div className="metrics"><div>阻尼状态<b>{z<1?'欠阻尼':z===1?'临界阻尼':'过阻尼'}</b></div><div>超调量<b>{over.toFixed(1)}%</b></div><div>调节时间 ±2%<b>{settle.toFixed(2)} s</b></div></div>
 <div className="controls">{[[z,Z,'阻尼比 · Damping ratio',.1,1.6,.05],[w,W,'自然频率 · Natural frequency',1,8,.25]].map(([v,set,title,min,max,step]:any)=><label key={title}>{title}<b>{v.toFixed(2)}{min===1?' rad/s':''}</b><input type="range" min={min} max={max} step={step} value={v} onChange={e=>set(+e.target.value)}/></label>)}</div>
 <p>绿色虚线是目标值 1，橙线是估算的调节时间。蓝线在此之后始终处于 0.98 至 1.02 之间。</p>
 <p className="hint">试一试，固定 ωₙ = 3，把 ζ 从 0.35 调到 1。观察超调消失后，再增大阻尼会怎样。<span className="translation">Keep ωₙ at 3. Raise ζ from 0.35 to 1 and then higher. What happens to the response speed?</span></p>
 <small>教学模型 G(s) = ωₙ² / (s² + 2ζωₙs + ωₙ²)，零初值，无额外零点。调节时间由采样估计。</small></section></>
}
