import {extend,sections} from './extended'
export type Task={id:string,u:number,en:string,zh:string,options:string[],answer:string,why:string,reason:string,notes:Record<string,string>}
export type Unit={name:string,title:string,tip:string,guide:string,passage:string,cn:string,rows:Task[]}
export const groups=['核心词汇','长难句','完形填空','阅读理解','新题型','英译汉','应用文','图表作文']
export const group=(i:number)=>sectionByUnit[i]
export const units:Unit[]=[]
function add(name:string,title:string,tip:string,guide:string,raw:string,passage='',cn=''){
 const u=units.length
 const rows=raw.trim().split('\n').map((s,i)=>{
 const [en,zh,choices,why,reason,...rest]=s.trim().split('|'),options=choices.split('/')
 return {id:'u'+u+'q'+i,u,en,zh,options,answer:options[0],why,reason,notes:Object.fromEntries(options.slice(1).map((opt,index)=>[opt,rest[index]||'']))}
 })
 units.push({name,title,tip,guide,passage,cn,rows})
}
add('熟词僻义','Familiar words, new meanings','先看动词后面接什么。address a letter 是写地址，address a problem 是处理问题。','Let the object guide you. A word you know may have a different meaning in this sentence.',`
The new policy aims to address rising housing costs.|这里的 address 是什么意思？|应对/写上地址/发表演说/寄出|宾语是住房成本上涨这个问题。政策旨在应对住房成本上升。|A policy addresses a problem by trying to deal with it.
Few shoppers would question the value of a warranty.|question 在这里表示什么？|质疑/回答/询问时间/提出请求|few 表示几乎没有。几乎没有顾客会质疑保修的价值。|To question the value of something is to doubt its worth.
The old bridge cannot support the weight of modern trucks.|support 在这里表示什么？|承受/赞成/资助/证明|宾语是重量。老桥承受不了现代卡车的重量。|The bridge physically carries a load.
The committee put off the vote in light of fresh evidence.|in light of 表示什么？|考虑到/照亮/尽管/以免|新证据是推迟投票的原因。把这个短语换成 given，句意不变。|The new evidence explains why the vote was delayed.
A single charge will last the device two days.|charge 在这里指什么？|一次充电/一项指控/一笔收费/一项职责|设备能用两天，说明这里说的是电量。|Battery life gives the clue. One charge provides two days of use.`)
add('动词与搭配','Verbs in context','把动词和介词一起记。account for 接数字时表示占比，接现象时可以表示解释。','Learn a phrase with its object. Try replacing the phrase with a simpler verb.',`
Rent accounts for a third of household spending.|accounts for 的含义是什么？|占/导致/核算错误/说明原因|a third 是比例。租金占家庭支出的三分之一。|A fraction after this phrase signals a share of a total.
What could account for the sudden drop in sales?|这次 account for 是什么意思？|解释/占比/记账/支付|宾语是销量突降的现象。问题在问原因。|Here we are looking for an explanation for a change.
The results call for a closer look at the data.|call for 接的是哪种意思？|需要/打电话给/领取/取消|研究结果提示有必要更仔细地检查数据。|A closer look is needed in response to the findings.
Many readers take free access to news for granted.|读者怎么看待免费获取新闻？|认为理所当然/愿意付费/完全不信任/准备放弃|take A for granted 中的 A 是免费获取新闻。|They assume that free access will always be available.
The firm has ruled out a further price cut.|公司如何看待继续降价？|已排除这种可能/已批准/正在讨论/已实施|rule out 表示从可能的选项中排除。|The firm no longer considers another cut an option.`)
add('同义改写','Recognizing paraphrases','选项常把原句换个说法。替换以后，程度和方向都要对得上。','Check the strength and direction of each substitute. Preserve words like may and some.',`
The scheme may curb demand. What could it do?|找出 curb demand 的同义表达。|limit demand/estimate demand/create demand/end all demand|curb 是抑制。彻底消除把程度说重了。|To curb is to keep something under control. Demand can still exist.
Only a modest improvement was observed. How big was it?|modest 修饰改善幅度，意思是什么？|slight/substantial/complete/uncertain|modest 在数量语境里指幅度小。|The improvement was real but small.
The change was confined to urban areas. Where did it occur?|哪项保留了原文范围？|only in cities/mostly in cities/in rural areas too/throughout the country|be confined to 是仅限于。mostly 会允许其他地方也出现。|Confined to rules out locations beyond cities.
The findings challenge a widespread assumption. What do they do?|研究结果对原有假设有什么作用？|cast doubt on it/prove it false/confirm it/ignore it|challenge 表示质疑，尚不足以证明假设错误。|Raising doubts leaves open the possibility that the assumption holds.
The benefit is likely to fade. What does the author predict?|哪项保留了语气和变化方向？|It will probably weaken./It has disappeared./It is sure to grow./It cannot change.|likely 对应 probably，fade 表示逐渐减弱。|The author expresses a probability about a future decline.`)
add('抓住句子主干','Finding the main clause','先找主句谓语，再问是谁做了这件事。试着暂时划掉介词短语和插入语。','In “The cost of repairs has risen,” the subject is cost. Match the verb to that head noun.',`
The cost of replacing outdated machines has fallen. What has fallen?|下降的是什么？|The cost/The machines/The output/The number of repairs|of replacing outdated machines 修饰 cost。更换旧机器的成本下降了。|Remove the of phrase and you get “The cost has fallen.”
The report, along with two earlier studies, points to a shortage. Which is the main verb?|主句谓语动词是哪一个？|points/studies/shortage/along|两逗号中间是补充内容。报告指出存在短缺。|The singular verb agrees with report. Studies is a noun here.
What the survey failed to explain was the gap between age groups. What is the subject?|主语是哪部分？|What the survey failed to explain/the gap/age groups/to explain was|was 之前整个从句作主语。调查没解释的是年龄组之间的差距。|The whole what clause functions as a single noun phrase.
Plans to expand the library were rejected after a long debate. What was rejected?|被否决的是什么？|Expansion plans/The library/A debate/A rejection|to expand 是不定式，说明计划的内容，were rejected 才是谓语。|Plans is the subject of the passive verb were rejected.
The belief that every delay is costly often leads to rushed decisions. What leads to rushed decisions?|什么导致了仓促的决策？|A belief/A costly decision/Every delay/A price increase|that 引出看法的具体内容。主干是 The belief leads to rushed decisions。|The writer describes a consequence of holding a belief.`)
add('从句与指代','Clauses and reference','把代词换回原词，检查语义和单复数。逗号后的 which 还可能概括前面一整件事。','Replace the pronoun with a candidate and read the clause again. Check both grammar and meaning.',`
Stores that stayed open late gained customers. Which stores gained customers?|原文明确说哪些店增加了顾客？|Those open late/All stores/Those closing early/Only online stores|that 从句限定 stores。不能把结论推广到所有商店。|The relative clause identifies a particular group of stores.
The trains ran less often, which forced some commuters to drive. What did which refer to?|which 指什么？|The reduced service/The drivers/The commuters/The distance|让一些人改为开车的是列车班次减少这件事。|Which sums up the event described before the comma.
A policy whose effects remain unclear is hard to assess. What remains unclear?|什么尚不清楚？|The effects of the policy/The policy’s name/The assessors’ jobs/The date of approval|whose effects 等于 the effects of the policy。|Whose connects effects to the policy.
Libraries lend tools to residents who cannot afford them. What does them mean?|them 指代什么？|Tools/Residents/Libraries/Loans|居民买不起的是工具。把 tools 代回 afford 后语义通顺。|The residents borrow the tools because buying them is expensive.
The book I mentioned yesterday has sold out. Which words describe the book?|哪部分修饰 book？|I mentioned yesterday/has sold out/The book/mentioned yesterday has|book 后省略了作宾语的 that。昨天提过的那本书已售罄。|Restore the missing relative pronoun in “the book that I mentioned yesterday.”`)
add('让步、条件与否定','Logic and scope','圈出表示范围的小词。not all 是并非全部，only if 引出必须满足的条件。','Read both clauses. Separate a necessary condition from a promise that something will happen.',`
Not all improvements require new equipment. What follows?|能得出什么结论？|Some need no new equipment./None need equipment./Every improvement needs equipment./All equipment is new.|否定 all，至少有一些改进不需要新设备。|The sentence rules out universal necessity.
Members can enter only if they book. What is required?|入场的必要条件是什么？|A reservation/A refund/A guest/An early arrival|only if 后是必要条件。有预约也未必保证能入场。|Entry implies a booking. A booking alone may not guarantee entry.
Although the tool is expensive, it saves time. What does the main clause emphasize?|主句强调什么？|Time savings/Low prices/Poor quality/Extra training|although 引出让步，主句说它省时间。|Cost is conceded before the writer states the advantage.
The offer will expire unless you renew it. How can you avoid expiry?|要避免失效，需要做什么？|Renew the offer/Wait longer/Ignore it/Cancel it|unless 相当于 if you do not。不续期就会失效。|Renewal is the stated exception to expiry.
Rarely do we see such rapid progress. What does this mean?|这句倒装表达什么？|Such progress is unusual./Progress is impossible./We always progress fast./Progress has stopped.|rarely 置于句首引起部分倒装，表示很少。|Move rarely after we to recover the ordinary word order.`)

