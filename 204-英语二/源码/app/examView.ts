import type {Task} from './course'

// Answer keys stay unchanged so existing attempts and repeat sessions still match.
const focus:Record<string,string> = {
 "u0q0": "address",
 "u0q1": "question",
 "u0q2": "support",
 "u0q3": "in light of",
 "u0q4": "charge",
 "u1q0": "accounts for",
 "u1q1": "account for",
 "u1q2": "call for",
 "u1q3": "take … for granted",
 "u1q4": "ruled out",
 "u20q0": "stemmed from",
 "u20q1": "led to",
 "u20q3": "prevented",
 "u20q4": "aggravated",
 "u21q0": "suggests",
 "u21q1": "confirmed",
 "u21q3": "undermines",
 "u21q4": "assumes",
 "u22q0": "replace",
 "u22q1": "phase out",
 "u22q3": "resume",
 "u22q4": "revise",
 "u23q0": "disclose",
 "u23q1": "verify",
 "u23q3": "contradicted",
 "u23q4": "combines",
 "u24q0": "revenue",
 "u24q1": "profit",
 "u24q3": "subsidy",
 "u24q4": "refund",
 "u25q0": "peaked",
 "u25q1": "fluctuated",
 "u25q3": "plunged",
 "u25q4": "improved",
 "u26q0": "allocated",
 "u26q1": "depleted",
 "u26q3": "restricted",
 "u26q4": "pooled",
 "u27q0": "proposed",
 "u27q1": "approved",
 "u27q3": "suspended",
 "u27q4": "repealed",
 "u28q0": "preferred",
 "u28q1": "hesitated",
 "u28q3": "turn to",
 "u28q4": "adapted",
 "u29q0": "Despite",
 "u29q1": "Nevertheless",
 "u29q3": "Moreover",
 "u29q4": "Consequently",
 "u30q0": "up to",
 "u30q1": "at least",
 "u30q3": "Just over half of",
 "u30q4": "Hardly",
 "u31q0": "conduct",
 "u31q1": "bear",
 "u31q3": "cover",
 "u31q4": "trigger",
 "u32q0": "who identified",
 "u32q2": "where",
 "u32q3": "whose",
 "u32q4": "which surprised",
 "u33q0": "Whether it will work",
 "u33q2": "that time is limited",
 "u33q3": "that the lab had closed",
 "u33q4": "why",
 "u34q0": "Seen",
 "u34q2": "To reduce",
 "u34q3": "delaying",
 "u34q4": "Having finished",
 "u35q0": "Rarely have I seen",
 "u35q2": "Under no circumstances should",
 "u35q3": "Had I been given",
 "u35q4": "So tired were we",
 "u36q0": "Not every",
 "u36q2": "nothing more than",
 "u36q3": "cannot afford to",
 "u36q4": "exempt from",
 "u37q0": "provided that",
 "u37q2": "in case",
 "u37q3": "Except for",
 "u37q4": "Even if",
 "u38q0": "according to its director",
 "u38q2": "to our surprise",
 "u38q3": "namely",
 "u38q4": "at least for now",
 "u39q0": "twice as long as",
 "u39q2": "roughly equal",
 "u39q3": "Compared with",
 "u39q4": "the more confident",
 "u40q0": "had already left",
 "u40q2": "was testing",
 "u40q3": "used to",
 "u40q4": "will have completed",
 "u41q0": "must have rained",
 "u41q2": "cannot have attended",
 "u41q3": "should have checked",
 "u41q4": "need not have bought",
 "u42q0": "claimed",
 "u42q2": "denied",
 "u42q3": "questioned",
 "u42q4": "recommended",
 "u43q0": "rejected by",
 "u43q2": "praised for",
 "u43q3": "cut off by",
 "u43q4": "put off until",
 "u44q0": "raised",
 "u44q1": "reached",
 "u44q3": "sheds light on",
 "u44q4": "placed",
 "u45q0": "Construction of",
 "u45q1": "decline in",
 "u45q3": "introduction of",
 "u45q4": "reopening of",
 "u46q0": "not until Friday",
 "u46q1": "Hardly",
 "u46q3": "well before",
 "u46q4": "Meanwhile",
 "u47q0": "largely",
 "u47q1": "partially",
 "u47q3": "barely",
 "u47q4": "exclusively",
 "u48q0": "came to light",
 "u48q1": "made a difference",
 "u48q3": "took place",
 "u48q4": "seriously",
 "u49q0": "which explains why",
 "u49q1": "which meant",
 "u49q3": "as long as",
 "u49q4": "in the sense that",
 "u50q0": "Could you please",
 "u50q2": "if you could",
 "u50q3": "whether",
 "u50q4": "in advance for",
 "u51q0": "report",
 "u51q2": "attached",
 "u51q3": "replacement",
 "u51q4": "resolve",
 "u52q0": "appreciate",
 "u52q2": "Thanks to",
 "u52q3": "return",
 "u52q4": "pass on",
 "u53q0": "open to",
 "u53q2": "take place",
 "u53q3": "in order of",
 "u53q4": "contact",
 "u54q0": "opening",
 "u54q2": "consider",
 "u54q3": "enable",
 "u54q4": "because of",
 "u55q1": "by",
 "u55q2": "to",
 "u55q3": "a peak",
 "u55q4": "remained stable",
 "u56q1": "exceeded",
 "u56q2": "trailed",
 "u56q3": "accounted for",
 "u56q4": "ranked third",
 "u57q1": "show",
 "u57q2": "cannot prove",
 "u57q3": "possible",
 "u57q4": "needed",
 "u58q1": "proportion",
 "u58q2": "percentage points",
 "u58q3": "relative",
 "u58q4": "nearly half of",
 "u59q1": "invest in",
 "u59q2": "covered",
 "u59q3": "unclear",
 "u59q4": "explore"
}
const choices:Record<string,Record<string,string>> = {
 "u0q0": {
  "应对": "deal with",
  "写上地址": "write a destination on",
  "发表演说": "give a speech to",
  "寄出": "send by mail"
 },
 "u0q1": {
  "质疑": "doubt",
  "回答": "answer",
  "询问时间": "ask about the time of",
  "提出请求": "make a request for"
 },
 "u0q2": {
  "承受": "bear",
  "赞成": "agree with",
  "资助": "provide funds for",
  "证明": "prove"
 },
 "u0q3": {
  "考虑到": "in view of",
  "照亮": "by shining light on",
  "尽管": "in spite of",
  "以免": "for fear of"
 },
 "u0q4": {
  "一次充电": "a full supply of battery power",
  "一项指控": "a formal accusation",
  "一笔收费": "a fee",
  "一项职责": "a duty"
 },
 "u1q0": {
  "占": "makes up",
  "导致": "causes",
  "核算错误": "miscalculates",
  "说明原因": "explains"
 },
 "u1q1": {
  "解释": "explain",
  "占比": "make up a proportion of",
  "记账": "record in a ledger",
  "支付": "pay for"
 },
 "u1q2": {
  "需要": "require",
  "打电话给": "telephone",
  "领取": "collect",
  "取消": "cancel"
 },
 "u1q3": {
  "认为理所当然": "assume it is guaranteed",
  "愿意付费": "are willing to pay for it",
  "完全不信任": "completely distrust it",
  "准备放弃": "are ready to give it up"
 },
 "u1q4": {
  "已排除这种可能": "It has dismissed the possibility.",
  "已批准": "It has approved the idea.",
  "正在讨论": "It is considering the idea.",
  "已实施": "It has put the change into effect."
 },
 "u20q0": {
  "源于": "was caused by",
  "导致": "resulted in",
  "抵消": "made up for",
  "避免了": "stopped"
 },
 "u20q3": {
  "避免了": "stopped",
  "加剧": "made worse",
  "源于": "was caused by",
  "导致": "resulted in"
 },
 "u21q0": {
  "提示": "points to the possibility",
  "证实": "verified",
  "排除可能": "makes impossible",
  "削弱": "weakens"
 },
 "u21q3": {
  "削弱": "weakens",
  "假定": "takes as given",
  "提示": "points to the possibility",
  "证实": "verified"
 },
 "u22q0": {
  "替换": "substitute something new for",
  "逐步淘汰": "gradually discontinue",
  "保留": "keep",
  "恢复": "restart"
 },
 "u22q3": {
  "恢复": "restart",
  "修改": "amend",
  "替换": "substitute something new for",
  "逐步淘汰": "gradually discontinue"
 },
 "u23q0": {
  "披露": "make public",
  "核实": "check the accuracy of",
  "引用并注明": "give a reference to",
  "相互矛盾": "conflicted with"
 },
 "u23q3": {
  "相互矛盾": "conflicted with",
  "汇集": "brings together",
  "披露": "make public",
  "核实": "check the accuracy of"
 },
 "u24q0": {
  "营业收入": "income from sales",
  "利润": "net gain",
  "服务费": "service charge",
  "补贴": "financial support"
 },
 "u24q3": {
  "补贴": "financial support",
  "退款": "repayment to a buyer",
  "营业收入": "income from sales",
  "利润": "net gain"
 },
 "u25q0": {
  "达到峰值": "reached its highest point",
  "波动": "moved up and down",
  "趋于平稳": "stopped rising and became stable",
  "骤降": "fell sharply"
 },
 "u25q3": {
  "骤降": "fell sharply",
  "提高": "got better",
  "达到峰值": "reached its highest point",
  "波动": "moved up and down"
 },
 "u26q0": {
  "分配": "assigned for a purpose",
  "大量消耗": "used up much of",
  "扩大": "increased",
  "限制": "limited"
 },
 "u26q3": {
  "限制": "limited",
  "集中共用": "combined for joint use",
  "分配": "assigned for a purpose",
  "大量消耗": "used up much of"
 },
 "u27q0": {
  "提议": "put forward",
  "批准": "formally accepted",
  "强制执行": "made people follow",
  "暂停实施": "temporarily stopped applying"
 },
 "u27q3": {
  "暂停实施": "temporarily stopped applying",
  "废止": "formally abolished",
  "提议": "put forward",
  "批准": "formally accepted"
 },
 "u28q0": {
  "更喜欢": "liked better",
  "犹豫": "paused in uncertainty",
  "高估": "judge too highly",
  "求助于": "seek help from"
 },
 "u28q3": {
  "求助于": "seek help from",
  "适应": "adjusted",
  "更喜欢": "liked better",
  "犹豫": "paused in uncertainty"
 },
 "u29q0": {
  "尽管": "In spite of",
  "尽管如此": "Even so",
  "然而": "while in contrast",
  "此外": "In addition"
 },
 "u29q3": {
  "此外": "In addition",
  "因此": "As a result",
  "尽管": "In spite of",
  "尽管如此": "Even so"
 },
 "u30q0": {
  "最多": "at most",
  "至少": "no fewer than",
  "大约": "approximately",
  "略多于一半": "Slightly more than half of"
 },
 "u30q3": {
  "略多于一半": "Slightly more than half of",
  "几乎没有": "Scarcely",
  "最多": "at most",
  "至少": "no fewer than"
 },
 "u31q0": {
  "开展": "carry out",
  "承担": "pay for",
  "支持": "justify",
  "涵盖": "deal with"
 },
 "u31q3": {
  "涵盖": "deal with",
  "触发": "set off",
  "开展": "carry out",
  "承担": "pay for"
 },
 "u32q2": {
  "在那个地方": "in which",
  "其作品为你熟知的": "belonging to the writer",
  "这件事令大家意外": "and that decision amazed",
  "发现故障的": "the people who found"
 },
 "u32q4": {
  "这件事令大家意外": "and that decision amazed",
  "发现故障的": "the people who found",
  "你引用的": "the one you referred to",
  "在那个地方": "in which"
 },
 "u33q2": {
  "时间有限": "a shortage of time",
  "实验室关闭的消息": "of the lab’s closure",
  "为何": "for what reason",
  "能否奏效": "The question of its success"
 },
 "u33q4": {
  "为何": "for what reason",
  "能否奏效": "The question of its success",
  "延误的原因": "the reason for",
  "时间有限": "a shortage of time"
 },
 "u34q2": {
  "为了减少": "In order to cut",
  "因而耽搁了": "and consequently slowed",
  "完成测试之后": "After completing",
  "从远处看去": "When viewed"
 },
 "u34q4": {
  "完成测试之后": "After completing",
  "从远处看去": "When viewed",
  "听到声音后": "When she heard",
  "为了减少": "In order to cut"
 },
 "u35q2": {
  "任何情况下都不应": "In no situation should",
  "假如当时得到": "If I had received",
  "我们如此疲惫": "We were so exhausted",
  "我很少见到": "I have seldom seen"
 },
 "u35q4": {
  "我们如此疲惫": "We were so exhausted",
  "我很少见到": "I have seldom seen",
  "直到那时他才意识到": "He did not recognize until that moment",
  "任何情况下都不应": "In no situation should"
 },
 "u36q2": {
  "仅仅是": "merely",
  "不能冒险去": "must not risk trying to",
  "可以免于遵守": "free of the obligation to follow",
  "并非每个": "Not all students passed"
 },
 "u36q4": {
  "可以免于遵守": "free of the obligation to follow",
  "并非每个": "Not all students passed",
  "绝非": "not at all",
  "仅仅是": "merely"
 },
 "u37q2": {
  "万一": "if it happens that",
  "除去": "Apart from",
  "即使": "Even supposing that",
  "条件是": "on condition that"
 },
 "u37q4": {
  "即使": "Even supposing that",
  "条件是": "on condition that",
  "除非": "if you do not",
  "万一": "if it happens that"
 },
 "u38q2": {
  "出乎我们的意料": "unexpectedly",
  "也就是": "specifically",
  "至少目前": "for the time being",
  "据负责人所说": "as its director reports"
 },
 "u38q4": {
  "至少目前": "for the time being",
  "据负责人所说": "as its director reports",
  "理论上": "in principle",
  "出乎我们的意料": "unexpectedly"
 },
 "u39q2": {
  "费用大致相同": "about the same",
  "与旧设计相比": "Relative to",
  "越有信心": "the surer of herself",
  "耗时为预期两倍": "double the time"
 },
 "u39q4": {
  "越有信心": "the surer of herself",
  "耗时为预期两倍": "double the time",
  "可靠性低得多": "much more prone to failure",
  "费用大致相同": "about the same"
 },
 "u40q2": {
  "当时正在测试": "was in the middle of testing",
  "过去常常": "was formerly in the habit of staying",
  "届时将已完成": "will be finished with",
  "早已离开": "was already gone"
 },
 "u40q4": {
  "届时将已完成": "will be finished with",
  "早已离开": "was already gone",
  "从五月起一直工作": "started working and continues",
  "当时正在测试": "was in the middle of testing"
 },
 "u41q2": {
  "不可能亲自出席": "could not possibly have joined",
  "本应检查却没有": "ought to have reviewed",
  "买了却没必要买": "bought unnecessary",
  "想必下过雨": "almost certainly rained"
 },
 "u41q4": {
  "买了却没必要买": "bought unnecessary",
  "想必下过雨": "almost certainly rained",
  "可能寄错了": "possibly went",
  "不可能亲自出席": "could not possibly have joined"
 },
 "u42q2": {
  "否认": "said it was untrue that",
  "质疑": "expressed doubts about",
  "建议": "advised",
  "声称": "asserted without proof"
 },
 "u42q4": {
  "建议": "advised",
  "声称": "asserted without proof",
  "承认": "admitted",
  "否认": "said it was untrue that"
 },
 "u43q2": {
  "因帮助儿童受到表扬": "commended because of",
  "被暴风雨阻断联系": "isolated as a result of",
  "被推迟到": "postponed to",
  "被委员会否决": "turned down by"
 },
 "u43q4": {
  "被推迟到": "postponed to",
  "被委员会否决": "turned down by",
  "由回收玻璃制成": "produced using",
  "因帮助儿童受到表扬": "commended because of"
 },
 "u14q0": {
  "会议决定延期举行。": "It was decided to hold the meeting later.",
  "会议被决定去推迟。": "The decision about the meeting was delayed.",
  "有人取消了会议。": "The meeting was cancelled.",
  "会上决定提前出发。": "Those present decided to leave earlier."
 },
 "u14q1": {
  "我们花了几周才弄清哪里出了问题。": "Several weeks passed before we identified the problem.",
  "问题持续了几个星期。": "The problem persisted for several weeks.",
  "我们看错了好几个星期。": "We misread the situation for weeks.",
  "我们几周前就解决了问题。": "We solved the problem weeks ago."
 },
 "u14q2": {
  "这条河曾把城市一分为二，如今却将居民凝聚在一起。": "The river used to separate residents but now unites them.",
  "河流一直把居民分隔开来。": "The river has always kept residents apart.",
  "人们合力把河分成两段。": "Residents worked together to split the river in two.",
  "城市曾经没有河流。": "The city once had no river."
 },
 "u14q3": {
  "直到那时她才意识到小镇变化有多大。": "She became aware of the scale of the changes at that point.",
  "只有她改变了小镇。": "She alone transformed the town.",
  "小镇到那时才开始改变。": "The town began changing only at that moment.",
  "她很快就要搬家。": "She was about to move away."
 },
 "u14q4": {
  "我们越核实，心里越没底。": "Further checks increased our doubts.",
  "检查越少，越没把握。": "Fewer checks made us less confident.",
  "我们不再检查了。": "We stopped checking altogether.",
  "越查越确定。": "Further checks increased our confidence."
 },
 "u15q0": {
  "方案远称不上完美。": "There is considerable room for improvement.",
  "方案近乎完美。": "The proposal is almost flawless.",
  "方案完全不可行。": "The proposal cannot possibly work.",
  "方案已经完成。": "The work is already complete."
 },
 "u15q1": {
  "成功未必意味着收入增加。": "An achievement may come without a raise.",
  "成功绝不带来加薪。": "An achievement can never bring a raise.",
  "加薪就是成功。": "A raise is the definition of achievement.",
  "成功一定能加薪。": "Every achievement guarantees a raise."
 },
 "u15q2": {
  "她当时几乎不可能预见这个结果。": "It was almost impossible for her to foresee the result.",
  "她努力预测了结果。": "She tried hard to forecast the result.",
  "她现在一定能预测结果。": "She can certainly forecast the result now.",
  "她早已知道结局。": "She knew the result well in advance."
 },
 "u15q3": {
  "最多可有四十人参加。": "Attendance is limited to forty.",
  "至少四十人参加。": "At least forty will be present.",
  "已有四十人到场。": "Forty have already arrived.",
  "必须满四十人。": "Exactly forty must be present."
 },
 "u15q4": {
  "这项变化可能帮到了一些家庭。": "Some households might have benefited.",
  "变化一定帮助了所有家庭。": "Every household certainly benefited.",
  "变化将帮助每户家庭。": "Every household will benefit.",
  "变化没有帮助任何人。": "No household benefited."
 },
 "u44q0": {
  "引出了": "brought up",
  "达成": "came to",
  "承担了": "took on",
  "有助于阐明": "helps explain"
 },
 "u44q3": {
  "有助于阐明": "helps explain",
  "给家庭带来负担": "imposed",
  "引出了": "brought up",
  "达成": "came to"
 },
 "u45q0": {
  "修建": "Building",
  "销量下滑": "drop in",
  "反对": "Resistance to",
  "新规出台": "first use of"
 },
 "u45q3": {
  "新规出台": "first use of",
  "重新开放": "return to service of",
  "修建": "Building",
  "销量下滑": "drop in"
 },
 "u46q0": {
  "直到周五才": "only on Friday",
  "刚刚就": "Barely",
  "曾经": "formerly",
  "远早于": "long in advance of"
 },
 "u46q3": {
  "远早于": "long in advance of",
  "与此同时": "In the meantime",
  "直到周五才": "only on Friday",
  "刚刚就": "Barely"
 },
 "u47q0": {
  "基本上": "mostly",
  "部分地": "to some extent",
  "完全": "completely",
  "勉强能够": "only just"
 },
 "u47q3": {
  "勉强能够": "only just",
  "仅限于": "only",
  "基本上": "mostly",
  "部分地": "to some extent"
 },
 "u48q0": {
  "被发现": "was discovered",
  "产生影响": "mattered",
  "记在心上": "considered",
  "举行": "was held"
 },
 "u48q3": {
  "举行": "was held",
  "认真对待": "as a real concern",
  "被发现": "was discovered",
  "产生影响": "mattered"
 },
 "u49q0": {
  "这就解释了为什么": "and this is why",
  "这意味着": "so we ended up",
  "更不用说": "much less",
  "只要": "on condition that"
 },
 "u49q3": {
  "只要": "on condition that",
  "从这个意义上说": "in that",
  "这就解释了为什么": "and this is why",
  "这意味着": "so we ended up"
 },
 "u50q2": {
  "如果您能": "if you were able to",
  "是否": "if",
  "预先感谢": "ahead of time for",
  "能否请您": "Would you kindly"
 },
 "u50q4": {
  "预先感谢": "ahead of time for",
  "能否请您": "Would you kindly",
  "咨询": "ask for information on",
  "如果您能": "if you were able to"
 },
 "u51q2": {
  "随信附上": "included",
  "替换品": "substitute item",
  "解决": "settle",
  "报告": "notify you of"
 },
 "u51q4": {
  "解决": "settle",
  "报告": "notify you of",
  "未附带": "missing",
  "随信附上": "included"
 },
 "u52q2": {
  "多亏": "With the help of",
  "回报": "repay",
  "转达": "convey",
  "感谢": "am grateful for"
 },
 "u52q4": {
  "转达": "convey",
  "感谢": "am grateful for",
  "理清": "make clearer",
  "多亏": "With the help of"
 },
 "u53q2": {
  "举行": "be held",
  "按先后顺序": "according to the sequence of",
  "联系": "get in touch with",
  "面向": "available to"
 },
 "u53q4": {
  "联系": "get in touch with",
  "面向": "available to",
  "最迟于": "by",
  "举行": "be held"
 },
 "u54q2": {
  "考虑": "think about",
  "使能够": "allow",
  "因为": "on account of",
  "提前开放": "unlocking"
 },
 "u54q4": {
  "因为": "on account of",
  "提前开放": "unlocking",
  "增设": "to install",
  "考虑": "think about"
 },
 "u55q1": {
  "减少了": "by an amount of",
  "增至": "until it reached",
  "峰值": "a maximum",
  "保持稳定": "held steady"
 },
 "u55q3": {
  "峰值": "a maximum",
  "保持稳定": "held steady",
  "从起点": "starting at",
  "减少了": "by an amount of"
 },
 "u56q1": {
  "超过": "was above",
  "落后于": "was behind",
  "占": "made up",
  "排第三": "came third"
 },
 "u56q3": {
  "占": "made up",
  "排第三": "came third",
  "是两倍": "double",
  "超过": "was above"
 },
 "u57q1": {
  "显示": "indicate",
  "无法证明": "does not establish",
  "可能的": "plausible",
  "有必要": "required"
 },
 "u57q3": {
  "可能的": "plausible",
  "有必要": "required",
  "可能解释": "could account for",
  "显示": "indicate"
 },
 "u58q1": {
  "比例": "share",
  "个百分点": "points of absolute change",
  "相对的": "proportional",
  "接近一半": "just under 50% of"
 },
 "u58q3": {
  "相对的": "proportional",
  "接近一半": "just under 50% of",
  "人数": "count",
  "比例": "share"
 },
 "u59q1": {
  "投资建设": "fund",
  "涉及": "included",
  "尚不清楚": "uncertain",
  "探究": "investigate"
 },
 "u59q3": {
  "尚不清楚": "uncertain",
  "探究": "investigate",
  "总体来看": "On the whole",
  "投资建设": "fund"
 }
}
const context:Record<string,string> = {
 "u21q2": "With no records at all, even the best analysts can only guess. The lack of records ____ a precise estimate.",
 "u22q2": "The review found no need for any changes. We will ____ the existing password policy exactly as it stands.",
 "u23q2": "The quotation appears without a footnote or a reference in the bibliography. The writer failed to ____ the source in the required academic format.",
 "u25q2": "After a decade of rapid growth, the population ____ and stayed at about two million for the next five years.",
 "u28q2": "People often ____ how much they can finish in an hour and end up needing twice as much time.",
 "u30q2": "The trip takes ____ an hour. It may take five minutes more or less, depending on traffic.",
 "u31q2": "The authors draw a broad conclusion from a single case. The evidence does not ____ that conclusion.",
 "u34q1": "____ the noise behind her, Mia turned around to see who was there.",
 "u36q1": "Several crucial votes remain undecided, so the result is ____ certain.",
 "u38q1": "On paper all the calculations are sound, but nobody has tried the design yet. The plan, ____, should work in practice if the assumptions hold.",
 "u42q1": "Until today the manager blamed the supplier alone. At the meeting she finally ____ that the delay was partly her fault and apologized.",
 "u45q2": "Local firms organized a protest and signed a petition demanding that the project be abandoned. Most of the ____ the plan came from those firms.",
 "u47q2": "The examiner checked every detail and found no errors or omissions. Her answer was ____ correct.",
 "u57q0": "One possible cause is the recent price cut. Lower prices ____ the rise in demand, but more evidence is needed.",
 "u58q0": "Out of 200 people invited each year, 50 replied last year and 80 this year. The ____ of respondents rose from 50 to 80."
}

