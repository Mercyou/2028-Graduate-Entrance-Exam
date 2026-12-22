export const sections:number[]=[]
type Add=(name:string,title:string,tip:string,guide:string,raw:string,passage?:string,cn?:string)=>void
export function extend(add:Add){
function block(g:number,name:string,title:string,tip:string,guide:string,raw:string,passage='',cn=''){
 sections.push(g);add(name,title,tip,guide,raw,passage,cn)
}
function series(raw:string){
 for(const pack of raw.trim().split('\n@')){
 const [head,...data]=pack.split('\n')
 const [g,name,title,tip]=head.split('|')
 const rows=data.map(s=>s.split('|'))
 if(rows.length!==5)throw Error(name+' '+rows.length)
 const questions=rows.map(([s,word,en,cn,why],j)=>{
 const sentence=s.replace('_',word),other=[...rows.slice(j+1),...rows.slice(0,j)].slice(0,3)
 const type=(j+Number(g))%5
 const k=type===0||type===3?3:type===1||type===4?2:1
 const choices=[rows[j],...other].map(r=>r[k])
 const prompt=k===1?s.replace('_','____')+' ('+cn+')':sentence
 const hints=k===3?'结合上下文，'+word+' 在这里指什么？':k===2?'哪项最能改写「'+word+'」的意思？':'选择符合括号内提示和句意的原文表达。'
 return [prompt,hints,choices.join('/'),why+'。'+word+' 表示“'+cn+'”。',word+' here means “'+en+'”. Read the complete sentence again. '+sentence,...other.map(r=>r[1]+' 表示“'+r[3]+'”，对应 '+r[2]+'。'+r[4]+'。')].join('|')
 })
 block(+g,name,title,tip,'Read the whole sentence first. For each option, check the meaning against the surrounding words.',questions.join('\n'))
 }
}
series(`0|因果关系|Causes and consequences|把因果关系画成从原因指向结果的箭头。留意动词后面究竟接哪一端。
The delay _ a shortage of parts.|stemmed from|was caused by|源于|零件短缺发生在前，交货延误是后果
Heavy rain _ the cancellation of flights.|led to|resulted in|导致|暴雨是起因，航班取消是结果
The discount _ some of the extra cost.|offset|made up for|抵消|降价减少了顾客原本需要多付的钱
A copy of the file _ permanent data loss.|prevented|stopped|避免了|有备份便能恢复数据，损失没有发生
Falling demand _ an existing cash shortage.|aggravated|made worse|加剧|existing 说明问题原已存在，需求下降使它恶化
@0|研究结论的强弱|Degrees of certainty|读到研究结论时检查证据能支持多强的判断。能提示可能性的证据不一定能证明因果。
The small trial _ that the drug might help.|suggests|points to the possibility|提示|might 和小样本都限制了结论的强度
The second test _ the original measurement.|confirmed|verified|证实|第二次检测与原来的数值一致
The lack of records _ a precise estimate.|rules out|makes impossible|排除可能|记录不足使精确估计无法实现
New evidence _ the claim that the two events were unrelated.|undermines|weakens|削弱|证据使原来声称无关的说法不再可靠
The model _ constant prices throughout the year.|assumes|takes as given|假定|全年价格不变被当作运算前提
@0|替换与保留|Change and continuity|先判断对象有没有消失，再看它是被替换、修改还是暂时停用。
The school will _ paper forms with an online system.|replace|substitute something new for|替换|with 后面给出新系统，前面是旧表格
The factory will _ the old equipment over three years.|phase out|gradually discontinue|逐步淘汰|over three years 表明过程分阶段完成
We will _ the existing password policy.|retain|keep|保留|existing 指已经生效的规定
The company will _ the service after a two-week break.|resume|restart|恢复|after a break 表示中断后继续
Editors may _ a draft to clarify its meaning.|revise|amend|修改|目的是把草稿写得更清楚，原稿是修改基础
@0|信息与披露|Reporting evidence|区分资料来自哪里、是否可靠、有没有公开。
The council refused to _ the names of applicants.|disclose|make public|披露|names 是原本未公开的个人信息
The editor tried to _ the date against public records.|verify|check the accuracy of|核实|against 表示拿公开记录作比对
The writer failed to _ the source of the quotation.|cite|give a reference to|引用并注明|quotation 需要标明出处
Several witnesses gave accounts that _ each other.|contradicted|conflicted with|相互矛盾|几份证词之间不能同时成立
The table _ figures from three separate reports.|combines|brings together|汇集|from three reports 说明多个来源被放到同一张表里
@0|成本与收益|Costs and returns|成本、价格、收入与利润指不同的量，把每个数和它的计算方式对应起来。
Sales generated enough _ to cover operating costs.|revenue|income from sales|营业收入|销售带来的钱尚未扣除成本
The firm made a small _ after paying all expenses.|profit|net gain|利润|after paying all expenses 表明费用已经扣除
Each order carries a fixed delivery _.|fee|service charge|服务费|delivery 表明这笔钱用于具体服务
The city offered a _ to lower the cost of solar panels.|subsidy|financial support|补贴|政府出资以降低用户支付的成本
Customers can request a full _ if the item is faulty.|refund|repayment to a buyer|退款|商品有问题，买家要求退还已付款
@0|增长与波动|Patterns of change|分别看变化的方向、速度和持续时间，别把到达峰值理解成一直上涨。
Demand _ in July and declined in August.|peaked|reached its highest point|达到峰值|八月回落说明七月处在高点
Prices _ between ten and twelve dollars.|fluctuated|moved up and down|波动|between 给出变化区间
The population _ after a decade of rapid growth.|levelled off|stopped rising and became stable|趋于平稳|此前快速增长，此后曲线变平
Ticket sales _ after the unexpected closure.|plunged|fell sharply|骤降|突然关闭造成售票量快速下跌
Productivity _ gradually as workers gained experience.|improved|got better|提高|工人积累经验后，生产效率变好
@0|分配与资源|Allocation and scarcity|找出资源从谁手中转向谁，以及是否有明确的使用限制。
The university _ funds to three new labs.|allocated|assigned for a purpose|分配|to 后列出资金投向
Dry weather _ the town’s water reserves.|depleted|used up much of|大量消耗|干旱使储水量持续减少
The museum _ its space by adding a second floor.|expanded|increased|扩大|新增一层使可用面积增加
The city _ water use during the drought.|restricted|limited|限制|干旱期间对用水设限
The two schools _ their resources to build a library.|pooled|combined for joint use|集中共用|两校共同建设，资源合并使用
@0|公共政策|Policy decisions|区分提议、批准、执行、暂停和废止，原文停在哪一步，答案就停在哪一步。
A committee _ a ban but no vote has been held.|proposed|put forward|提议|尚未投票，措施仍处于建议阶段
The council _ the budget by a narrow majority.|approved|formally accepted|批准|多数票表明已经通过表决
Inspectors _ the rules by issuing fines.|enforced|made people follow|强制执行|罚款是保证规则被遵守的手段
The school _ the rule for one week.|suspended|temporarily stopped applying|暂停实施|for one week 限定了停用时间
Parliament _ the outdated law permanently.|repealed|formally abolished|废止|permanently 表明法律正式失效
@0|偏好与心理|Motives and choices|面对行为研究，分清主观偏好、预测、习惯和顾虑。
Most participants _ a short walk to a bus ride.|preferred|liked better|更喜欢|prefer A to B 表示 A 更受青睐
Several customers _ to enter their card details.|hesitated|paused in uncertainty|犹豫|填写支付信息前停下来，体现不确定
People often _ how much they can finish in an hour.|overestimate|judge too highly|高估|设想能做的事情多于实际
New employees _ their colleagues for advice.|turn to|seek help from|求助于|for advice 指明寻求建议的目的
Children soon _ to the unfamiliar routine.|adapted|adjusted|适应|从陌生到逐渐习惯，搭配 adapt to
@0|让步和转折|Concession and contrast|分清介词、连词和连接副词，再看前后分句的逻辑关系。
_ the high price, the course attracted many applicants.|Despite|In spite of|尽管|后面是名词短语，昂贵却仍受欢迎
The first test failed. _, the team tried again.|Nevertheless|Even so|尽管如此|前文是挫折，后文却继续尝试
Sales rose in rural areas, _ they fell in cities.|whereas|while in contrast|然而|同一指标在两个地区方向相反
The service was cheap. _, it was reliable.|Moreover|In addition|此外|便宜和可靠是并列的两项优点
We missed the train. _, we arrived late.|Consequently|As a result|因此|前句交代原因，后句是后果
@0|数量的边界|Quantifiers|把数量限定词换成不等式，区分上限、下限、近似和占比。
The hall can hold _ 80 people, but no more.|up to|at most|最多|80 是上限
You must submit _ two references, and more are welcome.|at least|no fewer than|至少|两封是最低要求
The trip takes _ an hour, depending on traffic.|roughly|approximately|大约|交通情况使时长并不精确
_ the applicants were under 25, a share of 52 percent.|Just over half of|Slightly more than half of|略多于一半|52% 比 50% 高两个百分点
_ anyone noticed the error except the editor.|Hardly|Scarcely|几乎没有|except the editor 突出只有极少数人注意到
@0|一个词的不同用法|Beyond literal meanings|把常见名词放进动词的位置，观察其后宾语怎样决定含义。
The team will _ a survey next month.|conduct|carry out|开展|survey 是一项要执行的调查
The company must _ the cost of repairs.|bear|pay for|承担|宾语是费用，表示由谁负担
The evidence does not _ the conclusion.|support|justify|支持|证据与结论之间是论证关系
The course will _ a range of topics.|cover|deal with|涵盖|topics 指课程涉及的内容范围
A sudden noise may _ a safety alarm.|trigger|set off|触发|噪声使警报开始响
`.trim())
series(`1|定语从句的落点|Relative clauses|先找被修饰的名词，再看关系词在从句里缺什么成分。
The engineers _ the fault stayed late.|who identified|the people who found|发现故障的|who 指向 engineers，在从句里负责执行 identify
The report _ has been revised.|that you cited|the one you referred to|你引用的|从句已有主语 you，that 在 cited 后作宾语
This is the town _ I grew up.|where|in which|在那个地方|从句缺地点状语，可还原成 in the town
We hired a writer _ books you know.|whose|belonging to the writer|其作品为你熟知的|whose 把 writer 和 books 连成所属关系
They cancelled the trip, _ everyone.|which surprised|and that decision amazed|这件事令大家意外|逗号后 which 概括取消行程整件事
@1|名词性从句|Clauses as nouns|先把长从句缩成一个名词，再判断它在主句里担当什么角色。
_ remains uncertain.|Whether it will work|The question of its success|能否奏效|整个 whether 从句是 remains 的主语
We finally discovered _ the delay.|what caused|the reason for|延误的原因|what 在宾语从句里作 caused 的主语
The problem is _.|that time is limited|a shortage of time|时间有限|is 后的表语从句说明问题实质
The news _ spread quickly.|that the lab had closed|of the lab’s closure|实验室关闭的消息|从句说明 news 的具体内容，that 不作成分
Please tell us _ you chose this method.|why|for what reason|为何|间接疑问句要用陈述语序 you chose
@1|非谓语与逻辑主语|Reduced clauses|还原省略的主语，看它主动执行动作还是承受动作。
_ from a distance, the building looks small.|Seen|When viewed|从远处看去|建筑物是被观察的对象，所以用过去分词
_ the noise, Mia turned around.|Hearing|When she heard|听到声音后|Mia 主动听见，分词与主句共享同一主语
_ waste, the team measured every portion.|To reduce|In order to cut|为了减少|不定式放在句首交代称量的目的
The storm blocked the road, _ deliveries.|delaying|and consequently slowed|因而耽搁了|逗号后说明封路产生的结果
_ the test, she filed the report.|Having finished|After completing|完成测试之后|完成式表示先完成测试，后提交报告
@1|倒装还原|Inversion|先把助动词放回主语后面，再保留句首限制语的范围。
_ such a quiet station.|Rarely have I seen|I have seldom seen|我很少见到|否定副词前置触发部分倒装，保留很少的语气
_ the mistake.|Only then did he realize|He did not recognize until that moment|直到那时他才意识到|then 限制的是意识到的时间
_ the door be left open.|Under no circumstances should|In no situation should|任何情况下都不应|否定短语覆盖整条规定
_ more time, I would have checked again.|Had I been given|If I had received|假如当时得到|过去完成时省略 if，将 had 提到主语前
_ that we missed our stop.|So tired were we|We were so exhausted|我们如此疲惫|so 与后面的 that 搭配表示程度和结果
@1|否定的范围|Negative scope|先圈出否定词，再找到它具体限制的对象。
_ student passed the test.|Not every|Not all students passed|并非每个|否定的是全部通过，无法断定全部失败
The result is _ certain.|by no means|not at all|绝非|by no means 是强否定，不是轻微保留
The plan is _ a temporary fix.|nothing more than|merely|仅仅是|把方案作用限制在临时补救上
We _ ignore the warning.|cannot afford to|must not risk trying to|不能冒险去|afford 在此指承担后果，不涉及价格
No one was _ the rules.|exempt from|free of the obligation to follow|可以免于遵守|句首 No one 已经否定，合起来表示人人都要遵守
@1|条件和例外|Conditions and exceptions|看清谁是条件，谁是条件成立时的结果。
The offer stands _ you reply today.|provided that|on condition that|条件是|今天回复是报价有效的前提
You cannot enter _ you show your pass.|unless|if you do not|除非|没有通行证就不能进入，主句已有否定词
Call us _ the system fails.|in case|if it happens that|万一|系统故障是一种可能出现的情形
_ the final page, the file is complete.|Except for|Apart from|除去|最后一页是对完整性判断的例外
_ the price rises, demand may remain strong.|Even if|Even supposing that|即使|提出一种假设，并说明它未必改变结果
@1|插入语和限定|Parenthetical remarks|两条逗号间的成分可先移走看主干，翻译时再补回信息来源或限制。
The project, _, is ahead of schedule.|according to its director|as its director reports|据负责人所说|这句话注明观点来源，作者未亲自确认
The plan, _, should work.|in theory|in principle|理论上|限定为理论判断，实际效果仍待验证
The results, _, were disappointing.|to our surprise|unexpectedly|出乎我们的意料|插入语写出预期与现实的落差
One tool, _ the new scanner, saved hours.|namely|specifically|也就是|后面准确指出前面所说的工具
The cost, _, is manageable.|at least for now|for the time being|至少目前|只限定当前阶段，没有预测长期成本
@1|比较结构|Comparisons|先找比较的两端和比较的指标。避免把相对变化读成绝对结论。
The journey took _ we expected.|twice as long as|double the time|耗时为预期两倍|twice as long as 表示总时长是原来的两倍
The new model is _ than its predecessor.|far less reliable|much more prone to failure|可靠性低得多|less 改变方向，far 加强比较程度
The two options are _ in cost.|roughly equal|about the same|费用大致相同|roughly 排除了精确相等的要求
_ the old design, this one uses fewer parts.|Compared with|Relative to|与旧设计相比|介词短语指出比较基准
The more she practised, _ she became.|the more confident|the surer of herself|越有信心|两个比较级配对，描述两者同向变化
@1|时态与先后|Timing of events|画一条时间线，分清事件已完成、仍持续，还是预期将发生。
By the time I arrived, the train _.|had already left|was already gone|早已离开|离开发生在过去的到达之前
She _ here since May and still enjoys it.|has worked|started working and continues|从五月起一直工作|since 给出过去起点，工作仍在继续
The team _ the device when the lights failed.|was testing|was in the middle of testing|当时正在测试|停电发生时测试尚在进行
The shop _ open on Sundays, but now it closes.|used to|was formerly in the habit of staying|过去常常|but now 对照过去和现在
By next June, we _ the course.|will have completed|will be finished with|届时将已完成|by 加未来时间强调在那个节点之前完成
@1|情态动词与推测|Modals about the past|情态动词加完成式常表达对过去的判断，先分推测和事后评价。
The floor is wet. It _ last night.|must have rained|almost certainly rained|想必下过雨|地面湿是说话人作出较强推断的依据
The parcel _ to the wrong address. We are unsure.|may have gone|possibly went|可能寄错了|unsure 明确保留其他可能
He was abroad. He _ the local meeting in person.|cannot have attended|could not possibly have joined|不可能亲自出席|另一个地点的事实排除了亲临现场
I _ the file before sending it. I regret the mistake.|should have checked|ought to have reviewed|本应检查却没有|regret 显示事后反省
We _ tickets. Entry was free, but we paid.|need not have bought|bought unnecessary|买了却没必要买|but we paid 明确动作确实发生了
@1|长句中的转述|Reported claims|先找出谁在说话，再分辨“声称、承认、否认、质疑、建议”的立场。
The maker _ the device would last a decade, without offering tests.|claimed|asserted without proof|声称|without offering tests 表示主张缺乏测试支持
The manager _ the delay was partly her fault.|acknowledged|admitted|承认|接受自己负有部分责任
The company _ it had raised prices.|denied|said it was untrue that|否认|说话者拒绝接受涨价这一说法
Investigators _ whether the sample was large enough.|questioned|expressed doubts about|质疑|whether 引出对样本量的疑问
The panel _ that the test be repeated.|recommended|advised|建议|be repeated 体现提出建议而非声称已做
@1|被动语态与施事|Agency in passive verbs|看清谁采取行动，谁受到影响。by 后常出现行动者，for 后可能出现原因。
The proposal was _ the committee after a long debate.|rejected by|turned down by|被委员会否决|委员会执行否决，提案承受动作
The material is _ recycled glass.|made from|produced using|由回收玻璃制成|from 指出原材料
The athlete was _ her work with children.|praised for|commended because of|因帮助儿童受到表扬|for 引出受表扬的原因
The village was _ the storm.|cut off by|isolated as a result of|被暴风雨阻断联系|风暴是隔绝发生的原因
The meeting was _ next Monday.|put off until|postponed to|被推迟到|until 后接新的时间点
`)
series(`5|汉语动词的选择|Translating verbs|先看宾语，再选自然的中文动词。抽象名词前的常见动词不必逐字翻译。
The discovery _ serious questions about privacy.|raised|brought up|引出了|questions 是提出的问题，不能译成抬高
The two sides _ an agreement after several meetings.|reached|came to|达成|agreement 是谈判结果，不能按空间上的抵达来译
The committee _ responsibility for the mistake.|accepted|took on|承担了|responsibility 表示责任，中文常说承担责任
The report _ an overlooked problem.|sheds light on|helps explain|有助于阐明|shed light on 整体表达使人更理解问题
The change _ a heavy burden on families.|placed|imposed|给家庭带来负担|burden 是抽象压力，不能直译为摆放
@5|名词化还原动作|Unpacking nouns|遇到抽象名词先问谁做了什么，用中文动词还原动作。
_ the bridge took three years.|Construction of|Building|修建|construction 转成动词，后面接桥这个对象
A sudden _ sales surprised the team.|decline in|drop in|销量下滑|in 引出下降的指标，中文让销量作主语
_ the plan came from local firms.|Opposition to|Resistance to|反对|先找出动作主体是当地企业，可译成当地企业反对该计划
The _ the rules caused confusion.|introduction of|first use of|新规出台|introduction 指开始实施，不是向人作介绍
The _ the museum drew a crowd.|reopening of|return to service of|重新开放|前缀 re 表示再次，动作主体是博物馆
@5|时间关系与语序|Time in translation|先把较早的动作排出来，再处理直到、刚刚和一度等限制词。
It was _ that she understood the decision.|not until Friday|only on Friday|直到周五才|强调结构把真正理解的时间推迟到周五
_ had we sat down when the train moved.|Hardly|Barely|刚刚就|与后面的 when 连用，表示两件事紧接发生
The factory _ employed a thousand people.|once|formerly|曾经|过去某一时期的状态，不是只雇用过一次
We finished the work _ the deadline.|well before|long in advance of|远早于|well 加强 before，说明提前了较长时间
The deadline passed. _, another team had found a solution.|Meanwhile|In the meantime|与此同时|行动在另一件事发生的同一段时间内进行
@5|程度和例外|Limits in translation|译完检查中文是否保留了数量与强度，尤其注意只、尚、几乎几个词。
The original design is _ unchanged.|largely|mostly|基本上|允许局部调整，不能译为完全没变
The measure was _ successful.|partially|to some extent|部分地|只取得部分成功
Her answer was _ correct.|entirely|completely|完全|没有保留或例外
The two samples are _ distinguishable.|barely|only just|勉强能够|程度接近零但仍能区分
The rule applies _ to new applicants.|exclusively|only|仅限于|限定适用人群，原有申请人不在其内
@5|习语和固定结构|Idioms in context|先把短语作为整体理解，再组织中文。译文要符合句中人物的实际处境。
The problem _ during routine checks.|came to light|was discovered|被发现|came to light 意味着原本不为人知的情况显露出来
Her advice _ to the final result.|made a difference|mattered|产生影响|说明建议改变了结果
When deciding, he _ the long-term costs.|kept in mind|considered|记在心上|决策时把长期费用考虑在内
The meeting _ on Friday.|took place|was held|举行|take place 表示事件发生，place 并非具体地点
They took the warning _.|seriously|as a real concern|认真对待|说明警告受到了重视
@5|长句拆分与承接|Linking translated clauses|找出第二句在第一句基础上增加了什么信息，必要时在中文里补出承接词。
The policy changed, _ many families moved.|which explains why|and this is why|这就解释了为什么|which 回指前面整件事，后面给出相关结果
The bus was late, _ missing the train.|which meant|so we ended up|这意味着|把从句拆开能说清迟到的后果
The village lacks a shop, _ a clinic.|let alone|much less|更不用说|否定语境里递进到更难满足的条件
She agreed to help _ she was free.|as long as|on condition that|只要|后半句是提供帮助的前提
The hall is large _ it can seat everyone.|in the sense that|in that|从这个意义上说|后面具体说明所说的大体现在哪里
@6|询问信息|Making inquiries|把询问对象讲清楚。礼貌问句后使用陈述语序，避免写成两个倒装问句。
_ tell me when registration opens?|Could you please|Would you kindly|能否请您|用情态动词礼貌提出对方可以完成的动作
I am writing to _ the application process.|inquire about|ask for information on|咨询|about 引出希望了解的事项
I would be grateful _ send me a timetable.|if you could|if you were able to|如果您能|if 引出希望对方提供的帮助
Please let me know _ accommodation is included.|whether|if|是否|询问一个可用是或否回答的问题
Thank you _ your assistance.|in advance for|ahead of time for|预先感谢|请求尚未处理，感谢对方将提供的帮助
@6|投诉与解决|Complaints and remedies|依次写清订单问题、影响、希望的解决方式。每一项都要能让收信人采取行动。
I am writing to _ a damaged order.|report|notify you of|报告|首句直接交代损坏事实
The item arrived _ its charger.|without|missing|未附带|说明包装里缺少充电器
I have _ a photo of the damage.|attached|included|随信附上|向对方提供能核实问题的照片
Could you send a _ by Friday?|replacement|substitute item|替换品|说明需要另寄一件商品
I hope we can _ this matter promptly.|resolve|settle|解决|把结尾的重点放在妥善处理问题
@6|感谢与回馈|Expressing gratitude|说明对方具体做了什么，以及这件事如何帮到你。避免只有一句空泛的感谢。
I truly _ the time you spent reviewing my draft.|appreciate|am grateful for|感谢|后接对方付出的时间
Your comments helped me _ my argument.|clarify|make clearer|理清|交代意见对论证的具体帮助
_ your support, I finished on time.|Thanks to|With the help of|多亏|后接积极结果，说明对方的支持起了作用
I would be happy to _ the favour.|return|repay|回报|表示愿意在以后为对方提供帮助
Please _ my thanks to your team.|pass on|convey|转达|收信人负责把谢意传给其他人
@6|活动通知|Writing a notice|通知要把资格、截止日期、地点和联系方式写成可执行的信息。
The workshop is _ all students.|open to|available to|面向|说明有资格参加的人群
Participants must register _ May 6.|no later than|by|最迟于|给出报名的最后日期
The talk will _ in the main hall at nine.|take place|be held|举行|后面同时给出地点和时间
Seats will be assigned _ arrival.|in order of|according to the sequence of|按先后顺序|说明分配座位的规则
For further details, please _ the student office.|contact|get in touch with|联系|给出获取更多信息的渠道
@6|建议与推荐|Giving advice|建议后要跟原因或好处。选择动词时留意 to、动名词和从句的搭配。
I suggest _ the library earlier during exams.|opening|unlocking|提前开放|suggest 接动名词，避免 suggest to open
One option would be _ another desk.|to add|to install|增设|would be 后接不定式说明可选措施
You may wish to _ a quieter room.|consider|think about|考虑|may wish to 让语气更委婉
This change would _ students to study after work.|enable|allow|使能够|enable 后接人和带 to 的不定式
I recommend the guide _ its clear examples.|because of|on account of|因为|后接名词短语，交代推荐依据
@7|上升和下降|Describing trends|先确定是在写变化幅度、起止数值，还是极值。把数字放回原句检查。
Attendance rose _ 40 to 60.|from|starting at|从起点|后面的 40 是原始水平
Sales fell _ 20 units, from 80 to 60.|by|by an amount of|减少了|20 是两个端点之间的差
The figure climbed _ 90 after starting at 50.|to|until it reached|增至|90 是最终值，不能当作增量
Demand reached _ of 120 units in June.|a peak|a maximum|峰值|数字对应整个期间最高水平
The share _ at 30 percent for three years.|remained stable|held steady|保持稳定|for three years 表明持续无变化
@7|图表比较|Writing comparisons|比较前核对两边是相同单位、相同统计对象。区分名次和倍数。
At 60%, A was _ B at 30%.|twice as high as|double|是两倍|60 除以 30 等于 2
The share for buses _ that for cars by five points.|exceeded|was above|超过|公交占比更高，差值为五个百分点
Cycling _ walking by two points.|trailed|was behind|落后于|骑车占比比步行低两个百分点
The two groups each _ 25% of the total.|accounted for|made up|占|后面是总量中的份额
Rail travel _ among the four options, with the second smallest share.|ranked third|came third|排第三|四项按从高到低排列，倒数第二就是第三
@7|对原因保持谨慎|Explaining a chart|将图表直接展示的事实与作者解释分开。数据没有给出的原因用可能性表述。
Lower prices _ the rise in demand.|may explain|could account for|可能解释|价格变化只是待检验的原因
The figures _ an association between age and use.|show|indicate|显示|两者有关联，尚无因果证明
The chart alone _ that income caused the change.|cannot prove|does not establish|无法证明|图中没有排除其他可能原因
One _ factor is the opening of a new station.|possible|plausible|可能的|说明新车站只是解释之一
Further research is _ to test the idea.|needed|required|有必要|现有信息不足，需要更多调查
@7|占比和总量|Shares and totals|读图先找分母。占比上升可能是总量下降造成的，不能自动换成实际人数增长。
The _ of respondents rose from 50 to 80.|number|count|人数|两端是实际人数而非百分比
The _ of voters aged under 30 was 18%.|proportion|share|比例|18% 是分组人数除以总人数
The increase from 20% to 26% was six _.|percentage points|points of absolute change|个百分点|26 减 20 是两个百分数的差
The _ increase from 20 to 26 was 30%.|relative|proportional|相对的|增量 6 除以基数 20
The two categories together represented _ the total, at 49%.|nearly half of|just under 50% of|接近一半|49% 略低于 50%
@7|收束与建议|Concluding a report|用概括句收束主要变化，再提出与趋势有直接关系的建议或限制。
_, the pattern points to a shift in travel habits.|Overall|On the whole|总体来看|先收束全图而非重复每个数字
The city could _ more cycle lanes.|invest in|fund|投资建设|提出与骑车人数增长相关的行动
The survey _ only one district.|covered|included|涉及|限定调查范围，避免把地方样本当全国结果
It remains _ whether the trend will continue.|unclear|uncertain|尚不清楚|未来走势无法从历史图表直接确定
A follow-up survey could _ the reasons for the change.|explore|investigate|探究|后续调查能进一步核实可能原因
`)
function passages(raw:string){
for(const pack of raw.trim().split('\n@')){
 const [head,...lines]=pack.split('\n')
 const [name,title,passage,cn]=head.split('|')
 const words=lines.map(x=>x.split('|'))
 const quiz=words.map(([choices,why,en],j)=>{
 const right=choices.split('/')[0]
 return ['Which word or phrase fits gap '+(j+1)+'?','第 '+(j+1)+' 空，结合前后句选择。',choices,why+'。填回原句后再读一遍，检查搭配和前后因果。',en+'. The expression that fits is “'+right+'”.'].join('|')
 })
 block(2,name,title,'不急着选。先读完小短文，找到变化发生的原因。回填后检查时态、搭配和转折。','Predict each missing idea from both sides of the gap. Check your prediction against the four choices.',quiz.join('\n'),passage,cn)
}
}
passages(`小习惯的作用|A smaller goal|Noah wanted to read more, but a goal of fifty pages a day seemed (1) after work. He (2) it to two pages. The smaller task was easier to (3). Once he had opened a book, he often read (4) than planned. By the end of the month, reading had become a (5) part of his evening.|诺亚下班后觉得每天读五十页很难，就把目标降到两页。小目标更容易启动，打开书后他常会多读几页。一个月后，阅读成了日常习惯。
unrealistic/effortless/ordinary/necessary|but 引出愿望与现实的冲突，后面又调低了目标|The later reduction shows the original target was too demanding
reduced/raised/compared/returned|从五十页到两页是下调|The target went down
start/avoid/forget/postpone|下一句说已经打开书，强调开始阅读|Opening the book is the first step
more/less/earlier/sooner|计划只读两页，启动后常超出这个量|The comparison concerns pages beyond the target
regular/rare/unfamiliar/temporary|每天晚上重复，说明形成习惯|Repeated reading became a routine
@城市绿地|Shade on the street|A town planted trees where land was (1). Ten years later, its busiest footpaths were (2) exposed to the sun. A survey showed that most new trees stood in parks, (3) few people walked at noon. The next planting plan gave (4) to routes near schools. This time the town measured success by the shade (5) to pedestrians.|城镇先在有空地的地方种树。十年后，最繁忙的人行道仍然暴晒。多数树种在中午人少的公园里。新计划优先考虑学校附近的路线，并以行人得到的遮阴衡量成效。
available/absent/forbidden/occupied|选址依据是哪里有可用土地|The first plan used vacant space
still/never/barely/only|十年后问题依旧，需用表示持续的词|The problem persisted despite the planting
where/whose/what/whom|先行词 parks 表地点，后面句子缺地点状语|The relative clause describes a location
priority/permission/birth/rise|give priority to 表示优先安排|The new routes came first
provided/denied/hidden/lost|shade 与 provide 是被动关系，树荫提供给行人|The trees supply shade to people walking
@博物馆标签|Plain language|The museum had added detailed labels to (1) visitors understand its collection. Many people, (2), skipped them. The labels were full of terms familiar only to (3). Curators rewrote the text in everyday language and invited families to (4) the new version. Most readers could now explain the objects in their (5) words.|博物馆本想用详尽标签帮助观众理解馆藏，但许多人跳过了标签。术语只有专家才懂。工作人员改用日常用语，请家庭试读。读者终于能用自己的话解释展品了。
help/let down/prevent/stop|to 引导目的，help 后可接人和动词原形|The intention was to aid understanding
however/therefore/also/indeed|原本要帮助观众，观众却跳过了说明|The outcome contradicted the intention
specialists/beginners/children/tourists|only 和术语暗示专业人士|Technical terms limit the audience
test/ignore/hide/reject|改写后邀请家庭验证效果|Families tried the revision
own/other/single/former|in their own words 是用自己的话表述|Restating the ideas shows comprehension
@通勤决策|A parking experiment|A firm offered free bus passes to cut car travel. Few employees (1) the offer. Interviews revealed that the first bus arrived ten minutes (2) the early shift began. The firm delayed the start of the shift (3) fifteen minutes. Bus use then (4). Cost had mattered less than the (5) of the service.|公司赠送公交卡却少有人接受。首班车比早班开工晚十分钟，公司把开工时间推迟十五分钟后，乘车人数增加。比起费用，班次时间更重要。
accepted/issued/designed/withdrew|员工是接收优惠的一方|Workers could take up the offer
after/before/until/since|推迟开工才能解决问题，原来车到得太晚|The first bus was too late
by/at/to/over|delay by 后接推迟的时长，to 后接具体新时刻|The number measures the length of the delay
increased/disappeared/stopped/failed|时间问题解决后有更多人乘车|The change made the bus practical
timing/colour/ownership/advertising|改动的是开工时间和车次的衔接|The key issue was the schedule
@有效反馈|Useful feedback|For years, a teacher wrote only a grade on each essay. Students usually (1) the number and put the paper away. She began adding one question about the writer’s argument (2) asking for a revision. Students now had a (3) reason to reread the essay. The grade showed where they (4), while the question suggested what to do (5).|过去老师只打分，学生看一眼就收起来。后来她加了一个关于论证的问题并要求修改，学生便有了重读的理由。分数说明现状，问题提示下一步。
checked/invented/raised/deleted|先看分数再收起试卷|The students looked at the grade
and/but/nor/unless|adding 和 asking 是并列的两项措施|Two parallel actions are joined
clear/hidden/distant/minor|有明确的问题需要回应|A revision gives a definite purpose
stood/walked/moved/travelled|where they stood 比喻当下水平|The grade indicates current performance
next/once/ago/instead|问题引导后续行动|The question directs the next step
@预测与现实|A weather forecast|A forecast is an estimate, not a (1). A 30 percent chance of rain does not (2) that the forecast was wrong if rain falls. To judge its quality, we must (3) many days with the same prediction. If it rains on (4) three out of ten such days, the forecast is well calibrated. A single event offers too (5) evidence.|天气预报提供概率。预报三成降雨概率而当天下雨，不能据此判错。要考察很多相同预报的日子，若其中约三成下雨，预报就校准得不错。单个事件的证据太少。
guarantee/ingredient/payment/repair|estimate 保留不确定性，guarantee 表示保证|An estimate leaves room for uncertainty
mean/deny/avoid/refuse|does not mean that 表示不能由此推出|A rainy outcome is compatible with the forecast
examine/forget/shorten/create|要评价预测表现，需要考察大量样本|A collection of forecasts can be assessed
roughly/never/beyond/less|three out of ten 是近似比例，实际样本可有波动|The expected frequency is approximate
little/few/many/several|evidence 不可数，前面用 little|Evidence is an uncountable noun
@旧物再利用|Reusable cups|A café offered a discount for reusable cups, (1) few customers brought one. Most said they simply (2) to pack a cup before leaving home. The owner began lending cups for a small (3), which customers got back upon return. People could now use a cup (4) planning ahead. Within weeks, far fewer paper cups were (5) away.|咖啡馆给自带杯的顾客打折，但大家常忘带。店主开始收取可退押金出借杯子，顾客不用事先准备也能使用。几周后，丢弃的纸杯大幅减少。
yet/so/for/or|提供优惠与参与者少形成反差|The incentive did not produce the expected behavior
forgot/agreed/managed/preferred|未带杯是因为出门时忘了装|The obstacle was remembering
deposit/fine/salary/reward|归还后拿回的是押金|The payment was refundable
without/by/through/despite|现场能借杯，所以无需提前准备|Borrowing removed the need to plan
thrown/made/built/written|throw away 表示用后丢弃，联系减少垃圾的主题|Fewer cups ended up as waste
@轮班交接|Shift handovers|A maintenance team kept losing information (1) shift changes. Each worker wrote a note, but the notes varied in (2) from a line to a full page. The team agreed (3) three questions that every note must answer. Reports became shorter and easier to (4). The main gain was consistency, (5) the amount of detail.|维修组在交接班时常丢失信息。记录长短不一，于是大家商定每份记录必须回答三个问题。记录变短也容易比较，主要收获是格式一致。
during/beyond/unlike/despite|交接班是信息遗漏发生的时间段|The losses occurred at handover
length/price/colour/age|一行到一整页比较的是篇幅|The range describes the size of each note
on/at/from/over|agree on 指共同商定一个具体方案|The team settled on a common set of questions
compare/delay/conceal/misplace|统一结构后，不同报告更便于对照|A shared structure makes differences visible
rather than/owing to/as well as/in case of|篇幅缩短，收益来自一致性，排除细节数量|The contrast separates consistency from quantity
`)
function matchSet(raw:string){
for(const pack of raw.trim().split('\n@')){
 const [head,...lines]=pack.split('\n')
 const [name,title,extra1,extra2]=head.split('|')
 const rows=lines.map(s=>s.split('|'))
 const options=rows.map(r=>r[1]).concat([extra1,extra2])
 const quiz=rows.map(([s,answer,cn,key],i)=>['Choose the heading for paragraph '+(i+1)+'.','选出概括本段主要作用的小标题。',[answer,...options.filter(o=>o!==answer)].join('/'),'关键线索是“'+key+'”。'+cn+'。因此用「'+answer+'」概括这一段。','The phrase “'+key+'” points to '+answer.toLowerCase()+'. Check how the whole paragraph supports this idea.',...options.filter(o=>o!==answer).map(o=>{const index=rows.findIndex(r=>r[1]===o);return index<0?'材料没有把“'+o+'”作为任何一段的主题。':'这个标题对应第 '+(index+1)+' 段。关键证据是“'+rows[index][3]+'”。'})].join('|'))
 block(4,name,title,'先各用一个动词概括五段，再做配对。七个小标题里有两项多余。','Find the function of each paragraph. Two headings will remain unused.',quiz.join('\n'),rows.map((r,j)=>(j+1)+'. '+r[0]).join('\n\n'),rows.map((r,j)=>(j+1)+'. '+r[2]+'。').join('\n'))
}
}
matchSet(`如何查证一条新闻|Checking a news story|Count social media likes|Rewrite the headline
A surprising number in a headline may have travelled far from its source. Follow the links until you reach the report that first published the number.|Trace the original source|沿链接回到最初公布数字的报告|first published
A report from ten years ago may describe a world that no longer exists. Check when the information was collected, even if the page was updated yesterday.|Check the dates|网页更新日期不代表数据采集日期，要检查时效性|when the information was collected
A doubling may mean a change from one case to two. Ask how many cases there were to begin with before judging the size of an increase.|Look at the starting figure|增长翻倍也可能只从一例变为两例，先看基数|to begin with
Three articles may all quote the same witness. Seek a second account from someone who reached a conclusion independently.|Find independent evidence|多篇报道可能共用同一来源，要找独立证据|independently
If the evidence is mixed, resist the urge to settle the matter immediately. Explain which parts are known and what remains uncertain.|Acknowledge uncertainty|证据不一致时区分已知和未知|remains uncertain
@改善睡前阅读|Building a reading habit|Buy the latest device|Join a reading contest
Books recommended by friends can be useful, but a subject that genuinely interests you is more likely to draw you back tomorrow.|Follow your curiosity|优先选择自己真正感兴趣的主题|interests you
Keep a book where you normally sit after dinner. Having it within reach reduces the effort of getting started.|Make the book accessible|把书放在晚饭后触手可及的位置|within reach
Commit to one page on a busy evening. A minimum that is easy to meet keeps the habit alive even on difficult days.|Set a modest minimum|忙碌时把最低目标降到一页|one page
When a chapter leaves you confused, write down one question. Look for its answer in the next section or ask a friend.|Turn confusion into a question|把不懂的地方写成一个能继续追问的问题|write down one question
At the end of the week, close the book and tell someone what stayed with you. This reveals what you remember without looking.|Recall what you read|合上书向别人复述，检验记住了什么|without looking
@新员工培训|Training at work|Shorten the probation period|Hire more managers
Before assigning a course, watch a new employee perform a task. A brief observation can reveal the point at which assistance is actually needed.|Identify the learning gap|通过观察任务表现，找出真正缺少的技能|assistance is actually needed
An experienced operator performs the task slowly and explains aloud why each decision is made. This exposes reasoning that beginners cannot see.|Demonstrate the thinking process|熟练员工边演示边解释每一步的依据|explains aloud
New staff work on a simulator where an incorrect choice can be reversed. They can try again without interrupting production.|Provide a safe place to practise|利用模拟环境让新人试错，不影响生产|a simulator
Instead of saying a performance was poor, point to the exact step that was missed and ask the learner to repeat that step.|Give specific feedback|明确指出漏掉的环节并要求重做|the exact step
A month later, ask the employee to handle a different version of the same problem. This shows whether the lesson can be applied beyond the original example.|Test transfer to a new case|换一个实际情境检查能否迁移所学|a different version
@社区交通|Planning a bus route|Raise ticket prices|Advertise on television
Maps show where people live, but interviews show where they need to go. Planners asked residents to list trips they currently could not make.|Discover unmet travel needs|询问居民目前无法完成的行程，识别需求缺口|could not make
A stop near the clinic appeared ideal on paper. On foot, the planners discovered a steep staircase between the stop and the entrance.|Inspect the route on foot|实地步行才发现车站与诊所之间的台阶|On foot
The clinic starts taking appointments at eight. Planners worked backwards to decide when the first bus must arrive.|Align the timetable with appointments|根据诊所接诊时间倒推首班车时刻|worked backwards
On three mornings, volunteers recorded how many seats remained empty and how many passengers were left behind.|Measure capacity in use|通过空座和未能上车的人数判断运力|seats remained empty
After the trial, residents could mark troublesome stops on a public map. Each suggestion received a written reply from the planning team.|Invite public feedback|试运行后邀请居民标记问题并逐一回复|Each suggestion
@科研中的可重复性|Repeating a study|Choose a journal|Remove unpopular findings
Before collecting observations, the group wrote down its prediction and decided what would count as evidence against it.|State the prediction in advance|收集数据前先写下预测及反证标准|Before collecting
The team listed the exact instruments and settings used. Even small differences in temperature were included in the instructions.|Document the procedure|记录设备、参数和操作条件|instruments and settings
Personal names were removed before the records were made available to other researchers. Codes allowed related entries to be linked.|Protect participants’ identities|共享前移除姓名，用编码关联记录|Personal names were removed
A laboratory in another city followed the published instructions with a new sample. The original authors did not take part.|Arrange an independent repetition|另一座城市的实验室独立重复实验|did not take part
The two results differed slightly. A joint report presented both estimates and discussed how much of the gap might be due to chance.|Explain differences openly|同时报告两组数据并讨论偏差原因|both estimates
@远程协作|Working across time zones|Cancel all meetings|Replace the entire team
A map of working hours showed that colleagues on three continents shared only thirty minutes each day.|Locate overlapping hours|标出三地共同的工作时段|shared only thirty minutes
Routine updates moved to a shared document. People could read and reply when their own working day began.|Move routine work out of meetings|用共享文档处理无需同步的日常更新|shared document
When a live discussion was necessary, the early and late sessions alternated. No office had to accept every inconvenient slot.|Share the inconvenience|轮换会议时间，避免某一地总要迁就|alternated
At the end of a discussion, the chair wrote down the decision, named the person responsible and set a date for completion.|Record responsibilities|记录决定、负责人和完成日期|person responsible
Every quarter, staff rated the arrangement anonymously. The team used these responses to revise the schedule.|Review the arrangement periodically|定期收取匿名评价来调整时间安排|Every quarter
@图书馆服务|Redesigning a library|Charge for every visit|Move to a larger city
For a week librarians counted how often each room was used. A large meeting room stood empty most afternoons.|Observe use of space|通过统计各房间的使用情况找出闲置空间|stood empty
Students wanted a quiet place to read. Parents wanted a space where children could talk while exploring books.|Recognize different needs|学生需要安静，家庭希望允许交流|Parents wanted
A portable screen divided the large room into two areas. The staff could remove it in minutes if the arrangement failed.|Try a reversible change|先用可以随时撤掉的隔断试验|remove it in minutes
Staff used a simple sound meter before and after the change. Noise in the study area fell during the busiest hours.|Compare noise levels|测量改造前后自习区的噪声|sound meter
The library published a schedule showing exactly when each area was available. Visitors could now plan their trips around the activities.|Tell users what to expect|公布各区域开放时间，方便读者安排到访|published a schedule
@写出清楚的报告|Editing a report|Add technical terms|Choose expensive paper
Picture the reader who must act on the report. A manager deciding whether to fund a trial needs different details from an engineer running it.|Define the audience|经理和工程师需要不同信息，先确定写给谁|Picture the reader
The first paragraph should answer the main question. Readers who stop there should still know what the team recommends.|Lead with the recommendation|在开头直接回答核心问题并给出建议|first paragraph
A claim that waiting times fell is more persuasive if it includes the original and final averages and the period measured.|Support claims with numbers|提供前后平均值和统计时段来支持结论|original and final averages
A trial at one office may have little to say about other locations. Describe where a conclusion may cease to apply.|Mark the limits of the evidence|说明单个办公室的试验结论适用于哪里|cease to apply
Give the draft to a colleague who did not attend the project meetings. Ask what action they would take after reading it.|Test the draft with a fresh reader|请没有参会的同事试读，确认能否理解下一步行动|did not attend
`)
function reading(raw:string){
 for(const pack of raw.trim().split('\n@')){
 const [head,...rows]=pack.split('\n')
 const [name,title,p,cn]=head.split('|')
 const quiz=rows.map(s=>{const [en,zh,options,clue,why,ex]=s.split('|')
 if(!p.includes(clue))throw Error(clue)
 return [en,zh,options,'定位原文 “'+clue+'”。'+why,ex].join('|')})
 block(3,name,title,'先读首段找到问题，再看作者如何用数据或例子回答。选择前回到原文，圈出限定词。','Identify the claim and its limits. For each answer, point to the sentence that makes it defensible.',quiz.join('\n'),p.replaceAll('¶','\n\n'),cn)
 }
}
reading(`速度与质量|Counting closed cases|A call center began ranking its agents by the number of cases they closed each day. Within a month the average rose by a quarter. Managers were preparing a bonus scheme when a junior analyst noticed an odd pattern. More customers were calling a second time about the same problem. Each follow-up counted as a fresh case, even if it took only a minute to answer.¶The analyst proposed tracking whether callers needed help again within seven days. Under this measure, several agents near the bottom of the original list moved to the top. They spent longer on each call, often guiding people through a repair while they were still on the line.¶It would be easy to conclude that slow calls are good. A better lesson is that a short call and a solved problem are different things. The center now records both duration and repeat calls.|客服中心按每日结案数排名，平均结案量上升四分之一。但重复来电也算新案件。改看七天内是否再次求助后，一些原先排名靠后的员工进到了前列。他们会陪来电者完成修复。作者提醒，通话快和问题解决是两个指标，应结合来看。
What rose by a quarter?|增加四分之一的是什么？|Daily cases closed per agent/Total staff numbers/First-call resolution/Customer satisfaction|the number of cases they closed each day|the average 回指上一句的每日结案量。文中未给满意度、人数或一次解决率的增幅。|The preceding sentence defines the average.
Why were the original figures misleading?|原统计为什么可能误导？|One problem could generate several cases./Calls under a minute were ignored./The list excluded junior staff./Customers chose their own agents.|Each follow-up counted as a fresh case|同一个问题多次来电会让数字增加，无法说明解决了更多不同问题。|Extra contacts increased the count even when the issue was unchanged.
What did the analyst propose tracking?|分析员提议追踪什么？|Return calls within a week/Bonuses each month/Minutes before answering/Repairs per year|within seven days|a week 对应 seven days。跟踪的是再次需要帮助，并非等待时长。|The proposal follows a caller after the first contact.
Why did some lower-ranked agents improve their positions?|为何部分低排名员工的新排名上升？|They helped callers complete repairs./They ended every call early./They hired assistants./They answered only easy questions.|guiding people through a repair|完整指导虽耗时，却有助于减少再次来电。后两种行为原文未提。|Their time on the line could prevent another call.
Which conclusion does the writer support?|作者最终赞成什么？|Use both time and repeat contacts./Always reward the slowest agent./Abandon all data collection./Count only brief calls.|records both duration and repeat calls|末句给出双指标做法。作者特别提醒，不能直接推出越慢越好。|Length alone does not tell us whether a case was resolved.
@线上课程的完成率|Learning without certificates|A university was disappointed that only eight percent of those who registered for an open course received a certificate. It considered cutting the course in half. Before doing so, a researcher emailed a sample of participants, including people who had stopped after the first week.¶One architect had joined to learn a single mapping technique. She left as soon as she could use it. A retired teacher had watched all the lectures but saw little reason to submit assignments. Others said they had wanted the certificate but could not keep up with the weekly schedule.¶The survey cannot say how common each motive was, since fewer than half of those contacted replied. It does show why the university should ask learners about their aims at registration. A short course may help a busy student, while a good index may do more for someone seeking one particular skill.|大学看到公开课仅有 8% 的注册者取得证书，考虑缩短课程。调查发现，有人只想学单项技能，有人只听课，也有人确实跟不上。回复者不足一半，无法推算每种动机的普遍程度。作者建议先询问学习目标，再分别改进安排与检索方式。
What prompted the proposed cut?|是什么促使学校考虑缩短课程？|A low certification rate/A shortage of lecturers/A fall in registration/A complaint about fees|only eight percent|8% 的分母是注册人数，分子是获证人数。没有前后报名数据可推断报名减少。|The concern was the share earning a certificate.
What does the architect illustrate?|建筑师的例子说明什么？|Leaving early can reflect success./Mapping needs long training./Certificates guarantee jobs./All learners dislike homework.|as soon as she could use it|她已达到自己的学习目标才离开。只从结课数据看不出这一点。|Her personal goal was narrower than the course.
How did the retired teacher differ from the architect?|退休教师与建筑师有什么区别？|She watched every lecture./She obtained a certificate./She submitted every assignment./She joined for mapping.|watched all the lectures|完整听课与完成作业不同。建筑师只需要某项技能。|Watching and formal completion are separate activities.
What weakens the survey’s ability to estimate proportions?|调查为什么难以估计各类学员的比例？|Many people did not respond./The course was free./The architect was employed./The survey included early leavers.|fewer than half|未回复者的动机可能与回复者不同。包括中途离开者反而扩大了调查覆盖面。|Respondents may differ systematically from nonrespondents.
What is the main recommendation?|核心建议是什么？|Find out what learners hope to achieve./Remove all assignments./Make every course shorter./Stop issuing certificates.|ask learners about their aims|末段同时列举了缩短课程和改善索引，说明应先弄清需求。|Different goals call for different design choices.
@可维修设计|The cost of a spare part|Two kettles sat on a repair shop counter. One needed a switch worth less than a dollar. The other needed a heating unit costing ten times as much. Surprisingly, the second kettle was back in use that afternoon. Its owner paid for the part and fifteen minutes of labor. The first was discarded. Its switch was sealed inside a handle that could not be opened without breaking the casing.¶Manufacturers point out that sealed designs can keep water away from electrical components. The repairer agrees that this matters, but notes that some models use replaceable seals. In her view, buyers should be told both the price of common spare parts and the time needed to reach them.¶A price list alone, then, gives an incomplete picture of how affordable a repair will be.|两个水壶一个需要便宜的开关，另一个需要贵十倍的加热组件。后者反而很快修好，因为前者的开关封在无法无损打开的手柄里。密封确有防水价值，但也有可更换的密封件。判断维修负担还要考虑接近部件的工时。
Which kettle returned to use first?|哪只水壶先恢复使用？|The one needing the heating unit/The one with the cheaper switch/Both at the same time/Neither kettle|the second kettle was back in use|second 对应第二句之后介绍的加热组件。便宜零件容易诱导误选。|The second appliance needed the more expensive component.
Why was the first kettle discarded?|第一只为何报废？|The switch was inaccessible without damage./No switches were sold./The heating unit failed./The owner refused all labor costs.|without breaking the casing|without 限制了拆卸条件。文中说能拆但会损坏外壳，没有说买不到零件。|Access was the obstacle.
What advantage of sealing is acknowledged?|文中承认密封有什么优点？|It protects electrical parts from water./It eliminates labor costs./It makes every part replaceable./It lowers all prices.|keep water away|keep A away from B 表示避免 A 接触 B。工时和价格不在这个论点中。|Both parties accept the protective function.
Why mention replaceable seals?|为什么提可替换的密封件？|Protection and repairability may coexist./All sealed designs should be banned./Water is never a concern./Switches are becoming costly.|replaceable seals|存在同时满足保护和更换的设计，不能据此主张全面禁止密封。|The example offers a way to reconcile two goals.
What should a buyer consider besides part prices?|除了零件价格还要看什么？|Time required to access a component/Color of the handle/Number of shops nearby/Popularity of the brand|time needed to reach them|them 指零件。拿到零件所需的拆装时间影响实际维修成本。|The recommendation includes the labor needed for access.
@社区菜园|Who gets a garden plot?|When a neighborhood garden announced that every plot was taken within four minutes, organizers celebrated the response. Registration had opened online at exactly noon on a weekday. For people who could check their phones at lunch, the process was simple. For a bus driver on duty or a teacher in class, those four minutes might as well have been four seconds.¶The following year, the garden accepted applications for a week, both on paper and online. A lottery then determined who received a plot. The number of plots did not change. Applications nearly doubled, and a larger share came from workers whose shifts varied from week to week.¶No lottery can create more land. But it can change whose interest becomes visible when a community measures demand.|社区菜园工作日中午线上开放，四分钟就被抢完，许多上班的人没有机会。次年改成一周内接受纸质或线上申请，再抽签分配。地块数没有变化，申请量却接近翻倍，轮班人员占比也提高了。申请机制会影响哪些需求能被看见。
Why did organizers initially celebrate?|最初为何庆祝？|The plots were taken very quickly./They had acquired more land./Workers had longer breaks./A lottery had succeeded.|within four minutes|组织者把快速抢完视为受欢迎的证据。抽签是次年的做法。|Rapid registration appeared to signal enthusiasm.
What does the comparison with four seconds convey?|四秒的比喻强调什么？|Some workers had virtually no opportunity./The clock malfunctioned./Teachers registered faster./Registration actually lasted seconds.|a bus driver on duty|司机和教师当时无法看手机，四分钟对他们几乎没有意义。|The phrase conveys practical exclusion.
What stayed the same in year two?|第二年什么没变？|The supply of plots/The registration period/The application channels/The share of shift workers|number of plots did not change|时间、渠道和申请人构成都发生变化，只有供给固定。|The garden had the same physical capacity.
What nearly doubled?|什么接近翻倍？|Applications/Successful applicants/Land area/Working hours|Applications nearly doubled|申请数量并非最终分配数量。地块固定，不能推断成功人数翻倍。|Demand expressed through applications differs from available places.
What is the passage mainly about?|全文核心是什么？|How access rules shape measured demand/How to grow vegetables faster/How lotteries expand land/Why phones should be banned|whose interest becomes visible|制度决定哪些人有机会表达意愿。全文没有讨论种植技术。|Participation depends partly on how registration is designed.
@会议里的沉默|The first idea in the room|In a product meeting, a team leader used to open with a proposal and ask for objections. Silence usually followed. She took this as agreement until a colleague showed her several alternatives that coworkers had exchanged privately before the meeting.¶For the next project, the leader sent out the problem without a proposed solution. Everyone wrote down one idea independently. The group then read the unsigned notes before discussing them. The number of distinct proposals rose, although the final choice was close to what the leader had originally imagined.¶One meeting proves little about which method produces better decisions. It does suggest that the order in which people speak can affect the range of ideas that receive a hearing.|负责人过去先提方案再征求反对意见，把沉默当成同意。看到同事私下另有方案后，她改成先发问题、个人独立写建议、匿名阅读后讨论。方案种类增加了，最终选择却仍接近她最初所想。一次会议无法证明决策质量提高，只提示发言顺序可能影响哪些想法有机会被讨论。
What did the leader originally infer from silence?|她起初如何理解沉默？|People agreed./People were absent./The project was over./The problem was trivial.|took this as agreement|take A as B 意为把 A 当成 B。这里是她的判断，并非已经证实的事实。|The sentence reports her interpretation.
What challenged her interpretation?|什么使她改变看法？|Alternatives shared in private/A public vote/A canceled meeting/A customer survey|exchanged privately|同事有别的想法，只是没有在会上说出来。|Private discussion revealed unspoken options.
What changed before the next discussion?|下次讨论前有什么变化？|People proposed ideas independently./The leader announced her solution first./Everyone signed a public vote./Only managers wrote proposals.|one idea independently|个人先写，匿名后讨论。旧做法才是负责人先发言。|Initial suggestions were made without a proposed answer.
What was similar to the leader’s expectation?|什么与负责人原先的想法接近？|The final selection/The number of ideas/The length of silence/The names on the notes|the final choice was close|although 引出让步。备选变多，最后选中的方案却相似。|The selected option resembled her original idea.
What does the writer avoid claiming?|作者没有断言什么？|The new method guarantees better decisions./More proposals appeared./The notes were unsigned./The leader changed the procedure.|One meeting proves little|题目问没有断言的内容。其余三项都是原文明确叙述的过程或结果。|The writer limits the inference about decision quality.
@报纸订阅|What readers pay for|A local newspaper opened most of its articles to everyone and asked readers to pay voluntarily. Editors feared that subscriptions would collapse. During the first six months the number of paying readers did fall, but by much less than expected. Interviews with continuing subscribers offered a clue.¶Several said that they rarely read more than two stories a week. What mattered to them was knowing that a reporter would still attend council meetings and examine public spending. They saw a subscription partly as a way of keeping watch over local institutions.¶The paper has yet to publish its full accounts. Without knowing what it spends to attract and retain readers, it is too early to judge whether the model can sustain the newsroom.|地方报纸开放大部分文章并采用自愿付费。付费读者减少，但降幅小于预期。一些人保留订阅是为了让记者继续监督公共支出。报社尚未公布完整账目，缺少获客和留存成本信息，暂不能判断这种模式能否维持运营。
What did the newspaper change?|报纸改变了什么？|Most articles became freely accessible./Every story required payment./All reporting stopped./Council meetings became private.|opened most of its articles|most 限定大部分，不能扩张到所有报道停刊或收费。|Readers could access most stories without payment.
What happened to the number of subscribers?|付费人数如何变化？|It fell less than feared./It rose dramatically./It stayed exactly the same./It fell to zero.|did fall, but by much less|did 强调确实下降，but 修正下降程度。|The direction was downward but the decline was limited.
Why did some light readers continue paying?|为何有些读得很少的人仍付费？|They valued oversight of public institutions./They needed every story for work./They received cash rewards./They had no free access.|keeping watch over local institutions|监督地方机构是一种公共价值，和阅读篇数不是同一回事。|Subscribers valued reporting as a public service.
What does “has yet to publish” mean?|has yet to publish 的含义是什么？|Has not published so far/Has already published twice/Will never publish/Has lost the accounts|has yet to publish|yet to do 指截至目前还未做，未排除以后公布。|The statement describes the current absence of the accounts.
Which evidence is still needed?|还需要什么信息？|The costs of attracting and keeping readers/The age of the editor/The number of council seats/The color of the website|what it spends|判断能否长期运营还要看成本。文中没有说仅凭订阅人数就足够。|Revenue figures alone cannot establish financial viability.
@自动化与岗位|Automation on the shop floor|When a packaging plant installed a camera to detect damaged labels, workers expected fewer inspections. The camera did remove the need to examine every bottle by hand. Yet the inspection team remained the same size a year later.¶The explanation lay partly in what the system could not decide. A fold in a label sometimes looked like a tear. Workers reviewed those cases, grouped frequent errors and sent examples to the supplier. They also began visiting the printing station to investigate why labels were damaged in the first place.¶At this plant, automation shifted attention from individual bottles to the process that produced them. Whether other plants would see the same result depends on their products and on what managers ask their inspection teams to do.|包装厂安装相机检测破损标签，省去了逐瓶人工查看的工作，但质检团队人数没有减少。工人复核模棱两可的情况，整理误判给供应商，并到印刷工位排查根因。自动化改变了检查工作的重心，其他工厂是否同样如此还取决于产品和管理安排。
Which task did the camera take over?|相机接手了什么任务？|Checking every bottle for label damage/Managing staff schedules/Printing all labels/Training suppliers|examine every bottle by hand|相机替代的是逐瓶初检，后续复核和查因仍由人完成。|Routine visual screening became automated.
Why were some images reviewed manually?|有些图像为何还需人工复核？|Folds could resemble tears./The camera was never installed./All labels were missing./Workers refused the equipment.|looked like a tear|looked like 只表示外观相似，折痕未必是破损。|The camera sometimes confused two visual features.
What did workers do at the printing station?|员工到印刷工位做什么？|Investigate the source of damage/Count cameras/Negotiate pay/Replace the supplier|in the first place|这里表示追查问题最初为何出现，属于分析原因。|The workers investigated the origin of defects.
What is known about staffing?|人员方面可以确定什么？|The inspection team kept its size./Everyone kept exactly the same duties./The whole plant doubled its staff./No one needed training.|remained the same size|人数不变不等于工作内容不变，更不能推到全厂人数。|The text distinguishes headcount from duties.
How does the writer limit the conclusion?|作者怎样限定结论？|Other outcomes depend on context./All plants will follow this one./Only small plants benefit./Cameras never change jobs.|depends on their products|末句明确列出产品和管理安排两个条件，避免由一家工厂推到所有工厂。|The case is informative without being universal.
@研究中的选择偏差|Who answers a survey?|A city sent an online questionnaire to users of its bicycle-sharing app. Of those who replied, nine in ten said the new stations were easy to reach. The transport office announced that residents were pleased with the network.¶A researcher pointed out that residents living far from a station might never download the app. They could not have received the questionnaire. A second survey was therefore mailed to a random sample of households. It found much lower satisfaction in the outer districts.¶The first survey had not necessarily been poorly conducted. It had answered a narrower question about people already using the service. Trouble arose when that answer was used to speak for the city as a whole.|城市向共享单车应用用户发问卷，九成回复者觉得新站点方便。住得远的人可能根本没下载应用。第二次随机抽取家庭邮寄调查，发现外围地区满意度低得多。第一次调查回答的是现有用户的问题，把它推广到全市就出了偏差。
Who reported high satisfaction in the first survey?|首次调查中九成这个比例针对谁？|App users who replied/Every household in the city/All residents in outer districts/Everyone who owned a bicycle|Of those who replied|分母还要从应用用户缩小到实际回复者。城市居民的范围远大于此。|The first percentage applies only to respondents.
Why might some residents never see the questionnaire?|部分居民为何收不到问卷？|They had not downloaded the app./The survey was only in print./They received too many reminders./Their stations were too crowded.|might never download|居住距离可能影响是否使用应用，从而影响能不能被抽到。|Nonusers were outside the original sampling frame.
What changed in the second survey?|第二次调查怎样改变了取样？|It sampled households randomly./It selected the heaviest riders./It questioned staff only./It used the same app list.|a random sample of households|从居民家庭中随机抽样，有机会覆盖非用户。|The new sample was not restricted to existing users.
What does the writer say about the first survey?|作者如何评价第一次调查？|It could answer a narrower question./Its figures were fabricated./It represented all residents./It measured bicycle prices.|a narrower question|调查对当前用户可能有效，错误在于将其扩大到全市。|The value of the result depends on the population being described.
Which headline best fits this lesson?|哪个标题最能概括教训？|Match the conclusion to the sample/Replace every online survey/Build only downtown stations/Why riders dislike bicycles|the city as a whole|结论要与抽样范围一致。文中并未主张废弃所有线上调查。|The central issue is the reach of an inference.
`)
}