add('上下文的转折','Following a contrast','先通读，再回填。对照前后的现象，找出因果、转折或举例的信号。','Read past the gap. Ask whether the next sentence supports or challenges what came before.',`
Which word fits gap 1?|第 1 空，馆方希望达到什么目的？|attract/count/lose/interview|延长开放时间是为了吸引更多读者。|Longer hours were meant to bring people in.
Which word fits gap 2?|第 2 空，结果符合预期吗？|However/Therefore/Likewise/For example|预期吸引更多人，实际客流没变，两句转折。|The expected increase did not occur.
Which word fits gap 3?|第 3 空，读者面临什么困难？|transport/lighting/funding/space|冒号后说末班车六点发车，提示交通问题。|The bus schedule identifies the obstacle.
Which word fits gap 4?|第 4 空，馆方做了什么调整？|earlier/later/farther/less often|改在上班前开放，要把早晨开门时间提前。|Before work suggests an earlier opening time.
Which word fits gap 5?|第 5 空，哪个词能概括教训？|when/why/whether/how much|总时长相同，效果取决于什么时候开放。|The change involved timing, while total hours stayed fixed.`,'A library extended its evening hours to (1) more readers. (2), attendance hardly changed. A survey revealed a problem with (3): the last bus left at six. The library then opened (4) in the morning so people could stop by before work. Visits rose, though the total hours stayed the same. What mattered was (5) the doors were open.','图书馆延长晚间开放时间，希望吸引更多读者。然而到馆人数几乎没变。调查发现问题出在交通上，末班车六点就开走了。图书馆改为早晨提前开门，方便人们上班前顺路来看书。开放总时长没变，到馆人次却增加了。关键在于开放时段。')
add('词义与衔接','Cohesion and collocations','先辨认固定搭配，再用全文验证。一个词语法上能填进去，逻辑上未必成立。','Use collocations to narrow your choices, then check the argument as a whole.',`
Which word fits gap 1?|第 1 空，团队想让排队时间如何变化？|reduce/record/extend/ignore|后文目标是更快出餐，reduce wait times 是缩短等待时间。|The goal of faster service calls for shorter waits.
Which word fits gap 2?|第 2 空，后文同预期是什么关系？|Instead/Similarly/Consequently/Specifically|本以为更快，实际反而更慢。|The result reverses the expectation.
Which word fits gap 3?|第 3 空，员工为什么要花时间选工具？|similar/broken/unavailable/distant|后文说两种勺子看起来几乎一样。|The spoons look alike, making the choice harder.
Which word fits gap 4?|第 4 空，什么动作消除了选择？|removing/adding/duplicating/displaying|去掉一把勺子就不用再区分它们。|With one spoon left there is no choice to make.
Which word fits gap 5?|第 5 空，哪种搭配表示注重？|on/with/for/into|focus on 表示把注意力放在某事上。|Focus takes on before the object of attention.`,'A kitchen team bought more tools to (1) wait times. They expected faster service. (2), orders took longer. Staff spent extra seconds choosing between (3) tools. Two spoons, for example, looked almost identical. By (4) one of them, the team eliminated a decision. The lesson was to focus (5) what people actually did at work.','厨房团队为了缩短等餐时间添置了更多工具，原以为出餐会更快，结果反而更慢。员工要花时间在相似的工具之间做选择。比如两把勺子看起来几乎一样。撤掉其中一把就省去了一次选择。这次经历说明，需要关注人们实际怎么工作。')
add('寻找细节证据','Reading for detail','先找人名、时间、数字等定位词，再检查选项中的对象、时间和单位。','Find an anchor such as a number. Read the full sentence and its neighbors before choosing.',`
Why was the quiet hour introduced?|设立安静时段的初衷是什么？|To help visitors sensitive to noise/To lower electricity bills/To train staff/To sell tickets|开头的 families ... found the noise tiring 直接说明需求。|Families had reported that the noise was tiring for some children.
What changed during the first hour on Sundays?|周日第一个小时有什么变化？|Audio displays were muted./Admission became free./Only children could enter./The lights were turned off.|silent 对应 muted，灯光和票价都没有变化。|Only sound was changed. Visitors could still use the screens.
What does the figure of 30 percent describe?|30% 对应哪项指标？|The rise in first-hour visits/The share of children/The rise in daily visits/The fall in ticket prices|限定语 during that hour 把数据范围缩小到首个小时。|The percentage refers to a particular time slot, not the full day.
Why did the manager check total Sunday attendance?|为什么经理还看周日总客流？|To see whether visits shifted in time/To compare ticket prices/To test new equipment/To calculate noise levels|看全天总数有助于分清新增客流和错峰到访。|An hourly increase can occur when existing visitors change their schedules.
What will the museum do next?|博物馆下一步打算做什么？|Ask visitors about their experience/Add a second quiet hour/Remove all screens/Cancel the trial immediately|末句的 interviews 对应询问访客体验。|Interviews are planned before any decision about expansion.`,'Several families told a city museum that their children found the noise of its exhibits tiring. The museum responded with a quiet hour. For the first hour each Sunday, audio displays fell silent, though their screens stayed on. Lighting and admission prices were unchanged.\n\nAfter eight weeks, visits during that hour were up 30 percent compared with the same period last year. The manager also checked total Sunday attendance. It had barely moved. Perhaps regular visitors were simply arriving earlier. Before deciding whether to extend the scheme, the museum will interview visitors about how comfortable they felt.','几户家庭反映展品的声音让孩子疲惫。博物馆于是每周日开馆第一小时关闭展品声音，保留屏幕，灯光和票价不变。八周后，这一时段的到访人次同比上升了 30%，周日全天人数却几乎没变。可能只是常客提早到达。馆方计划先访谈游客，了解舒适度，再决定是否扩大试行范围。')
add('主旨与段落作用','Main ideas and purpose','先试着给每段各写一句摘要。能把问题、证据和结论串起来的选项，才适合做标题。','Ask why an example is there. A strong title accounts for the whole argument.',`
What assumption opens the passage?|第一段提到了哪种常见看法？|Easier access encourages use./Tools should be expensive./Repairs are always simple./Residents prefer new tools.|便利借用就会带来使用，是首句里未经检验的假定。|The opening links availability to actual use.
Why does the author mention a drill?|电钻的例子有什么作用？|To illustrate a lack of confidence/To explain a price rise/To criticize a tool brand/To show a mechanical failure|担心打坏墙说明缺乏动手信心。|The borrower fears making a mistake even with a tool available.
What did volunteers add?|志愿者增加了什么服务？|A short demonstration/A tool deposit/A longer waiting list/A repair fee|five-minute lesson 是简短的操作示范。|Volunteers showed beginners how to use a tool.
What limits the evidence for the lessons?|哪一点使示范课的效果尚难确定？|A publicity campaign ran at the same time./No one borrowed tools./The shop closed early./The drills were replaced.|宣传与示范同时发生，无法单独确定示范的贡献。|Two changes occurred together, so either could have influenced borrowing.
Which title best fits the passage?|哪一个标题最合适？|Beyond Access: Helping People Use Shared Tools/The History of Electric Drills/Why Sharing Always Fails/The Real Cost of Advertising|从借得到到敢使用，涵盖问题与解决尝试。其他项只看局部或过度推断。|The passage explores the gap between providing tools and enabling their use.`,'People often assume that if equipment is easy to borrow, residents will use it. Yet a neighborhood tool library found that many registered members never took anything home. One man wanted to hang a shelf. A drill was available, but he was afraid of damaging the wall.\n\nVolunteers began offering a five-minute lesson with each loan. Borrowing rose that month. A new publicity campaign began at the same time, so it is hard to tell how much credit the lessons deserve. Still, the experiment raises a useful question. When we invest in shared resources, how much do we invest in helping people feel ready to use them?','人们常以为方便借用就会有人使用。但社区工具图书馆发现许多会员从未借走工具。有人想装架子，电钻借得到，却担心钻坏墙。志愿者为每次借用提供五分钟教学。当月借用量增加，但同期也做了宣传，教学的贡献难以确定。投入共享资源时，我们又花了多少精力帮助人们做好使用准备？')
add('推断的边界','Making inferences','选项中的 all、must、prove 要特别小心。问自己，原文有没有排除其他解释？','Separate a pattern in the data from a claim about its cause.',`
Who chose the working arrangement?|谁决定工作安排？|The employees/The researchers/A computer/The clients|volunteered 明确表示员工自行报名。|Participation was voluntary.
What was measured directly?|研究直接记录了什么？|Cases closed per day/Long-term job satisfaction/Time spent commuting/Total company profits|记录的是日均结案量，通勤只是员工提出的解释。|The researchers counted completed cases.
Why mention experienced staff?|为什么提到资深员工？|They may account for part of the gap./They were excluded./They demanded higher pay./They disliked remote work.|资深员工原本就更快，而且在居家组比例更高。|Experience differs across groups and may affect output.
Which inference is best supported?|哪条推断有充分依据？|The groups differed before the trial./Home working always raises output./The groups were assigned randomly./Every worker improved.|试验前就有资历和工作速度差异。不能推到每个人都提高了。|Existing differences make a simple comparison difficult.
Which follow-up would best test the effect of location?|怎样进一步检验办公地点的影响？|Have the same staff alternate locations on comparable tasks./Interview only the fastest staff./Count office desks./Ignore differences in experience.|同一批人轮换地点、任务可比，有助于减少个体差异干扰。|Comparing workers with themselves helps hold experience constant.`,'A service firm let employees volunteer to work from home for a month. Researchers counted the cases each person closed per day. On average, the home group closed two more than the office group. Some volunteers credited the time they saved by avoiding a commute.\n\nA closer look at personnel records complicated the picture. The home group included a larger share of experienced employees. Even before the trial, these employees had handled cases faster than newer colleagues. The firm is now considering a second study before it changes its rules.','一家服务企业允许员工自愿居家办公一个月。研究人员统计日均结案量，居家组人均每天多完成两件。部分志愿者归功于节省了通勤时间。但人事记录显示居家组资深员工比例更高，他们在试验前处理案件就更快。公司打算再研究一次才调整制度。')
add('作者态度与引语','Tone and attribution','分清作者、支持者和被引述者。特别留意引语结束以后，作者如何评价刚才的说法。','Identify the speaker behind each claim. Look for the writer’s own qualifications and recommendations.',`
Who calls the system a breakthrough?|谁称系统取得了突破？|The vendor/The author/The residents/The technicians|引号后的 the vendor declares 表明这一判断来自供应商。|The reporting verb attributes the praise to the seller.
What advantage does the writer acknowledge?|作者认可的好处是什么？|Earlier detection of leaks/Perfect predictions/Lower purchase prices/An end to maintenance|genuine progress 对应提前发现漏水。|The writer explicitly welcomes the earlier warning.
Why are the false alarms mentioned?|为何提到误报？|To show the hidden cost of alerts/To defend the vendor’s slogan/To argue against clean water/To compare two cities|误报使维修队白跑一趟，挤占处理真实故障的时间。|A wasted trip takes time away from real repairs.
What is the writer’s attitude toward wider use?|作者对扩大使用持什么态度？|Cautiously favorable/Entirely opposed/Unconditionally enthusiastic/Indifferent|值得保留但要先改进筛选，属于谨慎支持。|Approval is qualified by a condition for expansion.
What would the writer most likely support?|作者最可能赞成什么做法？|Checking alerts before sending a crew/Buying every unit immediately/Removing all sensors/Hiding repair records|最后一句提出先核实警报再派人。|Verification addresses the cost of unnecessary trips.`,'“A breakthrough for every city,” the vendor declares. Its sensors can identify leaking water pipes several days before damage appears on the surface. That is genuine progress. Yet a sensor can also mistake road vibrations for a leak. In the first month, one crew made six unnecessary trips, each taking time away from a real repair.\n\nThe devices are worth keeping. But before ordering hundreds more, the city should test a way to verify an alert before a crew sets out.','供应商称这是每座城市的突破。传感器可以在地面出现损坏前几天发现水管漏水，这确实是进步。但它也可能误把路面振动当作泄漏。第一个月，一个维修队白跑了六趟，耽误了实际维修。设备值得保留，但大量订购之前，应当先试验如何在派人前核实警报。')

