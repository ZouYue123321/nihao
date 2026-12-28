/* ============================================================
 * 网站全部内容都在这个文件里。用任意文本编辑器修改即可。
 * 规则：只改引号 "..." 里面的文字；每一项后面的逗号不要删。
 * 也可以用浏览器打开 index.html?edit=1 在页面上直接改，
 * 改完点「导出 content.js」，用下载的文件替换本文件。
 * ============================================================ */
window.SITE = {
  // 浏览器标签页标题与搜索摘要
  meta: { title: "邹悦 · AI 与产品笔记", description: "邹悦的个人网站：关于 AI 与产品的观察、拆解和动手实验。" },

  // 首屏
  // 左上角 Logo：logoOnDark 用于黑底（导航栏），logoOnLight 用于白底；可换成自己的图片路径
  brand: { alt: "MelodyZ", logoOnDark: "assets/logo/melodyz-white.svg", logoOnLight: "assets/logo/melodyz-black.svg" },

  hero: {
    eyebrow: "Notes on AI & Product",
    name: "邹悦",
    // 首屏红色大字（建议用英文小写，太长会挤）；image 为首屏人物插画
    wordmark: "melodyz",
    image: "assets/hero-girl.webp",
    lead: "一个被 AI 重新教会学习的人，正在做 AI 产品。",
    meta: [
      { label: "关注", value: "AI Agent · 产品体验" },
      { label: "正在做", value: "写作 · 拆解 · 小实验" },
      { label: "联系", value: "zouyue@melodyzpm.com" }
    ]
  },

  // 板块顺序 = 下面数组的顺序；visible:false 隐藏；dark:true 深一点的米色底，false 浅米色底
  // type 不要改（决定板块内容来源）；nav 为顶部导航文字
  sections: [
    { type: "about",     visible: true, dark: false, nav: "关于", num: "关于我",   title: "用产品的眼光，看 AI 的变化", subtitle: "" },
    { type: "writing",   visible: true, dark: true,  nav: "文章", num: "文章",     title: "写下来的思考", subtitle: "发表在我的公众号，关于 Agent、AI 办公与平台格局。" },
    { type: "notes",     visible: true, dark: false, nav: "产品笔记", num: "产品笔记", title: "我在研究的 AI 产品", subtitle: "拆解看它为什么这样做，测评记我用下来的真实感受。" },
    { type: "lab",       visible: true, dark: true,  nav: "实验", num: "小实验",   title: "想到了，就动手做出来", subtitle: "不追求完美，重要的是把一个想法跑通，然后看清它的问题。" },
    { type: "growth",    visible: true, dark: false, nav: "成长", num: "成长记录", title: "一路走来", subtitle: "不只是经历，更是兴趣怎样一点点变成方向。" }
  ],

  // 关于我
  about: {
    paragraphs: [
      "我在应试教育里长大，直到用 AI 学东西，才发现不懂的问题可以被讲透，还能按我的节奏来。做运营时我最无力的是产品不好，投放也推不动，所以想往前一步去做产品。现在我在做一个引导式阅读 App..."
    ],
    tags: ["AI 学习", "引导式阅读", "Personal Agent", "产品拆解", "Vibe Coding"]
  },

  // 文章区顶部「正在思考」（从文章中提炼）
  thinking: [
    "AI 正在从“每次去打开的工具”，变成“长期替你负责某件事的代理人”。",
    "AI 变现正在从“直接卖工具”，转向用轻交互攒流量，再靠广告、付费和商单收钱。",
    "个人用 AI 变快，团队不一定变快；经验要沉淀成 Agent 能复用的 Skill 才算数。"
  ],

  // 文章：id 对应正文文件 assets/articles/<id>.js；cover 为封面图片路径（留空 "" 则显示文字封面，文字取 coverText，没填就取标题前几个字）
  // 新增文章：复制一项，起一个新 id，并新建 assets/articles/<新id>.js（照抄现有文件格式）
  articles: [
    { id: "a20261228-douyin-interest-card", date: "2026.12.28", cover: "assets/a20261228-douyin-interest-card.jpg",
      title: "做了5张抖音兴趣卡，一分钱没分：不给钱还禁带货，抖音到底在图什么？",
      summary: "自己做了 5 张抖音兴趣卡，账面现金收入是零。抖音现在不给钱，不是因为兴趣卡没法赚钱，而是先用流量换供给，把轻应用入口塞进推荐流。" },
    { id: "PSt1e860vAuL44wHJHmorw", date: "2026.10.14", cover: "assets/PSt1e860vAuL44wHJHmorw.jpg",
      title: "Claude写代码太快，Anthropic连Git都换了：AI编程正在逼整个软件开发流程重新设计？",
      summary: "AI 写代码越来越快，代码管理、测试、审查和发布开始跟不上；评价 AI 编程，要看它提升了哪一步、又在哪一步新增了成本。" },
    { id: "l8TVlXiwaVxUwfcpCledIw", date: "2026.10.13", cover: "assets/l8TVlXiwaVxUwfcpCledIw.jpg",
      title: "Meta 刚发布 Muse Wonder：AI 不只要记住你，还要把事情办到底，个人 Agent 的竞争规则变了吗？",
      summary: "Muse Wonder 把重点放在主动记忆和持续专注上；个人 Agent 能否替用户办成事，还取决于服务接入、权限和单次任务成本。" },
    { id: "DCtwsxkhVSmH1y2YNubNaw", date: "2026.10.11", cover: "assets/DCtwsxkhVSmH1y2YNubNaw.jpg",
      title: "腾讯 TeamAI 引发关注：一个人的 AI 很能干，为什么整个团队还在重复劳动？",
      summary: "从一个电商内容团队的例子出发，聊个人 AI 经验为什么难以在团队里复用，以及用 Git 管理 Skill、规则和工具配置的思路。" },
    { id: "zXquV3KwZerG3GDVQLLxpw", date: "2026.10.06", cover: "assets/zXquV3KwZerG3GDVQLLxpw.jpg",
      title: "国内的私人AI助理为什么走不了国外Muse的路线",
      summary: "国内服务早已被超级平台组织好，私人助理更可能是“统一意图入口 + 服务直接调用为主 + GUI 操作为补充”。" },
    { id: "3RkNG7fqDisHQU9QSvvkrA", date: "2026.10.04", cover: "assets/3RkNG7fqDisHQU9QSvvkrA.jpg",
      title: "Muse爆火：国内个人 Agent Top1，会是字节、腾讯还是阿里？",
      summary: "Personal Agent 开始争夺“操作权”。模型只是门票，入口、了解程度、服务接入、完成度和信任才是关键。" },
    { id: "pD5b_ZXNVjr-09-3vCyS4Q", date: "2026.10.03", cover: "assets/pD5b_ZXNVjr-09-3vCyS4Q.jpg",
      title: "Grok Bot 要做你的同事，Muse 要管你的生活，Dots 要替你一直干活：个人 Agent 开始抢“你本人”的位置",
      summary: "从责任、上下文、行动、授权、纠错、记忆六个问题拆 Personal Agent：AI 产品下一阶段争的，是谁最值得被托付。" },
    { id: "JXSyCq7Ktzz4w8sefshmKA", date: "2026.10.01", cover: "assets/JXSyCq7Ktzz4w8sefshmKA.jpg",
      title: "豆包工作、WorkBuddy、千问办公“三国杀”：AI办公Agent真正争夺的不是功能，而是谁能接管你的工作流",
      summary: "从入口、上下文、执行三个维度，比较三家办公 Agent 的产品逻辑，以及 AI 产品经理该怎么分析一个 Agent。" },
    { id: "SfiUI0hCs5l0n5WoPhb6VQ", date: "2026.09.28", cover: "assets/SfiUI0hCs5l0n5WoPhb6VQ.jpg",
      title: "AI明明什么都知道，为什么还需要 Ontology？小白终于看懂机器如何“认识世界”",
      summary: "大模型懂世界知识，却不懂你公司的“客户”是什么；Ontology 把业务对象、定义、关系和规则讲清楚，Agent 才能进企业干活。" },
    { id: "a20260909-meta-muse-china", date: "2026.09.09", cover: "", coverText: "Muse",
      title: "Meta Muse来了：中国私人AI助理，可能根本不需要一台虚拟电脑？",
      summary: "Muse 给每人一台虚拟电脑，而中国服务早已集中在超级 App 里，国内私人 Agent 更可能以服务协调为中心。" },
    { id: "a20251230-meta-manus", date: "2025.12.30", cover: "", coverText: "Meta × Manus",
      title: "Meta收购Manus引发一个问题：当底层大模型越来越强，Agent应用公司还有护城河吗？",
      summary: "底层模型越来越强，Agent 应用公司的护城河在于工作流、执行环境、任务稳定性和客户愿意付费的结果。" },
    { id: "a20251017-agent-skills", date: "2025.10.17", cover: "", coverText: "Agent Skills",
      title: "Claude推出Agent Skills：开发一个专业Agent，真的只需要写几个文件吗？",
      summary: "Agent Skills 让经验能写成文件按需加载，但专业 Agent 的门槛在于经验能否在真实任务里被正确触发、执行和验收。" },
    { id: "a20250808-gpt5-router", date: "2025.08.08", cover: "", coverText: "GPT-5",
      title: "GPT-5来了：OpenAI为什么不想再让普通用户自己选择AI模型？",
      summary: "GPT-5 用路由器替用户选模型，背后是一个产品判断：把用户不必承担的复杂性留在系统内部。" },
    { id: "a20250612-veo3-seedance", date: "2025.06.12", cover: "", coverText: "Veo 3 × Seedance",
      title: "Veo 3与Seedance相继发布：AI视频的第一块大蛋糕，可能不在影视行业？",
      summary: "AI 视频最先赚钱的可能不是影视，而是电商这类大量、重复、容易验收的内容需求，关键看每条有效素材的成本。" },
    { id: "a20250517-claude-code-codex", date: "2025.05.17", cover: "", coverText: "Claude Code × Codex",
      title: "Claude Code和Codex来了：人人都能写代码之后，产品经理还有什么价值？",
      summary: "写代码的门槛降低后，产品经理的价值不是比 AI 更会写代码，而是避免团队把不该做的产品更快地做出来。" },
    { id: "a20250307-manus-agent", date: "2025.03.07", cover: "", coverText: "Manus",
      title: "Manus刷屏全球：为什么一个不训练基础模型的团队，也能做出让人惊讶的AI产品？",
      summary: "不训练基础模型的 Manus，把模型能力变成了网页、文件和工具里的连续动作；通用 Agent 的价值仍要用成功率和交付质量来检验。" },
    { id: "a20250121-deepseek-r1", date: "2025.01.21", cover: "", coverText: "DeepSeek-R1",
      title: "DeepSeek-R1把推理模型价格打下来之后，AI应用创业的门槛会降低多少？",
      summary: "R1 把推理模型价格打下来之后，真正要算的是每个成功任务的总成本，以及便宜的智能能否变成有人愿意买单的结果。" }
  ],

  // 产品笔记：type 为 "拆解" 或 "测评"（页面上有 全部/拆解/测评 筛选）
  //  通用字段：name 产品名 / tag 一句话定位 / link 官网（卡片上显示「官网 ↗」，留空不显示）/ question 我想回答的问题（写作角度）/ period 使用时间（如 "2025.03"，卡片按它从新到旧排序）
  //  卡片只显示短信息；拆解/测评字段和全文在点开卡片后的详情页里显示。每页 6 张（NPER，在 app.js）
  //  拆解字段：problem 解决什么问题 / highlight 体验亮点 / improve 我会怎么改
  //  测评字段：period 使用时间 / verdict 一句话评价 / feeling 使用感受 / rating 评分（可留空，如 "★★★★☆"）/ tags 标签 / image 配图（可留空）
  //  body：可选的长文全文，空行分段；在详情页的「全文」下方显示
  //  以「待写」开头的字段在网站上自动隐藏，卡片显示「撰写中」；写好后直接替换掉「待写：…」即可
  notes: [
    { type: "拆解", name: "Readwise Reader", link: "https://readwise.io/read",
      tag: "给重度阅读者的稍后读工具，自带 AI 伴读",
      question: "它在读前、读中、读后各放了什么 AI 功能？哪一个值得我的引导式阅读 App 借鉴？",
      period: "2025.01",
      problem: "经常阅读论文、行业文章和邮件简报的人，资料散落在浏览器、PDF 和订阅源中，收藏后很难系统阅读、标注和回找。\nReader 试图把不同来源汇成一个阅读库，并让划线、提问、复习发生在阅读过程中。",
      highlight: "读前可生成摘要和思考题；读中对选中段落解释术语、追问或翻译，通常不用离开文章。\n读后划线和笔记可回流 Readwise；2026 年推出的 Global Ghostreader 还可跨资料检索并引用来源，方便追溯。",
      improve: "增加围绕阅读目标的轻量引导：开始前选「快速筛选／深入理解」，读完一节再用复述或应用题检查理解，而不只依赖摘要。\n为新用户提供更简单的默认阅读流程，降低标签、过滤视图和 AI 提示词带来的配置负担。",
      body: "【目标用户与场景】Reader 更适合会持续读文章、报告、PDF、订阅内容并做笔记的人，而非只想偶尔收藏一篇新闻的用户。它把阅读素材集中到统一库中，减少来源切换；相应地，过滤规则、标签与工作流也会增加初学者的理解成本。\n\n【读前】支持对新保存内容生成摘要、标签，并可用 Ghostreader 生成值得思考的问题。前者帮助判断「这篇要不要读」，后者更接近「带着什么问题读」；不能把读前摘要当成完整理解。\n\n【读中】阅读者可以划线、做批注，对词句或整篇文章调用 Ghostreader 解释概念、翻译、追问。AI 嵌在原文附近，减少查资料的跳转。2026 年上线的 Global Ghostreader 又把单篇问答扩展到整个资料库，并提供引用来源。\n\n【读后】划线与笔记同步到 Readwise，可继续回顾和检索。这解决的是知识的保存与再次提取；真正的掌握仍要靠读者能否解释观点、辨认论据并迁移应用。公开社区里也有重度用户反映：材料积压、配置复杂会降低持续使用意愿，这属于个体反馈，不能直接推断整体用户情况。\n\n【对引导式阅读 App 的借鉴】保留「读前明确目标—读中围绕原文发问—读后检验理解」；不照搬大型资料库、复杂过滤视图和大量自定义选项。更希望在每段读完后问一句关键问题，并允许用户提出疑惑或中断后继续。" },
    { type: "拆解", name: "Granola", link: "https://www.granola.ai",
      tag: "不派机器人进会议的 AI 会议笔记",
      question: "“不让机器人进会议”这个克制的设计，为什么能赢下用户？和飞书妙记对比。",
      period: "2026.09",
      problem: "咨询、销售、产品经理等高频开会的人，需要认真听和讨论，又不想错过决定、承诺与后续行动。\n传统工具要么要求会后补笔记，要么让会议机器人入会；后者在临时通话或线下交流中可能影响自然沟通。",
      highlight: "Granola 在本机采集会议音频，不额外加入参会机器人；人只需记关键词，AI 再参考转写内容补全笔记。\n它可用于不同视频会议平台，也覆盖线下对话；默认笔记私有，并由使用者主动开始转写。",
      improve: "让关键数字、负责人、截止日期显示为「待核对项」，并支持更方便地从纪要跳到对应原文转写位置。\n加强参会者知情提示与团队协作交付；“不入会”让交互更轻，但不等于无需告知对方正在转写。",
      body: "【用户真正怕什么】会议过程中，一边思考一边逐字记录容易漏掉观点；会后只有一份长转写，又很难确认决策、负责人和截止日期。有些外部客户通话或临时讨论也不适合突然出现一个名为“录音助手”的会议参会者。\n\n【Granola 的做法】使用者在电脑或手机上主动开启转写，会议不增加机器人席位。人可以只写少量关键词，AI 根据完整转写补齐结构化笔记；即使没写人工提纲，也能生成一般总结。官方说明其不长期保存会议原始音频，但保留转写文字与笔记；不加入机器人不代表无需告知与获得适当同意。\n\n【与飞书妙记比较】Granola 的优势是跨平台、贴近个人记事本的使用方式，强调人在对话中主动标注重点。飞书妙记更适合飞书协作环境：保留会议音视频及转写、可跳转录制片段，支持评论、@同事、共享与待办衔接。两者各有不同目标，不能只用「有没有机器人」判断谁更好。\n\n【使用上的取舍】没有原始录音可回放意味着遇到专业名词、金额或争议表述时，更依赖转写文本核验；第三方测评也提到过转写或说话人区分不稳定的情况，但其体验随版本与音频环境变化。会议结果涉及决策时，仍应让负责人确认最终纪要。\n\n【产品启发】把人工记录当作“优先级信号”，让 AI 补充背景和遗漏，比把所有发言一视同仁地总结更贴近人的任务；同时必须兼顾转写告知、可核查依据以及会后协作。" },
    { type: "拆解", name: "ima", link: "https://ima.qq.com",
      tag: "腾讯的 AI 知识管家，把公众号文章建成个人知识库",
      question: "背靠微信内容生态，护城河在哪？把文章存起来，真的等于读过吗？",
      period: "2025.06",
      problem: "公众号文章、微信聊天文件和工作资料越积越多的知识工作者，常常记得「看过」，却无法快速找出原文与证据。\nima 把文件、网页和公众号内容集中入库，让用户能用自然语言检索、对照出处并继续写笔记。",
      highlight: "通过微信分享／小程序导入聊天文件和公众号文章比较贴近日常保存习惯，减少复制、转格式的步骤。\n资料入库后可基于个人知识库问答与回看来源，形成「保存—检索—再利用」的完整使用场景。",
      improve: "在「已收藏」与「真正理解」之间加入阅读目标、分段提问和自己的观点记录，避免只看 AI 摘要就认为学会了。\n增加跨文章观点冲突对照，并把“资料原文”“AI 归纳”“个人判断”分开显示，方便核查。",
      body: "【典型任务（设计的验证场景，并非本人实测记录）】假设要研究「AI Agent 产品的落地条件」，把几篇公众号分析文章、研究 PDF 与访谈笔记导入同一知识库，然后问：“几份资料对 Agent 的核心能力有哪些共同判断？哪些数据或观点相互矛盾？”最后打开引文回看原文。这个场景能检验导入、召回、证据追溯是否连贯。\n\n【微信生态的连接点】ima 支持导入公众号文章、微信聊天文件，以及本地文件和网页。它真正减少的步骤是从「微信里看到」到「知识库中可搜索」的转移成本。腾讯公开材料也把本地文档、公众号文章构建知识库列为核心场景。\n\n【优势及其边界】腾讯的内容分发与微信入口为 ima 提供使用便利，但“能方便导入”不等于“拥有独家内容权”或“所有公众号文章都能自动读取”。知识质量取决于用户实际保存了什么、是否索引成功、问答能否准确引用。可把微信入口和使用习惯视为竞争优势，不能直接断言构成不可逾越的护城河。\n\n【存起来不等于读过】用户即使能得到一段看似完整的摘要，也未必理解作者的论证过程。更有效的产品设计是在问答后要求用户用自己的语言复述、寻找支持或反驳依据，再将个人结论与原文分开记录。\n\n【产品启发】对个人知识库，下一步价值不只是提高存储量与搜索速度，而是让用户更容易把材料转化为自己能解释、能判断、能在工作中使用的知识。" },
    { type: "测评", name: "Oboe", link: "https://oboe.com",
      tag: "输入想学什么，当场生成一门课",
      question: "它离“按我的节奏学”有多近？",
      period: "2026.04",
      verdict: "适合把一个学习目标快速变成可跟进的课程；但「生成了课程」不等于「已经按掌握程度因材施教」。",
      feeling: "可以输入学习目标和已有基础，由系统生成章节式课程，并在章节中组合阅读、播客、测验、闪卡和插图。\n允许就某一知识点追问、补充学习章节，学习路径可调整；但其是否能根据每次答题自动重排整套难度，公开资料不足以确认。免费版还有限制章节访问和互动次数。",
      rating: "", tags: ["AI 学习"], image: "",
      body: "【学习目标（示例，不代表已完成的个人实测）】可以设定“我有电商运营经验，想用一周理解 RAG 产品的工作原理，重点能回答面试中的方案设计题”。这样的任务比只输入“RAG”更容易让系统理解学习目标、已有知识和需要覆盖的内容。\n\n【课程是什么样】Oboe 官方在 2025 年底改版后强调按目标组织章节，并提供文本、播客、测验、闪卡、图示等形式。支持在学习中提出问题、增补相关章节，也能上传部分文档作为课程素材；它更像即时生成的可交互教材，而不是固定视频课。\n\n【哪里接近“按自己的节奏”】学习者可以选择何时读、何时听、在哪个章节追问或加深。产品能依据输入目标和背景影响课程生成；但公开文档尚不足以确认它会持续监测每次答题并自动重规划全程课程，不宜宣传为已经验证的“完全自适应教学”。\n\n【客观局限】AI 生成的专业课程可能遗漏依据或出现事实错误，重要概念仍需要教材和权威资料交叉核对。免费套餐允许创建课程，但章节访问和交互额度有限，不能仅凭“免费生成无限课程”判断完整学习体验免费。\n\n【适合谁】适合需要快速搭建知识框架、把零散问题组织成课程的自学者；不适合把它作为无须核查的证书课程、专业资格训练或教师实时纠错的完全替代品。" },
    { type: "测评", name: "Lovable", link: "https://lovable.dev",
      tag: "一句话生成并上线一个应用",
      question: "和用 Cursor 做东西比，给不会写代码的产品经理用，差别在哪？",
      period: "2025.11",
      verdict: "很适合不写代码的产品经理快速做可分享的 Web 原型；复杂业务逻辑仍要自己验收，不能把生成成功当作上线完成。",
      feeling: "从自然语言描述到预览、局部修改、发布网址可在同一产品里完成，省去初始环境配置；可同步 GitHub，便于后续交接代码。\n需要注意预览更新不等于线上自动更新，改完要重新发布。复杂迭代可能产生回归和积分消耗；数据库权限、真实数据流转仍需逐项测试。",
      rating: "", tags: ["Vibe Coding"], image: "",
      body: "【比较任务（建议复现，非已完成项目）】若要比较 Lovable 与 Cursor，可以给两者同一份“教辅选题管理台账”需求：新增选题、按科目筛选、编辑状态、保存数据、生成可分享的网页。用一致的功能清单逐项检查，而不比谁的首页更像成品。\n\n【从一句话到上线的流程】Lovable 的官方路径是描述需求→生成 Web 应用及可操作预览→逐项改动→验证→发布到 lovable.app 网址。整个过程不要求本地安装开发环境。值得注意的是，预览中的更新不会自动变为线上新版本，仍需再次发布。\n\n【和 Cursor 的区别】Lovable 将页面生成、预览、托管和发布放在统一界面，对不写代码的产品经理初期上手更容易。Cursor 主要在代码编辑器和代码仓库里协助开发，对现有项目、框架选择、精细代码修改更可控，但部署与环境仍需自己安排。Lovable 也可与 GitHub 双向同步，二者不是只能二选一。\n\n【使用边界】原型能点开，不代表数据库读写、权限、异常流程、移动端交互已通过验收。公开用户讨论里既有成功上线的反馈，也有反复修改导致积分消耗和新 Bug 的抱怨；这些反馈适合作为风险提示，不应被当成稳定的量化失败率。\n\n【适合谁】适合希望快速试想法、让同事体验流程的产品经理与创业者；当应用涉及复杂业务规则、长期迭代或大量既有代码时，需要更强的工程控制与系统测试。" }
  ],

  // 小实验：image 为截图路径（留空 "" 则显示 art 图形：film=薄膜，dots=省略号）
  // tag 为小标签（如 AI 互动 / 小游戏），link 为点击后打开的页面（站内 demos/ 下的小游戏）
  // wip:true 为空心圆点（进行中），false 为实心（已完成）
  experiments: [
    { title: "引导式阅读", status: "在线可玩", wip: false, tag: "AI 阅读", link: "demos/guided-reading/index.html", repo: "https://github.com/ZouYue123321/guided-reading", image: "assets/demos/guided-reading.jpg", art: "",
      desc: "读朱自清《背影》，AI 引导员在 6 个关键处主动出现：先引用原文，再提一个问题。可以划线、写笔记，读完生成阶段复盘。",
      points: [ { k: "演示", v: "引导内容为预先写好，不调用 AI；思路来自我正在做的引导式阅读 App" } ] },
    { title: "滑读", status: "在线可玩", wip: false, tag: "外文阅读", link: "https://zouyue123321.github.io/swipe-reader/", repo: "https://github.com/ZouYue123321/swipe-reader", image: "assets/demos/swipe-reader.jpg", art: "",
      desc: "英文文章按段落做成卡片：读不懂就把卡片左滑看中文，右滑回到英文继续读；点单词可查词、发音、收进生词本，还有阅读统计。",
      points: [ { k: "思路", v: "读英文论文和文章时，最打断人的是整篇切去翻译。把翻译缩到一段、一次滑动，卡住时看一眼中文就回到原文，适合读英文资料的人，也适合学英语" } ] },
    { title: "词根闯关", status: "在线可玩", wip: false, tag: "AI 学习", link: "https://zouyue123321.github.io/word-root-quest/", repo: "https://github.com/ZouYue123321/word-root-quest", image: "assets/demos/word-root-quest.jpg", art: "",
      desc: "给初中生的词根单词冒险：每关 5 个词根，先玩拼词块、补词根热身，再做小测，答对 80% 解锁下一关；拆不开的词，在「情境单词」加餐关里用小游戏先懂意思再拼写。",
      points: [ { k: "思路", v: "能拆的词靠词根，拆不开的词靠情境：先玩后测，用分层提示代替直接给答案，让学生先弄懂意思、建立「词根 → 单词」的直觉，再动手拼写" } ] },
    { title: "表达训练镜子", status: "在线可玩", wip: false, tag: "AI 互动", link: "demos/speech-mirror/index.html", repo: "https://github.com/ZouYue123321/speech-mirror", image: "assets/demos/speech-mirror.jpg", art: "",
      desc: "说一段话或上传录音，AI 在浏览器里转成文字，数出「然后、其实、就是」各说了几次，再说一遍还能和上次对比。",
      points: [ { k: "原理", v: "Whisper 语音识别模型通过 Transformers.js 在本地运行，录音不上传" } ] },
    { title: "像素心情日记", status: "在线可玩", wip: false, tag: "情绪记录", link: "https://zouyue123321.github.io/pixy-mood-diary/", repo: "https://github.com/ZouYue123321/pixy-mood-diary", image: "assets/demos/pixy-mood-diary.jpg", art: "",
      desc: "一天一格记录心情，一年拼成一张像素图；每周自动生成回顾，连续几天低落时会温和地提醒你找人聊聊。",
      points: [ { k: "思路", v: "把写日记降到一次点击，用年度像素图和每周回顾让记录有回报；数据只存在本地" } ] },
    { title: "材料预审工作台", status: "在线可玩", wip: false, tag: "规则演示", link: "demos/material-precheck/index.html", repo: "", image: "assets/demos/material-precheck.jpg", art: "",
      desc: "个人消费贷款的离线演示。案例和材料都是内置虚构样本，字段按模拟抽取读出，校验规则在浏览器里真实计算。可以改正字段、重新检查，并把报告导出到本机。不是 OCR，也不判断能不能贷款。",
      points: [ { k: "边界", v: "内置虚构材料，模拟字段抽取，规则真实计算，不构成贷款审批。导出留在本机。" } ] }
  ],

  // 成长记录：按书写顺序显示（最新的写在最上面）；date 可以写任意文字（如 "现在"）
  // placeholder:true 为空心圆点占位，填好后改成 false
  timeline: [
    { date: "现在", title: "在做一个引导式阅读 App", desc: "继续写 AI 产品观察，电脑快一个星期没关过，一直在跑任务。", placeholder: false },
    { date: "2025.10", title: "用 Cursor 做出会说话的小汤", desc: "一只能语音对话的猫咪，第一次把想法变成能跑起来的东西。", placeholder: false },
    { date: "做运营时", title: "产品不好，投放也救不了", desc: "这是做运营时最无力的事，也让我想往前一步，去做产品本身。", placeholder: false },
    { date: "2025.01", title: "DeepSeek-R1 刷屏的那个月", desc: "开始认真了解 AI，有空就写几篇文章，那时观点还比较浅。", placeholder: false }
  ],

  // 页脚联系
  contact: { headline: "纸上得来终觉浅，\n绝知此事要躬行。", email: "zouyue@melodyzpm.com", copyright: "", credit: "" }
};