export function examStem(q:Task){
 return context[q.id] ?? q.en.replace(/\s*\([^()]*[一-龥][^()]*\)\s*$/u,'')
}

export function examQuestion(q:Task){
 if(q.id==='u1q4')return 'What has the firm decided about another reduction in price?'
 if(focus[q.id])return 'Which of the following is closest in meaning to “'+focus[q.id]+'” as used here?'
 if(/^u1[45]q/.test(q.id))return 'Which statement best conveys the meaning of the sentence?'
 if(q.id.startsWith('u12q'))return 'Which statement best reflects this person’s opinion?'
 if(q.id.startsWith('u13q'))return 'Which heading best fits this paragraph?'
 return ''
}
export function examChoice(q:Task,value:string){
 const label=choices[q.id]?.[value] ?? value
 if(!q.en.includes('____'))return label
 const startsSentence=/(?:^|[.!?]\s+)____/.test(examStem(q))
 return (startsSentence?label[0].toUpperCase():label[0].toLowerCase())+label.slice(1)
}
export function reviewPrompt(q:Task){
 if(q.en.includes('____')&&q.zh.includes('括号'))return examStem(q).replace('____',q.answer)
 if(/^u1[45]q/.test(q.id))return '选出与原句意思一致的表述。'
 return q.zh
}
export function reviewChoice(q:Task,value:string){
 const label=examChoice(q,value)
 if(q.id==='u14q0'&&value===q.options[1])return label+' · 有关会议的决定推迟了。'
 return label.toLowerCase()===value.toLowerCase()?label:label+' · '+value
}