const match=(items:string[],keys:number[],who:string[],why:string[],because:string[])=>keys.map((k,i)=>[who[i],who[i].startsWith('Paragraph')?'选择最合适的小标题。':'选择与此人观点相符的表述。',[items[k],...items.filter((_,j)=>j!==k)].join('/'),why[i],because[i]].join('|')).join('\n')
add('人物与观点匹配','Matching viewpoints','先给每个人圈出一个独有的诉求，再找同义表达。注意多人可能提到同一个话题。','Look for what each person wants changed. Two people may mention a bus but disagree about what it needs.',
match(['Show live arrival times','Protect passengers from rain','Provide later services','Simplify the fares','Connect outlying areas','Increase seat width','Offer free trips'],[2,0,4,3,1],['Lena','Owen','Mei','Sam','Ida'],
['末班车早于下班时间，需要延长运营。','他想知道下一班还要多久。','外围村庄缺线路，重点是覆盖范围。','票价难懂不等于要求免费。','无遮蔽的车站让人淋雨。'],['Her shift ends after the last bus.','He wants a real-time estimate.','Her village lacks a link.','One clear price would remove confusion.','A roof would provide shelter.']),
'Lena: The last bus leaves at nine. My shift ends at ten. I have to pay for a taxi home.\nOwen: I can wait, provided I know if the next bus is two minutes away or twenty.\nMei: Downtown has plenty of routes. Our village, just beyond the city limits, has none.\nSam: I am happy to pay. I just wish I could tell in advance which of the nine ticket types I need.\nIda: The bus is reliable, but I get soaked standing at the stop whenever it rains.','Lena 下班后没车。Owen 想知道还要等多久。Mei 的村庄没有线路。Sam 希望票制简单。Ida 想在车站避雨。')
add('段落与标题匹配','Matching headings','用一句话概括整段的动作或结论。标题如果只对应一个例子，先放一放。','Summarize what each paragraph does before looking at the headings.',
match(['Measure the change','Start on a small scale','Make the result last','Listen to users','Identify the waste','Hire a larger team','Replace all equipment'],[4,3,1,0,2],Array.from({length:5},(_,i)=>'Paragraph '+(i+1)),['称重并找出哪种食物剩得多。','询问学生原因。','只在一个窗口试行。','前后对比评估效果。','写入培训手册以便长期保持。'],['The team found what was being discarded.','Students explained their choices.','Testing at one counter limited the trial.','The before-and-after figures quantify the effect.','Training makes the practice survive staff changes.']),
'1. For a week, staff weighed what came back on lunch trays. Rice made up half of everything thrown away.\n2. Students were asked why they left rice. Many said that the standard portion was too large.\n3. At just one counter, staff began offering a choice of two portion sizes. Other counters kept the old system.\n4. After a month, discarded rice at the trial counter fell from ten kilos a day to six. At other counters it barely changed.\n5. The new practice went into the training manual so that it would continue when the current staff moved on.','食堂称量剩饭，询问学生，在一个窗口试行大小份，对比试行前后的浪费量，最后把做法写进培训手册。')
add('英译汉的语序','Reordering a sentence','先译出谁做了什么，再安放时间、条件和原因。长定语可以单独成句。','Preserve who did what. Try splitting a long modifier into a second Chinese sentence.',`
A decision was made to postpone the meeting.|选出自然且忠实的译文。|会议决定延期举行。/会议被决定去推迟。/有人取消了会议。/会上决定提前出发。|中文可以省略施事，postpone 是延期。|Use a natural Chinese construction and keep the sense of postponement.
It took us weeks to see what had gone wrong.|选出最佳译文。|我们花了几周才弄清哪里出了问题。/问题持续了几个星期。/我们看错了好几个星期。/我们几周前就解决了问题。|it 是形式主语，see 在此指弄清。|The time was spent identifying the problem.
A river that once divided the city now brings its people together.|选出最佳译文。|这条河曾把城市一分为二，如今却将居民凝聚在一起。/河流一直把居民分隔开来。/人们合力把河分成两段。/城市曾经没有河流。|把 that 从句拆开，保留 once 和 now 的对照。|Splitting the relative clause highlights the contrast in time.
Only then did she realize how much the town had changed.|选出最佳译文。|直到那时她才意识到小镇变化有多大。/只有她改变了小镇。/小镇到那时才开始改变。/她很快就要搬家。|only then 强调意识到的时间。|The realization came late. The changes came earlier.
The more we checked, the less certain we became.|选出最佳译文。|我们越核实，心里越没底。/检查越少，越没把握。/我们不再检查了。/越查越确定。|两个比较级的方向相反。|More checking was accompanied by less confidence.`)
add('译准语气和范围','Nuance in translation','译完专门检查否定、数量和情态动词。漏掉一个 may 就可能把猜测译成事实。','Underline every modal and negative expression, then check whether your translation preserves it.',`
The plan is far from perfect.|选出最佳译文。|方案远称不上完美。/方案近乎完美。/方案完全不可行。/方案已经完成。|far from 指离某种状态相差很远。|Imperfection does not imply total failure.
Success does not necessarily mean higher pay.|选出最佳译文。|成功未必意味着收入增加。/成功绝不带来加薪。/加薪就是成功。/成功一定能加薪。|not necessarily 是未必，保留了可能性。|Higher pay is possible but not guaranteed.
She could hardly have predicted the outcome.|选出最佳译文。|她当时几乎不可能预见这个结果。/她努力预测了结果。/她现在一定能预测结果。/她早已知道结局。|hardly 是否定含义，have predicted 指向过去。|Hardly makes a past prediction extremely unlikely.
Up to 40 people can attend.|选出最佳译文。|最多可有四十人参加。/至少四十人参加。/已有四十人到场。/必须满四十人。|up to 是上限，can 不表示实际到场。|The stated number is a maximum capacity.
The change may have helped some families.|选出最佳译文。|这项变化可能帮到了一些家庭。/变化一定帮助了所有家庭。/变化将帮助每户家庭。/变化没有帮助任何人。|may have 表示对过去的推测，some 限定范围。|Both uncertainty and the limited group matter.`)
add('邀请与通知','Invitations and notices','先列清楚写给谁、为什么写、对方需要做什么。邀请信要交代活动、时间和回复方式。','State the purpose early. Give enough detail for the reader to take the next step.',`
Invite a professor to judge a debate. Which opening is clearest?|邀请教授做评委，哪句开头最明确？|I am writing to invite you to judge our debate./I hope to win a debate./Judges are important./I would like to attend your lecture.|首句直接说明邀请和角色。|It names both the event and the requested role.
Which sentence gives a complete meeting arrangement?|哪项把时间和地点交代清楚了？|We will meet in Room 3 at 2 pm on May 8./We will meet soon./The room is convenient./We might meet there.|日期、时间、地点都给全了。|The reader knows where and when to arrive.
Which closing asks for a polite reply by Friday?|哪项礼貌地请对方在周五前确认？|Could you let me know by Friday whether you can attend?/Come on Friday./I replied on Friday./You must accept now.|by Friday 表示截止时间，whether 允许对方拒绝。|The question gives a deadline without assuming acceptance.
A notice seeks volunteers. Which line tells readers how to apply?|哪句说明报名方法？|Email your name and availability to the club by May 3./We value your help./The club is large./The event was popular.|交代发送方式、内容和截止日期。|Readers get an action, the required information and a deadline.
Choose the conventional greeting for Professor Brown.|已知收信人姓 Brown，如何称呼？|Dear Professor Brown,/Dear Brown Professor,/Dear Professors Brown,/Dear Mr. Professor,|英语头衔放在姓前，避免叠加称谓。|Use the academic title followed by the family name.`)
add('道歉、建议与请求','Apologies and requests','用一句话交代原因，再给可行的补救办法。建议要说明它能解决什么问题。','Pair your apology with a concrete repair. Give the reader an easy way to respond.',`
You missed an appointment. Which sentence takes responsibility?|哪句明确为失约道歉？|I am sorry I missed our appointment./I am sorry you came./You should have waited./Meetings are difficult.|直接指出自己失约，避免把责任推给别人。|Name the action you regret.
Which offer helps reschedule a meeting?|哪句给出了可操作的改约方案？|Would Tuesday at ten work for you?/I was delayed yesterday./I enjoy meetings./Perhaps another time.|提出具体时间并询问是否方便。|A specific alternative lets the reader confirm or decline.
Suggest a change to reduce library queues.|哪句把建议和目的联系起来？|To shorten queues, I suggest opening a second desk./The library looks nice./Books are useful./Please improve everything.|目的状语后跟具体行动，suggest 后用动名词。|The sentence connects a defined problem to a practical action.
Which request is grammatically correct?|哪一句请求语法正确？|Would you mind sharing the notes?/Would you mind to share the notes?/Could you sharing the notes?/Can you to share the notes?|mind 后接动名词，could 和 can 后直接接动词原形。|Mind takes a gerund. Modal verbs take a bare infinitive.
Which sentence closes a request naturally?|请求信结尾用哪句最自然？|Thank you for considering my request./Thank you to consider my request./Thanks for consider me./I insist you to agree.|thank someone for doing something 是常用搭配。|Use for plus a gerund to thank someone for an action.`)
add('图表数据表达','Describing change','from 接起点，to 接终点，by 接变化量。比较两个百分数的差值要用百分点。','Distinguish endpoints from differences. An increase from 10% to 15% is five percentage points.',`
A share rose from 20% to 35%. What was the absolute change?|占比从 20% 到 35%，相差多少个百分点？|15 percentage points/15 percent relative growth/35 percentage points/75 percentage points|35 减 20 得 15 个百分点，相对增长率为 75%。|Subtract the starting share from the final share.
Sales went from 80 to 100 units. Complete “Sales rose ___ 100 units.”|横线后是终点，填什么？|to/by/at/from|to 表示增至，by 20 表示增加了 20。|The number after to is the final level.
A figure rose from 40 to 60. What was the relative rise?|相对增长率是多少？|50%/20%/60%/150%|用增量 20 除以基期 40。|The increase is half the original figure.
Which line describes 42, 42, 43, 42?|哪项描述最准确？|The figure remained broadly stable./It fell steadily./It doubled./It rose sharply throughout.|数据仅在 42 附近小幅波动。|A one-unit fluctuation is consistent with broad stability.
Cycling accounted for 38%, walking 25% and buses 37%. What is accurate?|哪项比较准确？|Cycling had the largest share./Most people walked./Buses led by ten points./Cycling exceeded 50%.|38% 是最大一项，却没有过半。|The largest category can be less than half of the total.`)
add('从描述到评论','From figures to argument','第一段写可观察的趋势，第二段提出可能解释，最后回到数据能支持的建议。','Separate observations from hypotheses. Use cautious wording when the chart gives no causes.',`
What is the clearest opening for the chart?|哪句开头最准确？|The chart compares three ways of commuting in two years./The chart proves buses are cheap./Everyone now cycles./Cars are disappearing worldwide.|只概括对象和时间，不预设原因。|The chart covers three modes and two time points.
Which trend is directly visible?|图表直接支持哪项描述？|The cycling share doubled./Bus use doubled./Car use rose./Walking became popular.|骑车占比从 10% 到 20%，为原来的两倍。|Twenty is twice ten. Walking is not shown.
Which is a cautious explanation?|哪项把解释保留为推测？|Better bike lanes may have encouraged cycling./Bike lanes certainly caused the shift./All drivers bought bikes./Fuel prices must have doubled.|may have 表示可能发生，图中没有原因数据。|The modal signals a possible explanation.
What extra evidence would help test that explanation?|要检验自行车道的影响，还需要什么？|Lane opening dates and local travel surveys/Unrelated school grades/A list of car colors/Last night’s menu|建设时间和出行调查有助于核对变化及原因。|These data connect timing with travelers’ reported reasons.
Which ending follows from the data without overclaiming?|哪句结尾既相关又不过度推断？|The city could study where cyclists need safer routes./All roads should close immediately./Buses no longer matter./The trend will last forever.|以调查需求作为建议，避免对未来做绝对判断。|A proposal to investigate is proportionate to the evidence.`,'Commuting in a city (% of trips)\n2019   Car 50%  ·  Bus 40%  ·  Bike 10%\n2024   Car 40%  ·  Bus 40%  ·  Bike 20%','某城市通勤出行占比。2019 年汽车、公交、骑车分别占 50%、40%、10%，2024 年分别占 40%、40%、20%。')
extend(add)
const lookup=[3,6,8,12,14,16,18,20]
const groupAt=(i:number)=>i<20?lookup.findIndex(x=>i<x):sections[i-20]
const ordered=units.map((u,i)=>({u,g:groupAt(i)})).sort((a,b)=>a.g-b.g)
export const sectionByUnit=ordered.map(r=>r.g)
units.splice(0,units.length,...ordered.map((r,i)=>{r.u.rows.forEach(q=>q.u=i);return r.u}))
export const tasks=units.flatMap(u=>u.rows)
export const bank=Object.fromEntries(tasks.map(q=>[q.id,q]))

export const essays=[
{title:'英译汉 · 修理的价值',en:'Translate the passage into Chinese.',cn:'把下文译成通顺的中文，注意人物指代和末段的转折。',content:`When a small radio stopped working, my first thought was to replace it. The price of a new one was hardly more than the cost of having the old one repaired. Still, I took it to a repair event at our local library. I imagined I would leave the radio on a table and collect it later. Instead, a volunteer asked me to sit beside her and describe what had happened.

For the next hour, we worked together. She showed me how to test each part and encouraged me to ask questions. In the end, all we needed was a short piece of wire. I went home with a working radio, but that was only part of what I had gained. The next time something broke, I paused before opening a shopping app. For the first time in years, I wondered whether I could fix it myself.`,sample:'一台小收音机坏了，我的第一反应是换台新的。买台新的几乎不比送修旧的贵。尽管如此，我还是带着它去了社区图书馆的维修活动。我本以为把收音机往桌上一放，晚些时候来取就行。没想到，一位志愿者让我坐在她身旁，讲讲出了什么问题。\n\n接下来的一小时，我们一起动手。她教我逐一检测零部件，还鼓励我提问。最后我们只用了一小段电线。我带着修好的收音机回了家，但收获远不止这些。下次再有东西坏掉时，我没有立刻打开购物软件。多年来，我第一次想到，也许我自己就能修好。',check:['hardly more than 译出了价差很小','Instead 体现了预想和实际的反差','结尾译出了主人公心态的变化']},
{title:'应用文 · 邀请信',en:'Invite an international student to share their experience at a reading club meeting. Give the time, place and topic. Sign as Li Ming.',cn:'约 100 词，邀请留学生参加读书会并分享阅读体验，署名 Li Ming。',content:'',sample:`Dear Alex,

I am writing to invite you to speak at our reading club meeting in Room 204 of the campus library at 3 pm on Saturday, May 8.

Several members have just started reading novels in English. We would love to hear how you choose books in a second language and what you do when you come across unfamiliar words. A ten-minute talk followed by a few questions would be ideal. You are welcome to bring a favorite book.

Could you let me know by Wednesday whether you can join us? Thank you for considering the invitation.

Best wishes,
Li Ming`,check:['开头点明受邀人要做什么','时间、地点和分享主题完整','礼貌询问并使用指定署名']},
{title:'应用文 · 道歉信',en:'You cannot attend a project meeting with Chris on Friday. Apologize, explain why and suggest an alternative. Sign as Li Ming.',cn:'约 100 词，说明不能参会的原因并提出补救办法。',content:'',sample:`Dear Chris,

I am sorry that I will have to miss our project meeting on Friday. My department has moved a required training session to that afternoon, and I cannot change my assigned time.

I know you have set aside an hour for us, so I will send you my draft and the updated figures on Thursday evening. Could we meet in the library at ten on Saturday morning instead? If that is inconvenient, I would be happy to discuss the draft by phone at a time that suits you.

Thank you for your understanding.

Best wishes,
Li Ming`,check:['明确就失约道歉并解释原因','给出具体的改约时间或替代方案','用词礼貌，署名正确']},
{title:'图表作文 · 社区图书馆',en:'Describe the changes in the chart and give your comments in about 150 words.',cn:'约 150 词，描述图书馆三种使用方式的变化并评论。数据为练习模拟。',content:'',chart:true,sample:`The chart shows how visitors used a community library in 2019 and 2024. In 2019, borrowing books was the main purpose of 60 percent of visits. Five years later, that share had fallen to 40 percent. Over the same period, the proportion of visits for study rose from 30 to 40 percent, while the share for events doubled from 10 to 20 percent.

These figures suggest that the library is serving a wider range of needs. Students may value a quiet desk near home, while local residents may appreciate a place to meet others. The chart alone cannot tell us whether fewer books were borrowed, since it gives no information about the total number of visits.

The library could ask visitors when they need quiet space most. It could then schedule popular events at other times or hold them in a separate room.`,check:['比较两年占比并写准至少两组数字','区分占比和总量，没有臆断原因','提出与数据相关的具体建议']}
]
export const papers=[['2025','https://kaoyan.xdf.cn/202501/14059183.html'],['2024','https://kaoyan.xdf.cn/202412/14003314.html'],['2023','https://mtoutiao.xdf.cn/kaoyan/202310/13540272.html'],['2010 – 2020','https://kaoyan.koolearn.com/20201116/1414079.html']]

