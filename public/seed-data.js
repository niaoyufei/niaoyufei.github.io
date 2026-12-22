// 死磕黑板 v3.0 · 85 个中英双语核心概念底盘（心理学 30 · 经济学 30 · 其余 8 学科 25）
window.SIKE_SEED_CATS = [
  {
    "id": "philo",
    "name": "哲学",
    "desc": "身份、知识与“到底是什么”",
    "nameEn": "Philosophy",
    "descEn": "Identity, knowledge, and what really exists",
    "sortOrder": 0
  },
  {
    "id": "psych",
    "name": "心理学",
    "desc": "大脑的盲区与偏见",
    "nameEn": "Psychology",
    "descEn": "Blind spots, biases, and how the mind ticks",
    "sortOrder": 1
  },
  {
    "id": "sci",
    "name": "科学",
    "desc": "信息、测量与宇宙的规矩",
    "nameEn": "Science",
    "descEn": "Information, measurement, and laws of nature",
    "sortOrder": 2
  },
  {
    "id": "soc",
    "name": "社会学",
    "desc": "人群、规则与博弈",
    "nameEn": "Sociology",
    "descEn": "Crowds, incentives, and strategic games",
    "sortOrder": 3
  },
  {
    "id": "econ",
    "name": "经济学",
    "desc": "交易、激励与看不见的手",
    "nameEn": "Economics",
    "descEn": "Trade-offs, markets, and hidden incentives",
    "sortOrder": 4
  },
  {
    "id": "cs",
    "name": "计算机与 AI",
    "desc": "算法、网络与系统逻辑",
    "nameEn": "CS & AI",
    "descEn": "Algorithms, networks, and system logic",
    "sortOrder": 5
  },
  {
    "id": "math",
    "name": "数学与概率",
    "desc": "反直觉的数字规律",
    "nameEn": "Math & Odds",
    "descEn": "Counterintuitive laws of numbers and chance",
    "sortOrder": 6
  },
  {
    "id": "bio",
    "name": "生物与医学",
    "desc": "演化、基因与人体机制",
    "nameEn": "Bio & Medicine",
    "descEn": "Evolution, immunity, and how bodies work",
    "sortOrder": 7
  },
  {
    "id": "law",
    "name": "法学与制度",
    "desc": "规则、程序与边界",
    "nameEn": "Law & Systems",
    "descEn": "Rules, due process, and boundaries",
    "sortOrder": 8
  },
  {
    "id": "fin",
    "name": "金融与投资",
    "desc": "风险、杠杆与周期",
    "nameEn": "Finance",
    "descEn": "Risk, compounding, leverage, and cycles",
    "sortOrder": 9
  }
];
window.SIKE_SEED_ITEMS = [
  {
    "id": "theseus",
    "cat": "philo",
    "name": "忒修斯之船",
    "nameEn": "Ship of Theseus",
    "wiki": "忒修斯之船",
    "wikiEn": "Ship_of_Theseus",
    "baike": "忒修斯之船",
    "def": "零件一块块全换掉之后，它还是原来那条船吗？",
    "defEn": "Once every single plank is replaced one by one, is it still the same ship?",
    "origin": {
      "source": "普鲁塔克记载雅典人不断替换朽木修船；霍布斯追问：若用换下的旧木板另拼一艘，哪艘才是真船？",
      "conflict": "物质材料集合的同一性，与形式结构、功能及历史时空连续性之间的冲突。",
      "mechanism": "现代主流解构方案：① 四维主义（把船看作横跨时间的“时空蠕虫”，不同阶段只是它的时间切片）；② 语境区分（文物看原始材质，组织与生命体看结构功能连续性），放弃单一绝对标准。",
      "pitfall": "常被泛化为“东西变了就不是原来那个”，实则它拷问的是人类定义“同一个东西”的判据本身。"
    },
    "originEn": {
      "source": "Plutarch recorded how Athenians preserved Theseus's ship by continually replacing rotting planks; Thomas Hobbes raised the stakes: if someone reassembled all the discarded planks into a second ship, which one is the real original?",
      "conflict": "Identity defined by raw physical material clashes head-on with identity defined by structural form, function, and historical continuity across space-time.",
      "mechanism": "Modern philosophical resolutions: (1) Four-dimensionalism—treat the ship as a 'space-time worm' stretching across history, where different stages are merely temporal slices; (2) Context-dependent criteria—antiques track original matter, whereas living organisms and institutions track structural-functional continuity, abandoning any single absolute rule.",
      "pitfall": "Often flattened into 'once something changes, it's not the same anymore'—when the paradox actually interrogates the very criteria humans use to define 'the same thing.'"
    },
    "related": [
      "brain_vat",
      "personal_id",
      "occam"
    ],
    "followups": [
      {
        "id": "fq-theseus-c1",
        "text": "如果零件是一瞬间同时全换掉，和分三十年慢慢换掉，哲学上的结论会不一样吗？",
        "author": "@时间切片控",
        "aiReply": "会。渐进替换保留了因果与功能连续性，多数结构论者仍承认为同一艘船；瞬间全换切断了中间过渡态，通常被视为销毁原物并新建复制品。",
        "replies": [],
        "textEn": "Does the philosophical verdict change if every part is swapped in a single instant versus replaced gradually over thirty years?",
        "aiReplyEn": "Yes. Gradual replacement preserves causal and functional continuity, so most structuralists still recognize it as the same ship; an instantaneous total swap severs every intermediate transitional state and is typically treated as destroying the original and building a replica."
      }
    ],
    "ans": [
      [
        "人体细胞几年就换掉一大半，所以我跟前任说“我已经不是以前那个人了”，她回“那你把以前借我的钱还我”。",
        false,
        "@不想还钱的老李",
        "Most of the cells in the human body turn over every few years, so I told my ex, 'I'm literally not the same person anymore.' She texted back: 'Cool, then have that guy pay back the money you borrowed.'",
        [
          {
            "id": "fq-th-a1",
            "text": "如果未来脑机接口把神经元也逐个替换成硅芯片，这笔债法律上还用还吗？",
            "author": "@法学旁听生",
            "aiReply": "只要意识记忆链条与社会法律人格连续未中断，债权债务关系依然延续，载体材质不影响民事主体同一性。",
            "replies": [],
            "textEn": "If a future brain-computer interface replaces my neurons one by one with silicon chips, am I still legally on the hook for that debt?",
            "aiReplyEn": "As long as your chain of conscious memory and legal personhood continues unbroken, your debts and obligations carry right over—the physical substrate doesn't erase civil identity."
          }
        ]
      ],
      [
        "楼下那家开了二十年的老面馆，老板换了两任，厨子换了三个，招牌都重新喷过漆，街坊还是说“去老王家吃面”——早就没人姓王了。",
        true,
        "AI",
        "The twenty-year-old noodle shop downstairs has changed owners twice, gone through three chefs, and repainted its sign—yet everyone on the block still says 'let's grab noodles at Old Wang's,' even though nobody named Wang has worked there in years.",
        []
      ],
      [
        "手机坏了拿去修，换了屏、换了电池、换了主板，店员说就外壳还是原装的。我盯着它看了半天，不知道里面那堆聊天记录还算不算“我的手机”。",
        true,
        "AI",
        "Took my broken phone to the repair shop and walked out with a new screen, new battery, and new motherboard. The clerk said only the outer shell was original. I stared at it trying to figure out whether the chat history inside still made it 'my phone.'",
        []
      ],
      [
        "乐队成立十五年，原始成员一个不剩，海报上还印着同一个名字。",
        true,
        "AI",
        "A band tours for fifteen years until zero founding members remain, yet the exact same name still headlines the poster.",
        []
      ],
      [
        "我奶奶的毛衣，袖口补过、领子拆了重织、前襟换了线，她说这还是爷爷送的那件。我觉得她说得对，船是不是原来那条，看的是谁在乎它。",
        false,
        "@织毛衣的孙女",
        "Grandma's sweater has had its cuffs darned, its collar unraveled and re-knitted, and its front panel re-threaded—and she still calls it the sweater Grandpa gave her. Honestly, she's right: whether the ship is still the same ship depends on who cares enough to keep it sailing.",
        []
      ]
    ]
  },
  {
    "id": "brain_vat",
    "cat": "philo",
    "name": "缸中之脑",
    "nameEn": "Brain in a Vat",
    "wiki": "缸中之脑",
    "wikiEn": "Brain_in_a_vat",
    "baike": "缸中之脑",
    "def": "如果大脑泡在营养液里被电脑喂养全部感官信号，你怎么证明眼前的世界是真的？",
    "defEn": "If your brain were floating in a tank of nutrient fluid while a supercomputer fed it every sensory signal, how could you prove the world in front of you is real?",
    "origin": {
      "source": "希拉里·普特南1981年提出，系笛卡尔“邪恶魔鬼”怀疑论的现代神经科学变体。",
      "conflict": "主观感官经验的绝对逼真性，与外部客观实在无法脱离感官独立核验之间的鸿沟。",
      "mechanism": "普特南“语义外在论”破局：词语指称依赖真实因果接触。真若生来是缸中之脑，你说的“缸”只指代电子模拟图像而非物理真缸，因此“我是缸中之脑”这句话一旦为真即自相矛盾。",
      "pitfall": "它并非宣称“世界真的是虚拟程序”，而是测试怀疑论极限与语言指称条件的思想工具。"
    },
    "originEn": {
      "source": "Formulated by Hilary Putnam in 1981 as a modern neuroscientific update to Descartes's 'evil demon' skepticism.",
      "conflict": "The undeniable vividness of subjective sensory experience versus our complete inability to step outside our senses to independently verify external reality.",
      "mechanism": "Putnam's 'semantic externalism' escape hatch: words refer to things through real causal contact. If you had been a brain in a vat since birth, your word 'vat' could only refer to simulated digital vat-images rather than actual physical vats—making the statement 'I am a brain in a vat' self-refuting whenever it is true.",
      "pitfall": "It does not claim the universe actually is a computer simulation; it is a thought experiment testing the limits of skepticism and how language hooks onto reality."
    },
    "related": [
      "theseus",
      "personal_id",
      "observer"
    ],
    "followups": [],
    "ans": [
      [
        "打VR游戏戴久了，摘下头显那一秒还会下意识躲桌角。要是有人从你出生第一秒就给你戴上了摘不掉的头显，你连“头显”这个词都没法指认真正的头显。",
        true,
        "AI",
        "Play VR long enough and the second you pull off the headset you still flinch away from a virtual table corner. If someone strapped an unremovable headset onto you the second you were born, even your word 'headset' couldn't point to the real thing.",
        []
      ],
      [
        "全麻手术醒来前做了一个无比真实的梦，梦里我还掐了自己一下觉得疼，醒来才发现“觉得疼”本身也是大脑自己伪造的。",
        false,
        "@全麻刚醒的人",
        "Right before waking up from general anesthesia, I had an ultra-vivid dream where I pinched myself and actually felt pain. Waking up taught me that 'feeling pain' is forged inside the brain too.",
        []
      ],
      [
        "导航软件如果把GPS信号和街景全换成伪造数据包，车机屏幕上看自己一直在高速上狂奔，其实车一直架在修理厂举升机上空转。",
        true,
        "AI",
        "Feed a car's navigation unit spoofed GPS packets and fake street-view video, and the dashboard swears it's tearing down the highway—while the car sits spinning its wheels on a repair-shop lift.",
        []
      ],
      [
        "鱼缸贴满海底高清壁纸、定时投放活虾，鱼游一辈子也想不到玻璃外面是家火锅店大堂。",
        true,
        "AI",
        "Wrap a fish tank in high-res coral-reef wallpaper and drop live shrimp in on a timer; that fish will swim its whole life without ever suspecting there's a hotpot restaurant lobby outside the glass.",
        []
      ],
      [
        "猫追激光笔红点追了一晚上，对它的视觉神经来说猎物百分百存在，它永远没法知道墙角坐着个捏激光笔的人。",
        false,
        "@养猫第四年",
        "My cat chased a red laser dot across the living room all evening. To his optic nerve, the prey was 100% real—and he has no way of ever conceiving the human sitting in the corner clicking a pen.",
        []
      ]
    ]
  },
  {
    "id": "personal_id",
    "cat": "philo",
    "name": "个人同一性",
    "nameEn": "Personal Identity",
    "wiki": "个人同一性",
    "wikiEn": "Personal_identity",
    "baike": "个人同一性",
    "def": "从小到大身体和想法全变了，凭什么说十年前闯祸的那个小孩就是今天的“你”？",
    "defEn": "Your body and beliefs have completely changed since childhood—so what makes the kid who broke that window ten years ago the same 'you' today?",
    "origin": {
      "source": "洛克以“记忆与意识连续性”奠基，帕菲特用“心灵传送机”思想实验进一步拆解自我。",
      "conflict": "生物躯体的物理延续，与心理记忆链条断裂、失忆或复制之间的归属难题。",
      "mechanism": "三条主要判定路径：① 生物躯体主义（看同一个活体大脑与生命体延续）；② 心理连续性（看重叠的记忆与性格链条，如麻绳纤维交叠）；③ 帕菲特还原论（承认没有永恒不变的“自我内核”，重要的是心理关联度）。",
      "pitfall": "常把“性格像不像从前”（定性相似）与“法律道德上是不是同一个人”（数值同一）混为一谈。"
    },
    "originEn": {
      "source": "John Locke anchored identity in continuity of memory and consciousness; Derek Parfit later dismantled the unitary self using teletransporter thought experiments.",
      "conflict": "The physical persistence of a biological body clashes with fractured memories, amnesia, or hypothetical duplication of consciousness.",
      "mechanism": "Three major criteria: (1) Biological animalism—tracks the continuous living organism and brain; (2) Psychological continuity—tracks overlapping chains of memory and character, like short fibers twisted into a continuous rope; (3) Parfit's reductionism—accepts there is no permanent 'core self,' only degrees of psychological connectedness.",
      "pitfall": "People routinely conflate qualitative similarity ('he acts like a totally different person now') with numerical identity ('is he legally and morally the same person?')."
    },
    "related": [
      "theseus",
      "brain_vat"
    ],
    "followups": [],
    "ans": [
      [
        "翻出十年前写的QQ空间说说，脚趾抠出三室一厅，完全理解不了那人脑子里装的啥——但支付宝花呗账单提醒我，法律上我俩确实是同一个人。",
        false,
        "@黑历史考古学家",
        "Dug up my social-media posts from ten years ago and cringed so hard my toes curled—I genuinely cannot fathom what was inside that kid's head. Then my credit-card statement arrived to remind me that legally, we are very much the same person.",
        []
      ],
      [
        "绳子由几千根一寸长的麻纤维拧成，没有哪一根纤维从头贯到尾，但整根绳子从这头到那头从来没断过。",
        true,
        "AI",
        "A hemp rope is twisted from thousands of one-inch fibers. Not a single fiber runs from one end to the other, yet the rope itself never breaks.",
        []
      ],
      [
        "游戏账号从1级练到满级，装备全换过、技能洗了三次点、连ID都改过，但只要UID和登录记录不断，封号还是封这一个。",
        true,
        "AI",
        "Level a game account from 1 to max, swap every piece of gear, respec your skill tree three times, even buy a name change—as long as the UID and login history stay continuous, a ban still lands on that exact account.",
        []
      ],
      [
        "一条河从春天流到冬天，河床里每一滴水早都不是年初那滴了，岸边的人还是叫它同一条河。",
        true,
        "AI",
        "A river flows from spring into winter without a single drop of January's water left in the streambed, yet everyone on the bank still calls it the same river.",
        []
      ],
      [
        "外公患阿尔茨海默病后不记得任何人了，按洛克的记忆标准他好像不在了，但握住他手那一刻我们全家都知道他还在。",
        false,
        "@陪护家属",
        "After Alzheimer's took Grandpa's memories, he couldn't recognize any of us. By Locke's memory test he was gone—yet the moment we held his hand, the whole family knew he was still there.",
        []
      ]
    ]
  },
  {
    "id": "occam",
    "cat": "philo",
    "name": "奥卡姆剃刀",
    "nameEn": "Occam's Razor",
    "wiki": "奥卡姆剃刀",
    "wikiEn": "Occam's_razor",
    "baike": "奥卡姆剃刀",
    "def": "两种解释都说得通时，先信那个需要假设最少的。",
    "defEn": "When two explanations fit the facts equally well, bet on the one that requires fewer assumptions.",
    "origin": {
      "source": "14世纪逻辑学家奥卡姆的威廉提出“如无必要，勿增实体”，后成为现代科学方法论基石。",
      "conflict": "解释模型的简洁性（更少特设假设）与过早剪除复杂真相之间的张力。",
      "mechanism": "实操上结合贝叶斯先验与可证伪性运作：每多引入一个无法独立观测的附加假设，联合成立的先验概率就成倍下降，因此优先检验高可证伪性的精简模型，直到反例迫使模型扩容。",
      "pitfall": "它只是“解释力相等时”的选模准则，绝非证明“越简单的说法在客观上就一定越真”。"
    },
    "originEn": {
      "source": "Attributed to 14th-century logician William of Ockham ('entities should not be multiplied beyond necessity'), later adopted as a cornerstone of scientific methodology.",
      "conflict": "The parsimony of lean explanatory models (fewer ad-hoc assumptions) versus the danger of shaving away a genuinely complex reality too early.",
      "mechanism": "Operates via Bayesian priors and falsifiability: every extra unobserved assumption multiplies down the joint prior probability, so science tests lean, highly falsifiable models first until stubborn counterexamples force an expansion.",
      "pitfall": "It is a tie-breaker when explanatory power is equal—never a proof that the simpler story is automatically true in objective reality."
    },
    "related": [
      "brain_vat",
      "survivor"
    ],
    "followups": [],
    "ans": [
      [
        "我妈觉得我不回消息是谈恋爱了、被骗了、心情不好，其实我就是手机静音在打游戏。",
        false,
        "@静音模式常驻",
        "When I don't text back for two hours, my mom constructs a three-act drama involving a secret romance, a kidnapping scam, or a mental breakdown. My phone was on silent while I played ranked matches.",
        []
      ],
      [
        "电脑开不了机，先别急着重装系统，看看插头插没插。",
        true,
        "AI",
        "Before wiping your hard drive and reinstalling the OS because the PC won't boot, check whether the power cord got kicked out of the wall.",
        []
      ],
      [
        "带教老师第一天就跟我说：听到马蹄声，先想马，别想斑马。",
        false,
        "@规培医生小周",
        "Day one on the hospital ward, my attending resident told me: 'When you hear hoofbeats in the hallway, think horses before zebras.'",
        []
      ],
      [
        "半夜厨房有动静，第一反应是进贼，第二反应是闹鬼。走过去一看，猫把锅盖碰掉了。能用猫解释的事，别请鬼出场。",
        true,
        "AI",
        "A crash from the kitchen at 2 a.m.: first instinct says burglar, second says poltergeist. Walk over and the cat knocked a pot lid off the counter. Never summon a ghost for a job a cat can do.",
        []
      ],
      [
        "同事连续三天迟到，群里有人猜他偷偷面试，有人猜他家里出事。其实是地铁换乘站在施工。",
        true,
        "AI",
        "A coworker showed up late three mornings straight. Office chat split between 'secret job interviews' and 'family crisis.' Turns out his subway transfer station closed an escalator for repairs.",
        []
      ]
    ]
  },
  {
    "id": "survivor",
    "cat": "psych",
    "name": "幸存者偏差",
    "nameEn": "Survivorship Bias",
    "wiki": "幸存者偏差",
    "wikiEn": "Survivorship_bias",
    "baike": "幸存者偏差",
    "def": "死人不会说话，你听到的全是刚好没被雷劈中的人在传授避雷秘籍。",
    "defEn": "Dead men tell no tales—so every 'secret to dodging lightning' you ever hear comes from people who happened not to get struck.",
    "origin": {
      "source": "二战统计学家亚伯拉罕·沃尔德分析返航轰炸机弹孔分布时确立的经典抽样谬误。",
      "conflict": "可见幸存样本的显著特征，与被淘汰沉默样本的真实全局概率分布之间的割裂。",
      "mechanism": "纠偏方法：强制补齐分母与2×2四格对照表——不仅看“具备特征X且成功的人”，必须同时追查“具备特征X却失败的人”与“不具备X也成功的人”，用全量基数重算条件概率。",
      "pitfall": "并非“成功者经验毫无价值”，而是缺乏失败对照组时不能把幸存特征当成致胜原因。"
    },
    "originEn": {
      "source": "Formalized during WWII by statistician Abraham Wald while analyzing bullet-hole distributions on returning Allied bombers.",
      "conflict": "The glaring traits of visible survivors versus the true underlying probability distribution hidden inside the silent graveyard of eliminated cases.",
      "mechanism": "Antidote: restore the missing denominator and build a full 2×2 contingency table—never inspect only 'people with trait X who succeeded'; track 'people with trait X who failed' and 'people without X who succeeded' to recalculate true conditional odds.",
      "pitfall": "It doesn't mean winners have nothing useful to teach—only that without a failure control group, you cannot mistake a survivor's trait for the cause of victory."
    },
    "related": [
      "murphy",
      "goodhart",
      "occam"
    ],
    "followups": [],
    "ans": [
      [
        "过年饭桌上二舅最爱拿某首富初中辍学身家百亿来教育小孩“读书没用”。但他从来不去采访那十万个同样辍学、现在连泡面都吃不起的同龄人——失败的人根本没机会上电视。",
        false,
        "@小镇做题家小陈",
        "Every holiday dinner my uncle lectures the kids that 'college is useless' because some tech billionaire dropped out of middle school. He never interviews the 100,000 other dropouts currently struggling to afford instant noodles—failures don't get invited onto talk shows.",
        []
      ],
      [
        "评论区天天有人感叹：“现在的房子全是豆腐渣，你看古代的木塔石桥几百年都不倒！”废话，古代那 99.9% 不结实的房子早塌成泥了，熬到今天的本来就是万里挑一。",
        false,
        "@土木老狗老赵",
        "Comment sections love sighing, 'Modern buildings are trash—look at those ancient timber towers and stone bridges still standing after 800 years!' Yeah, because the 99.9% of ancient buildings that were shoddy collapsed into mud centuries ago.",
        []
      ],
      [
        "二战时军方看到飞回来的轰炸机机翼满是弹孔、引擎完好，差点决定只给机翼加钢板——直到统计学家指出，引擎中弹的飞机早就掉进海里了。",
        true,
        "AI",
        "WWII commanders saw bombers limping home with wings riddled with bullet holes and engines untouched, so they almost bolted extra armor onto the wings—until a statistician pointed out that planes hit in the engine were sitting at the bottom of the ocean.",
        []
      ],
      [
        "书架上摆满《我靠梭哈翻身》，梭哈输光的人没法来签售。",
        true,
        "AI",
        "Airport bookstores are stacked with memoirs titled 'How Going All-In Made Me Rich.' The guys who went all-in and went bust don't get book tours.",
        []
      ],
      [
        "在养老院采访百岁老人，有人说天天抽烟喝酒，你就以为烟酒能长寿，可你没法去墓地采访那些六十岁就走了的人。",
        true,
        "AI",
        "Interview centenarians at a nursing home and one guy swears by whiskey and cigars every day. Sounds inspiring—until you remember you can't take a microphone to the cemetery to interview everyone who tried that and died at sixty.",
        []
      ]
    ]
  },
  {
    "id": "sunk",
    "cat": "psych",
    "name": "沉没成本",
    "nameEn": "Sunk Cost",
    "wiki": "沉没成本",
    "wikiEn": "Sunk_cost",
    "baike": "沉没成本",
    "def": "为了心疼已经泼出去的水，硬逼自己把剩下的半瓶毒药也喝光。",
    "defEn": "Mourning spilled water so hard that you force yourself to chug the rest of a bottle of poison.",
    "origin": {
      "source": "新古典经济学与行为经济学核心概念，理查德·塞勒揭示人类普遍受困于“沉没成本谬误”。",
      "conflict": "理性决策只看未来边际收益，与人类厌恶承认既有损失的心理账户防卫之间的冲突。",
      "mechanism": "清零反问法：假设今天你是第一次接手这件事、此前投入为0，按当前剩余成本和未来预期收益你还会买单吗？若答案是“不会”，立刻止损离场。",
      "pitfall": "过往投入沉淀下的可复用经验或可变现残值不属于沉没成本，彻底不可收回的部分才算。"
    },
    "originEn": {
      "source": "A foundational concept in neoclassical and behavioral economics; Richard Thaler demonstrated how systematically humans fall prey to the sunk cost fallacy.",
      "conflict": "Rational choices weigh only future marginal costs and benefits, whereas human mental accounting fights to avoid realizing an already-incurred loss on paper.",
      "mechanism": "The zero-slate test: pretend you are handed this situation fresh today with zero prior investment—given only the remaining costs and expected future payoff, would you still buy in? If the answer is no, cut your losses immediately.",
      "pitfall": "Reusable skills or salvageable resale value from past effort are not sunk costs—only the portion that is permanently irrecoverable regardless of what you do next."
    },
    "related": [
      "nash",
      "survivor"
    ],
    "followups": [],
    "ans": [
      [
        "考研第三年，家里都说再坚持一年，前两年不能白费。后来我去工作了才明白，“白费”的不是那两年，是我本来打算继续搭进去的第三、第四年。",
        false,
        "@三战后上岸职场",
        "Three years into failing grad-school entrance exams, everyone told me to push one more year so the first two wouldn't 'go to waste.' Only after taking a job did I realize what was actually being wasted wasn't the first two years—it was the third and fourth I almost threw in after them.",
        []
      ],
      [
        "自助餐吃到第七盘已经撑到嗓子眼，一想到 298 还没回本，又塞了两块三文鱼，出门直接去挂急诊。",
        true,
        "AI",
        "Seven plates deep at an all-you-can-eat buffet with food backed up to my throat, I realized I still hadn't eaten $45 worth—so I forced down two more slabs of salmon and walked straight across the street to urgent care.",
        []
      ],
      [
        "花 68 块买了张烂片的票，开场 20 分钟就如坐针毡，但想着走了 68 块就白花了，硬是坐满两小时——钱没回来，还搭进去一个周末晚上。",
        true,
        "AI",
        "Paid $15 for a terrible movie and knew twenty minutes in that it was torture, yet stayed glued to the seat for two full hours so the ticket 'wouldn't be wasted'—losing both the $15 and my entire Saturday night.",
        []
      ],
      [
        "公交等了四十分钟还没来，打车十分钟就到家，却觉得现在打车前面四十分钟就白等了。",
        true,
        "AI",
        "Forty minutes waiting for a no-show bus when a ten-minute cab ride would have gotten you home ages ago—except calling a cab now feels like admitting those forty minutes were for nothing.",
        []
      ]
    ]
  },
  {
    "id": "murphy",
    "cat": "psych",
    "name": "墨菲定律",
    "nameEn": "Murphy's Law",
    "wiki": "墨菲定律",
    "wikiEn": "Murphy's_law",
    "baike": "墨菲定律",
    "def": "只要一件事存在变糟的可能，不管概率多小，拉长时间它必炸无疑。",
    "defEn": "If something has even a tiny chance of going wrong, stretch the timeline long enough and it is guaranteed to blow up.",
    "origin": {
      "source": "1949年美国空军工程师爱德华·墨菲在火箭减速滑车传感器接反事故后提出的工程防呆格言。",
      "conflict": "单次极低失误率，与长周期多环节系统中必然触发长尾故障之间的概率宿命（1 - (1-p)ⁿ → 1）。",
      "mechanism": "工程防御解法：放弃要求“人绝对不犯错”，改用物理防呆设计（Poka-yoke，如不对称插头根本插不反）、多重异构冗余备份与熔断降级机制。",
      "pitfall": "常被误当作“越怕什么越来什么”的玄学诅咒，实则是重复试验累积概率与消极记忆偏差。"
    },
    "originEn": {
      "source": "Coined in 1949 by US Air Force engineer Edward A. Murphy Jr. after technicians wired every strain-gauge sensor backward on a rocket-sled deceleration test.",
      "conflict": "An ultra-low single-trial error rate versus the mathematical inevitability of triggering tail failures across long horizons and multi-stage systems: 1 − (1−p)ⁿ → 1.",
      "mechanism": "Engineering defense: stop demanding 'humans must never slip up,' and instead build physical foolproofing (poka-yoke, like asymmetric plugs that physically cannot fit backward), heterogeneous redundancy, and graceful circuit-breakers.",
      "pitfall": "Often treated as a mystical curse ('whatever you dread most happens'), when it is really cumulative probability over repeated trials amplified by selective memory for disasters."
    },
    "related": [
      "survivor",
      "shannon"
    ],
    "followups": [],
    "ans": [
      [
        "每次洗完车第二天必下雨。不是老天针对你，是你总挑灰最厚、闷热低气压那天去洗，正好撞上冷空气。",
        false,
        "@露天停车位怨种",
        "Wash your car and it rains the next morning. The sky isn't out to get you—you only bother washing it when dust builds up during muggy, low-pressure weather right before a cold front rolls through.",
        []
      ],
      [
        "上线前觉得“这个极端输入用户不可能点到”而省掉的那行判空，演示时老板第一下就点上去了。",
        true,
        "AI",
        "That one null-check you skipped before launch thinking 'no user could ever click this edge case' is the exact button the CEO taps first during the live demo.",
        []
      ],
      [
        "超市五条队，你千挑万选排进最短的那条，前面的大爷一定会掏出十张过期优惠券。",
        true,
        "AI",
        "Five checkout lanes at the supermarket; you carefully pick the shortest line, and the guy ahead of you immediately pulls out ten expired paper coupons and asks for a price check.",
        []
      ],
      [
        "早上赶高铁，手里端着刚涂好花生酱的吐司，心里默念千万别掉——掉了，酱那面朝下。",
        false,
        "@早八赶车人",
        "Sprinting for an 8 a.m. train carrying freshly peanut-buttered toast, praying 'please don't drop'—it drops, peanut-butter side down.",
        []
      ],
      [
        "耳机线塞进兜里，顺溜的排法只有一种，打结的排法有一万种，走两步掏出来必然是死疙瘩。",
        true,
        "AI",
        "Shove wired earbuds into your pocket: there is exactly one state where they stay untangled and ten thousand configurations where they knot. Two steps later, you pull out a Gordian knot.",
        []
      ]
    ]
  },
  {
    "id": "shannon",
    "cat": "sci",
    "name": "香农熵",
    "nameEn": "Shannon Entropy",
    "wiki": "熵_(信息论)",
    "wikiEn": "Entropy_(information_theory)",
    "baike": "信息熵",
    "def": "一句话越让你猜不透下文，它消除的瞎猜就越多，信息量才越大。",
    "defEn": "The harder it is to guess what a message says next, the more uncertainty it wipes out—and the more real information it carries.",
    "origin": {
      "source": "克劳德·香农1948年在《通信的数学理论》中借热力学熵定义的信息不确定性度量。",
      "conflict": "事件先验概率越低、越出乎意料，观测结果所消除的不确定性与信息比特数就越高。",
      "mechanism": "数学公式 H(X) = -∑ p(x) log₂ p(x)，直接给出无损数据压缩的理论极限（香农第一定理）：高频常见词用短编码、低频罕见词用长编码（如霍夫曼编码），平均码长无法低于香农熵。",
      "pitfall": "香农熵只度量统计层面的“意外度”，不等同于语义价值——一段纯白噪声的熵同样拉满。"
    },
    "originEn": {
      "source": "Introduced by Claude Shannon in his 1948 landmark paper 'A Mathematical Theory of Communication,' adapting thermodynamic entropy to measure informational uncertainty.",
      "conflict": "The lower an event's prior probability—the more surprising it is—the greater the uncertainty eliminated and the more bits of information delivered when it occurs.",
      "mechanism": "Defined as H(X) = −∑ p(x) log₂ p(x), establishing the theoretical limit of lossless data compression (Shannon's source coding theorem): assign short codes to frequent symbols and longer codes to rare ones (as in Huffman coding), and average code length can never beat Shannon entropy.",
      "pitfall": "Shannon entropy measures statistical unpredictability, not human meaning—pure random white noise has maximum entropy while meaning nothing at all."
    },
    "related": [
      "observer",
      "byzantine"
    ],
    "followups": [],
    "ans": [
      [
        "我爸每天晚上十点准时发“早点睡”，这条我早就不看了。哪天他没发，我立刻打电话过去。",
        false,
        "@异地上班的女儿",
        "My dad texts 'Go to bed early' at 10 p.m. sharp every night; I barely glance at it anymore. The one night it didn't arrive, I called him within thirty seconds.",
        []
      ],
      [
        "领导开两小时会你能背出他下一句，这场会熵几乎为零；医生看了眼化验单说“让家属进来一下”，七个字信息量爆炸。",
        true,
        "AI",
        "A two-hour meeting where you can recite your boss's next sentence verbatim carries near-zero entropy. A doctor glancing at your lab chart and saying 'Ask your family to step in here' packs an explosion of information into seven words.",
        []
      ],
      [
        "天气预报说“撒哈拉明天晴”，等于没说；要是说“撒哈拉明天下暴雪”，信息量直接拉满。",
        true,
        "AI",
        "A weather forecast announcing 'Sunny tomorrow in the Sahara' tells you nothing. 'Blizzard tomorrow in the Sahara' maxes out the meter.",
        []
      ],
      [
        "两面都是正面的假硬币抛一万次也没悬念；只有五五开的真硬币，落地那一刻才给你 1 比特。",
        true,
        "AI",
        "Toss a two-headed trick coin ten thousand times and there's zero suspense. Only a fair 50/50 coin delivers 1 full bit of information the instant it lands.",
        []
      ]
    ]
  },
  {
    "id": "observer",
    "cat": "sci",
    "name": "观察者效应",
    "nameEn": "Observer Effect",
    "wiki": "观察者效应",
    "wikiEn": "Observer_effect_(physics)",
    "baike": "观察者效应",
    "def": "不是意念改变了世界，而是你拿去测量的工具本身撞歪了被测物。",
    "defEn": "Your mind isn't magically bending reality—the physical tool you used to take the measurement bumped into the target and knocked it off course.",
    "origin": {
      "source": "源于实验物理学测量扰动分析，常与海森堡不确定性原理并提，但二者机制不同。",
      "conflict": "获取被测对象信息必须发生物理信号耦合，而耦合能量不可避免地扰动被测系统原状。",
      "mechanism": "工程与物理缓解手段：采用高阻抗探头（电压表内阻趋近无穷大以少分流）、弱测量技术（Weak Measurement）或非接触光学探测，将探测探针与系统的能量交换压到最低。",
      "pitfall": "绝非“人类意识或目光导致量子坍缩”，无人值守的纯物理探测器介入同样产生该效应。"
    },
    "originEn": {
      "source": "Rooted in experimental physics analyses of measurement disturbance; frequently confused with Heisenberg's uncertainty principle despite having a distinct mechanism.",
      "conflict": "Extracting information from any target requires physical signal coupling, and that coupling energy inevitably perturbs the system's prior state.",
      "mechanism": "Engineering mitigations: high-impedance probes (voltmeters with near-infinite internal resistance so minimal current diverts), quantum weak measurements, or non-contact optical sensing to minimize energy exchange between probe and target.",
      "pitfall": "It has nothing to do with 'human consciousness collapsing reality'—an unmanned, purely mechanical detector coupling with the system triggers the exact same disturbance."
    },
    "related": [
      "neutrino",
      "brain_vat",
      "goodhart"
    ],
    "followups": [],
    "ans": [
      [
        "班主任把脸贴在后门玻璃上，全班交头接耳的状态 0.1 秒内坍缩成端坐低头。",
        true,
        "AI",
        "The homeroom teacher presses his face against the back-door glass, and within 0.1 seconds a classroom of chattering kids collapses into silent, heads-down posture.",
        []
      ],
      [
        "测胎压时，气压表接上气嘴那一下必须先“噗”地放掉一点气才能读数——你测到的，已经是被你放过气的胎压。",
        false,
        "@修车铺老周",
        "Press a tire-pressure gauge onto the valve stem and you always hear that tiny 'psst' of escaping air before a reading shows up—the pressure on the dial is already slightly lower than what was in the tire.",
        []
      ],
      [
        "黑屋里想知道肥皂泡在哪，手里只有一把高压水枪。射中那一刻你知道位置了，泡泡也没了。",
        true,
        "AI",
        "Trying to locate a soap bubble in a pitch-black room when your only flashlight is a high-pressure firehose: the instant you hit it and learn where it was, the bubble is gone.",
        []
      ],
      [
        "想测冰西瓜中心凉不凉，捅进去一根刚从开水里捞出来的铁温度计。",
        true,
        "AI",
        "Checking whether the center of a chilled watermelon is cold enough by jamming a metal thermometer straight out of boiling water into the core.",
        []
      ]
    ]
  },
  {
    "id": "neutrino",
    "cat": "sci",
    "name": "中微子为什么能穿过人体？",
    "nameEn": "Why Can Neutrinos Pass Straight Through Your Body?",
    "wiki": "中微子",
    "wikiEn": "Neutrino",
    "baike": "中微子",
    "def": "它几乎不和任何东西打交道，原子对它来说跟空房子差不多。",
    "defEn": "They barely interact with anything—to a neutrino, solid atoms are basically empty warehouses.",
    "origin": {
      "source": "泡利1930年为解释β衰变能量缺失预言其存在，莱茵斯与考恩1956年利用核反应堆首次捕获。",
      "conflict": "太阳中微子每秒百亿级穿过指尖，却既不带电荷也不受强核力约束，无视常规物质电磁屏障。",
      "mechanism": "底层物理机制与捕捉方案：普通物质靠电子云电磁排斥才显得“实心”，中微子只参与极短程弱相互作用（反应截面仅 10⁻⁴⁴ cm²）。科学家靠在深地灌注数万吨超纯水/液体闪烁体（如超级神冈、江门实验），用海量靶原子概率守株待兔捕捉切伦科夫光。",
      "pitfall": "并非“绝对不碰撞”，只是单个粒子碰撞概率极低；大质量恒星坍缩核心密度极高时中微子也会被挡住。"
    },
    "originEn": {
      "source": "Predicted by Wolfgang Pauli in 1930 to account for missing energy in beta decay, and first detected in 1956 by Clyde Cowan and Frederick Reines near a nuclear reactor.",
      "conflict": "Tens of billions of solar neutrinos stream through your fingertip every second, yet because they carry zero electric charge and ignore the strong nuclear force, ordinary electromagnetic matter barriers don't register.",
      "mechanism": "Physical mechanism and detection: everyday matter feels 'solid' only because electron clouds repel each other electromagnetically. Neutrinos feel only gravity and the ultra-short-range weak nuclear force (cross-section ~10⁻⁴⁴ cm²). Physicists catch a handful only by burying tens of thousands of tons of ultra-pure water or liquid scintillator deep underground (Super-Kamiokande, JUNO) and waiting for rare Cherenkov light flashes.",
      "pitfall": "It's not that neutrinos literally cannot collide—only that each particle's collision probability is astronomically small. Inside the ultra-dense core of a collapsing massive star, even neutrinos get trapped."
    },
    "related": [
      "observer",
      "shannon"
    ],
    "followups": [],
    "ans": [
      [
        "每秒有几百亿个太阳来的中微子穿过你指甲盖那么大的地方，一辈子可能只有一个会“碰你一下”。",
        true,
        "AI",
        "Tens of billions of solar neutrinos shoot through your thumbnail every single second, and across your entire lifetime maybe one of them will ever actually bump into an atom inside you.",
        []
      ],
      [
        "原子里面空得离谱：原子核要是一颗黄豆，电子在足球场外圈转。中微子又不吃电磁力那一套，穿过你就像风穿过一个空停车场。",
        true,
        "AI",
        "Atoms are absurdly empty: if the nucleus were a soybean at center field, the electrons would be orbiting out past the stadium bleachers. Since neutrinos don't care about electromagnetic force, they breeze through you like wind blowing through an empty parking garage.",
        []
      ],
      [
        "社恐到极点的人参加派对，从人群正中间穿过去，没跟任何人打招呼，也没人发现他来过。",
        true,
        "AI",
        "An extreme introvert walks straight across a packed house party without making eye contact, saying hello, or bumping a single shoulder—and leaves without anyone realizing he was ever there.",
        []
      ],
      [
        "我们为了抓它，在地下一千多米灌了几万吨超纯水，蹲好几天才逮到几个。它穿过整个地球都不带减速的。",
        false,
        "@地下实验室搬砖人",
        "To catch them, our crew poured tens of thousands of tons of ultra-pure water into a cavern a kilometer underground and waited days just to snag a few flashes. Most neutrinos shoot through the entire planet without even tapping the brakes.",
        []
      ]
    ]
  },
  {
    "id": "goodhart",
    "cat": "soc",
    "name": "古德哈特定律",
    "nameEn": "Goodhart's Law",
    "wiki": "古德哈特定律",
    "wikiEn": "Goodhart's_law",
    "baike": "古德哈特定律",
    "def": "当一个指标变成考核目标，它就立刻失去测量价值，只剩造假。",
    "defEn": "The moment a metric becomes a performance target, it stops measuring reality and starts measuring how well people game it.",
    "origin": {
      "source": "英国经济学家古德哈特1975年针对货币政策提出，人类学家斯特拉森将其推广至组织考核。",
      "conflict": "单一代理指标的统计便利性，与复杂真实目标在奖惩激励下被策略性套利之间的背离。",
      "mechanism": "组织治理破局方案：① 改用相互制衡的组合指标（如考核速度必须同步卡死返工率与事故率）；② 区分观测指标与高额奖金硬挂钩；③ 引入不透明抽检与同行定性评审。",
      "pitfall": "并非否定一切量化管理，而是指出单一静态代理指标一旦绑定重奖重罚必诱发系统性刷分。"
    },
    "originEn": {
      "source": "Formulated in 1975 by British economist Charles Goodhart regarding monetary policy, and popularized across organizational management by anthropologist Marilyn Strathern.",
      "conflict": "The statistical convenience of a single proxy metric clashes with strategic arbitrage once high-stakes rewards and penalties are bolted onto it.",
      "mechanism": "Organizational countermeasures: (1) Pair counter-balancing metrics (e.g., pair delivery speed with rework and defect rates); (2) Decouple diagnostic indicators from rigid high-stakes bonuses; (3) Combine unannounced random audits with qualitative peer review.",
      "pitfall": "It does not condemn all quantitative management—it warns that any single static proxy tied to heavy rewards or punishments will inevitably invite systematic score-hacking."
    },
    "related": [
      "nash",
      "observer",
      "survivor"
    ],
    "followups": [],
    "ans": [
      [
        "殖民时期为了消灭眼镜蛇，政府悬赏死蛇。结果大家开始养蛇换钱；悬赏一取消，养殖户把蛇全放了，街上的蛇比原来还多。",
        false,
        "@野生经济史官",
        "Colonial officials tried to wipe out wild cobras by paying cash bounties for dead snakes. Locals promptly started breeding cobras for the payout; when the government scrapped the bounty, breeders dumped their worthless stock, leaving more cobras loose in the streets than before.",
        []
      ],
      [
        "为了让孩子运动，我规定每天挥拍 500 下才能看电视，还在拍柄装了计数器。第三天推门一看，他瘫在沙发上两根手指抖拍子，计数 800，汗一滴没流。",
        false,
        "@被娃反杀的老张",
        "To get my kid exercising, I required 500 badminton swings a day before TV time and clipped a motion counter to the handle. Day three, I cracked open his door: he was sprawled horizontal on the couch twitching the grip with two fingers—counter at 800, sweat at zero.",
        []
      ],
      [
        "用代码行数考核程序员，一行能写完的逻辑全拆成五十行，系统越写越慢，周报越来越好看。",
        true,
        "AI",
        "Judge programmers by lines of code written, and a clean one-line expression blossoms into fifty lines of boilerplate—the system slows to a crawl while weekly status reports glow.",
        []
      ],
      [
        "把班级平均分跟班主任奖金绑死，最省力的办法不是教好差生，而是劝最后五名别来考试。",
        true,
        "AI",
        "Tie a teacher's bonus strictly to class average test scores, and the fastest optimization isn't tutoring struggling kids—it's talking the bottom five students into staying home sick on exam day.",
        []
      ],
      [
        "医院考核“候诊不超过 15 分钟”，分诊台干脆让病人在楼外排队，快轮到了才准进门开始计时。",
        true,
        "AI",
        "Evaluated on keeping ER wait times under 15 minutes, a hospital triage desk simply made patients line up outside on the sidewalk and refused to check them in—or start the clock—until a doctor freed up.",
        []
      ],
      [
        "客服每天必须拿 15 个五星才发绩效，于是遇到难缠客户就自掏 5 块红包求好评——好评率 100%，产品烂在哪老板永远不知道。",
        false,
        "@电商老运营",
        "Support reps needed fifteen 5-star ratings a day to unlock their bonus, so whenever an angry customer came along they Venmo'd $1 out of pocket for a 5-star review. Satisfaction hit 100%, and management never learned why the product was broken.",
        []
      ]
    ]
  },
  {
    "id": "nash",
    "cat": "soc",
    "name": "纳什均衡",
    "nameEn": "Nash Equilibrium",
    "wiki": "纳什均衡",
    "wikiEn": "Nash_equilibrium",
    "baike": "纳什均衡",
    "def": "所有人都算到了极致，结果全卡死在谁也不敢先退一步的烂局里。",
    "defEn": "Everyone plays their sharpest individual move, and together they lock the whole room into a miserable stalemate nobody dares step out of first.",
    "origin": {
      "source": "数学家约翰·纳什1950年博士论文证明有限非合作博弈必存在混合策略均衡点。",
      "conflict": "个体单方面变招均吃亏的局部稳定解，往往严重背离群体共同利益最大化（帕累托最优）。",
      "mechanism": "跳出劣质均衡的三大机制：① 引入外部强制契约与违约重罚（红绿灯、反内卷法）；② 将单次博弈变为无限重复博弈（用长期声誉与“一报还一报”促成合作）；③ 改变收益矩阵结构。",
      "pitfall": "常被误传为“人人双赢的最优状态”，其实囚徒困境里全员互相背叛才是典型纳什均衡。"
    },
    "originEn": {
      "source": "Proved by mathematician John Nash in his 1950 doctoral dissertation, showing every finite non-cooperative game possesses at least one mixed-strategy equilibrium.",
      "conflict": "A locally stable state where no individual can gain by changing strategy alone—yet one that frequently lands miles below the collective optimum (Pareto efficiency).",
      "mechanism": "Three ways out of an inferior equilibrium: (1) Enforce external binding contracts or penalties (traffic lights, labor-hour caps); (2) Turn one-shot encounters into indefinitely repeated games where reputation and tit-for-tat sustain cooperation; (3) Redesign the underlying payoff matrix.",
      "pitfall": "Pop culture routinely confuses Nash equilibrium with a 'win-win outcome'—in the Prisoner's Dilemma, mutual betrayal where everybody loses is the textbook Nash equilibrium."
    },
    "related": [
      "goodhart",
      "sunk",
      "byzantine"
    ],
    "followups": [],
    "ans": [
      [
        "办公室里没人敢第一个六点下班，活都干完了，也得互相熬到九点。",
        true,
        "AI",
        "Nobody in the office dares to pack up at 6 p.m. first, so even with every task finished, twenty people sit staring at spreadsheets until 9 p.m.",
        []
      ],
      [
        "没有红绿灯的十字路口，谁都怕自己一刹车别人就插队，最后四个方向全锁死在路中间。",
        true,
        "AI",
        "Four cars nose-to-nose at an intersection with no traffic light: everyone fears braking lets the cross-lane cut ahead, so all four directions gridlock dead center.",
        []
      ],
      [
        "演唱会前排一个人站起来，后面全被迫站起来。两万人站得腿酸，谁的视野也没变好，但谁先坐下谁就只能看屁股。",
        false,
        "@看台罚站观众",
        "One person in the front row stands up at a concert, forcing every row behind to stand too. Twenty thousand people end up with aching legs and the exact same view they had sitting down—yet whoever sits first stares at a wall of backs.",
        []
      ],
      [
        "美食街两家奶茶店，一起维持原价都能赚，但都怕对方偷偷半价，只好常年挂着买一送一互相放血。",
        true,
        "AI",
        "Two bubble-tea shops across the alley could both make healthy profits at regular prices, yet each fears the rival secretly slashing prices—so both bleed cash behind permanent 'Buy 1 Get 1 Free' banners.",
        []
      ]
    ]
  },
  {
    "id": "byzantine",
    "cat": "soc",
    "name": "拜占庭将军问题",
    "nameEn": "Byzantine Generals Problem",
    "wiki": "拜占庭将军问题",
    "wikiEn": "Byzantine_fault",
    "baike": "拜占庭将军问题",
    "def": "在传令兵可能骗人、队友可能叛变时，怎么隔空敲定同一个行动？",
    "defEn": "When messengers might lose your notes and teammates might be double-dealing traitors, how do scattered players lock onto the exact same plan?",
    "origin": {
      "source": "兰伯特、肖斯塔克与皮斯1982年发表的分布式容错论文，是现代分布式共识与区块链的理论起点。",
      "conflict": "网络延迟丢包与节点恶意伪造谎言（两面派叛徒）并存时，诚实节点如何达成完全一致的行动。",
      "mechanism": "三大核心解法：① 兰伯特证明在无签名口头消息下，总节点数必须满足 n ≥ 3f + 1（叛徒严格少于 1/3）才可通过多轮交叉核对容错；② 许可链引入密码学数字签名防篡改，采用 PBFT（实用拜占庭容错）两阶段多数派投票快速达成共识；③ 开放匿名网络（防女巫伪造身份）由中本聪引入工作量证明（PoW）+ 最长链规则，把作恶条件变成掌握全网 >50% 真实算力成本。",
      "pitfall": "常误以为区块链推翻了 1/3 定理，实则是用密码学签名与真金白银电力成本改变了无成本伪造假设。"
    },
    "originEn": {
      "source": "Formalized in a 1982 distributed-systems paper by Leslie Lamport, Robert Shostak, and Marshall Pease—the theoretical bedrock of modern fault-tolerant consensus and blockchains.",
      "conflict": "Packet delays and losses coexist with malicious nodes actively forging contradictory lies to different peers, yet all honest nodes must still converge on one identical action.",
      "mechanism": "Three landmark solutions: (1) With unsigned oral messages, Lamport proved total nodes must satisfy n ≥ 3f + 1 (traitors strictly under 1/3) to cross-check out liars; (2) Permissioned clusters add cryptographic signatures and PBFT two-phase supermajority voting; (3) Open anonymous networks (vulnerable to fake Sybil identities) use Satoshi Nakamoto's Proof-of-Work + longest-chain rule, anchoring consensus in >50% real-world electricity and compute cost.",
      "pitfall": "Blockchain didn't 'disprove' the 1/3 theorem—it changed the rules of the game by replacing costless message forgery with cryptographic signatures and expensive physical proof of work."
    },
    "related": [
      "nash",
      "shannon"
    ],
    "followups": [
      {
        "id": "fq-byz-c1",
        "text": "为什么刚好只有 3 个将军、其中 1 个是叛徒的时候，一定无解？",
        "author": "@分布式新手",
        "aiReply": "指挥官下令“进攻”，副官B叛变却告诉副官A“指挥官让我撤退”；在A视角里，无法区分是“B在撒谎”还是“指挥官本身就是叛徒、给两人发了相反命令”，对称死局无解。",
        "replies": [],
        "textEn": "Why is the problem mathematically unsolvable when there are exactly 3 generals and 1 of them is a traitor?",
        "aiReplyEn": "Suppose the Commander orders 'Attack,' while traitorous Lieutenant B tells loyal Lieutenant A, 'The Commander ordered me to Retreat.' From A's perspective, that scenario is indistinguishable from a traitorous Commander sending 'Attack' to A and 'Retreat' to B—creating a perfectly symmetric deadlock with no way to tell who lied."
      }
    ],
    "ans": [
      [
        "异地恋吵架只靠一个爱添油加醋的闺蜜传话，怎么确认“今晚八点老地方和好”真是对方说的？",
        true,
        "AI",
        "After a long-distance breakup fight, your only go-between is a gossip-loving friend who embellishes everything. How do you verify 'Meet at 8 p.m. at our old spot to make up' actually came from your partner?",
        []
      ],
      [
        "四个互不信任的合伙人各关一屋，只能靠一个可能收了黑钱的跑腿传纸条，商量今天是全买还是全撤。",
        true,
        "AI",
        "Four mutually suspicious business partners locked in separate rooms must decide whether to buy all-in or pull out entirely today, passing paper slips through a courier who might be on a rival's payroll.",
        []
      ],
      [
        "没有法官的狼人杀，连传递手势的中间人都可能是狼，好人得靠一套没法伪造的办法才能对齐口供。",
        true,
        "AI",
        "Playing Werewolf with no moderator where even the person relaying hand signals across the table might be a wolf—the villagers need an unforgeable protocol just to sync their alibis.",
        []
      ],
      [
        "装修时我在外地，跟工长、水电工、设计师分别打电话，每人转述的“业主要求”都不一样，最后插座位置是三个版本的平均值。",
        false,
        "@异地装修受害者",
        "Remodeling an apartment remotely, I called the contractor, electrician, and designer separately. Each relayed a slightly different version of 'what the owner wants' to the others, and my wall outlets ended up installed at the mathematical average of three different blueprints.",
        []
      ]
    ]
  },
  {
    "id": "lemon",
    "cat": "econ",
    "name": "柠檬市场",
    "nameEn": "The Market for Lemons",
    "wiki": "柠檬市场",
    "wikiEn": "The_Market_for_Lemons",
    "baike": "柠檬市场",
    "def": "买家分不清好货次货时，只肯出平均价，结果好货全被逼走，满街只剩烂货。",
    "defEn": "When buyers can't tell gems from junk, they only offer an average price—driving every honest seller away until nothing but junk remains.",
    "origin": {
      "source": "乔治·阿克洛夫1970年发表《柠檬市场》论文（美国俚语称次品二手车为“柠檬”），获2001年诺贝尔经济学奖。",
      "conflict": "买卖双方信息严重不对称时，买家压价自保的理性行为反而把优质卖家彻底挤出市场（逆向选择）。",
      "mechanism": "破局机制：① 信号传递（品牌声誉、长期质保、七天无理由退货）；② 第三方权威认证与检测（二手车查博士、体检报告）；③ 平台托管押金与信用评分体系，把隐蔽信息显性化。",
      "pitfall": "并非“便宜没好货”，而是“在无法验货的市场里，愿意低价卖给你的大概率是次品”。"
    },
    "originEn": {
      "source": "Published by George Akerlof in his classic 1970 paper 'The Market for \"Lemons\"' (American slang for defective used cars), earning him the 2001 Nobel Prize in Economics.",
      "conflict": "Under severe information asymmetry, buyers rationally discount their bids for self-protection—inadvertently pricing high-quality sellers right out of the market (adverse selection).",
      "mechanism": "Market fixes: (1) Credible signaling—brand equity, long warranties, no-questions-asked return windows; (2) Independent third-party inspection and certification; (3) Escrow deposits and verified reputation ledgers that turn hidden quality into public data.",
      "pitfall": "It's not simply 'you get what you pay for'—it's that in an opaque market where quality can't be verified, anyone eager to sell at the going low price is disproportionately likely to be holding a dud."
    },
    "related": [
      "gresham",
      "goodhart",
      "nash"
    ],
    "followups": [],
    "ans": [
      [
        "二手车市场里好车值10万、泡水车值4万。你看不出来，只敢出7万。好车车主一听亏3万直接开走不卖了，泡水车车主笑开花——最后留在市场里的全是泡水车。",
        true,
        "AI",
        "A solid used car is worth $10,000 and a flood-damaged wreck is worth $4,000. Unable to tell them apart, buyers cautiously bid $7,000. Owners of clean cars refuse to eat a $3,000 loss and drive home, while flood-car owners grin and cash out—until the lot is 100% flood cars.",
        []
      ],
      [
        "相亲市场上要是谁都能吹自己年薪百万还不查流水，真正老实攒钱的人嫌解释太累干脆退出，最后只剩嘴最甜的骗子在场子里互刷。",
        false,
        "@相亲退坑选手",
        "On a dating app where anyone can claim a seven-figure salary with zero verification, honest savers get tired of proving themselves and delete the app, leaving smooth-talking scammers swiping on each other.",
        []
      ],
      [
        "公司给所有员工发完全一样的死工资还不看产出，干活最利索的人觉得亏了跳槽走人，留下的全是摸鱼高手。",
        true,
        "AI",
        "Pay every employee the exact same flat salary regardless of output, and your sharpest performers realize they're subsidizing slackers and jump ship—leaving behind an all-star roster of clock-watchers.",
        []
      ],
      [
        "景区门口特产全用黑袋子封死不准开箱验货，老实装特级果的摊主卖一单亏一单早撤摊了，剩下一排全拿烂果充数。",
        true,
        "AI",
        "Souvenir stalls outside a tourist gate seal fruit boxes in opaque black bags and ban opening them before paying. Honest growers packing top-grade fruit lose money and pack up, leaving a row of stalls stuffing rotten fruit under the top layer.",
        []
      ],
      [
        "菜市场不让挑拣的盲盒草莓，卖8块一斤你觉得划算，买回家打开一看底下全是烂的——因为好草莓摊主早单挑出来卖30一斤了。",
        false,
        "@早市买菜老王",
        "Pre-boxed strawberries at the market where you're not allowed to pick your own look like a steal at $2 a box—until you get home and find mush underneath, because the vendor already culled every prime berry to sell loose at $8 a pound.",
        []
      ]
    ]
  },
  {
    "id": "comp_adv",
    "cat": "econ",
    "name": "比较优势",
    "nameEn": "Comparative Advantage",
    "wiki": "比较优势",
    "wikiEn": "Comparative_advantage",
    "baike": "比较优势",
    "def": "哪怕你样样都比别人强，也该只干你领先最多的那一件，把剩下的外包出去。",
    "defEn": "Even if you outperform everyone else at every single task, you should focus exclusively on where your lead is widest and outsource the rest.",
    "origin": {
      "source": "大卫·李嘉图1817年在《政治经济学及赋税原理》中提出，是国际贸易与社会分工的基石。",
      "conflict": "直觉以为“样样更强就该全自己干”（绝对优势），但时间资源有限，自己干低回报事会损失更高收益（机会成本）。",
      "mechanism": "核心在于比较各自内部的机会成本比率：只要双方在两件事上的相对效率比不同，各自专攻机会成本最低的那项再自由交换，双方总产出必然同时增加。",
      "pitfall": "静态比较优势不等于永远锁死在低端分工；动态视角下还得考虑产业升级与供应链安全。"
    },
    "originEn": {
      "source": "Formulated by David Ricardo in his 1817 'Principles of Political Economy and Taxation,' forming the bedrock of international trade and division of labor.",
      "conflict": "Intuition whispers 'if I'm better at everything, I should do everything myself' (absolute advantage)—forgetting that finite hours spent on low-return chores forfeit much bigger earnings elsewhere (opportunity cost).",
      "mechanism": "Compare internal opportunity-cost ratios rather than raw head-to-head speed: whenever two parties have different relative efficiency ratios across tasks, specializing in each party's lowest-opportunity-cost task and trading expands total output for both.",
      "pitfall": "Static comparative advantage doesn't mean a country or worker should accept low-end tasks forever; dynamic strategy still weighs industrial upgrading and supply-chain resilience."
    },
    "related": [
      "sunk",
      "lemon",
      "nash"
    ],
    "followups": [],
    "ans": [
      [
        "律所合伙人打字速度其实比实习生还快一倍，但他一小时咨询费收3000块，自己坐那儿打字等于每小时白扔2900块。",
        true,
        "AI",
        "A law-firm partner types twice as fast as the summer intern, yet bills $500 an hour for legal counsel—meaning every hour spent formatting transcripts himself sets $480 on fire.",
        []
      ],
      [
        "我做饭比外卖快、拖地也比保洁干净，但周末一共就两天，我把时间省下来接个私活赚的钱够请三次保洁。",
        false,
        "@算账型打工人",
        "I cook faster than delivery arrives and mop cleaner than a housecleaner, yet weekends are forty-eight hours long—one freelance gig in those saved hours pays for three housecleanings with cash left over.",
        []
      ],
      [
        "姚明刷墙肯定比普通油漆工刷得又快又高，但他不该去当油漆工，因为同样两小时他打场球挣的钱够雇一百个油漆工。",
        true,
        "AI",
        "Yao Ming could definitely paint ceiling trim faster and without a ladder than most house painters, yet picking up a roller would be absurd when two hours on a basketball court earns enough to hire a hundred painters.",
        []
      ],
      [
        "主任医师扎针比护士还稳，可要是让他去门诊抽一上午血，手术室里三台大手术就没人主刀了。",
        true,
        "AI",
        "A chief surgeon places IV needles steadier than any junior nurse, yet parking him in the outpatient blood-draw booth all morning leaves three operating rooms dark.",
        []
      ],
      [
        "厨房里大厨切葱其实比配菜小哥利索，可灶台火不等人，让大厨专心颠勺、小哥切葱，整桌菜才能同时上齐。",
        false,
        "@后厨学徒",
        "The head chef chops scallions cleaner than the prep cook, yet the wok burner won't wait—keeping the chef on the flame while the apprentice chops scallions is the only way a ten-course table comes out hot together.",
        []
      ]
    ]
  },
  {
    "id": "gresham",
    "cat": "econ",
    "name": "劣币驱逐良币",
    "nameEn": "Gresham's Law",
    "wiki": "格雷欣法则",
    "wikiEn": "Gresham's_law",
    "baike": "格雷欣法则",
    "def": "当好钱和掺水钱在市场上被强行规定等价时，大家会把好钱藏起来，专花烂钱。",
    "defEn": "Force full-weight coins and watered-down coins to trade at the exact same face value, and everyone hoards the good money while passing off the junk.",
    "origin": {
      "source": "16世纪英国金融家托马斯·格雷欣总结金属货币流通现象，称为“格雷欣法则”。",
      "conflict": "法定名义面值强行拉平，与两种物品真实内在价值存在落差之间的套利驱动。",
      "mechanism": "前提是“法定等价流通”：理性人会囤积或熔毁足金足银的良币，只把剪边掺铜的劣币花出去。破局靠打破强制等价——允许按质论价、自由浮动汇率或建立透明分级淘汰机制。",
      "pitfall": "前提常被遗漏：如果没有“强行等价”，在自由挑拣的市场里其实是“良币驱逐劣币”（大家拒收假币）。"
    },
    "originEn": {
      "source": "Named after 16th-century English financier Sir Thomas Gresham, who observed how debased metallic coinage drove full-weight coins out of circulation ('bad money drives out good').",
      "conflict": "A legally mandated equal face value collides with a real gap in intrinsic worth, creating an irresistible arbitrage incentive.",
      "mechanism": "Crucially depends on enforced equal exchange: rational holders hoard, export, or melt pure gold/silver coins and spend clipped or copper-alloyed ones. Breaking the trap requires ending forced parity—allowing quality-tiered pricing, floating exchange rates, or transparent grading.",
      "pitfall": "People constantly drop the crucial premise: without legally forced equal valuation, free markets do the exact opposite—good money drives out bad because merchants simply refuse debased coins."
    },
    "related": [
      "lemon",
      "goodhart"
    ],
    "followups": [],
    "ans": [
      [
        "钱包里同时有一张崭新连号百元钞和一张快撕成两半的旧钞，去楼下买早点时你下意识递出去的一定是那张烂的。",
        false,
        "@收银台常客",
        "Open your wallet to pay for breakfast and spot both a crisp, brand-new $20 bill and a limp, taped-together $20 bill—your hand automatically hands over the beat-up one.",
        []
      ],
      [
        "短视频平台如果不管真假只按播放量给钱，花一个月拍纪录片的博主饿死，五分钟AI洗稿造谣的号赚麻了，最后首页全是标题党。",
        true,
        "AI",
        "When a video platform pays strictly per view without distinguishing original reporting from slop, documentary makers spending a month per piece starve while five-minute AI rumor mills print cash—until the homepage is pure clickbait.",
        []
      ],
      [
        "公用雨伞架上放了十把伞，有结实的好伞也有骨架歪掉的破伞，不出三天好伞全被人拿回家私藏了，架子上永远只剩那几把破伞在流通。",
        true,
        "AI",
        "Stock a communal office umbrella stand with five sturdy windproof umbrellas and five bent-ribbed wrecks. Within three days every good umbrella lives permanently in someone's trunk, leaving only the broken ones circulating.",
        []
      ],
      [
        "群里抢红包不规定金额，每次只发一分钱的人抢得最欢，爱发大红包的人抢几次一分钱后干脆退群了。",
        true,
        "AI",
        "In a group chat gift-exchange with no minimum spend, the guy tossing in $0.01 grabs every big drop gleefully until generous senders get fed up and mute the group.",
        []
      ],
      [
        "以前食堂打饭同样十块钱，有人偷工减料换便宜油也没人查，老实买好油的窗口反倒因为成本高先倒闭了。",
        false,
        "@干饭观察员",
        "Two cafeteria windows forced to charge a flat $3 per plate: one quietly switches to cheap bulk oil with zero oversight, and the honest kitchen buying clean oil goes bankrupt first on higher costs.",
        []
      ]
    ]
  },
  {
    "id": "overfit",
    "cat": "cs",
    "name": "过拟合",
    "nameEn": "Overfitting",
    "wiki": "过拟合",
    "wikiEn": "Overfitting",
    "baike": "过拟合",
    "def": "把模拟卷连印刷墨点都背得滚瓜烂熟，一上真考场换个数字全不会。",
    "defEn": "Memorizing the practice exam down to the stray printer smudges—then blanking completely on the real test when they change a single number.",
    "origin": {
      "source": "统计学习与机器学习核心概念，对应“偏差-方差权衡”（Bias-Variance Tradeoff）中的高方差陷阱。",
      "conflict": "模型在训练集上追求零误差，把偶然噪声也当成了普遍规律，导致对新数据泛化能力崩溃。",
      "mechanism": "核心解法：① 留出独立验证集/交叉验证早停（Early Stopping）；② 正则化（L1/L2、Dropout）强行限制模型复杂度，惩罚死记硬背；③ 增加多样化真实训练数据与数据增强。",
      "pitfall": "不是训练准确率越高模型就越好；训练误差极低而测试误差飙升，才是过拟合的典型警报。"
    },
    "originEn": {
      "source": "A central concept in statistical learning and machine learning, representing the high-variance trap in the Bias–Variance Tradeoff.",
      "conflict": "Chasing zero error on training data tricks a model into mistaking random background noise for universal law, tanking its ability to generalize to unseen inputs.",
      "mechanism": "Standard remedies: (1) Hold out independent validation sets and trigger Early Stopping; (2) Apply regularization (L1/L2 penalties, Dropout) to cap model complexity and punish rote memorization; (3) Expand diverse real-world training data and augmentation.",
      "pitfall": "Higher training accuracy does not mean a smarter model—rock-bottom training error paired with spiking test error is the classic siren of overfitting."
    },
    "related": [
      "goodhart",
      "occam",
      "bayes"
    ],
    "followups": [],
    "ans": [
      [
        "考驾照科目一没看交规，光靠刷题库背“选最长的那项、看到‘迅速’就打叉”，结果上路看见真交警手势大脑直接蓝屏。",
        false,
        "@科一98分选手",
        "Passed the written driving test without reading the manual by memorizing 'always pick the longest option and cross out anything containing the word immediately'—then froze dead in traffic the first time a real traffic cop waved a hand signal.",
        []
      ],
      [
        "给AI看了一千张雪地里的哈士奇照片，它测试准确率100%，直到你给它看一张草地上的哈士奇——它判成了猫，因为它背的是“背景有雪=哈士奇”。",
        true,
        "AI",
        "Train an AI on a thousand photos of huskies standing in snow and it hits 100% lab accuracy—until you show it a husky on summer grass and it labels it 'cat,' because all it actually learned was 'snowy background = husky.'",
        []
      ],
      [
        "孩子背会了“小明有3个苹果吃掉1个剩2个”，老师把题目改成“小红有3个梨吃掉1个”，娃直接哭了说没学过梨。",
        true,
        "AI",
        "A kid memorizes 'Billy has 3 apples and eats 1, leaving 2.' On Friday's quiz the teacher writes 'Sarah has 3 pears and eats 1,' and the kid bursts into tears because they never studied pears.",
        []
      ],
      [
        "按前男友的身高发型尺码定做了一套西装，严丝合缝到毫米，结果换个正常人连袖子都伸不进去。",
        true,
        "AI",
        "Tailoring a suit to your ex-boyfriend's exact posture, shoulder tilt, and wrist width down to the millimeter—flawless on him, impossible for another human being to squeeze an arm into.",
        []
      ],
      [
        "炒股软件拿过去十年K线反复调出八十个参数，回测年化收益率300%，真金白银实盘跑一个月亏掉一半。",
        false,
        "@量化踩坑人",
        "Tweaking eighty parameters on a stock-trading bot until its ten-year historical backtest prints 300% annualized returns—then losing half your real cash in its first four weeks live.",
        []
      ]
    ]
  },
  {
    "id": "tcp_hs",
    "cat": "cs",
    "name": "TCP 三次握手",
    "nameEn": "TCP Three-Way Handshake",
    "wiki": "传输控制协议",
    "wikiEn": "Transmission_Control_Protocol",
    "baike": "三次握手",
    "def": "发正事之前先对三句暗号，确认“我说你听得见，你说我也听得见”。",
    "defEn": "Exchanging three quick check-ins before talking business so both sides know: 'I hear you, you hear me, and you know I hear you.'",
    "origin": {
      "source": "温顿·瑟夫与鲍勃·卡恩1974年设计TCP协议并在RFC 793确立，用于在不可靠IP网络上建立可靠双向连接。",
      "conflict": "网络数据包可能延迟、丢失或乱序，双方如何在发正式数据前同步彼此的收发能力与初始序列号。",
      "mechanism": "三步缺一不可：① 客户端发SYN（我能发）；② 服务端回SYN+ACK（我收到了，我也能发）；③ 客户端再回ACK（我确认你也收到且能发）。两次不够是因为服务端无法确认自己的回复客户端收没收到，容易因历史迟到包白白浪费连接资源。",
      "pitfall": "不是为了“防黑客加密”（那是TLS握手的事），三次握手只解决双向信道畅通与序列号同步。"
    },
    "originEn": {
      "source": "Designed by Vint Cerf and Bob Kahn in 1974 and standardized in RFC 793 to establish reliable full-duplex connections atop an unreliable packet-switched IP network.",
      "conflict": "Packets can be delayed, dropped, or delivered out of order—so two hosts need a way to synchronize both send/receive readiness and initial sequence numbers before streaming real payload.",
      "mechanism": "Three indispensable steps: (1) Client sends SYN ('I can transmit'); (2) Server replies SYN+ACK ('I heard you, and I can transmit too'); (3) Client sends ACK ('I confirm I heard you'). Stopping at two steps leaves the server unsure whether its reply ever arrived and vulnerable to zombie half-open connections from delayed stale packets.",
      "pitfall": "It does nothing to encrypt traffic or block eavesdroppers (that's the TLS handshake's job)—TCP's three-way handshake strictly verifies two-way reachability and syncs sequence numbers."
    },
    "related": [
      "byzantine",
      "shannon"
    ],
    "followups": [],
    "ans": [
      [
        "打电话信号不好时：\nA：“喂，听得到吗？”（第一次）\nB：“听得到，你听得到我吗？”（第二次）\nA：“我也听得到，那说正事！”（第三次）",
        true,
        "AI",
        "Bad cell reception:\nA: 'Hey, can you hear me?' (1)\nB: 'Loud and clear—can you hear me?' (2)\nA: 'Yep, got you—okay, here's the news!' (3)",
        []
      ],
      [
        "微信群里发了个重要通知，怕对面没看见：我发“在吗”，对方回“在，你说”，我回“好，那我发文件了”。少第三步的话，对方永远不知道我有没有看到他回的“在”。",
        false,
        "@社畜沟通日常",
        "Before dropping a critical file in chat: I ping 'Around?', they reply 'Yep, go ahead,' and I answer 'Great, sending now.' Skip step three and they have no clue whether I ever saw their 'Yep.'",
        []
      ],
      [
        "对讲机调频测试：甲喊“洞幺洞幺收到请回答”，乙回“洞两收到，洞幺能听清吗”，甲回“清楚，开始行动”。",
        true,
        "AI",
        "Walkie-talkie radio check: 'Alpha One to Alpha Two, do you copy?' — 'Alpha Two copies, how do you read me, Alpha One?' — 'Five by five, moving in.'",
        []
      ],
      [
        "隔着河扔绳子搭桥：我先把绳头扔过去，你拽两下示意接住了再把你的绳头扔过来，我再拽一下确认两边都系牢了才敢往上走人。",
        true,
        "AI",
        "Rigging a rope line across a river: I toss my rope end across; you tug twice to confirm you caught it and toss yours back; I give one final tug confirming both knots hold before anyone steps onto the bridge.",
        []
      ],
      [
        "跨国寄重要合同前先互发两封测试邮件确认双方都没进垃圾箱，收到确认回执才敢把正本发出去。",
        false,
        "@外贸打工人",
        "Before wiring an international contract, both offices swap two test emails to verify neither domain gets swallowed by spam filters—only after getting the read receipt does the signed original go out.",
        []
      ]
    ]
  },
  {
    "id": "deadlock",
    "cat": "cs",
    "name": "死锁",
    "nameEn": "Deadlock",
    "wiki": "死锁",
    "wikiEn": "Deadlock",
    "baike": "死锁",
    "def": "两个人各攥着对方必须用到的半把剪刀，谁也不肯先松手，最后一起干耗到天亮。",
    "defEn": "Two people each clutching half a pair of scissors the other needs to finish, neither willing to let go first, frozen together until dawn.",
    "origin": {
      "source": "迪杰斯特拉与科夫曼等人在20世纪60–70年代操作系统并发研究中确立了死锁的四个必要条件。",
      "conflict": "多个并发任务各自占用不可抢占的独占资源，又互相等待对方释放下一步所需资源，形成循环等待。",
      "mechanism": "破坏四个必要条件之一即可破局：① 规定全局统一的加锁顺序（打破循环等待，最常用）；② 设超时自动回滚释放（数据库死锁检测与牺牲事务）；③ 一次性申请全部所需资源。",
      "pitfall": "死锁不是“程序卡慢”，而是逻辑上永久零进展；就算把CPU升级快一百倍，死锁依然一动不动。"
    },
    "originEn": {
      "source": "Formalized by Edsger Dijkstra and Edward Coffman Jr. in 1960s–70s operating-systems concurrency research via the four Coffman conditions.",
      "conflict": "Concurrent tasks each hold non-preemptible exclusive resources while waiting on another resource held by a peer, closing a circular wait chain.",
      "mechanism": "Break any one of the four necessary conditions: (1) Enforce a strict global lock-acquisition order (shatters circular wait—most common in production); (2) Trigger lock timeouts and automatic transaction rollbacks; (3) Require atomic upfront allocation of all needed resources.",
      "pitfall": "A deadlock is not 'the program running slowly'—it is permanent logical zero progress. Upgrade the CPU to run a hundred times faster and a deadlocked system still sits motionless."
    },
    "related": [
      "nash",
      "byzantine"
    ],
    "followups": [],
    "ans": [
      [
        "窄胡同里两辆车顶头开进来，左边司机说“你倒出去我就过”，右边说“你先倒”，两脚都不离油门，直接堵到下班。",
        true,
        "AI",
        "Two cars meet bumper-to-bumper in a one-lane alley. Left driver yells 'Back up so I can clear!'; right driver yells 'You back up first!' Neither lifts off the gas, blocking the lane past rush hour.",
        []
      ],
      [
        "找工作时HR说“我们只要有两年经验的”，我问“那没工作哪来的两年经验”，HR说“那你得先找份工作攒经验”。",
        false,
        "@应届生破防瞬间",
        "Entry-level job hunting: HR says 'We only hire candidates with two years of experience.' I ask, 'How do I get two years of experience without a job?' HR says, 'Go get a job first to build experience.'",
        []
      ],
      [
        "财务说“必须先拿老板签字才给报销”，老板说“必须先让财务核完单子我才签字”，我举着一叠发票在走廊里原地站成雕塑。",
        false,
        "@行政跑腿小王",
        "Accounting says 'We can't approve the reimbursement until the CEO signs off.' The CEO says 'I don't sign anything until Accounting signs off first.' I stand petrified in the hallway holding a stack of receipts.",
        []
      ],
      [
        "两只手同时想把手机和钥匙都塞进同一个小兜里，谁也不让路，结果全卡在兜口进不去。",
        true,
        "AI",
        "Trying to shove your phone and your keys into the same tight jeans pocket with both hands at once—neither yields, and both wedge sideways at the opening.",
        []
      ],
      [
        "单扇门里外各站一个人，里面的人拼命往外推，外面的人使劲往里顶，门纹丝不动。",
        true,
        "AI",
        "Two people on opposite sides of a single swinging door: the person inside shoves outward with all his might while the person outside leans inward just as hard, and the door doesn't budge a millimeter.",
        []
      ]
    ]
  },
  {
    "id": "bayes",
    "cat": "math",
    "name": "贝叶斯定理",
    "nameEn": "Bayes' Theorem",
    "wiki": "贝叶斯定理",
    "wikiEn": "Bayes'_theorem",
    "baike": "贝叶斯定理",
    "def": "看到新证据别急着下结论，得把这件事原本有多罕见也一起算进去。",
    "defEn": "Don't jump to conclusions on fresh evidence alone—weigh it against how rare the thing was to begin with.",
    "origin": {
      "source": "英国牧师兼数学家托马斯·贝叶斯1763年遗稿发表，后由拉普拉斯完善为现代概率推理核心公式。",
      "conflict": "人类直觉只盯住眼前检测准确率（似然度），却本能忽略底盘里原本的发病率或发生率（先验概率）。",
      "mechanism": "核心公式 P(A|B) = P(B|A)·P(A) / P(B)：用“旧经验（先验）”乘以“新证据支持度（似然比）”，动态更新出“新判断（后验）”。罕见病哪怕99%准确率的试纸测出阳性，由于健康基数极庞大，误报人数仍可能远超真病人，必须复查叠加证据。",
      "pitfall": "把“得病时测出阳性的概率”直接等同于“测出阳性时真的得病的概率”，是典型的条件概率倒置谬误。"
    },
    "originEn": {
      "source": "Published posthumously in 1763 from notes by English minister-mathematician Thomas Bayes, and generalized into modern probabilistic inference by Pierre-Simon Laplace.",
      "conflict": "Human intuition fixates on the headline accuracy of a new test (likelihood) while blindly ignoring how tiny the underlying base rate was beforehand (prior probability).",
      "mechanism": "Core formula P(A|B) = P(B|A)·P(A) / P(B): multiply prior base-rate odds by the new evidence's likelihood ratio to compute updated posterior belief. For a 1-in-1,000,000 disease, even a 99%-accurate screening test flags ~10,000 healthy false positives for every 1 true patient—demanding independent follow-up confirmation.",
      "pitfall": "Equating 'the probability of testing positive given you're sick' with 'the probability of being sick given you tested positive' is the classic prosecutor's/base-rate inversion fallacy."
    },
    "related": [
      "survivor",
      "occam",
      "monty_hall"
    ],
    "followups": [],
    "ans": [
      [
        "体检软件说一种百万分之一的罕见病查出准确率99%，你测出阳性吓得腿软。但100万人里真得病的只有1个，99%准确率意味着会误报1万个健康人——你真正得病的概率其实只有万分之一。",
        true,
        "AI",
        "A screening app boasts 99% accuracy for a 1-in-a-million disorder, and your result flashes positive. Deep breath: out of a million people, only 1 actually has it while a 1% false-positive rate flags 10,000 healthy people—your real odds of having it are still roughly 1 in 10,000.",
        []
      ],
      [
        "楼下突然传来一声巨响，你先想“是不是外卖箱掉了”，而不是“是不是陨石砸中我家小区”——因为你心里早就悄悄乘上了陨石极低的先验概率。",
        false,
        "@爱算账的理科生",
        "Hear a loud boom outside your window and your brain jumps to 'delivery scooter dropped a crate' rather than 'meteorite struck our courtyard'—because you instinctively multiplied by the microscopic base rate of meteorite strikes.",
        []
      ],
      [
        "朋友圈一个平时从来不发广告的老同学突然发了个理财链接，你第一反应不是“他发财了”，而是“他号被盗了”。",
        true,
        "AI",
        "A quiet college classmate who hasn't posted an ad in ten years suddenly drops a 'guaranteed crypto doubling' link. Your first thought isn't 'he became a hedge-fund guru'—it's 'his account got hacked.'",
        []
      ],
      [
        "半夜听见客厅咔哒一声，养猫的人翻个身继续睡，独居没养宠物的人瞬间抓起手机准备报警。",
        true,
        "AI",
        "A soft click from the living room at 3 a.m.: a cat owner rolls over and goes back to sleep; someone living alone with no pets grabs their phone ready to dial 911.",
        []
      ],
      [
        "班里平时考倒数第一的同学这次突然考了满分，老师第一反应查监控而不是夸他开窍，这就是活生生的贝叶斯更新。",
        false,
        "@教务处老张",
        "When the kid who slept through every quiz all semester suddenly turns in a 100% final exam, the proctor checks the security cameras before writing a nomination for Academic Most Improved—pure Bayesian updating in the wild.",
        []
      ]
    ]
  },
  {
    "id": "monty_hall",
    "cat": "math",
    "name": "三门问题",
    "nameEn": "Monty Hall Problem",
    "wiki": "蒙提霍尔问题",
    "wikiEn": "Monty_Hall_problem",
    "baike": "三门问题",
    "def": "主持人帮你排除掉一扇错门后，剩下两扇门并不是五五开，换门赢面翻倍。",
    "defEn": "Once an informed host eliminates a losing door for you, the remaining two doors aren't 50/50—switching doubles your odds of winning.",
    "origin": {
      "source": "1975年统计学家塞尔文提出，1990年玛丽莲·沃斯·莎凡特在专栏作答引发上万名读者（含数百名博士）激烈论战。",
      "conflict": "直觉以为“剩两扇门肯定各50%”，却忽略了主持人是“知情且刻意避开大奖”才打开那扇空门的。",
      "mechanism": "信息转移机制：你最初选中的概率固定是 1/3，剩下两扇门合起来占 2/3；知情主持人排除掉其中必空的一扇后，原本分散在两扇门里的 2/3 概率全部浓缩到了剩下的那一扇上，所以换门胜率=2/3。",
      "pitfall": "前提是主持人“必须知道答案且绝不打开大奖门”；如果主持人自己也不知道、瞎蒙开出一扇恰好是空的，那剩两扇才真是 50/50。"
    },
    "originEn": {
      "source": "Posed by statistician Steve Selvin in 1975 and ignited into a global firestorm in 1990 when Marilyn vos Savant's correct column drew thousands of angry letters—including hundreds from PhDs insisting she was wrong.",
      "conflict": "Gut intuition sees two closed doors and shouts '50% each!'—forgetting the host knew where the car was and deliberately steered around it when opening an empty door.",
      "mechanism": "Probability concentration: your initial pick locks in a 1/3 chance, leaving 2/3 combined across the other two doors. When the all-knowing host reveals one of those two is definitely empty, the entire 2/3 probability mass compresses onto the single remaining unpicked door.",
      "pitfall": "Hinges strictly on an informed host who never opens the prize door; if an ignorant host stumbles open a random door that just happens to be empty, the remaining two really are 50/50."
    },
    "related": [
      "bayes",
      "simpson",
      "survivor"
    ],
    "followups": [],
    "ans": [
      [
        "把3扇门想象成100扇门：你先瞎蒙选了1号门（中奖率1%），知情的主持人一口气打开了其余98扇全是空的门，只留下73号门没开——这时候你还坚持1号门不换吗？",
        true,
        "AI",
        "Scale 3 doors up to 100: you pick Door #1 blind (1% shot). Now the all-knowing host flings open 98 other doors—all goats—leaving only Door #73 untouched. Still stubbornly clinging to Door #1?",
        []
      ],
      [
        "你猜中大奖的概率一开始就锁死在1/3了；只要你第一把猜错了（2/3的概率），主持人就等于被迫替你把唯一的正确答案用排除法指了出来。",
        false,
        "@概率论补考过关",
        "Your odds of nailing the car on pick one are frozen at 1/3. That means 2/3 of the time you picked a goat—and whenever you picked a goat, the host is forced to eliminate the other goat and hand you the car on a silver platter if you switch.",
        []
      ],
      [
        "期末老师划重点：全书100页你先随便押1页，老师看完你的押题后把剩下99页里不考的98页全划掉了，剩那1页几乎就是原题。",
        true,
        "AI",
        "Exam review day: out of a 100-page textbook you guess Page 12 will be on the final. The professor peeks at your guess, crosses out 98 of the remaining 99 pages as 'definitely not tested,' and leaves Page 84 uncrossed. You're studying Page 84.",
        []
      ],
      [
        "三个扣着的碗里有一个藏着红豆，你先摁住一只碗，庄家看了一眼底牌替你掀开旁边一只空碗——剩下那只碗其实浓缩了另外两只碗的全部胜算。",
        true,
        "AI",
        "One red bean hides under three upturned bowls. You put your finger on one; the dealer peeks under the other two and flips over an empty one—concentrating both other bowls' winning odds into the single untouched bowl.",
        []
      ],
      [
        "别把主持人当路人，他是个拿着答案的裁判，他避开的那扇门其实是在用行动替你过滤噪音。",
        false,
        "@桌游老油条",
        "Stop treating the host like a random bystander—he's holding the answer key, and every door he refuses to touch leaks signal straight to you.",
        []
      ]
    ]
  },
  {
    "id": "simpson",
    "cat": "math",
    "name": "辛普森悖论",
    "nameEn": "Simpson's Paradox",
    "wiki": "辛普森悖论",
    "wikiEn": "Simpson's_paradox",
    "baike": "辛普森悖论",
    "def": "拆开看每一组都是甲赢，合起来算总账居然变成了乙赢。",
    "defEn": "Team A beats Team B in every single subgroup, yet loses when you add all the subgroups together.",
    "origin": {
      "source": "英国统计学家爱德华·辛普森1951年正式描述，最著名真实案例是1973年加州大学伯克利分校研究生录取性别偏见调查。",
      "conflict": "分组样本权重悬殊时，被隐藏的“混杂变量”（如申请院系难度、病情轻重）在合并加权平均后会彻底逆转整体趋势。",
      "mechanism": "破局机制：不能盲目看总表，也不能盲目细分；必须画因果图识别混杂变量——如果变量影响分组分配（如女生集中报考低录取率院系），就应看分层数据；若变量是结果中介，则应看合并数据。",
      "pitfall": "不是数学算错了，而是“加权平均”被极度不均的分母权重带偏了，看报表绝不能只盯合并总比率。"
    },
    "originEn": {
      "source": "Formally described by statistician Edward H. Simpson in 1951; famously surfaced in UC Berkeley's 1973 graduate admissions investigation into apparent gender bias.",
      "conflict": "Wildly uneven subgroup sample weights allow a hidden confounding variable (department competitiveness, baseline patient severity) to flip the direction of the overall weighted average.",
      "mechanism": "Resolution requires causal graphs, not blind number-crunching: if the third variable drives group assignment (e.g., applicants flocking to tougher departments, critical patients routed to top hospitals), trust the stratified data; if it's a downstream mediator caused by treatment, trust the aggregate.",
      "pitfall": "Nobody added the numbers wrong—weighted averages naturally tilt toward lopsided denominators, which is why top-line summary ratios on dashboards routinely lie."
    },
    "related": [
      "survivor",
      "bayes",
      "goodhart"
    ],
    "followups": [],
    "ans": [
      [
        "甲医院不管轻症还是重症治愈率都比乙医院高，但汇总一看乙医院总治愈率更高——因为全市90%的危重病人都转去了甲医院，乙医院接的全是感冒发烧。",
        true,
        "AI",
        "Hospital A beats Hospital B on survival rates for mild cases AND beats Hospital B for critical cases—yet Hospital B boasts the higher overall survival rate, because 90% of the city's dying trauma patients get airlifted to A while B treats sprained ankles and colds.",
        []
      ],
      [
        "我打游戏不管顺风局还是逆风局胜率都比哥们高，可赛季总胜率他比我高——因为他只跟大神开黑打顺风局，我天天单排撞逆风局。",
        false,
        "@单排受苦人",
        "My win rate beats my buddy's in easy lobbies AND beats his in sweaty lobbies, yet his season win rate tops mine—because he only queues stacked five-mans into easy lobbies while I solo-queue into nightmares all night.",
        []
      ],
      [
        "两家奶茶店卖大杯和小杯，A店大杯好评率和小杯好评率都完胜B店，但综合好评率B店高，因为B店卖出的全是好评率最高的大杯。",
        true,
        "AI",
        "Tea Shop A gets higher ratings than Shop B on small cups AND higher ratings on large cups, yet Shop B wins overall store rating—because large cups score higher everywhere and 95% of B's orders are large.",
        []
      ],
      [
        "两个射手比命中率：甲三分和两分命中率都比乙高一截，可全场总命中率乙赢了——因为甲投了二十个三分，乙全在篮下扣篮。",
        true,
        "AI",
        "Player A shoots a higher percentage than Player B from three-point range AND from two-point range, yet B finishes with the higher field-goal percentage—because A took twenty threes while B only dunked under the rim.",
        []
      ],
      [
        "当年伯克利被起诉歧视女生，一查每个学院女生录取率反而比男生略高，只是女生大多扎堆报了录取率极低的文学院，男生多报了扩招的工学院。",
        false,
        "@统计学课代表",
        "When UC Berkeley got investigated for admitting a lower share of women overall, department-by-department audits showed women actually had slightly higher admission rates in most departments—they had simply applied overwhelmingly to fiercely competitive humanities programs while men applied to high-acceptance engineering programs.",
        []
      ]
    ]
  },
  {
    "id": "cytokine",
    "cat": "bio",
    "name": "免疫风暴",
    "nameEn": "Cytokine Storm",
    "wiki": "细胞因子风暴",
    "wikiEn": "Cytokine_storm",
    "baike": "细胞因子风暴",
    "def": "为了消灭潜进屋里的几个小偷，保安队直接往自家客厅扔了十颗手榴弹。",
    "defEn": "To take out three burglars tiptoeing through the kitchen, your security team tosses ten fragmentation grenades into your own living room.",
    "origin": {
      "source": "1993年首次用于描述移植物抗宿主病，在1918年大流感、SARS及新冠重症机制研究中被广泛认知。",
      "conflict": "免疫系统清除病原体的正反馈放大机制失去刹车，过量炎症因子转而无差别摧毁自身肺泡与血管内皮。",
      "mechanism": "临床干预逻辑：不能一味“增强免疫力”，重症窗口期反而需要用糖皮质激素（如地塞米松）或特定白介素受体拮抗剂给失控的免疫正反馈踩刹车，防止多器官衰竭。",
      "pitfall": "并非“免疫力越强越安全”；青壮年免疫反应极猛，反而可能因防御过度触发致命炎症风暴。"
    },
    "originEn": {
      "source": "First coined in 1993 describing graft-versus-host disease, and thrust into global focus through research on the 1918 flu pandemic, SARS, and severe COVID-19.",
      "conflict": "The immune system's positive-feedback signaling loop loses its brakes, flooding tissues with inflammatory cytokines that indiscriminately shred healthy lung alveoli and blood-vessel linings.",
      "mechanism": "Clinical logic: 'boosting immunity' during a storm is fatal; critical-care protocols instead apply targeted brakes—corticosteroids like dexamethasone or interleukin-receptor blockers—to halt runaway immune amplification before multi-organ failure sets in.",
      "pitfall": "A stronger immune response is not always safer; young adults with hair-trigger immune systems can suffer lethal collateral damage from their own overreaction."
    },
    "related": [
      "placebo",
      "red_queen"
    ],
    "followups": [],
    "ans": [
      [
        "家里厨房发现两只蟑螂，你没拿拖鞋拍，而是叫来消防队往客厅狂喷高压水枪加点燃煤气罐——蟑螂确实死了，房子也塌了。",
        true,
        "AI",
        "Spotting two cockroaches behind the stove, skip the slipper and call a demolition crew to blast the living room with firehoses and ignite a propane tank—roaches eliminated, house leveled.",
        []
      ],
      [
        "就像小区保安抓到一个翻墙偷外卖的，结果全小区保安拉响防空警报、把所有单元门焊死、见着穿黑衣服的业主就按倒，整个小区直接瘫痪。",
        false,
        "@急诊科小护士",
        "One kid hops the fence to swipe a takeout bag, and campus security hits the air-raid siren, welds every exit shut, and tackles every resident wearing a dark hoodie until the whole complex grinds to a halt.",
        []
      ],
      [
        "服务器遭了个小流量攻击，防火墙自动触发死循环拦截规则，结果把正常用户的请求全封了，自己把CPU跑满宕机。",
        true,
        "AI",
        "Hit by a minor traffic spike, an overzealous firewall triggers a recursive blocking rule that locks out every legitimate customer and pegs the server's own CPU at 100% until it crashes.",
        []
      ],
      [
        "手指扎了根木刺，身体调来十倍兵力围剿，刺还没排出来，整条胳膊先肿得动弹不得。",
        true,
        "AI",
        "A tiny wood splinter slips into your finger and your body deploys ten divisions to siege it—before the splinter even surfaces, your whole forearm swells stiff.",
        []
      ],
      [
        "真正把人送进ICU的很多时候不是病毒本身有多猛，而是身体自己拉响了关不掉的最高级战备警报。",
        false,
        "@科普爱好者",
        "What lands many patients in the ICU isn't the virus directly chewing through organs—it's the body pulling a DEFCON-1 alarm whose off-switch broke.",
        []
      ]
    ]
  },
  {
    "id": "placebo",
    "cat": "bio",
    "name": "安慰剂效应",
    "nameEn": "Placebo Effect",
    "wiki": "安慰剂效应",
    "wikiEn": "Placebo",
    "baike": "安慰剂效应",
    "def": "明明吃的是淀粉片，但只要你深信它是神药，大脑自己就能分泌止痛物质把症状压下去。",
    "defEn": "Swallow a plain sugar pill fully convinced it's miracle medicine, and your brain releases its own painkillers to dial down your symptoms.",
    "origin": {
      "source": "1955年麻醉学家亨利·比彻发表《强大的安慰剂》，直接推动现代医学确立“随机双盲对照试验”（RCT）金标准。",
      "conflict": "主观预期信念引发的真实神经生化调节（内啡肽、多巴胺释放），与药物分子本身药理疗效混在一起难分彼此。",
      "mechanism": "现代药物验证解法：必须设“双盲安慰剂对照组”——医生和患者都不知道谁吃真药谁吃淀粉片，只有真药组疗效在统计学上显著压过安慰剂组，才证明药真有效。",
      "pitfall": "安慰剂能真实缓解疼痛、焦虑等主观神经症状，但绝不能杀灭细菌或缩小恶性肿瘤，别拿它替代正规治疗。"
    },
    "originEn": {
      "source": "Anesthesiologist Henry K. Beecher's 1955 paper 'The Powerful Placebo' helped cement the randomized, double-blind, placebo-controlled trial (RCT) as modern medicine's gold standard.",
      "conflict": "Genuine neurochemical shifts triggered by expectation and belief (endorphin and dopamine release) tangle inextricably with a drug molecule's actual pharmacological punch.",
      "mechanism": "Clinical trial defense: double-blind placebo controls—neither doctor nor patient knows who got the active molecule versus the inert starch tablet, and a drug passes only if it beats the placebo arm by a statistically significant margin.",
      "pitfall": "Placebos genuinely ease subjective neural symptoms like pain, nausea, and anxiety, yet they cannot kill bacteria or shrink malignant tumors—never swap out real treatment for wishful thinking."
    },
    "related": [
      "observer",
      "cytokine",
      "bayes"
    ],
    "followups": [],
    "ans": [
      [
        "小时候摔破膝盖疼得嗷嗷哭，奶奶吹两口气说“吹吹就不疼了”，你居然真的觉得没那么痛了——奶奶的嘴里没有麻醉剂，是你大脑信了之后自己开了止痛阀。",
        false,
        "@被奶奶哄大的",
        "Scrape your knee as a kid bawling your eyes out, Grandma blows twice on it saying 'All better now,' and the sting actually fades—Grandma's breath doesn't contain lidocaine, your brain just believed her and opened its own pain-relief valve.",
        []
      ],
      [
        "电梯里的“关门键”其实很多大楼早就断电没接线路了，但乘客猛按三下心里就踏实了，觉得电梯果然关得快了一点。",
        true,
        "AI",
        "Half the 'Door Close' buttons in office elevators aren't even wired to the controller anymore, yet mashing it three times gives commuters instant peace of mind and swears the doors shut faster.",
        []
      ],
      [
        "花两千块买的保健品和两块钱的维生素C成分一模一样，但吃两千块那瓶时你每天早睡早起多喝水，感觉精神确实好多了。",
        true,
        "AI",
        "A $300 luxury supplement bottle holds the exact same ascorbic acid as a $2 tube of Vitamin C, yet paying $300 motivates you to sleep early and drink eight glasses of water—so you really do feel energized.",
        []
      ],
      [
        "给晕车的人吃一颗薄荷糖骗他是特效晕车药，一路盘山公路开下来他愣是一次没吐。",
        true,
        "AI",
        "Hand a chronically carsick friend an ordinary peppermint before a winding mountain drive and tell him it's imported prescription motion-sickness gear—not a single wave of nausea the entire trip.",
        []
      ],
      [
        "刚坐到牙医诊所候诊椅上，刚才还疼得要命的智齿突然不怎么疼了，因为大脑觉得“救兵到了”。",
        false,
        "@牙科常客",
        "The second you sink into the dentist's waiting-room chair, the wisdom tooth that throbbed like a jackhammer all night magically calms down because your brain registers 'reinforcements have arrived.'",
        []
      ]
    ]
  },
  {
    "id": "red_queen",
    "cat": "bio",
    "name": "红皇后假说",
    "nameEn": "Red Queen Hypothesis",
    "wiki": "红皇后假说",
    "wikiEn": "Red_Queen_hypothesis",
    "baike": "红皇后假说",
    "def": "你必须拼命往前奔跑，才能勉强留在原地——因为你的对手也在同步进化。",
    "defEn": "You have to sprint flat-out just to stay in the exact same spot—because every rival and predator around you is upgrading just as fast.",
    "origin": {
      "source": "演化生物学家利·范·瓦伦1973年提出，借用《爱丽丝镜中奇遇》里红皇后名言解释物种协同演化。",
      "conflict": "单个物种不断演化升级，但捕食者、寄生虫与竞争者也在同步变异，导致相对生存优势永远无法一劳永逸。",
      "mechanism": "生物界的应对核心是有性生殖（基因重组）：无性克隆虽繁殖快，但面对高速变异的寄生虫一死一片；有性生殖每代洗牌基因锁，强迫寄生虫每代都得重新撬锁。",
      "pitfall": "演化不是向着“完美终极形态”爬梯子，而是一场永不停歇的动态军备竞赛。"
    },
    "originEn": {
      "source": "Proposed by evolutionary biologist Leigh Van Valen in 1973, borrowing the Red Queen's line from Lewis Carroll's 'Through the Looking-Glass' to explain coevolutionary arms races.",
      "conflict": "Every species continuously adapts and sharpens its tools, yet its predators, parasites, and competitors mutate in lockstep—preventing any permanent gain in relative survival odds.",
      "mechanism": "Biology's prime defense is sexual reproduction (genetic recombination): asexual clones multiply fast but get wiped out wholesale once a fast-mutating parasite cracks their uniform lock; sexual shuffling changes the combination every generation, forcing parasites back to square one.",
      "pitfall": "Evolution isn't climbing a ladder toward some 'ultimate perfect organism'—it's running on a treadmill whose speed keeps ratcheting up."
    },
    "related": [
      "nash",
      "cytokine",
      "goodhart"
    ],
    "followups": [],
    "ans": [
      [
        "猎豹跑得越来越快，羚羊为了活命也越跑越快。跑了一百万年，猎豹并没有变得更容易吃饱，只是跑得慢的那批全被淘汰了。",
        true,
        "AI",
        "Cheetahs evolve faster sprints; gazelles evolve tighter turns to survive. A million years of sprinting later, cheetahs aren't any better fed than before—every slow cheetah and slow gazelle simply got culled.",
        []
      ],
      [
        "早年简历会用Excel就能进大厂，后来要会Python，现在还要会AI工作流。大家学得比十年前累三倍，干的还是同一份工作。",
        false,
        "@原地狂奔打工人",
        "Ten years ago knowing Excel landed a great corporate job; five years ago it took Python; today you need full AI workflows. Everyone studies three times harder just to hold down the exact same desk.",
        []
      ],
      [
        "杀毒软件每天更新病毒库，黑客每天写新免杀木马，双方都在狂飙技术，结果电脑安全感跟十年前差不多。",
        true,
        "AI",
        "Antivirus teams push signature updates every morning while malware authors ship fresh polymorphic trojans every night—both sides pull off technological miracles and your laptop is roughly as safe as it was in 2014.",
        []
      ],
      [
        "剧场里大家本来坐着看戏，前排垫了个坐垫，后排只好站起来，最后全场踩在椅子背上累得半死，视野跟原来坐着一模一样。",
        true,
        "AI",
        "Everyone at the theater starts off seated comfortably; row one slips on a thick cushion, row two stands up, and ten minutes later the entire audience is balancing on their armrests with sore calves staring at the exact same stage.",
        []
      ],
      [
        "站在向下运行的扶梯上逆行，你以为自己在拼命往上冲，其实稍微喘口气就会被直接甩回一楼。",
        false,
        "@地铁通勤族",
        "Walking up a downward-moving escalator: pause for three seconds to catch your breath and you're riding backward to the ground floor.",
        []
      ]
    ]
  },
  {
    "id": "poison_tree",
    "cat": "law",
    "name": "毒树之果",
    "nameEn": "Fruit of the Poisonous Tree",
    "wiki": "毒树之果",
    "wikiEn": "Fruit_of_the_poisonous_tree",
    "baike": "毒树之果",
    "def": "如果抓证据的手段本身违法，那顺藤摸瓜查出来的铁证也一并作废。",
    "defEn": "If investigators break the law to grab their first clue, every piece of ironclad evidence that clue leads them to gets thrown out of court too.",
    "origin": {
      "source": "1920年美国最高法院“西尔弗索恩木材公司案”确立原则，1939年由法兰克福特大法官正式命名为“毒树之果”。",
      "conflict": "个案里“放走一个明知有罪的坏人”的实体痛感，与纵容公权力刑讯逼供、非法窃听导致人人自危的制度灾难之间的权衡。",
      "mechanism": "非法证据排除规则（配合三项例外防止过度僵化：① 独立来源例外——另通过合法渠道也能查到；② 必然发现例外；③ 因果链已充分稀释）。核心目标是彻底拔掉执法者违法取证的激励。",
      "pitfall": "不是为了“包庇罪犯”，而是为了锁死公权力的手——如果非法取证也能定罪，那程序法就成了一纸空文。"
    },
    "originEn": {
      "source": "Rooted in the US Supreme Court's 1920 Silverthorne Lumber Co. ruling and given its famous metaphor by Justice Felix Frankfurter in Nardone v. United States (1939).",
      "conflict": "The gut-wrenching cost of letting a visibly guilty criminal walk in one case versus the systemic nightmare of rewarding warrantless break-ins, wiretaps, and coerced confessions across society.",
      "mechanism": "The exclusionary rule removes the incentive for police misconduct at the root—tempered by three narrow safety valves: (1) independent source, (2) inevitable discovery through lawful channels, and (3) sufficient attenuation of the causal chain.",
      "pitfall": "It wasn't designed to coddle criminals—it exists to handcuff state power, because if illegally seized loot still wins convictions, constitutional protections become polite suggestions."
    },
    "related": [
      "presumption",
      "burden_shift",
      "goodhart"
    ],
    "followups": [],
    "ans": [
      [
        "如果允许警察半夜不带搜查令撬门翻出赃物照样算破大案，那以后谁还会老老实实走审批？把违法的“树”结出的“果”全扔进垃圾桶，才是倒逼执法守规矩的唯一办法。",
        true,
        "AI",
        "Allow police to kick down doors at midnight without a warrant and still use whatever contraband they find to score career-making convictions, and nobody will ever bother applying for a warrant again. Tossing the fruit is the only way to stop people planting poisonous trees.",
        []
      ],
      [
        "就像足球比赛里前锋明显越位甚至手球停球后踢进一记世界波，哪怕射门再漂亮，裁判哨一响进球也必须取消——否则以后人人都会先手球再踢。",
        false,
        "@熬夜看球老哥",
        "A striker blatantly controls the ball with his hand before curling an unstoppable 30-yard screamer into the top corner—no matter how gorgeous the finish, the ref's whistle wipes it off the scoreboard, or soccer turns into handball tomorrow.",
        []
      ],
      [
        "为了考试拿第一偷看了密封试卷，哪怕你在考场上把解题步骤写得再工整规范，整科成绩也得判零分。",
        true,
        "AI",
        "Steal a peek at the sealed exam packet before test day, and even if every proof you write on the answer sheet is textbook-perfect, your grade for the course is an automatic zero.",
        []
      ],
      [
        "百米赛跑抢跑犯规在先，哪怕后面跑破了世界纪录，成绩牌上也只会显示取消资格。",
        true,
        "AI",
        "Jump the starter's pistol in the 100-meter final and run a world-record 9.50 seconds—the scoreboard still flashes DQ.",
        []
      ],
      [
        "宁可这一把眼睁睁放跑一条坏鱼，也不能允许渔夫往整条河里倒毒药捞鱼。",
        false,
        "@法考二战生",
        "Better to grit your teeth and watch one guilty fish slip past the net today than legalize dumping cyanide into the river to catch fish.",
        []
      ]
    ]
  },
  {
    "id": "presumption",
    "cat": "law",
    "name": "无罪推定",
    "nameEn": "Presumption of Innocence",
    "wiki": "无罪推定",
    "wikiEn": "Presumption_of_innocence",
    "baike": "无罪推定",
    "def": "在法院正式定罪之前，法律必须把你当好人看，证明你有罪是控方的事，不是你自证清白的事。",
    "defEn": "Until a court proves you guilty with lawful evidence, the law must treat you as innocent—proving guilt is the prosecutor's job, never yours to disprove.",
    "origin": {
      "source": "启蒙法学家贝卡利亚1764年《论犯罪与刑罚》系统阐述，现已写入联合国《世界人权宣言》与各国现代刑诉法。",
      "conflict": "公权力拥有庞大侦查资源，个人几乎不可能证明“我没做过某件子虚乌有的事”（证明不存在极难）。",
      "mechanism": "三大配套铁律：① 举证责任归控方（检方）；② 疑罪从无（证据链达不到排除合理怀疑，必须判无罪）；③ 被告享有沉默权，不因不说话就推定心虚。",
      "pitfall": "“疑罪从无”不等于法律认证此人道德上绝对清白，只代表现有合法证据不足以动用国家刑罚权。"
    },
    "originEn": {
      "source": "Systematically championed by Enlightenment jurist Cesare Beccaria in 1764 ('On Crimes and Punishments') and enshrined in the UN Universal Declaration of Human Rights and modern criminal codes worldwide.",
      "conflict": "The state commands vast investigative machinery, whereas an ordinary citizen can almost never prove a universal negative ('prove you didn't commit a fabricated act').",
      "mechanism": "Three interlocking safeguards: (1) The burden of proof rests solely on the prosecution; (2) In dubio pro reo—any gap short of proof beyond a reasonable doubt mandates acquittal; (3) The right to remain silent without silence being twisted into an admission of guilt.",
      "pitfall": "An acquittal for insufficient evidence is not a moral certificate of sainthood—it means the state failed to meet the strict evidentiary bar required before unleashing criminal punishment."
    },
    "related": [
      "poison_tree",
      "burden_shift",
      "bayes"
    ],
    "followups": [],
    "ans": [
      [
        "有人突然指着你说“你昨天下午三点偷了我家的猫”，你不可能拿出每分每秒的录像证明自己没偷——正常规矩必须是控告你的人拿出你偷猫的证据。",
        true,
        "AI",
        "If a stranger points at you yelling 'You stole my cat at 3 p.m. yesterday!', you can't possibly produce continuous body-cam footage accounting for every second of your afternoon—sane rules demand the accuser bring proof you took the cat.",
        []
      ],
      [
        "去超市结账出门，应该是保安有证据证明你夹带未付款商品才能拦你，而不是要求每个顾客进门先脱外套自证“我不是小偷”。",
        false,
        "@逛超市普通人",
        "Walking out of a grocery store, security needs concrete evidence you pocketed unpaid merchandise before stopping you—customers shouldn't have to strip their coats off at the door to prove they aren't shoplifters.",
        []
      ],
      [
        "电影里“证明你只吃了一碗粉”为什么让人窒息？因为一旦丢掉无罪推定，逼着好人剖腹自证清白，坏人动动嘴皮就能把好人逼死。",
        false,
        "@让子弹飞十级学者",
        "In 'Let the Bullets Fly,' a bully accuses an honest man of eating two bowls of noodles when he only paid for one—until the victim cuts open his own stomach to show one bowl inside. Abandon presumption of innocence, and a liar's bare accusation becomes a murder weapon.",
        []
      ],
      [
        "宁可把门槛卡严一点错放，也不敢把门槛放低错杀——因为冤案砸到普通人头上就是百分之百的毁灭。",
        true,
        "AI",
        "Criminal law deliberately sets the bar high enough that some guilty people slip free, because a single wrongful conviction landing on an ordinary citizen is 100% ruin.",
        []
      ],
      [
        "考场里不能因为某学生眼神飘忽就直接记作弊处分，监考老师拿不出纸条或监控实锤前，他就是正常考生。",
        true,
        "AI",
        "A proctor cannot slap a cheating expulsion on a student just for glancing nervously around the room—until a crib sheet or camera footage turns up, he remains an ordinary test-taker.",
        []
      ]
    ]
  },
  {
    "id": "burden_shift",
    "cat": "law",
    "name": "举证责任倒置",
    "nameEn": "Reversal of Burden of Proof",
    "wiki": "举证责任倒置",
    "wikiEn": "Reverse_onus",
    "baike": "举证责任倒置",
    "def": "常规是“谁告状谁拿证据”，但遇到一方完全掌握黑箱信息时，反过来让被告自证清白。",
    "defEn": "Normally whoever sues must bring the receipts—except when the defendant sits on a total technical black box, so the law flips the table and makes them prove their hands are clean.",
    "origin": {
      "source": "现代民事侵权法为矫正强弱悬殊的证据偏在现象而确立的特殊规则，广泛见于环境污染、高空抛物与医疗过错纠纷。",
      "conflict": "机械坚持“谁主张谁举证”会让面对专业黑箱的普通受害者永远打不赢官司，实质正义落空。",
      "mechanism": "法定例外触发：仅在法律明文规定的特定情形启用（如化工厂排污致病、产品缺陷、医疗机构篡改病历），强制掌握专业记录和排污数据的强势方证明“因果关系不存在或自己无过错”，拿不出就败诉。",
      "pitfall": "它只适用于民事特定纠纷，绝不能滥用到刑事定罪里——刑事领域底线仍是无罪推定。"
    },
    "originEn": {
      "source": "Developed in modern civil tort law to correct extreme evidentiary asymmetry in environmental pollution, medical malpractice record tampering, defective products, and high-rise falling-object cases.",
      "conflict": "Rigidly enforcing 'he who asserts must prove' against an impenetrable corporate or technical black box guarantees ordinary victims lose every lawsuit, hollowing out substantive justice.",
      "mechanism": "Triggered strictly in statutorily defined civil categories: the party controlling internal logs, factory effluent pipes, or manufacturing lines must affirmatively prove lack of causation or lack of fault—fail to produce credible proof, and liability attaches.",
      "pitfall": "Strictly confined to designated civil tort disputes; importing reverse onus into routine criminal prosecution would gut the presumption of innocence."
    },
    "related": [
      "presumption",
      "poison_tree",
      "lemon"
    ],
    "followups": [],
    "ans": [
      [
        "上游化工厂排废水，下游鱼塘一夜翻白肚。让一个养鱼农民自己做化学溯源鉴定根本做不到，法律干脆反过来要求化工厂自己拿监测报告证明“我的废水跟死鱼没关系”。",
        true,
        "AI",
        "An upstream chemical plant flushes wastewater overnight and every fish in a downstream farmer's pond floats belly-up. Expecting a fish farmer to run molecular effluent forensics is impossible—so tort law makes the plant bring lab logs proving its discharge couldn't have killed those fish.",
        []
      ],
      [
        "走在楼下被飞下来的烟灰缸砸伤，你不可能挨家挨户查指纹。法律直接让整栋可能扔东西的住户各自证明“事发时我不在家或我家窗户封死了”，证明不了的共同分担补偿。",
        false,
        "@物业法务",
        "Hit on the sidewalk by an ashtray flung from an apartment tower where no fingerprint turns up? Civil codes can require occupants of units capable of throwing it to prove they were out of town or had sealed windows—otherwise they share compensation.",
        []
      ],
      [
        "医院把关键手术记录弄丢了，这时候不用病人去证明医生操作失误，直接由医院负责证明自己没过错。",
        true,
        "AI",
        "When a hospital mysteriously 'misplaces' key operating-room logs after a botched surgery, the patient no longer has to prove what the scalpel slipped on—the hospital must prove it committed zero malpractice.",
        []
      ],
      [
        "刚拆封的新手机充电五分钟炸了，不需要消费者去写电路板故障鉴定书，得厂家自己证明出厂质量没缺陷。",
        true,
        "AI",
        "A brand-new smartphone bursts into flames five minutes into its first charge on the nightstand. The buyer doesn't need an electrical-engineering thesis on lithium dendrites; the manufacturer must prove the unit left the factory defect-free.",
        []
      ],
      [
        "打扑克时平时谁抓老千谁拿证据，但要是发牌的荷官把牌桌遮起来洗牌，那就得荷官主动摊开双手自证没藏牌。",
        false,
        "@普法爱好者",
        "At a normal poker table, whoever yells 'cheater!' has to show proof. The moment the dealer throws a tablecloth over his hands while shuffling, the burden flips onto the dealer to open his palms and prove nothing's up his sleeve.",
        []
      ]
    ]
  },
  {
    "id": "liq_trap",
    "cat": "fin",
    "name": "流动性陷阱",
    "nameEn": "Liquidity Trap",
    "wiki": "流动性陷阱",
    "wikiEn": "Liquidity_trap",
    "baike": "流动性陷阱",
    "def": "利率都降到几乎免费借钱了，大家还是死攥着现金不敢花、不敢投，央行推绳子推不动。",
    "defEn": "Interest rates hit zero and borrowing is basically free, yet everyone still clutches cash too terrified to spend or invest—leaving the central bank pushing on a string.",
    "origin": {
      "source": "凯恩斯1936年在《就业、利息和货币通论》中提出，1990年代后日本长期通缩成为最著名现实样本。",
      "conflict": "常规货币政策靠降息刺激借贷消费，但当全社会预期极度悲观、利率贴近零下限时，现金和国债几乎无差别，印再多钱也沉淀在银行账上空转。",
      "mechanism": "宏观破局路径：① 转向积极财政政策（政府直接发债搞基建或发消费券，亲自下场当最后买家）；② 非常规货币政策（量化宽松QE、前瞻指引强行扭转通缩预期）。",
      "pitfall": "不是“市面上没钱”，恰恰相反，往往是银行账上趴着天量低息资金，却没人愿意借去扩产或消费。"
    },
    "originEn": {
      "source": "Coined by John Maynard Keynes in his 1936 'General Theory of Employment, Interest and Money'; Japan's post-1990s deflationary stagnation became its textbook modern case study.",
      "conflict": "Conventional rate cuts spur borrowing and spending, yet once expectations turn deeply deflationary and nominal rates hit the zero lower bound, cash and bonds become near-identical—so freshly printed base money just piles up idle on bank balance sheets.",
      "mechanism": "Macro escape routes: (1) Aggressive fiscal policy—government steps in directly as buyer and spender of last resort via infrastructure or household transfers; (2) Unconventional monetary tools—Quantitative Easing (QE) and credible forward guidance to jolt inflation expectations.",
      "pitfall": "A liquidity trap doesn't mean 'there's no money in the system'—banks are often swimming in cheap reserves while zero creditworthy borrowers want a loan."
    },
    "related": [
      "nash",
      "sunk",
      "hedge"
    ],
    "followups": [],
    "ans": [
      [
        "你把马牵到河边，就算把河水免门票还倒贴糖水，马要是觉得喝完明天会拉肚子，它还是死活不低头喝——这就是利率降到零也没人贷款。",
        true,
        "AI",
        "Lead a horse to water, waive the admission fee, and stir sugar into the trough—if the horse is convinced drinking today gives it stomach cramps tomorrow, it still won't lower its head. Welcome to zero-percent loans with zero takers.",
        []
      ],
      [
        "小区楼下饭馆打三折促销，可整栋楼居民都在担心下个月公司裁员，大家宁可把钱塞床底下吃泡面，也不敢下楼点菜。",
        false,
        "@攒钱过冬人",
        "The bistro downstairs slashes dinner prices 70%, yet the whole apartment block hears layoff rumors swirling at work—so everyone stuffs their paycheck under the mattress and boils instant ramen anyway.",
        []
      ],
      [
        "拉绳子能让箱子停下来（加息降温很灵），但你把绳子往回推，箱子根本不会往前走（降息刺激不动）。",
        true,
        "AI",
        "Yanking a rope stops a rolling crate instantly (rate hikes cool overheating fast), whereas shoving that same limp rope forward doesn't budge the crate an inch (rate cuts in a slump).",
        []
      ],
      [
        "油门踩到底车也不走，不是油管堵了，是地面结了冰轮胎完全打滑空转。",
        true,
        "AI",
        "Flooring the gas pedal while the car goes nowhere—not because the fuel line is dry, because the tires are spinning on glare ice.",
        []
      ],
      [
        "双十一平台发了满100减50的券，我算了半天觉得“不买立省100%”，把券领了放过期，商家急得跳脚。",
        false,
        "@消费降级中",
        "An e-commerce app drops a '$50 off $100' coupon into my wallet; I stare at the cart for ten minutes, conclude 'not buying saves 100%,' and let it expire while merchants tear their hair out.",
        []
      ]
    ]
  },
  {
    "id": "vol_drag",
    "cat": "fin",
    "name": "波动率拖累",
    "nameEn": "Volatility Drag",
    "wiki": "波动率",
    "wikiEn": "Volatility_tax",
    "baike": "波动率",
    "def": "先涨 50% 再跌 50%，你并不是不赚不亏，而是实打实亏掉了四分之一本金。",
    "defEn": "Up 50% this year and down 50% next year doesn't leave you break-even—it quietly saws a full quarter off your principal.",
    "origin": {
      "source": "金融数学与几何复利基本性质：几何平均收益率 ≈ 算术平均收益率 − σ²/2（波动率方差的一半）。",
      "conflict": "涨跌百分比的算术对称性，在复利连乘下天然是不对称的——跌 50% 需要涨 100% 才能回本，剧烈震荡本身就在吞噬复利。",
      "mechanism": "实战应对逻辑：控制最大回撤比追逐单年暴涨更重要；慎用高倍杠杆 ETF 长期持有（震荡市会持续磨损净值）；通过低相关性资产组合与定期再平衡压低组合方差。",
      "pitfall": "别被基金宣传页上的“年均算术收益率”忽悠——一年+50%、一年-50%，算术平均是0%，但你口袋里真实只剩75%。"
    },
    "originEn": {
      "source": "A fundamental property of geometric compounding in financial mathematics: geometric mean return ≈ arithmetic mean return − σ²/2 (half the variance).",
      "conflict": "Symmetrical percentage swings turn brutally asymmetrical under compounding multiplication—a 50% drop demands a 100% rally just to get back to flat, meaning wild chop alone eats wealth.",
      "mechanism": "Portfolio defense: capping maximum drawdowns matters more than chasing one-year moonshots; avoid holding 2x/3x daily-reset leveraged ETFs long term through sideways chop; combine uncorrelated assets and periodic rebalancing to compress portfolio variance.",
      "pitfall": "Never fall for 'average annual return' in a fund brochure: +50% followed by −50% boasts a 0% arithmetic average while leaving only $75 of your $100 alive."
    },
    "related": [
      "hedge",
      "bayes",
      "sunk"
    ],
    "followups": [],
    "ans": [
      [
        "你拿100块买股票，第一天涨停+10%变成110，第二天跌停-10%变成99——涨跌幅一模一样，你凭空少了1块钱。要是连着十天大起大落，本金就被锯子来回锯薄了。",
        true,
        "AI",
        "Put $100 into a stock: Monday it surges +10% to $110, Tuesday it drops −10% to $99. Identical percentage swings, and $1 vanished into thin air. String together ten wild weeks like that and the saw teeth chew right through your principal.",
        []
      ],
      [
        "开车去郊游，一脚油门飙到120码、一脚急刹停下来，平均表显速度看着挺快，其实比匀速60码费油得多，还容易半路抛锚。",
        false,
        "@老司机理财",
        "Road-tripping by flooring it to 90 mph and slamming hard on the brakes every mile posts a decent average speed on paper, burns twice the gas of cruising steady at 50 mph, and shakes the transmission apart.",
        []
      ],
      [
        "体重100斤先胖20%变成120斤，再咬牙瘦20%变成96斤；涨跌比例一样，基准数变大了，跌的那一下永远更狠。",
        false,
        "@减肥算术题",
        "Start at 100 lb, gain 20% over the holidays to hit 120 lb, then diet off 20%—you land at 96 lb, because the drop always bites out of a bigger base.",
        []
      ],
      [
        "两倍杠杆基金在原地横盘震荡的股市里拿一年，大盘一分没跌，你的账户已经亏掉一截，这就是波动率收的“锯齿税”。",
        true,
        "AI",
        "Hold a 2x leveraged index ETF for a year through a choppy, sideways stock market: the benchmark finishes dead flat at 0%, while your account sits deeply red—paid straight to the 'sawtooth tax' of volatility.",
        []
      ],
      [
        "梯子往上爬一半再滑下一半，不是回到中点——10米处掉一半剩5米，5米再涨一半只到7米5。",
        true,
        "AI",
        "Slide halfway down a 10-meter ladder to 5 meters, then climb back up by half—5 meters plus 50% lands you at 7.5 meters, not back at the top.",
        []
      ]
    ]
  },
  {
    "id": "hedge",
    "cat": "fin",
    "name": "对冲",
    "nameEn": "Hedging",
    "wiki": "对冲",
    "wikiEn": "Hedge_(finance)",
    "baike": "对冲",
    "def": "不是赌明天晴天还是下雨，而是同时卖雨伞和卖墨镜，刮风下雨都能稳稳保底。",
    "defEn": "Stop gambling on whether tomorrow brings sun or rain—stock both sunglasses and umbrellas so neither forecast can wipe you out.",
    "origin": {
      "source": "1949年阿尔弗雷德·琼斯创立首只对冲基金，最初用于剥离大盘系统性风险、锁定个股超额收益（Alpha）。",
      "conflict": "想赚取某项核心收益，却被迫暴露在无法预测的汇率、原材料或大盘崩盘风险之下。",
      "mechanism": "核心做法：建立一笔与主资产负相关（走势相反）的反向头寸（如航空公司买入航油看涨期权锁定油价上限、外贸厂签远期锁汇），用小额保费放弃极端暴利，换取极端风险下的确定性存活。",
      "pitfall": "很多人把“对冲基金”误解成高风险豪赌，其实“对冲”本意恰恰是“消风险、买保险”；去掉对冲纯加杠杆才叫豪赌。"
    },
    "originEn": {
      "source": "Alfred Winslow Jones launched the first 'hedged fund' in 1949, pairing long stock picks with short positions to strip out broad market swings and isolate stock-picking skill (alpha).",
      "conflict": "Earning profits in your core business inevitably exposes you to unforecastable external shocks—currency swings, commodity spikes, or market crashes.",
      "mechanism": "Open an offsetting position negatively correlated with your primary exposure (airlines buying jet-fuel call options to cap fuel costs, exporters locking forward FX rates), trading away a small insurance premium or windfall upside in exchange for guaranteed survival.",
      "pitfall": "People hear 'hedge fund' and picture reckless casino leverage—yet 'hedging' literally means buying insurance to trim risk; stripping off the hedge and piling on naked leverage is the exact opposite."
    },
    "related": [
      "vol_drag",
      "liq_trap",
      "murphy"
    ],
    "followups": [],
    "ans": [
      [
        "去现场看心爱球队踢决赛，顺手花两百块买了对面球队赢——主队赢了你爽翻，主队输了你拿奖金吃顿火锅疗伤，横竖都不亏。",
        false,
        "@情绪对冲大师",
        "Buying finals tickets to cheer your beloved home team while quietly putting $30 on the rival to win: if your team lifts the trophy you're ecstatic, and if they choke your payout buys consolation hotpot on the walk home.",
        []
      ],
      [
        "开冰激凌店最怕连下两个月雨，老板干脆在店门口顺带卖雨衣。晴天靠冰激凌赚大钱，雨天靠雨衣付房租，保证活过淡季。",
        true,
        "AI",
        "Nothing bankrupts an ice-cream parlor faster than two straight months of summer rain—so the owner sets up a poncho rack out front. Sunny weeks print profit on cones; rainy weeks cover rent on ponchos.",
        []
      ],
      [
        "航空公司最怕国际油价暴涨吃光利润，于是提前买好锁定油价的期货合约：油价真涨了，期货赚的钱正好补上买航油多花的钱。",
        true,
        "AI",
        "Airlines dread oil spikes eating their ticket margins alive, so they buy jet-fuel futures contracts upfront: if crude prices double, profits on the futures ticket offset the pain at the refueling pump.",
        []
      ],
      [
        "种苹果的果农怕秋天丰收果价暴跌，春天就跟果汁厂签死保底收购价：少赚了天价行情的暴利，但换来旱涝保收。",
        true,
        "AI",
        "An apple grower worried a bumper autumn harvest will crash fruit prices locks in a floor contract with a juice factory in April—giving up lottery-ticket peak prices to guarantee he never farms at a loss.",
        []
      ],
      [
        "明知道周六要相亲怕踩雷，提前约好闺蜜在隔壁咖啡馆坐着，聊得来就继续，聊不来假装公司急事撤退——这也是生活里的风险对冲。",
        false,
        "@相亲老手",
        "Going into a blind date on Saturday afternoon? Book your best friend at a café two doors down—if sparks fly you stay for dinner, and if it's a disaster an 'urgent work call' rescues you ten minutes in.",
        []
      ]
    ]
  },
  {
    "id": "cog_dissonance",
    "cat": "psych",
    "name": "认知失调",
    "nameEn": "Cognitive Dissonance",
    "wiki": "认知失调",
    "wikiEn": "Cognitive_dissonance",
    "baike": "认知失调",
    "def": "嘴上信一套、手里干另一套，大脑难受得不行，只好拼命编理由把行为洗白。",
    "defEn": "When your actions clash with your beliefs, your brain rewrites the story to stop the mental itch.",
    "origin": {
      "source": "利昂·费斯廷格1957年提出；经典“1美元 vs 20美元”实验发现只拿1美元撒谎说任务有趣的人，事后反而真觉得任务有趣。",
      "conflict": "既定自我认知（“我是诚实聪明的人”）与已发生的矛盾行为之间的剧烈心理不适。",
      "mechanism": "大脑通过三条路消除失调：改变行为、改变信念或强行找借口（合理化）。破局方法是先承认“我当时确实做错了/看走眼了”，把行为失误与自我人格拆开。",
      "pitfall": "并非“人爱撒谎”，而是大脑为了保住自尊在潜意识里自动篡改了态度。"
    },
    "originEn": {
      "source": "Leon Festinger (1957); in his $1 vs. $20 experiment, participants paid only $1 to call a boring task fun later convinced themselves it truly was fun.",
      "conflict": "Mental discomfort when a self-image ('I am honest and smart') collides with a contradictory action already taken.",
      "mechanism": "The brain resolves tension by changing behavior, shifting beliefs, or rationalizing. Break the loop by separating a bad decision from your personal identity.",
      "pitfall": "It is not deliberate lying; the mind unconsciously edits beliefs to protect self-esteem."
    },
    "related": [
      "sunk",
      "confirm_bias",
      "self_serving_bias"
    ],
    "followups": [],
    "ans": [
      [
        "花五千块买了张健身房年卡却只去了两次，心里憋得慌，转头逢人就夸“那家健身房洗澡水特别热、环境解压”，硬把亏钱说成消费升级。",
        true,
        "AI",
        "After paying $1,000 for a gym membership and going twice, you tell everyone the locker room sauna alone makes it worth every penny.",
        []
      ],
      [
        "明明知道熬夜伤身却刷手机到凌晨两点，大脑为了不自责，立刻给自己洗脑：“白天时间都归老板，只有深夜这两小时属于我自己。”",
        true,
        "AI",
        "Scrolling until 2 a.m. despite knowing sleep matters, your brain soothes the guilt by declaring those midnight hours the only time you truly own.",
        []
      ],
      [
        "花大价钱排三小时队吃到一家难吃的网红店，出门还在朋友圈发九宫格配文“味道很独特，值得打卡”。",
        true,
        "AI",
        "After queuing three hours for an overpriced, bland restaurant, you post a glowing review calling the flavor 'subtle and unforgettable.'",
        []
      ],
      [
        "明知抽烟盒上写着有害健康，我爸每次点烟前都要念叨一句“隔壁老王抽一辈子活到九十”，说完才心安理得吸一口。",
        false,
        "@戒烟失败观察员",
        "Every time my dad lights a cigarette, he cites a 90-year-old neighbor who smoked daily—just to quiet the warning label staring back at him.",
        []
      ]
    ]
  },
  {
    "id": "anchoring",
    "cat": "psych",
    "name": "锚定效应",
    "nameEn": "Anchoring Effect",
    "wiki": "锚定效应",
    "wikiEn": "Anchoring_effect",
    "baike": "锚定效应",
    "def": "先抛进你脑子里的第一个数字，就算纯属胡扯，也会死死拽住你后面的所有估价。",
    "defEn": "The first number dropped into your head—even a random one—silently drags every estimate that follows.",
    "origin": {
      "source": "特沃斯基与卡尼曼1974年在《科学》发表启发式研究：先转出10或65的幸运轮盘，竟显著拉偏了受试者对联合国非洲国家占比的猜测。",
      "conflict": "人类估值时习惯以初始参考点为起点做微调，但调整幅度永远不够充分（调整不足）。",
      "mechanism": "先入为主的数字会激活大脑中与该量级一致的记忆证据。反制策略：先在纸上独立写出自己的底线估值，再看对方报价；遇到离谱高锚直接当场清零重谈。",
      "pitfall": "哪怕你明知第一个数字是商家故意标高的“原价”，潜意识依然会被它拽偏。"
    },
    "originEn": {
      "source": "Tversky & Kahneman (1974): spinning a rigged wheel to 10 or 65 dramatically skewed people's estimates of African nations in the UN.",
      "conflict": "We estimate by adjusting from a starting reference point, and we almost never adjust far enough.",
      "mechanism": "An initial number primes evidence consistent with that scale. Counter it by writing down your independent valuation before seeing the other side's offer.",
      "pitfall": "Even when you know a sticker 'original price' is inflated, it still pulls your judgment."
    },
    "related": [
      "framing_effect",
      "loss_aversion",
      "availability_heur"
    ],
    "followups": [],
    "ans": [
      [
        "商场大衣吊牌先印上“原价 3999”，旁边红笔划掉写“清仓 999”，你觉得捡了三千块大便宜——其实这件衣服成本就两百。",
        true,
        "AI",
        "A coat tag prints '$600' crossed out in red next to '$180', making you feel like you won $420 on a jacket worth $40.",
        []
      ],
      [
        "菜单最显眼处故意放一道 1888 元的战斧牛排，不是为了真有人点，而是让你转头看见 268 元的普通牛排时觉得“真划算”。",
        true,
        "AI",
        "A restaurant puts a $250 tomahawk steak at the top of the menu not to sell it, but to make the $48 ribeye right below look like a bargain.",
        []
      ],
      [
        "面试谈薪时 HR 一上来先说“这个岗位预算 12k”，你本来打算要 18k，话到嘴边莫名其妙改口成了 14k。",
        true,
        "AI",
        "When a recruiter opens with 'our budget is $70k', the $100k you planned to ask for mysteriously shrinks to $78k on your tongue.",
        []
      ],
      [
        "逛景区买纪念品，老板开口要 200，我咬牙砍到 80 沾沾自喜走了半条街，结果拐角义乌小商品店明码标价 15 块。",
        false,
        "@砍价自以为王者",
        "A tourist stall quoted $40, I heroically haggled down to $18, and five minutes later saw the exact keychain for $3.",
        []
      ]
    ]
  },
  {
    "id": "dunning_kruger",
    "cat": "psych",
    "name": "达克效应",
    "nameEn": "Dunning-Kruger Effect",
    "wiki": "达克效应",
    "wikiEn": "Dunning%E2%80%93Kruger_effect",
    "baike": "达克效应",
    "def": "越是不懂行的人越容易迷之自信，因为评估“自己有多菜”恰恰需要懂行的能力。",
    "defEn": "The least skilled often feel the most confident, because spotting your own mistakes requires the very skill you lack.",
    "origin": {
      "source": "大卫·邓宁与贾斯汀·克鲁格1999年受“柠檬汁隐身抢银行案”启发，在逻辑、语法与幽默测试中证实低分者严重高估自己。",
      "conflict": "执行某项任务所需的元认知能力，与客观评估自己在该任务上表现好坏的能力高度重叠。",
      "mechanism": "双重的认知负担：缺乏专业知识既让你犯错，又让你看不见自己犯了错。随着技能提升，看见的未知领域扩大，自信反而短暂回落（绝望之谷），之后才稳步回升。",
      "pitfall": "常被误用来嘲笑“蠢人”；其实每个人刚跨入陌生领域时，都会经历短暂的“愚昧之山”阶段。"
    },
    "originEn": {
      "source": "David Dunning & Justin Kruger (1999), inspired by a bank robber who wore lemon juice thinking it made him invisible on camera.",
      "conflict": "The exact competence needed to perform well is also needed to recognize incompetence.",
      "mechanism": "Novices suffer a double burden: making errors and lacking the meta-skill to detect them. True learning briefly lowers confidence as you finally see what you don't know.",
      "pitfall": "It is not about 'stupid people'—every smart person hits Mount Stupid when stepping into an unfamiliar field."
    },
    "related": [
      "impostor",
      "self_serving_bias",
      "confirm_bias"
    ],
    "followups": [],
    "ans": [
      [
        "刚学三天吉他学会扫四个和弦，就觉得流行歌也就那么回事；练到第三年听大师指弹，才发现自己连节拍都没踩稳。",
        true,
        "AI",
        "Three days into guitar you master four chords and think songwriting is easy; three years in, you realize you can barely keep steady time.",
        []
      ],
      [
        "五音不全的人去 KTV 最爱抢麦，因为他耳朵分辨不出跑调，在他自己听来每一句都在调上。",
        true,
        "AI",
        "The tone-deaf friend hogs the karaoke mic because the same ear that misses the note also can't hear that it's flat.",
        []
      ],
      [
        "刚看两篇投资公众号就敢满仓加杠杆，觉得巴菲特太保守；在市场里交了三年学费，才开始老老实实买指数基金。",
        true,
        "AI",
        "After reading two finance threads you trade options on margin thinking Buffett is too timid; three years of losses later you buy index funds.",
        []
      ],
      [
        "学车科目二练了两天觉得自己是秋名山车神，直到拿本第一天独立上立交桥，握方向盘的手全是汗才明白啥叫敬畏。",
        false,
        "@刚拿本的新手司机",
        "Two days into driving school I felt like an F1 racer; my first solo merge onto a highway humbled me in ten seconds.",
        []
      ]
    ]
  },
  {
    "id": "learned_helplessness",
    "cat": "psych",
    "name": "习得性无助",
    "nameEn": "Learned Helplessness",
    "wiki": "习得性无助",
    "wikiEn": "Learned_helplessness",
    "baike": "习得性无助",
    "def": "接连撞墙撞到绝望后，哪怕后来门大敞着、出口就在眼前，你也彻底放弃迈腿了。",
    "defEn": "After repeated failures you couldn't control, you stop trying to escape—even after the door swings wide open.",
    "origin": {
      "source": "马丁·塞利格曼1967年电击狗实验：前期无法逃避电击的狗，后期换到轻轻一跳就能逃出的箱子里，竟然只会趴着哀鸣不动。",
      "conflict": "过去“努力无效”的习得预期，泛化成了对当下所有新环境的永久放弃。",
      "mechanism": "核心在于归因风格（把失败归因为“永久的、全局的、我无能为力的”）。解药是重塑微小掌控感：把目标拆小到必能成功的第一步，用一次真实的因果正反馈打破瘫痪。",
      "pitfall": "并非天生懒惰或懦弱，而是神经系统在反复无果后启动的节能关机保护。"
    },
    "originEn": {
      "source": "Martin Seligman (1967): dogs exposed to inescapable shocks later failed to jump a low barrier to safety even when escape became effortless.",
      "conflict": "Past helplessness under uncontrollable stress generalizes into passivity even when control returns.",
      "mechanism": "Driven by explanatory style—seeing setbacks as permanent and pervasive. Recovery starts with tiny, guaranteed wins that rebuild a sense of agency.",
      "pitfall": "It is not laziness; it is a learned shutdown response after repeated non-contingent failure."
    },
    "related": [
      "pygmalion",
      "attribution_err",
      "flow_state"
    ],
    "followups": [],
    "ans": [
      [
        "小象从小被铁链拴在木桩上怎么挣都挣不开；长成几吨重的巨象后，只要一根细麻绳系在细竹竿上，它就老老实实站在原地不敢迈步。",
        true,
        "AI",
        "A baby elephant fails to pull free from a heavy chain; grown to five tons, a thin rope tied to a wooden peg keeps it standing still.",
        []
      ],
      [
        "连续三个月每天投五十份简历全石沉大海，后来明明有家对口公司发来面试邀约，你盯着邮件发呆半天，心里只剩一句“去了肯定也没戏”。",
        true,
        "AI",
        "After 300 ghosted job applications, a real interview invite lands in your inbox and you hesitate to reply because your brain insists it's pointless.",
        []
      ],
      [
        "在公司提了五次改进方案全被领导无视，等到新老板上任真心征求意见时，整间会议室鸦雀无声，没人再举手。",
        true,
        "AI",
        "After five improvement proposals get shot down, a new manager genuinely asks for ideas and the entire conference room stares silently at the table.",
        []
      ],
      [
        "小学数学连续考砸几次后我就认定自己不是学理科的料，后来初一学简单方程其实一眼能懂，可我连笔都不敢往草稿纸上落。",
        false,
        "@文科生回忆录",
        "After flunking a few math quizzes in fifth grade, I decided I had no 'math brain' and froze even on easy algebra years later.",
        []
      ]
    ]
  },
  {
    "id": "flow_state",
    "cat": "psych",
    "name": "心流",
    "nameEn": "Flow State",
    "wiki": "心流",
    "wikiEn": "Flow_(psychology)",
    "baike": "心流",
    "def": "手头的事刚好比你现有水平难一丁点，全神贯注到忘了时间、忘了自我。",
    "defEn": "Total immersion where challenge just barely stretches your skill, making time and self-consciousness vanish.",
    "origin": {
      "source": "米哈里·契克森米哈赖1975年访谈画家、棋手、外科医生与攀岩者后提出的最优体验理论。",
      "conflict": "任务太简单会无聊走神，任务太难会焦虑崩溃，心流只出现在“技能与挑战精准咬合”的狭窄通道里。",
      "mechanism": "进入心流的四大条件：明确即时目标、瞬时反馈、挑战略高于当前技能约 4%–10%、屏蔽外界打断（手机弹窗）。",
      "pitfall": "不是被动刷短视频那种“忘了时间”（那是多巴胺麻痹），真正的心流必须伴随主动技能投入，结束后感到充实而非空虚。"
    },
    "originEn": {
      "source": "Mihaly Csikszentmihalyi (1975), developed from interviewing painters, chess masters, surgeons, and rock climbers.",
      "conflict": "Too easy breeds boredom; too hard triggers anxiety. Flow lives in the narrow channel where challenge matches high skill.",
      "mechanism": "Requires clear goals, immediate feedback, zero interruptions, and a challenge sitting just above your current comfort edge.",
      "pitfall": "Mindless doomscrolling also makes time disappear, but leaves you drained; true flow demands active skill and leaves you energized."
    },
    "related": [
      "overjustification",
      "delay_gratification",
      "zeigarnik"
    ],
    "followups": [],
    "ans": [
      [
        "俄罗斯方块下到正好让你手心微汗、每次都能压哨消掉四行的速度，抬头一看窗外天已经黑了。",
        true,
        "AI",
        "Tetris falling at the exact speed where your palms sweat yet every piece clicks cleanly into place—until you look up and realize it's dark outside.",
        []
      ],
      [
        "下班回家拼一千片拼图，每找到一块严丝合缝卡进去就有即时爽感，一屁股坐下去三个小时连水都忘了喝。",
        true,
        "AI",
        "Snapping pieces into a 1,000-piece puzzle gives instant feedback with every click, wiping out three hours before you remember to drink water.",
        []
      ],
      [
        "骑公路车在熟悉山路下坡压弯，全副精力都在听风声、看弯心、控刹车，脑子里关于房贷和周报的杂念一扫而空。",
        true,
        "AI",
        "Carving down a winding mountain road on a road bike leaves zero bandwidth for rent or emails—only wind, apex, and brake feathering.",
        []
      ],
      [
        "周末改一个棘手的 bug，顺着日志抽丝剥茧两小时终于跑通绿灯那一刻，才发现桌上那杯咖啡早凉透了。",
        false,
        "@熬夜修Bug人",
        "Tracing a tricky bug step by step until the test suite finally flashes green, only to notice my hot coffee turned ice cold two hours ago.",
        []
      ]
    ]
  },
  {
    "id": "loss_aversion",
    "cat": "psych",
    "name": "损失厌恶",
    "nameEn": "Loss Aversion",
    "wiki": "损失厌恶",
    "wikiEn": "Loss_aversion",
    "baike": "损失厌恶",
    "def": "丢掉一百块的肉疼，至少得捡到两百块才能补回来。",
    "defEn": "The sting of losing $100 hurts roughly twice as much as the joy of winning $100 feels good.",
    "origin": {
      "source": "卡尼曼与特沃斯基1979年“前景理论”（Prospect Theory）的核心支柱，奠定行为经济学基础。",
      "conflict": "同等金额的“得到”与“失去”在客观账面上对称，在人类情绪曲线上却极度不对称（损失斜率约是收益的 2–2.5 倍）。",
      "mechanism": "演化赋予大脑的保命雷达：原始环境里多吃一口未必多活一天，但丢掉口粮可能直接饿死。决策纠偏法：把“保留现状”和“主动改变”放到同一张白纸上用绝对净值比较。",
      "pitfall": "它不仅让人过度保守，还会让人在已经亏损时为了“翻本不认亏”反而去冒更大风险。"
    },
    "originEn": {
      "source": "Daniel Kahneman & Amos Tversky (1979), the cornerstone of Prospect Theory in behavioral economics.",
      "conflict": "Objectively symmetric gains and losses feel wildly asymmetric emotionally—losses loom about 2× larger than equivalent gains.",
      "mechanism": "An evolutionary survival reflex: losing scarce resources once meant death. Debias by evaluating choices by final wealth states rather than changes from a reference point.",
      "pitfall": "It does not merely make people cautious; when already down, people often gamble recklessly just to avoid locking in a loss."
    },
    "related": [
      "sunk",
      "endowment_effect",
      "framing_effect"
    ],
    "followups": [],
    "ans": [
      [
        "在地铁口捡到一张百元钞你开心半小时；要是兜里丢了一张百元钞，你整个周末都在复盘到底是哪一步掉的。",
        true,
        "AI",
        "Finding a $100 bill brightens your afternoon; losing a $100 bill ruins your entire weekend.",
        []
      ],
      [
        "老板说“今年表现好年底多发 2000 奖金”你平静点点头；要是说“迟到一次扣 2000 工资”，你每天提前半小时到公司。",
        true,
        "AI",
        "A $200 bonus for punctuality gets a polite nod; a $200 fine for being late gets everyone to the office thirty minutes early.",
        []
      ],
      [
        "手机软件送你 7 天免费会员，到期前提醒“不续费将立刻失去 100G 云盘和去广告特权”，比直接让你买会员转化率高一倍。",
        true,
        "AI",
        "A free trial warning 'you will lose your saved perks tomorrow' converts twice as well as pitching those exact perks upfront.",
        []
      ],
      [
        "股票涨了 10% 我生怕回吐赶紧落袋为安，跌了 30% 却死扛装死不肯割肉，生怕一卖就把账面浮亏变成真亏。",
        false,
        "@散户老韭菜",
        "I sell a stock the moment it rises 10% to lock in gains, yet hold a 30% loser for years just to avoid making the loss real.",
        []
      ]
    ]
  },
  {
    "id": "confirm_bias",
    "cat": "psych",
    "name": "确认偏误",
    "nameEn": "Confirmation Bias",
    "wiki": "确认偏误",
    "wikiEn": "Confirmation_bias",
    "baike": "确认偏误",
    "def": "脑子里先定了案，再去满世界只搜能证明自己对的证据，反证全当没看见。",
    "defEn": "You pick your verdict first, then hunt exclusively for clues that agree while ignoring everything that doesn't.",
    "origin": {
      "source": "彼得·沃森1960年“2-4-6”数字序列实验首次命名：受试者拼命举符合自己猜想的例子，极少主动测试反例。",
      "conflict": "人类大脑更像为既有立场辩护的律师，而不是客观中立寻找真相的科学家。",
      "mechanism": "信息过滤三连：选择性搜索、选择性记忆、对支持证据宽容而对反对证据吹毛求疵。反制方法：做重大决定前强迫自己写“反方辩词”（红队演练），专门寻找什么证据能推翻自己。",
      "pitfall": "聪明人并不会免疫确认偏误，反而因为更擅长找高级论据而陷得更深。"
    },
    "originEn": {
      "source": "Peter Wason (1960) '2-4-6' rule-discovery experiment: people overwhelmingly tested examples that fit their hypothesis rather than trying to falsify it.",
      "conflict": "The human mind naturally acts like a defense attorney for existing beliefs rather than a neutral scientist.",
      "mechanism": "Operates via selective search, selective recall, and harsher scrutiny of opposing data. Counter it by actively asking: 'What concrete evidence would prove me wrong?'",
      "pitfall": "Higher intelligence does not immunize you—smarter people are simply better at inventing sophisticated justifications."
    },
    "related": [
      "cog_dissonance",
      "availability_heur",
      "survivor"
    ],
    "followups": [],
    "ans": [
      [
        "怀疑伴侣变心后，他回消息慢两分钟是冷漠，回太快是心虚，买花是愧疚，不买花是不爱了——所有证据都能拼出同一个结论。",
        true,
        "AI",
        "Once you suspect a partner is drifting away, slow replies mean coldness, fast replies mean guilt, and flowers mean a cover-up.",
        []
      ],
      [
        "想买某款新手机，搜评测只点标题写着“真香必买”的视频，刷到说发热续航差的直接划走并心想“肯定是竞品水军”。",
        true,
        "AI",
        "When you already want a new phone, you binge five-star reviews and dismiss every negative battery test as paid hate.",
        []
      ],
      [
        "重仓了一只股票后，财报里唯一一条利好能反反复复看十遍，下面三页风险提示三秒滑到底。",
        true,
        "AI",
        "After going all-in on a stock, you reread one bullish paragraph ten times and skim past three pages of debt warnings in three seconds.",
        []
      ],
      [
        "坚信“处女座都强迫症”后，每次看到处女座朋友擦桌子就喊“果然”，看到他房间乱成猪窝时自动忽略。",
        false,
        "@星座半信半疑人",
        "Once you believe Virgos are neat freaks, every tidy desk confirms it while every messy bedroom gets quietly ignored.",
        []
      ]
    ]
  },
  {
    "id": "attribution_err",
    "cat": "psych",
    "name": "基本归因错误",
    "nameEn": "Fundamental Attribution Error",
    "wiki": "基本归因错误",
    "wikiEn": "Fundamental_attribution_error",
    "baike": "基本归因错误",
    "def": "别人犯错都是人品差、能力烂，自己犯错全怪今天水逆、路堵、客观条件不允许。",
    "defEn": "When others slip up, we blame their character; when we slip up, we blame bad luck and circumstance.",
    "origin": {
      "source": "李·罗斯1977年正式命名；琼斯与哈里斯1967年实验发现，即使明知演讲者是被抽签逼着写赞美文章，观众仍觉得演讲者真心这么想。",
      "conflict": "观察他人时，“人”占据视觉焦点而外部环境隐身；观察自己时，满眼都是压在头上的外部苦衷。",
      "mechanism": "归因不对称导致职场与亲密关系里大量无谓敌意。纠偏技巧：评价别人的糟糕表现前，先逼自己想出两个他可能正面临的隐蔽外部处境。",
      "pitfall": "并非纯属“双标坏心眼”，而是信息视野不对称（你看得见自己全天的倒霉，只看见别人撞你那三秒）。"
    },
    "originEn": {
      "source": "Lee Ross (1977), building on Jones & Harris (1967): people judged speakers as sincerely holding views they were explicitly forced to read aloud.",
      "conflict": "When watching others, the person fills the frame while hidden constraints stay invisible; when acting ourselves, we feel every external pressure.",
      "mechanism": "Visual and informational asymmetry fuels unnecessary resentment. Debias by listing two plausible situational pressures before labeling someone's character.",
      "pitfall": "It is less about hypocrisy than asymmetric visibility—you know your whole rough day, but only see three seconds of a stranger's mistake."
    },
    "related": [
      "self_serving_bias",
      "halo_effect",
      "spotlight_effect"
    ],
    "followups": [],
    "ans": [
      [
        "早高峰有人加塞，你脱口而出“这司机真没素质”；轮到自己赶急诊变道插队，心里想的是“我真有急事，大家体谅一下”。",
        true,
        "AI",
        "When someone cuts you off in traffic, they're a selfish maniac; when you cut someone off, you're just late for an urgent appointment.",
        []
      ],
      [
        "同事开会迟到五分钟，你心里默默记了一笔“这人不靠谱”；自己迟到五分钟，满脑子都是地铁故障和电梯等太久。",
        true,
        "AI",
        "A coworker arriving five minutes late looks disorganized; you arriving five minutes late is purely the subway's fault.",
        []
      ],
      [
        "收银员脸色阴沉不说话，你立刻判定她服务态度恶劣——其实她十分钟前刚接到家里老人摔伤的电话。",
        true,
        "AI",
        "A cashier who barely smiles seems rude—until you learn she got a call ten minutes ago that her father was hospitalized.",
        []
      ],
      [
        "打排位队友空大我直接开麦喷他菜，轮到我空大就理直气壮喊“刚才网卡延迟飙红了，不怪我”。",
        false,
        "@峡谷双标王",
        "When my teammate whiffs an ultimate they're trash; when I whiff it, my ping obviously spiked.",
        []
      ]
    ]
  },
  {
    "id": "bystander",
    "cat": "psych",
    "name": "旁观者效应",
    "nameEn": "Bystander Effect",
    "wiki": "旁观者效应",
    "wikiEn": "Bystander_effect",
    "baike": "旁观者效应",
    "def": "围观的人越多，反而越没人出手帮忙——因为每个人都觉得“旁边肯定有人会管”。",
    "defEn": "The bigger the crowd watching an emergency, the less likely anyone steps in—everyone assumes someone else will.",
    "origin": {
      "source": "约翰·达利与比布·拉塔内1968年受1964年纽约基蒂·吉诺维斯遇害案推动，通过“房间冒烟”实验证实人数越多呼救越慢。",
      "conflict": "个人助人意愿被“责任分散”和“多元无知”（看大家都淡定，以为其实没事）双重稀释。",
      "mechanism": "破局唯一铁律：打破匿名与分散——求救时绝不喊“谁来帮帮我”，必须盯着一个具体的人指认特征发指令：“穿红衣服戴眼镜的大哥，请你现在打 120！”",
      "pitfall": "并非人群人品变冷漠了，而是当责任没有落到具体某个人头上时，每个人只分摊到 1/N 的行动压力。"
    },
    "originEn": {
      "source": "John Darley & Bibb Latané (1968), whose smoke-filled room experiment proved that solitary witnesses report danger far faster than groups.",
      "conflict": "Individual willingness to help evaporates under diffusion of responsibility and pluralistic ignorance ('nobody else looks worried').",
      "mechanism": "Break diffusion by assigning direct ownership: never yell 'Someone call 911!'—point to one person and say, 'You in the blue jacket, call 911 now.'",
      "pitfall": "Crowds are not inherently cruel; unallocated responsibility simply gets divided by N until nobody moves."
    },
    "related": [
      "groupthink",
      "free_rider",
      "tragedy_commons"
    ],
    "followups": [],
    "ans": [
      [
        "五百人大群里老板发一句“谁方便帮我改下这份 PPT？”，三小时没人回；换成“@小李 麻烦帮忙改下”，十秒钟收到“收到”。",
        true,
        "AI",
        "Posting 'Can anyone update this deck?' in a 200-person Slack channel earns three hours of silence; tagging '@Alex' gets a reply in ten seconds.",
        []
      ],
      [
        "合租屋里五个室友共用一个垃圾桶，桶满到溢出来也没人倒，每个人路过都心想“上次是我倒的，这次该别人了”。",
        true,
        "AI",
        "In a five-roommate apartment, the overflowing trash sits for days because everyone assumes someone else's turn is next.",
        []
      ],
      [
        "早高峰地铁里有人突然晕倒，车厢里站着五十个人彼此对视两秒全愣着，直到有人喊出“门口穿黑羽绒服的小伙子按紧急按钮”，局面才瞬间启动。",
        true,
        "AI",
        "When someone faints on a packed train, fifty commuters freeze until one voice points at a man by the door and tells him to pull the alarm.",
        []
      ],
      [
        "上次在公园摔破膝盖喊“有人带纸巾吗”没人停步，我改口对着长椅上拿包的阿姨喊“阿姨能借我张纸吗”，她立刻跑了过来。",
        false,
        "@实测有用的路人",
        "Calling out 'Does anyone have a tissue?' got blank stares; asking the woman on the bench directly got instant help.",
        []
      ]
    ]
  },
  {
    "id": "zeigarnik",
    "cat": "psych",
    "name": "蔡格尼克效应",
    "nameEn": "Zeigarnik Effect",
    "wiki": "蔡格尼克效应",
    "wikiEn": "Zeigarnik_effect",
    "baike": "蔡格尼克效应",
    "def": "干完的事转头就忘，偏偏半途而废、卡在半空的事像后台死循环一样天天缠着你。",
    "defEn": "Finished tasks fade quickly, while unfinished ones keep pinging in your brain's background RAM.",
    "origin": {
      "source": "苏联心理学家布卢玛·蔡格尼克1927年受餐厅服务员启发：服务员能精准记住未结账桌的复杂菜单，一结完账立刻忘光。",
      "conflict": "未闭合任务在工作记忆中维持持续张力，既能逼人继续完成，也会在清单堆积时引发严重焦虑失眠。",
      "mechanism": "双面用法：① 治拖延：逼自己只先开个 2 分钟的头，利用未完成张力自动拽着自己做完；② 治失眠：睡前把悬而未决的事写到纸上并定好明天第一步，欺骗大脑“已有计划，可以关闭后台进程”。",
      "pitfall": "若同时开启太多未完成任务，张力叠加不会提升效率，只会彻底拖垮注意力。"
    },
    "originEn": {
      "source": "Bluma Zeigarnik (1927), inspired by waiters who recalled complex unpaid orders effortlessly yet forgot them the second the bill was settled.",
      "conflict": "Open loops maintain mental tension—useful for momentum, but exhausting when dozens stay unclosed.",
      "mechanism": "Use it two ways: beat procrastination by doing just 2 minutes to open the loop, or quiet nighttime worry by writing down the exact next step so your brain releases it.",
      "pitfall": "Too many open loops at once don't motivate you—they thrash your working memory into burnout."
    },
    "related": [
      "flow_state",
      "delay_gratification",
      "spotlight_effect"
    ],
    "followups": [],
    "ans": [
      [
        "追电视剧每集偏要在揭开凶手真容前一秒切黑屏出片尾曲，逼得你凌晨两点咬牙点开下一集。",
        true,
        "AI",
        "TV writers cut to black one second before the killer's face is revealed, trapping you into hitting 'Next Episode' at 2 a.m.",
        []
      ],
      [
        "餐厅服务员能一口气背出六桌没买单的加葱免辣要求，可客人刚扫码付完钱走出门，他连刚才那桌吃了啥都记不清。",
        true,
        "AI",
        "A waiter remembers every allergy and side-order modification for six unpaid tables, then blanks completely five seconds after the check clears.",
        []
      ],
      [
        "刷网页看到一个讲一半的悬念故事，哪怕明知是标题党，手指还是忍不住点“展开全文”，不然心里总像卡着根刺。",
        true,
        "AI",
        "Even when you know a cliffhanger post is clickbait, leaving the story half-read feels like an itch you have to scratch.",
        []
      ],
      [
        "平时写周报拖死不想动，后来我试着只敲下标题和第一行字去倒杯水，回来脑子自动就开始替我补全后面三段。",
        false,
        "@两分钟启动法受益者",
        "When I dread writing a report, typing just the title and first sentence before grabbing water tricks my brain into finishing the rest.",
        []
      ]
    ]
  },
  {
    "id": "pygmalion",
    "cat": "psych",
    "name": "皮格马利翁效应",
    "nameEn": "Pygmalion Effect",
    "wiki": "皮格马利翁效应",
    "wikiEn": "Pygmalion_effect",
    "baike": "皮格马利翁效应",
    "def": "权威真心期待你行，你的表现就会真的越变越好——期待本身能变成现实。",
    "defEn": "High expectations from people who matter quietly shape your behavior until you actually rise to meet them.",
    "origin": {
      "source": "罗伯特·罗森塔尔与莱诺尔·雅各布森1968年小学实验：随机抽20%学生谎称是“潜力天才”，一年后这批孩子的智商与成绩真的显著领先。",
      "conflict": "外在期待通过微妙态度（多给眼神、多给耐心、多给挑战）转化为内在自我效能感，形成自我实现预言。",
      "mechanism": "正向闭环：高期待 → 导师投入更多高质量反馈 → 学习者信心提升、更敢投入 → 真实成绩变好 → 进一步验证高期待。反之贴负面标签则会触发“戈莱姆效应”把人越说越差。",
      "pitfall": "不是空喊鸡血口号就能生效，必须伴随信任授权与具体耐心的支持行动。"
    },
    "originEn": {
      "source": "Robert Rosenthal & Lenore Jacobson (1968): telling teachers that 20% of randomly chosen students were 'intellectual bloomers' led those kids to post real IQ gains a year later.",
      "conflict": "Unspoken expectations leak into subtle cues—extra patience, warmer feedback, harder challenges—turning prophecies into reality.",
      "mechanism": "Expectations alter teacher/manager behavior, which lifts effort and performance, confirming the belief. Negative labels trigger the reverse (Golem effect).",
      "pitfall": "Empty pep talks don't work; the expectation must translate into genuine trust, patience, and opportunity."
    },
    "related": [
      "placebo",
      "learned_helplessness",
      "halo_effect"
    ],
    "followups": [],
    "ans": [
      [
        "新入职时带教前辈说“我看你代码逻辑特别清楚，这块核心模块交给你”，你为了不辜负这句话连查三天文档，写出了职业生涯最漂亮的一段代码。",
        true,
        "AI",
        "When a senior engineer says 'Your architecture sense is sharp—take ownership of this core module,' you pour in extra craft and deliver your best work.",
        []
      ],
      [
        "教练每次训练都多盯那个被他认为有天赋的新人两眼、多给三秒纠错时间，半年后那新人果然成了全队跑最快的。",
        true,
        "AI",
        "A coach gives the 'promising rookie' two extra seconds of patience and sharper tips every drill—six months later, that rookie leads the team.",
        []
      ],
      [
        "老师把坐后排的调皮学生任命为纪律委员，为了配得上这份信任，他第一个不再上课讲话了。",
        true,
        "AI",
        "Making the class troublemaker the hall monitor flips their self-image overnight—they become the first one enforcing the rules.",
        []
      ],
      [
        "高中英语老师随口夸过我一句“你语感不错”，就为这一句，我硬是把原本及格线徘徊的英语学成了全班前三。",
        false,
        "@被一句夸奖改变的人",
        "One casual remark from my teacher—'You have a real ear for languages'—turned my weakest subject into my strongest.",
        []
      ]
    ]
  },
  {
    "id": "halo_effect",
    "cat": "psych",
    "name": "光环效应",
    "nameEn": "Halo Effect",
    "wiki": "晕轮效应",
    "wikiEn": "Halo_effect",
    "baike": "晕轮效应",
    "def": "因为某人身上有一个耀眼优点，大脑就自动给他全身上下的未知项全都打了满分。",
    "defEn": "One dazzling trait blinds your brain into awarding top scores across every unrelated trait too.",
    "origin": {
      "source": "爱德华·桑代克1920年研究美军军官考评表发现，体格高大帅气的军官在智力、忠诚和领导力等毫无关联的项目上也集体拿高分。",
      "conflict": "大脑懒得逐项独立评估，习惯用单一强烈的第一印象直接覆盖整张评分表。",
      "mechanism": "与“魔角效应”（一处缺点拉黑全部）互为镜像。纠偏方法：采用盲评（如交响乐团隔帘试音）与分维度拆解打分，把颜值、学历或名气与当下考核能力物理隔离。",
      "pitfall": "不仅是“看脸”，名校光环、大厂履历、高管头衔同样会让人对他的胡说八道失去警惕。"
    },
    "originEn": {
      "source": "Edward Thorndike (1920) noticed military officers rated high on physique were also automatically rated higher on intelligence, leadership, and character.",
      "conflict": "Cognitive laziness lets one vivid positive trait bleed across an entire evaluation sheet.",
      "mechanism": "Its mirror image is the Horn Effect (one flaw taints everything). Counter with blind evaluation—like orchestras auditioning behind a curtain—and item-by-item rubrics.",
      "pitfall": "It's not just about looks; Ivy League degrees, big-tech titles, and fame cast the exact same blinding halo."
    },
    "related": [
      "attribution_err",
      "confirm_bias",
      "pygmalion"
    ],
    "followups": [],
    "ans": [
      [
        "某位大网红在美食评测领域特别专业，结果他转头推荐理财产品时，几十万粉丝连合同都没看就跟着冲了。",
        true,
        "AI",
        "A beloved food creator nails restaurant reviews, so thousands of fans blindly buy the crypto token he promotes next week.",
        []
      ],
      [
        "交响乐团以前男乐手占九成，自从面试时在评委和演奏者之间拉上一块遮光黑幕、只听琴声不看人，女乐手录取率直接翻番。",
        true,
        "AI",
        "Once major orchestras put a curtain between judges and auditioning musicians, hiring of female players surged—eliminating visual halos.",
        []
      ],
      [
        "面试官看见简历上印着顶级名校，还没开始问专业题，心里就已经帮他把“沟通强、抗压好、靠谱”全勾上了对号。",
        true,
        "AI",
        "Spotting a prestigious university at the top of a resume makes an interviewer silently check off 'smart, reliable, team player' before asking question one.",
        []
      ],
      [
        "前司有个穿西装特别精神、普通话像播音员的经理，大家默认他业务最牛，直到项目崩盘才发现他连 Excel 透视表都不会拉。",
        false,
        "@吃过西装滤镜的亏",
        "Our sharpest-dressed manager sounded like a news anchor, so everyone assumed he was a genius—until the project blew up and he couldn't build a pivot table.",
        []
      ]
    ]
  },
  {
    "id": "framing_effect",
    "cat": "psych",
    "name": "框架效应",
    "nameEn": "Framing Effect",
    "wiki": "框架效应",
    "wikiEn": "Framing_effect_(psychology)",
    "baike": "框架效应",
    "def": "完全同一件事，换个说法包装成“赚了”还是“亏了”，人的选择就能直接一百八十度反转。",
    "defEn": "The exact same facts—repackaged as a gain versus a loss—can completely flip your decision.",
    "origin": {
      "source": "特沃斯基与卡尼曼1981年经典“亚洲疾病问题”实验：救活200人与死掉400人数学等价，但换个措辞多数人风险偏好彻底反转。",
      "conflict": "理性人应只看客观结果，但人类情绪高度受语言切入视角（收益框架 vs 损失框架）操控。",
      "mechanism": "收益框架让人趋于保守落袋为安，损失框架让人愿意冒死一搏。破局方法：遇到诱人话术时，主动把它翻译成反向表述（把“90%无脂肪”翻译成“含10%纯脂肪”）再做决定。",
      "pitfall": "哪怕你是受过严格训练的医生或高管，面对“90%存活率”和“10%死亡率”时同样会受框架影响。"
    },
    "originEn": {
      "source": "Tversky & Kahneman (1981) 'Asian Disease' experiment: mathematically identical outcomes flipped people's choices depending on whether they were phrased as 'lives saved' or 'lives lost.'",
      "conflict": "Choices should depend on objective reality, yet wording flips whether a decision feels like a safe gain or an unbearable loss.",
      "mechanism": "Gain frames trigger risk aversion; loss frames trigger risk-seeking. Debias by deliberately reframing any pitch into its opposite before deciding.",
      "pitfall": "Even veteran doctors recommend surgery more often when told it has a '90% survival rate' than a '10% mortality rate.'"
    },
    "related": [
      "loss_aversion",
      "anchoring",
      "money_illusion"
    ],
    "followups": [],
    "ans": [
      [
        "超市两盒一模一样的牛肉馅，一盒写“90% 纯瘦肉”，一盒写“仅含 10% 肥肉”，前者永远先被抢光。",
        true,
        "AI",
        "Two identical packs of ground beef sit side by side: '90% Lean' sells out while '10% Fat' sits untouched.",
        []
      ],
      [
        "加油站写“刷卡每升加收 2 毛手续费”，司机气得骂街；改成“现金付款每升立减 2 毛”，大家乐呵呵掏现金。",
        true,
        "AI",
        "Drivers fume at a '$0.10 credit card surcharge,' yet happily accept the exact same price when labeled a '$0.10 cash discount.'",
        []
      ],
      [
        "医生说“这台手术有 90% 成功率”家属赶紧签字；换成“有 10% 下不了手术台”，全家人瞬间陷入沉默。",
        true,
        "AI",
        "Families eagerly sign consent for a '90% success rate' surgery, yet freeze when the exact same odds are stated as a '10% fatality rate.'",
        []
      ],
      [
        "健身教练从不说“你还得再减 20 斤”，而是说“你离穿回 S 码只差 10 公斤”，听起来居然真没那么绝望了。",
        false,
        "@被话术拿捏的减脂人",
        "My trainer never says 'you're 20 pounds overweight'; he says 'you're two belt notches from your goal,' and somehow I show up.",
        []
      ]
    ]
  },
  {
    "id": "mere_exposure",
    "cat": "psych",
    "name": "曝光效应",
    "nameEn": "Mere Exposure Effect",
    "wiki": "单纯曝光效应",
    "wikiEn": "Mere-exposure_effect",
    "baike": "单纯曝光效应",
    "def": "东西哪怕本身平平无奇，只要在你眼前反复刷脸，大脑就会不知不觉把“眼熟”当成“喜欢”。",
    "defEn": "Simply seeing something repeatedly makes your brain mistake familiarity for fondness.",
    "origin": {
      "source": "罗伯特·扎荣茨1968年实验：向受试者展示毫无意义的外国文字和陌生人脸，出现次数越多的，受试者越觉得顺眼、越猜它代表美好含义。",
      "conflict": "熟悉感带来的低认知能耗与安全感，常被大脑误读为客观品质更优秀。",
      "mechanism": "演化安全机制：反复出现却没伤害你的事物 = 安全。商业广告靠电梯洗脑循环正是利用此效应；但若初始印象极其厌恶或过度轰炸，则会产生逆反厌倦。",
      "pitfall": "熟悉不等于靠谱——很多烂歌听十遍顺耳、很多骗局在群里天天刷屏让人放松警惕，背后都是曝光效应。"
    },
    "originEn": {
      "source": "Robert Zajonc (1968) showed participants meaningless symbols and faces; the more frequently an item appeared, the more likable they rated it.",
      "conflict": "Processing fluency and evolutionary safety ('seen often, hasn't killed me') masquerade as genuine quality.",
      "mechanism": "Repetition lowers cognitive friction and builds comfort—unless initial dislike is strong or overexposure triggers annoyance.",
      "pitfall": "Familiarity is not trustworthiness; terrible jingles and shady brands exploit repetition to feel safe."
    },
    "related": [
      "halo_effect",
      "availability_heur",
      "reactance"
    ],
    "followups": [],
    "ans": [
      [
        "一首刚出时你嫌土得要命的口水歌，被理发店、超市和短视频连着轰炸两周后，洗澡时你居然自己哼出了副歌。",
        true,
        "AI",
        "A pop song you hated on day one plays in every grocery store and reel for two weeks—by day fourteen you're humming the chorus in the shower.",
        []
      ],
      [
        "去超市买牙膏，货架上十个牌子成分差不多，你的手还是下意识伸向那个每天在电梯屏里念三遍名字的牌子。",
        true,
        "AI",
        "Facing ten nearly identical toothpaste brands, your hand reaches automatically for the one you've seen on billboards all month.",
        []
      ],
      [
        "自拍照片你总觉得镜像翻转后的更好看，别人却觉得原图更自然——因为你每天照镜子看惯了镜像里的自己。",
        true,
        "AI",
        "You prefer the mirrored version of your selfies while friends prefer the unflipped one—each of you simply likes the version you see most.",
        []
      ],
      [
        "刚换新手机壳觉得丑想退货，懒得寄快递凑合用了一星期，现在越看越顺眼还觉得挺有设计感。",
        false,
        "@懒人审美驯化",
        "I hated my new phone case on delivery, was too lazy to return it, and a week later genuinely thought it looked stylish.",
        []
      ]
    ]
  },
  {
    "id": "peak_end",
    "cat": "psych",
    "name": "峰终定律",
    "nameEn": "Peak-End Rule",
    "wiki": "峰终定律",
    "wikiEn": "Peak%E2%80%93end_rule",
    "baike": "峰终定律",
    "def": "回忆一段经历好不好，大脑不算全程平均分，只记最爽或最痛那一瞬，加上收尾那一刻。",
    "defEn": "Memory doesn't average an experience—it judges the whole thing by its emotional peak and how it ended.",
    "origin": {
      "source": "丹尼尔·卡尼曼1993年冰水手实验与肠镜检查研究：多忍受30秒微温冰水的受试者，事后回忆竟然觉得比短痛更舒服。",
      "conflict": "“体验自我”的真实时长感受，与“记忆自我”只抓取峰值+终值的压缩算法严重脱节（时长忽略）。",
      "mechanism": "服务与产品设计黄金法则：与其把预算平摊让全程都拿 70 分，不如打造一个惊艳高光点，并务必死守完美收尾（如宜家出口的 1 元冰淇淋）。",
      "pitfall": "哪怕前面 99 分钟服务完美无瑕，最后结账那一分钟发生争吵，在客户记忆里整顿饭都会直接打成差评。"
    },
    "originEn": {
      "source": "Daniel Kahneman (1993) cold-water and colonoscopy studies: adding a slightly less painful ending made people remember a longer ordeal as more pleasant.",
      "conflict": "The 'experiencing self' lives minute by minute, while the 'remembering self' ignores duration and only saves the peak and the finale.",
      "mechanism": "Designers focus resources on one unforgettable high point and a warm ending (like IKEA's $1 ice cream cone right after checkout).",
      "pitfall": "Ninety-nine minutes of flawless service can be wiped out in memory by one rude argument at the register."
    },
    "related": [
      "loss_aversion",
      "availability_heur",
      "hedonic_treadmill"
    ],
    "followups": [],
    "ans": [
      [
        "在宜家暴走三小时累得腿断、排队结账烦得要命，可一出门吃到那个一块钱的甜筒冰淇淋，回家逢人就说“逛宜家真开心”。",
        true,
        "AI",
        "Three exhausting hours trudging through IKEA and a long checkout line vanish from memory the second you grab a $1 ice cream cone at the exit.",
        []
      ],
      [
        "一部两个半小时的电影前两小时节奏拖沓看得犯困，偏偏最后十分钟惊天反转燃爆全场，出影院你反手打了五星。",
        true,
        "AI",
        "A movie drags for two hours, then drops a jaw-dropping ten-minute twist at the finale—and you walk out calling it a masterpiece.",
        []
      ],
      [
        "去景区玩了一整天风景绝美，偏偏回程停车场乱收费跟保安吵了一架，一年后提起那个地方你脱口而出“千万别去，坑人”。",
        true,
        "AI",
        "A breathtaking day at a national park gets permanently filed under 'awful trip' because a parking attendant yelled at you on the way out.",
        []
      ],
      [
        "跟前任谈了三年其实大部分日子挺平淡，可分手那晚他在雨里说的话太扎心，导致我后来想起这三年全是苦的。",
        false,
        "@记忆被收尾绑架",
        "Three mostly ordinary years of a relationship got rewritten as pure misery because the breakup night was brutal.",
        []
      ]
    ]
  },
  {
    "id": "spotlight_effect",
    "cat": "psych",
    "name": "聚光灯效应",
    "nameEn": "Spotlight Effect",
    "wiki": "聚光灯效应",
    "wikiEn": "Spotlight_effect",
    "baike": "聚光灯效应",
    "def": "你以为全场的眼睛都像探照灯一样死盯着你脸上的痘，其实大家都在忙着担心自己。",
    "defEn": "You feel like a stage spotlight is locked on your every flaw, while everyone else is busy worrying about themselves.",
    "origin": {
      "source": "托马斯·季洛维奇2000年“尴尬T恤实验”：穿印着过气歌手头像T恤走进教室的大学生以为半数同学都注意到了，实际不到四分之一看过。",
      "conflict": "我们身处自己主观体验的绝对中心，误以为别人对我们的关注度和我们自己一样高。",
      "mechanism": "自我中心锚定导致过度社恐与内耗。解压心法：回想一下你此刻能不能记起昨天擦肩而过的同事穿了什么颜色的鞋——你记不住别人，别人也根本记不住你的小尴尬。",
      "pitfall": "不仅会放大你的出丑焦虑，也会让你高估别人对你换新发型、买新包的注意程度。"
    },
    "originEn": {
      "source": "Thomas Gilovich et al. (2000): students forced to wear an embarrassing Barry Manilow T-shirt guessed half the room noticed; fewer than a quarter did.",
      "conflict": "Living at the center of our own awareness makes us overestimate how much anyone else tracks our appearance or slip-ups.",
      "mechanism": "Counter social anxiety with one quick test: try recalling what shoes your coworker wore yesterday. Nobody is keeping score on you either.",
      "pitfall": "It cuts both ways—people barely notice your bad hair day, and they barely notice your brand-new designer bag either."
    },
    "related": [
      "false_consensus",
      "impostor",
      "attribution_err"
    ],
    "followups": [],
    "ans": [
      [
        "早上衬衣领口沾了一滴咖啡渍，你缩手缩脚尴尬了一整天觉得全办公室都在笑你，下班问同桌，他说“啊？你今天穿的是白衬衣吗？”",
        true,
        "AI",
        "You spend all day hiding a tiny coffee drip on your shirt, until your deskmate asks at 5 p.m., 'Wait, you were wearing white today?'",
        []
      ],
      [
        "在地铁站不小心平地绊了一跤，恨不得当场换个星球生活；其实旁边路人两秒后就把注意力转回了自己手机上的外卖进度。",
        true,
        "AI",
        "You trip on a flat subway step and want to move to another planet; two seconds later every bystander is back to checking their food delivery app.",
        []
      ],
      [
        "开会发言嘴瓢念错了一个词，散会后你复盘懊恼了一晚上，其实台下同事当时全在偷偷算晚饭吃什么。",
        true,
        "AI",
        "You agonize all night over mispronouncing one word in a meeting, while everyone in the room was silently debating what to order for dinner.",
        []
      ],
      [
        "刚剪了个狗啃刘海戴了三天帽子不敢见人，摘下帽子那天我妈都没看出来，只问我是不是瘦了。",
        false,
        "@社恐自救中",
        "I hid a botched haircut under a cap for three days; when I finally took it off, my own mom didn't even notice.",
        []
      ]
    ]
  },
  {
    "id": "impostor",
    "cat": "psych",
    "name": "冒充者综合征",
    "nameEn": "Impostor Syndrome",
    "wiki": "冒充者综合征",
    "wikiEn": "Impostor_syndrome",
    "baike": "冒充者综合征",
    "def": "明明靠真本事拿了高薪和奖杯，心里却老觉得自己是个随时会被拆穿的草包水货。",
    "defEn": "Despite real achievements, you secretly fear you're a fraud who tricked everyone and is about to be exposed.",
    "origin": {
      "source": "保琳·克兰斯与苏珊·艾姆斯1978年针对高成就女性群体的临床研究提出，后证实男女与各行业精英均普遍存在。",
      "conflict": "客观履历的持续成功，与内心将成功归因于“运气好/别人看走眼”的自我怀疑之间的撕裂。",
      "mechanism": "与达克效应刚好处于光谱两端：越专业的人越清楚自己不知道的边界有多大。应对方法是建一份“客观证据档案”，用可验证的数据和交付成果对抗主观自卑。",
      "pitfall": "它不是医学精神疾病，而是一种心理现象；爱因斯坦、玛雅·安吉罗等大师都公开承认曾深受其扰。"
    },
    "originEn": {
      "source": "Pauline Clance & Suzanne Imes (1978), originally observed in high-achieving women and later shown across genders and professions.",
      "conflict": "Objective proof of competence clashes with an inner conviction that you only succeeded by luck or charm.",
      "mechanism": "The mirror opposite of Dunning-Kruger: experts see the vast ocean of what they still don't know. Counter it with a factual 'wins log' of concrete deliverables.",
      "pitfall": "It is not a clinical disorder—even Einstein and Maya Angelou admitted feeling like frauds at the height of their careers."
    },
    "related": [
      "dunning_kruger",
      "spotlight_effect",
      "self_serving_bias"
    ],
    "followups": [],
    "ans": [
      [
        "过五关斩六将拿到大厂高薪 Offer，入职第一周每天都提心吊胆，生怕 HR 突然走过来拍肩膀说“不好意思，当初录错人了”。",
        true,
        "AI",
        "After acing five brutal interviews for a dream job, you spend week one waiting for HR to tap your shoulder and admit they hired the wrong person.",
        []
      ],
      [
        "辛辛苦苦写完论文拿了优秀答辩，心里第一念头不是“我真棒”，而是“幸好答辩老师没问到第三章那几个我不太熟的公式”。",
        true,
        "AI",
        "After passing your thesis defense with honors, your first thought isn't pride—it's relief that the committee didn't ask about chapter three.",
        []
      ],
      [
        "你拿自己后台凌乱的草稿、查了十遍搜索引擎才搞定的狼狈过程，去跟别人朋友圈里精修过的结果对比，自然觉得自己是个水货。",
        true,
        "AI",
        "You compare your messy behind-the-scenes Googling against everyone else's polished highlight reel and conclude you're faking it.",
        []
      ],
      [
        "升职当组长半年带队超额完成了 KPI，年底述职前夜我还是失眠，觉得全是今年行业风口好把我吹上来的。",
        false,
        "@总怕露馅的打工人",
        "Six months after a promotion and beating every target, I still lie awake convinced the market tailwind did all the work.",
        []
      ]
    ]
  },
  {
    "id": "barnum",
    "cat": "psych",
    "name": "巴纳姆效应",
    "nameEn": "Barnum Effect",
    "wiki": "巴纳姆效应",
    "wikiEn": "Barnum_effect",
    "baike": "巴纳姆效应",
    "def": "拿一段放全人类身上都对的废话套在你头上，你居然觉得“天呐太准了，简直在偷窥我”。",
    "defEn": "Generic descriptions that fit almost anyone feel uncannily tailored to you the moment your name is stamped on top.",
    "origin": {
      "source": "伯特伦·福勒1948年课堂实验（又称福勒效应）：给全班发完全相同的一段星座式性格评语，学生们却平均打出 4.26/5 分的“极度准确”。",
      "conflict": "模糊双面措辞（“你有时外向，有时又渴望独处”）与人类渴望被理解、主动对号入座的心理倾向一拍即合。",
      "mechanism": "冷读术三板斧：正反两头全包 + 夸奖为主夹带无伤大雅的小缺点 + 声明“专属为你测算”。破解测试法：把这段评语发给五个性格迥异的朋友，看是不是人人觉得准。",
      "pitfall": "星座运势、塔罗算命与部分娱乐化人格测试之所以让人上头，核心就靠巴纳姆句子配合确认偏误。"
    },
    "originEn": {
      "source": "Bertram Forer (1948) gave an entire class the exact same vague personality profile; students rated its personal accuracy 4.26 out of 5.",
      "conflict": "Ambiguous, two-sided statements ('you are outgoing yet sometimes crave solitude') invite readers to fill in their own memories.",
      "mechanism": "Works best when flattering, hedged on both sides, and labeled 'personalized.' Test any reading by swapping it with a friend's—if both feel accurate, it's Barnum.",
      "pitfall": "Horoscopes, psychic cold readings, and pop personality quizzes thrive on Barnum statements paired with confirmation bias."
    },
    "related": [
      "confirm_bias",
      "halo_effect",
      "availability_heur"
    ],
    "followups": [],
    "ans": [
      [
        "“你外表看起来独立坚强，其实内心深处很渴望被真正懂你的人呵护，有时开朗合群，有时又只想一个人静静。”——全地球八十亿人看完都觉得写的就是自己。",
        true,
        "AI",
        "'You look strong on the outside, yet deep down crave someone who truly gets you; you enjoy friends, yet sometimes need alone time.' Eight billion people nod in awe.",
        []
      ],
      [
        "算命先生说“你前半生吃过不少哑巴亏，明明心里善良却常被误解”，你眼泪一下就下来了——其实谁没受过点委屈呢。",
        true,
        "AI",
        "A fortune teller says 'You've quietly swallowed unfairness despite having a good heart,' and you tear up—as if anyone on earth feels differently.",
        []
      ],
      [
        "一件均码松紧带超大号卫衣，谁套上去都能穿，偏偏标签上绣了你的名字，你就深信这是量身定制的高定。",
        true,
        "AI",
        "An elastic one-size-fits-all hoodie feels like bespoke tailoring the moment someone stitches your initials on the collar.",
        []
      ],
      [
        "以前看星座运势说我本月“财帛微动，谨防小人，宜静心沉淀”，我觉得神准，后来发现换个星座点进去词儿几乎一模一样。",
        false,
        "@退坑星盘选手",
        "I swore my monthly horoscope was psychic until I clicked three other signs and noticed they were all recycled.",
        []
      ]
    ]
  },
  {
    "id": "hedonic_treadmill",
    "cat": "psych",
    "name": "享乐跑步机",
    "nameEn": "Hedonic Treadmill",
    "wiki": "享乐适应",
    "wikiEn": "Hedonic_treadmill",
    "baike": "享乐适应",
    "def": "涨薪买豪车带来的快乐保质期极短，过两个月大脑自动把高配当成新常态，幸福感又跌回原点。",
    "defEn": "The thrill of raises and upgrades fades fast as your brain resets its baseline, leaving you running in place.",
    "origin": {
      "source": "布里克曼与坎贝尔1971年提出；1978年追踪中百万美元彩票得主发现，一年后他们的日常幸福感几乎回到中奖前水平。",
      "conflict": "人类情绪系统进化来感知“变化量”而非“绝对状态”，物质升级越快，快乐阈值跟着水涨船高。",
      "mechanism": "跳下跑步机的实证方法：把钱花在“买体验与买时间”（旅行、省去通勤痛苦、陪伴亲友）而非静态奢侈品；定期制造小段“匮乏对比”与主动感恩，放慢适应速度。",
      "pitfall": "并非“赚钱没用”——摆脱贫困与安全焦虑能真实永久抬高幸福底线，跑步机主要发生在温饱之后的持续消费攀比。"
    },
    "originEn": {
      "source": "Brickman & Campbell (1971); a 1978 study found lottery winners returned close to their baseline daily happiness within a year.",
      "conflict": "Our emotional sensors evolved to detect change rather than steady states, so luxuries rapidly turn into taken-for-granted defaults.",
      "mechanism": "Slow adaptation by spending on experiences, autonomy, and removing daily friction (like long commutes) rather than static status goods.",
      "pitfall": "Money still matters hugely for escaping poverty and insecurity; the treadmill kicks in mostly on status upgrades beyond comfort."
    },
    "related": [
      "marginal_util",
      "loss_aversion",
      "peak_end"
    ],
    "followups": [],
    "ans": [
      [
        "刚买旗舰手机第一周连擦屏幕都轻手轻脚，开心得像过年；两个月后它就是一块普普通通的砖头，你又开始盯着下一代发布会流口水。",
        true,
        "AI",
        "Week one with a flagship phone feels like Christmas; by month two it's just a rectangle and you're eyeing next year's leaks.",
        []
      ],
      [
        "第一次坐商务舱兴奋地拍了三十张照，连飞十次之后，哪天坐回经济舱你觉得像受刑——快乐没多，痛苦门槛倒是变低了。",
        true,
        "AI",
        "Your first business-class flight feels magical; ten flights later it feels normal, and economy suddenly feels unbearable.",
        []
      ],
      [
        "刚进暖气房那三分钟觉得浑身幸福得冒泡，待上半小时皮肤适应了温度，你根本感觉不到暖气的存在。",
        true,
        "AI",
        "Stepping from freezing rain into a warm room feels heavenly for three minutes; half an hour later you stop noticing the heat completely.",
        []
      ],
      [
        "月薪从五千涨到两万那年我以为再也不会焦虑了，结果不到半年，我的焦虑只是从买不起奶茶无缝升级成了换不起学区房。",
        false,
        "@原地狂奔的打工人",
        "Tripling my salary didn't cure my stress—within six months I just traded worrying about groceries for worrying about a bigger mortgage.",
        []
      ]
    ]
  },
  {
    "id": "delay_gratification",
    "cat": "psych",
    "name": "延迟满足",
    "nameEn": "Delayed Gratification",
    "wiki": "延迟满足",
    "wikiEn": "Delayed_gratification",
    "baike": "延迟满足",
    "def": "按住现在立刻吃掉一颗糖的冲动，换取明天稳稳拿到两颗糖的更大回报。",
    "defEn": "Holding back an immediate small reward today to unlock a much bigger payoff later.",
    "origin": {
      "source": "沃尔特·米歇尔1970年斯坦福“棉花糖实验”：给4岁孩子一颗棉花糖，忍住15分钟不吃就能再得一颗，追踪研究发现自控策略与长期学业健康正相关。",
      "conflict": "大脑边缘系统对眼前多巴胺的狂热（双曲贴现），与前额叶皮层规划长远利益之间的拉锯战。",
      "mechanism": "米歇尔后续揭示的关键不是“死忍硬扛”，而是“冷认知转移”（把棉花糖想象成白云、转过身不看它）以及环境信任度——孩子只有确信大人真的守信用才会等待。",
      "pitfall": "2018年复现研究修正了“纯靠意志力决定一生”的鸡汤：家庭经济安全感与环境可预测性同样极大影响孩子敢不敢等待。"
    },
    "originEn": {
      "source": "Walter Mischel's Stanford Marshmallow Experiment (1970): preschoolers who waited 15 minutes earned a second treat; follow-ups linked strategic self-control to later outcomes.",
      "conflict": "The limbic system craves instant dopamine (hyperbolic discounting) while the prefrontal cortex plans for future payoffs.",
      "mechanism": "Success relies less on white-knuckle willpower than on attention design (hiding temptation) and trusting that the future reward is reliable.",
      "pitfall": "Later replications showed environment matters too: if promises are routinely broken, grabbing the one sure marshmallow is actually rational."
    },
    "related": [
      "flow_state",
      "loss_aversion",
      "opp_cost"
    ],
    "followups": [],
    "ans": [
      [
        "发工资当天忍住没把购物车一键清空，而是先把三成转进定投账户，五年后攒出了一笔随时敢辞职的底气。",
        true,
        "AI",
        "Moving 30% of every paycheck into index funds before opening shopping apps buys you walk-away freedom five years later.",
        []
      ],
      [
        "种果树的人头三年浇水剪枝一个果子也吃不到，邻居笑他傻；等到第五年满院子挂满桃子，他躺着吃都吃不完。",
        true,
        "AI",
        "Planting an orchard yields zero fruit for three years while neighbors laugh—until year five when the branches bend under peaches.",
        []
      ],
      [
        "想戒掉边学习边刷手机，靠咬牙死盯手机屏幕忍住不点基本必败，直接把手机锁进隔壁房间才是最省力的延迟满足。",
        true,
        "AI",
        "Staring at your phone and trying to resist it burns willpower fast; leaving it in another room makes patience effortless.",
        []
      ],
      [
        "以前健身三天没看到腹肌就放弃吃宵夜，后来逼自己只盯着三个月后的体检报告，熬过头两周居然真把习惯养成了。",
        false,
        "@终于坚持下来的胖子",
        "I used to quit dieting after three days with no visible abs; shifting my focus to a 90-day checkup finally broke the cycle.",
        []
      ]
    ]
  },
  {
    "id": "groupthink",
    "cat": "psych",
    "name": "群体思维",
    "nameEn": "Groupthink",
    "wiki": "群体思维",
    "wikiEn": "Groupthink",
    "baike": "群体思维",
    "def": "一群聪明人坐在一起开会，为了维持一团和气没人敢当刺头，结果全票通过了一个蠢决定。",
    "defEn": "Smart people in a room value harmony so much that nobody voices doubts, unanimously rubber-stamping a disaster.",
    "origin": {
      "source": "欧文·贾尼斯1972年分析猪湾入侵与挑战者号等历史决策灾难后提出，揭示高度凝聚团队的集体盲区。",
      "conflict": "团队内部追求共识与归属感的舒适，压倒了对方案致命漏洞的理性批判。",
      "mechanism": "防群体思维四招：① 领导最后表态，绝不先定调；② 专门指派“魔鬼代言人”（红队）只负责找茬；③ 重要决议先匿名书面投票再公开讨论；④ 引入外部独立顾问。",
      "pitfall": "并不是“人多主意好”；没有异议保护机制的闭门会议，人越多反而越容易把错误共识放大成绝对真理。"
    },
    "originEn": {
      "source": "Irving Janis (1972), coined after analyzing historic blunders like the Bay of Pigs invasion where cohesive teams suppressed dissent.",
      "conflict": "The comfort of group harmony and conformity overrides critical scrutiny of fatal flaws.",
      "mechanism": "Prevent it by having leaders speak last, appointing an official devil's advocate, collecting anonymous written votes first, and inviting outside critics.",
      "pitfall": "More heads aren't always better—without psychological safety for dissent, a larger room just amplifies shared blind spots."
    },
    "related": [
      "bystander",
      "confirm_bias",
      "false_consensus"
    ],
    "followups": [],
    "ans": [
      [
        "老板开会一上来先拍板“我觉得这个新产品肯定爆，大家畅所欲言”，下面八个高管谁也不想当第一个扫兴的人，全票鼓掌通过，半年后亏掉两千万。",
        true,
        "AI",
        "A CEO opens with 'I love this launch plan—thoughts?' Nobody wants to be the buzzkill, everyone applauds, and the product burns millions.",
        []
      ],
      [
        "皇帝没穿衣服游街，每个大臣心里都犯嘀咕，但看左右同僚都在夸布料华丽，生怕说真话显得自己愚蠢，只好跟着一起鼓掌。",
        true,
        "AI",
        "Every minister suspects the emperor is naked, yet seeing peers praise the fabric makes everyone clap rather than look foolish.",
        []
      ],
      [
        "十个人聚餐选餐厅，第一个人提议吃重辣火锅，其实有六个人不能吃辣，但怕扫兴全说“我随便”，结果大半桌人涮白开水。",
        true,
        "AI",
        "One friend pitches blazing-hot chili pot; six people who hate spice say 'sounds great!' to keep the peace and end up eating plain rice.",
        []
      ],
      [
        "之前团队做大改版，其实我和两个研发都觉得交互太绕，但评审会上没人先举手，散会后私聊才发现大家全在吐槽同一个问题。",
        false,
        "@不敢先开口的PM",
        "Three of us spotted the exact same UX flaw in the redesign, stayed quiet in the review, and only admitted it over coffee afterward.",
        []
      ]
    ]
  },
  {
    "id": "availability_heur",
    "cat": "psych",
    "name": "可得性启发",
    "nameEn": "Availability Heuristic",
    "wiki": "可得性启发",
    "wikiEn": "Availability_heuristic",
    "baike": "可得性启发",
    "def": "大脑懒得查真实概率，哪件事画面太震撼、刚在新闻里刷到，就觉得它明天准会砸自己头上。",
    "defEn": "Your brain judges how likely something is by how easily dramatic examples pop into your head.",
    "origin": {
      "source": "特沃斯基与卡尼曼1973年提出：问人英语里 K 在首字母还是第三位多，大多数人答首字母（因为更好想），其实第三位的词多出两倍。",
      "conflict": "记忆提取的轻松程度（鲜活、近期、媒体狂报），与事件在统计上的真实发生频率严重错位。",
      "mechanism": "新闻媒体的生存法则恰恰是“越罕见越恐怖越上头条”，与大脑可得性启发形成完美共振。纠偏法：做风险判断时强制查真实基准率（分母数据），别用热搜数量当概率。",
      "pitfall": "并不是“记性好”，而是戏剧化的极端画面在脑子里占了太大内存，挤掉了平淡无奇的大多数事实。"
    },
    "originEn": {
      "source": "Tversky & Kahneman (1973): people guessed more English words start with K than have K as the third letter—simply because starting words come to mind faster.",
      "conflict": "How vividly or recently an example comes to mind gets mistaken for how probable it actually is.",
      "mechanism": "News headlines spotlight rare disasters, feeding this bias. Counter it by checking base-rate statistics instead of mental vividness.",
      "pitfall": "Dramatic outliers hog memory space and crowd out boring, far more common everyday risks."
    },
    "related": [
      "bayes",
      "survivor",
      "confirm_bias"
    ],
    "followups": [],
    "ans": [
      [
        "刚看完空难新闻，吓得你退掉机票改坐长途大巴——其实按每公里死亡率算，坐大巴的风险比坐民航客机高出几十倍。",
        true,
        "AI",
        "After watching plane-crash footage all week, you cancel your flight and drive 600 miles—even though highway driving is orders of magnitude deadlier.",
        []
      ],
      [
        "海边旅游前看了两眼鲨鱼咬人纪录片，下水时杯弓蛇影，却完全没抹防晒霜——其实晒伤和溺水的概率比遇鲨鱼高一万倍。",
        true,
        "AI",
        "A shark clip makes you scan the waves in terror while skipping sunscreen and ignoring rip currents that are thousands of times more dangerous.",
        []
      ],
      [
        "刷了一晚上的“离婚出轨热搜”，合上手机觉得全天下婚姻都在崩溃；其实几千万对平淡过日子的夫妻根本不会上热搜。",
        true,
        "AI",
        "Binging viral breakup threads convinces you modern marriage is doomed—because millions of happy couples never trend on social media.",
        []
      ],
      [
        "每次坐高铁前刷到手机电池爆炸的新闻，我都会盯着兜里充电宝看一路，平时抽烟喝酒熬夜倒是心大得很。",
        false,
        "@风险评估倒挂人",
        "One viral video of a battery fire makes me stare nervously at my power bank, while I calmly ignore the actual health risks of skipping sleep.",
        []
      ]
    ]
  },
  {
    "id": "endowment_effect",
    "cat": "psych",
    "name": "禀赋效应",
    "nameEn": "Endowment Effect",
    "wiki": "禀赋效应",
    "wikiEn": "Endowment_effect",
    "baike": "禀赋效应",
    "def": "同一个破杯子，买之前你最多肯出十块，一旦揣进自己兜里变成“我的”，给五十你都不卖。",
    "defEn": "Once you own something, you instantly value it far more than you would ever pay to buy it.",
    "origin": {
      "source": "理查德·塞勒1980年命名；卡尼曼等1990年“马克杯实验”证实：刚随机分到杯子的学生要价是买家出价的两倍以上。",
      "conflict": "传统经济学认为物品价值与归属权无关，但人类一旦拥有某物，卖出它就被大脑编码成“割肉损失”。",
      "mechanism": "本质是损失厌恶与所有权依恋的产物。反制提问法（断舍离神句）：“如果我现在没有这件东西，我今天愿意花同样价钱把它买回来吗？”不愿意就果断出手。",
      "pitfall": "商家提供“30天免费试用”和“先享后付”绝不是做慈善，而是专门让你在家里摸出所有权情感后舍不得退货。"
    },
    "originEn": {
      "source": "Richard Thaler (1980); Kahneman, Knetsch & Thaler (1990) showed students gifted a coffee mug demanded more than twice what buyers were willing to pay.",
      "conflict": "Standard economics says an item's worth shouldn't change with ownership, yet parting with what's 'yours' triggers loss aversion.",
      "mechanism": "Break the spell with one question: 'If I didn't own this today, would I pay this much cash to buy it?' If not, let it go.",
      "pitfall": "30-day free home trials aren't charity—they let psychological ownership take root so returning the item feels like a painful loss."
    },
    "related": [
      "loss_aversion",
      "sunk",
      "coase_theorem"
    ],
    "followups": [],
    "ans": [
      [
        "刚买的新车挂二手平台，你总觉得“自己开过特别爱惜”值 15 万，可换你当买家看到一模一样的车，最多肯出 12 万。",
        true,
        "AI",
        "You list your used car for $22,000 because you babied it, yet as a buyer you wouldn't pay a penny over $18,000 for the exact same car.",
        []
      ],
      [
        "网店给你“免费试穿 7 天不满意包邮退”，衣服挂进衣柜那一刻大脑就觉得“已经是我的了”，哪怕略显紧身最后也懒得退。",
        true,
        "AI",
        "Once a 'try free for 7 days' jacket hangs in your closet, your brain marks it as yours—and sending it back feels like losing something.",
        []
      ],
      [
        "家里压箱底三年没穿过的旧外套，扔了觉得亏了八百块；其实去二手市场问一圈，二十块都没人收。",
        true,
        "AI",
        "You guard an unworn coat in your closet like it's worth $200, even though nobody at a garage sale would offer $10 for it.",
        []
      ],
      [
        "自己写的方案哪怕千疮百孔，被同事改两行我都心疼得像割肉，后来才发现我舍不得的不是方案好，是那三个通宵。",
        false,
        "@舍不得删稿的写手",
        "Even when my draft is bloated, cutting two paragraphs feels like surgery—not because they're brilliant, but because I wrote them.",
        []
      ]
    ]
  },
  {
    "id": "reactance",
    "cat": "psych",
    "name": "心理抗拒",
    "nameEn": "Psychological Reactance",
    "wiki": "逆反心理",
    "wikiEn": "Reactance_(psychology)",
    "baike": "逆反心理",
    "def": "本来对某件事毫无兴趣，可只要有人强硬禁止你碰，你瞬间浑身发痒非干不可。",
    "defEn": "You didn't even care about something—until someone forbade it, instantly making it irresistible.",
    "origin": {
      "source": "杰克·布雷姆1966年提出“心理抗拒理论”，解释当个体感知到自由选择权受威胁时触发的反向夺回冲动。",
      "conflict": "外部强制命令剥夺了自主感，大脑通过“偏要对着干”来证明自己依然拥有自由意志。",
      "mechanism": "说服高手的反向做法：永远给对方保留自主权（如在建议结尾加一句“决定权完全在你”），或提供两个你都能接受的选项让对方自己挑，把命令变成选择。",
      "pitfall": "俗称“禁果效应”：生硬封禁往往是在免费替被禁物做全网最强广告。"
    },
    "originEn": {
      "source": "Jack Brehm (1966) proposed Psychological Reactance Theory: perceived threats to personal freedom spark an urge to restore autonomy by doing the opposite.",
      "conflict": "Blunt commands strip away agency, driving people to push back simply to prove they are still in charge.",
      "mechanism": "Persuasion works better when preserving choice—offer two acceptable options or explicitly remind the person 'it's completely up to you.'",
      "pitfall": "Also fuels the 'forbidden fruit' effect: loudly banning something often becomes its most effective free advertising."
    },
    "related": [
      "cobra_effect",
      "mere_exposure",
      "framing_effect"
    ],
    "followups": [],
    "ans": [
      [
        "公园草坪立块牌子写“油漆未干，严禁触摸”，九成路过的人都忍不住伸一根手指轻轻点一下确认到底干没干。",
        true,
        "AI",
        "Put a 'Wet Paint — Do Not Touch' sign on a bench and nine out of ten passersby tap it with a fingertip just to check.",
        []
      ],
      [
        "本来周末打算在家乖乖写作业，刚坐下我妈推门吼一句“今天不准玩游戏，赶紧写作业！”，我瞬间把笔一摔只想开一把。",
        true,
        "AI",
        "You were about to clean your room anyway—until someone barked 'Go clean your room right now!' and killed every ounce of motivation.",
        []
      ],
      [
        "一部原本默默无闻的小说被某地宣布列为禁书后，一周内盗版销量翻了五十倍。",
        true,
        "AI",
        "An obscure book barely sold a hundred copies until a committee banned it—then it topped bestseller lists overnight.",
        []
      ],
      [
        "给娃讲道理说“不许吃糖”他哭着非要吃；换成“今天你可以自己选，是饭前吃一颗还是饭后吃一颗”，他痛快选了饭后。",
        false,
        "@带娃谈判专家",
        "Telling my toddler 'No candy!' triggers a meltdown; asking 'Do you want one piece after lunch or after dinner?' gets instant peace.",
        []
      ]
    ]
  },
  {
    "id": "self_serving_bias",
    "cat": "psych",
    "name": "自利偏差",
    "nameEn": "Self-Serving Bias",
    "wiki": "自利偏差",
    "wikiEn": "Self-serving_bias",
    "baike": "自利偏差",
    "def": "赢了全靠我英明神武、实力超群，输了全怪裁判黑哨、队友拖后腿、大环境不行。",
    "defEn": "Wins prove your brilliance; losses are always the ref's fault, bad teammates, or unlucky timing.",
    "origin": {
      "source": "社会心理学20世纪60–70年代归因研究确立，米勒与罗斯1975年系统综述，证实自我保护动机扭曲成败归因。",
      "conflict": "客观复盘需要诚实认错，但保护自尊的本能驱使大脑把功劳揽进怀里、把锅甩到窗外。",
      "mechanism": "复盘破局法：牛市赚钱或项目顺风时，强制追问“里面有多少是运气的成分？”；遭遇滑铁卢时，先问“抛开外界因素，我本可以做对哪一步？”。",
      "pitfall": "长期沉溺自利偏差的人会丧失真实纠错能力，在运气退潮时摔得最惨。"
    },
    "originEn": {
      "source": "Established in 1960s–70s attribution research (reviewed by Miller & Ross, 1975), showing ego protection systematically skews how we explain wins and losses.",
      "conflict": "Honest learning demands owning mistakes, while self-esteem pushes us to claim credit and outsource blame.",
      "mechanism": "Flip your post-mortem habit: during big wins, ask how much was tailwind; during losses, isolate the one lever you controlled.",
      "pitfall": "Chronic self-serving bias blinds you to real skill gaps until luck finally runs out."
    },
    "related": [
      "attribution_err",
      "dunning_kruger",
      "cog_dissonance"
    ],
    "followups": [],
    "ans": [
      [
        "牛市里闭着眼买什么都涨，散户坚信自己是股神附体；熊市腰斩时，人人怒骂庄家恶意砸盘和宏观政策不给力。",
        true,
        "AI",
        "In a bull market every amateur feels like a genius investor; in a crash it's suddenly market manipulation and the Fed's fault.",
        []
      ],
      [
        "打麻将胡了一把大牌，你摸着下巴点评“我算准了上家要打这张”；点炮输光了，你把牌一推说“今天手气真背，座位风水不对”。",
        true,
        "AI",
        "When you win a poker hand it's 'reading the table'; when you bust out it's 'the most rigged deck in history.'",
        []
      ],
      [
        "期末考了 95 分发朋友圈“熬夜刷题没白费”，考了 55 分立刻吐槽“老师出题超纲太偏了”。",
        true,
        "AI",
        "Scoring 95% proves your study system works; scoring 55% proves the professor wrote trick questions.",
        []
      ],
      [
        "以前带项目业绩涨了我觉得自己管理有方，直到调去冷门业务线同样干法却惨败，才承认当年八成是靠老平台流量。",
        false,
        "@被现实敲醒的经理",
        "I credited my leadership for hitting quota—until I moved to a tougher division, ran the same playbook, and realized the old brand carried me.",
        []
      ]
    ]
  },
  {
    "id": "overjustification",
    "cat": "psych",
    "name": "过度理由效应",
    "nameEn": "Overjustification Effect",
    "wiki": "过度理由效应",
    "wikiEn": "Overjustification_effect",
    "baike": "过度理由效应",
    "def": "本来发自内心热爱的事，一旦被强行塞上金钱奖赏，热爱反而死了——哪天停发钱，立马不想干了。",
    "defEn": "Paying someone for something they already loved doing kills the joy—the moment the reward stops, they quit.",
    "origin": {
      "source": "爱德华·德西1971年及莱珀、格林与尼斯贝特1973年幼儿园画画实验：事前许诺“画完发奖状”的孩子，两周后在自由时间画画的意愿反倒暴跌。",
      "conflict": "外在物质激励挤出了原本纯粹的内在乐趣（“原来我画画是为了拿奖，不是因为好玩”）。",
      "mechanism": "管理与育儿铁律：对已经靠兴趣自驱的事，少用“事前条件式悬赏”（干完给你十块），改用“事后意外认可”与能力反馈，保护内在动机。",
      "pitfall": "外在奖励对枯燥机械活非常有效，但它对创意、探索与热爱型任务往往是毒药。"
    },
    "originEn": {
      "source": "Edward Deci (1971) and Lepper, Greene & Nisbett (1973): preschoolers promised an award for drawing drew far less during free play once rewards ended.",
      "conflict": "External rewards crowd out intrinsic joy, reframing a passion into a chore ('I only do this for the prize').",
      "mechanism": "Avoid 'if-then' bribes for activities people already enjoy; offer unexpected appreciation and mastery feedback instead.",
      "pitfall": "Extrinsic incentives work fine for dull, repetitive chores, but quietly poison curiosity and creative hobbies."
    },
    "related": [
      "flow_state",
      "goodhart",
      "cobra_effect"
    ],
    "followups": [],
    "ans": [
      [
        "老人嫌楼下小孩天天踢球太吵，先每天给每人发十块钱夸他们踢得好，一周后改成五块，再改成一块，最后不发钱——小孩气呼呼说“一分钱不给谁替你踢球”全散了。",
        true,
        "AI",
        "An old man paid noisy kids $5 a day to play outside his window, then cut it to $1, then $0—the kids stormed off refusing to play for free.",
        []
      ],
      [
        "本来周末最爱随手画画解压，后来咬牙签了日更接单协议每天必须交稿换稿费，半年后看见画笔就想吐。",
        true,
        "AI",
        "Sketching on weekends used to recharge you—until you turned it into a daily paid gig and couldn't bear touching a pencil off the clock.",
        []
      ],
      [
        "孩子本来爱看课外书，家长非定规矩“读完一本奖二十块”，结果娃开始专挑字少页薄的书糊弄，一停发钱干脆不看了。",
        true,
        "AI",
        "Paying a kid $5 per book turns a natural reader into a speed-skimmer hunting for the thinnest picture books—and they stop reading when payments end.",
        []
      ],
      [
        "把爱吃的烘焙做成私房甜品店后，我现在连自己过生日都不想碰烤箱，热爱一旦标上单价就变味了。",
        false,
        "@把爱好干成主业的人",
        "Turning my weekend baking hobby into a side business ruined it—now I buy store cake on my own birthday.",
        []
      ]
    ]
  },
  {
    "id": "false_consensus",
    "cat": "psych",
    "name": "虚假同感偏差",
    "nameEn": "False Consensus Effect",
    "wiki": "虚假共识效应",
    "wikiEn": "False_consensus_effect",
    "baike": "虚假共识效应",
    "def": "自己怎么想、怎么选，就下意识以为大街上大多数正常人也跟自己想的一模一样。",
    "defEn": "You assume most reasonable people share your tastes, habits, and opinions—far more than they actually do.",
    "origin": {
      "source": "李·罗斯、格林与豪斯1977年“三明治广告牌”实验：愿意挂牌逛校园的学生估计62%的同学也会答应，拒绝的学生则估计67%的人都会拒绝。",
      "conflict": "我们最熟悉自己的想法，加上社交圈同温层效应，让人严重高估个人观点的普遍性。",
      "mechanism": "产品经理与创业者头号大坑：千万别说“我觉得这功能人人都会用”。破局靠走出去做真实陌生用户访谈与小步数据实验，用统计分布取代“我觉得”。",
      "pitfall": "不仅体现在价值观争吵，连“甜豆花还是咸豆花”这种日常习惯里，人人都容易把少数派当成全人类常识。"
    },
    "originEn": {
      "source": "Lee Ross, Greene & House (1977): students who agreed to wear a 'Eat at Joe's' sandwich board guessed 62% of peers would too; those who refused guessed 67% would refuse.",
      "conflict": "Our own beliefs are always top-of-mind and echoed by like-minded friends, inflating how universal we think they are.",
      "mechanism": "A fatal trap for product builders ('everyone wants this feature'). Replace 'I think' with blind user testing outside your social bubble.",
      "pitfall": "It shapes everything from politics to food habits—making local customs feel like universal common sense."
    },
    "related": [
      "spotlight_effect",
      "confirm_bias",
      "groupthink"
    ],
    "followups": [],
    "ans": [
      [
        "程序员自己觉得命令行操作多优雅高效，做出来给普通用户用，结果 99% 的用户打开黑框三秒钟直接点了右上角关闭。",
        true,
        "AI",
        "An engineer thinks keyboard-only commands are obviously intuitive—then 99% of normal users close the app in three seconds.",
        []
      ],
      [
        "刷了半个月算法推送的同温层帖子，真以为全网都在声讨某件事，出门问了五个楼下邻居，居然没一个人听说过。",
        true,
        "AI",
        "After two weeks in an algorithmic echo chamber you think the whole country is outraged—then five neighbors haven't even heard the story.",
        []
      ],
      [
        "老板自己凌晨一点爱回工作邮件，便理所当然觉得“有上进心的年轻人肯定都享受深夜拼搏”。",
        true,
        "AI",
        "A night-owl founder loves answering emails at 1 a.m. and sincerely assumes every ambitious employee thrives on midnight pings too.",
        []
      ],
      [
        "以前我一直以为全中国冬天睡觉都穿秋裤，直到上大学去北方宿舍，全屋三个室友看我的眼神像看外星人。",
        false,
        "@南北生活习惯冲击",
        "I grew up assuming everyone wore pajamas under heavy blankets until college roommates stared at me like an alien.",
        []
      ]
    ]
  },
  {
    "id": "opp_cost",
    "cat": "econ",
    "name": "机会成本",
    "nameEn": "Opportunity Cost",
    "wiki": "机会成本",
    "wikiEn": "Opportunity_cost",
    "baike": "机会成本",
    "def": "选了 A 的真实代价，不只是你掏出去的钱，更是你为了选 A 而被迫放弃的最好那个 B。",
    "defEn": "The true cost of choosing A isn't just the price tag—it's the best alternative B you gave up to get it.",
    "origin": {
      "source": "奥地利学派弗里德里希·冯·维塞尔1914年正式提出，成为现代经济学决策分析的第一铁律。",
      "conflict": "会计账本只算掏出兜的显性现金，却漏算了时间、场地与资金原本可以赚到的最高隐性收益。",
      "mechanism": "正确算账公式：经济利润 = 账面利润 − 机会成本。自己开店哪怕账面月赚一万，若放弃了月薪两万的工作，其实每月净亏一万。",
      "pitfall": "机会成本只算“被放弃的次优那一个”，不是把所有落选方案的价值全都加起来。"
    },
    "originEn": {
      "source": "Coined by Friedrich von Wieser (1914) in the Austrian School; the foundational lens of all economic trade-offs.",
      "conflict": "Accounting tracks only cash spent, ignoring the highest-value use your time, capital, or space could have earned instead.",
      "mechanism": "Economic profit = accounting profit minus opportunity cost. A shop netting $4k/month while you gave up an $8k/month job is actually losing $4k/month.",
      "pitfall": "It counts only the single best forgone alternative—not the sum of every option you didn't pick."
    },
    "related": [
      "comp_adv",
      "sunk",
      "delay_gratification"
    ],
    "followups": [],
    "ans": [
      [
        "辞掉年薪三十万的工作去开咖啡馆，年底一算房租水电净赚十万还挺开心——其实加上你放弃的工资，今年实打实倒亏二十万。",
        true,
        "AI",
        "Quitting a $120k job to run a cafe that clears $40k in profit feels like winning—until you count the $80k net loss in forgone salary.",
        []
      ],
      [
        "为了省十块钱外卖配送费，顶着大太阳步行四十分钟去自取，结果耽误了一个本来能赚三百块的私单。",
        true,
        "AI",
        "Walking forty minutes in the heat to save a $3 delivery fee costs you an hour you could have billed at $80.",
        []
      ],
      [
        "免费领了一张偏远郊区的景点门票，看似一分没花，可搭进去整整一个晴朗的周六和来回三小时堵车，这趟其实贵得很。",
        true,
        "AI",
        "A 'free' ticket to a mediocre show two hours away isn't free—it costs your entire Saturday evening.",
        []
      ],
      [
        "我家把市中心空着的商铺拿来给自己堆杂物，我妈说“反正是自家房子不要房租”，其实每月少收的两万租金就是这堆旧纸箱的房租。",
        false,
        "@帮家里算账的儿子",
        "Using our downtown storefront as free storage for old boxes isn't free—those boxes are paying $3,000 a month in lost rent.",
        []
      ]
    ]
  },
  {
    "id": "marginal_util",
    "cat": "econ",
    "name": "边际效用递减",
    "nameEn": "Diminishing Marginal Utility",
    "wiki": "边际效用递减法则",
    "wikiEn": "Marginal_utility",
    "baike": "边际效用递减法则",
    "def": "饿极了吃第一口包子像升天，吃到第五个已经味同嚼蜡，再塞第六个反而想吐。",
    "defEn": "The first slice of pizza feels heavenly when you're starving; by the fifth it's meh, and the sixth hurts.",
    "origin": {
      "source": "赫尔曼·戈森1854年提出（戈森第一定律），后经杰文斯、门格尔与瓦尔拉斯边际革命重塑现代价值理论。",
      "conflict": "物品定价不取决于总用处（水比钻石重要得多），而取决于“多拥有最后一单位”带来的新增满足感。",
      "mechanism": "解释了经典“水与钻石悖论”：水虽救命但满街都是，多一杯的边际效用接近零；钻石极稀缺，多一颗的边际效用极高。消费策略：把预算分散在多件高边际爽点上，别死磕同一项。",
      "pitfall": "仅在“一定时间与消费场景内”成立；偶尔也存在前期递增阶段（如集邮差最后一张凑齐一整套）。"
    },
    "originEn": {
      "source": "Hermann Gossen (1854) and the 1870s Marginal Revolution (Jevons, Menger, Walras), solving the classic water-diamond paradox.",
      "conflict": "Prices reflect the value of one additional unit—not the total usefulness of the whole category.",
      "mechanism": "Water is essential yet abundant, so one extra glass has near-zero marginal value; diamonds are scarce, so one more carries high marginal value.",
      "pitfall": "Applies within a given consumption window; collector sets can briefly show increasing marginal value on the final missing piece."
    },
    "related": [
      "hedonic_treadmill",
      "price_discrim",
      "opp_cost"
    ],
    "followups": [],
    "ans": [
      [
        "沙漠里快渴死时第一瓶矿泉水值一万块，喝到第二瓶值十块，递给你第五瓶时你只会嫌它沉得慌。",
        true,
        "AI",
        "In the desert, the first bottle of water is worth a fortune, the second is nice, and the fifth is just dead weight in your backpack.",
        []
      ],
      [
        "连吃三顿顶级和牛烤肉，第一顿每一口都在发光，第三顿夹起一块只想配碗白粥咸菜。",
        true,
        "AI",
        "Wagyu steak on night one is pure bliss; by night three in a row, all you want is plain toast and soup.",
        []
      ],
      [
        "月薪从五千涨到一万五，生活质量脱胎换骨；可从十万涨到十一万，增加的同样是一万块，带来的快乐却薄得像张纸。",
        true,
        "AI",
        "An extra $2,000 a month transforms life when you earn $2,000, yet barely registers when you already earn $30,000.",
        []
      ],
      [
        "奶茶店搞第二杯半价不是老板良心发现，是因为喝完第一杯后你对第二杯的渴望已经腰斩，不打折你根本不会买。",
        false,
        "@奶茶经济学者",
        "Buy-one-get-one-half-off boba isn't generosity—the shop knows your craving for cup two is already half dead.",
        []
      ]
    ]
  },
  {
    "id": "tragedy_commons",
    "cat": "econ",
    "name": "公地悲剧",
    "nameEn": "Tragedy of the Commons",
    "wiki": "公地悲剧",
    "wikiEn": "Tragedy_of_the_commons",
    "baike": "公地悲剧",
    "def": "一块谁都能免费放羊的公共草场，每人多放一只自己全赚、草皮毁了大家平摊，最后全村一起饿死。",
    "defEn": "When a shared resource is free for all, each person grabs extra for themselves until the whole commons collapses.",
    "origin": {
      "source": "生态学家加勒特·哈丁1968年在《科学》发表同名论文（溯源1833年劳埃德牧场寓言），成为公共资源治理经典模型。",
      "conflict": "个人独占全部新增收益（+1），却只承担一小部分资源枯竭成本（-1/N），个体理性汇成集体毁灭。",
      "mechanism": "三大破局方案：① 明晰产权私有化（草场分户包干）；② 政府配额与征税监管（休渔期、碳排放权）；③ 埃莉诺·奥斯特罗姆（2009年诺奖）证明的“社区自治契约+同行监督”。",
      "pitfall": "公共资源并非注定灭亡——奥斯特罗姆用瑞士高山牧场和日本林地证明，只要边界清晰、违规有罚，自治同样能永续。"
    },
    "originEn": {
      "source": "Garrett Hardin (1968) in Science (echoing William Forster Lloyd, 1833), modeling the collapse of unregulated shared resources.",
      "conflict": "Each user pockets 100% of the extra gain while spreading the depletion cost across everyone else.",
      "mechanism": "Solved via private property rights, public regulation/quotas (fishing seasons, carbon caps), or Elinor Ostrom's self-governing local commons with clear rules and sanctions.",
      "pitfall": "Commons are not doomed automatically—Ostrom won the Nobel Prize showing tight-knit communities sustain shared forests and fisheries for centuries."
    },
    "related": [
      "free_rider",
      "externality",
      "nash"
    ],
    "followups": [],
    "ans": [
      [
        "公海捕鱼没人管，每艘渔船都想着“我不捞明天别人也捞光了”，于是越捞越狠，三年后整片海域连鱼苗都不剩。",
        true,
        "AI",
        "In unregulated open waters, every trawler figures 'if I don't haul it today, someone else will'—until the entire fishery dies out.",
        []
      ],
      [
        "公司茶水间免费无限量供应进口胶囊咖啡，本来够全层喝一个月，结果有人天天顺手抓一把装包带回家，三天就被薅空，行政干脆取消了福利。",
        true,
        "AI",
        "A free office snack bar meant to last a month gets emptied in three days by a few people stuffing backpacks—until management cancels snacks for everyone.",
        []
      ],
      [
        "景区免费洗手间的抽纸没人看管，总有人扯出两米裹手带走，最后真正急用的人面对空纸筒干瞪眼。",
        true,
        "AI",
        "Unmonitored free park restrooms lose entire toilet-paper rolls to hoarders, leaving everyone else stranded.",
        []
      ],
      [
        "小区刚装了免费公共充电桩，几辆僵尸电车充完电死占车位三天不挪，物业后来改成超时每分钟收一块钱，车位瞬间全流通了。",
        false,
        "@小区业主代表",
        "Free apartment EV chargers stayed clogged by idle cars for days—until a $0.50/minute overtime fee cleared every bay overnight.",
        []
      ]
    ]
  },
  {
    "id": "moral_hazard",
    "cat": "econ",
    "name": "道德风险",
    "nameEn": "Moral Hazard",
    "wiki": "道德风险",
    "wikiEn": "Moral_hazard",
    "baike": "道德风险",
    "def": "一旦闯祸的账单有人替你兜底，你干活开车立刻就变浪了，反正出事亏的是别人。",
    "defEn": "The moment someone else absorbs the downside of your mistakes, you start taking way more reckless risks.",
    "origin": {
      "source": "源于19世纪保险业，肯尼斯·阿罗1963年引入主流经济学，揭示信息不对称下的“事后行为扭曲”。",
      "conflict": "风险制造者享受冒险收益，却把失败后果转嫁给保险公司、股东或纳税人。",
      "mechanism": "制度防线：① 设置免赔额与共付比例（让你自己也得肉疼一部分）；② 风险与保费动态挂钩（出险来年涨保费）；③ 利益绑定（高管股权锁定期、禁止无限兜底）。",
      "pitfall": "别被“道德”二字带偏——它不是指人品败坏，而是任何正常人在“亏了不归我、赚了全归我”的规则下都会做出的激励反应。"
    },
    "originEn": {
      "source": "Born in 19th-century insurance and formalized by Kenneth Arrow (1963) as post-contractual hidden action under asymmetric information.",
      "conflict": "One party captures the upside of risk-taking while shifting the bill for disaster onto insurers, shareholders, or taxpayers.",
      "mechanism": "Curbed through deductibles and co-pays (skin in the game), experience-rated premiums, and clawbacks on reckless executives.",
      "pitfall": "Despite the word 'moral,' it's not about evil people—it's predictable rational behavior whenever incentives decouple risk from consequence."
    },
    "related": [
      "principal_agent",
      "lemon",
      "goodhart"
    ],
    "followups": [],
    "ans": [
      [
        "租来的全险免赔车过减速带根本不踩刹车，换作开自己刚买的私家车，连轧颗石子都得心疼减速。",
        true,
        "AI",
        "People fly over speed bumps in a fully insured rental car, yet crawl over pebbles in their own car.",
        []
      ],
      [
        "大银行知道自己“大到不能倒”，出事政府肯定拿纳税人的钱救场，于是拼命加杠杆赌高收益：赌赢发天价奖金，赌输全民买单。",
        true,
        "AI",
        "Too-big-to-fail banks bet recklessly knowing taxpayers will bail them out: heads they collect huge bonuses, tails the public pays.",
        []
      ],
      [
        "买了不限次数的手机碎屏险后，你再也没买过保护壳，随手把手机往桌上扔得啪啪响。",
        true,
        "AI",
        "Once you buy zero-deductible phone insurance, you toss the case in a drawer and fling your phone onto granite counters.",
        []
      ],
      [
        "给老家亲戚借钱从来不催还，结果他拿去盲目加盟奶茶店亏光又来借；后来立字据约定亏了按市价抵押他车，他做调研比谁都仔细。",
        false,
        "@吃过兜底亏的人",
        "As long as I quietly bailed out my cousin's bad bets, he kept gambling; once his own car was collateral, he suddenly read every contract.",
        []
      ]
    ]
  },
  {
    "id": "externality",
    "cat": "econ",
    "name": "外部性",
    "nameEn": "Externality",
    "wiki": "外部性",
    "wikiEn": "Externality",
    "baike": "外部性",
    "def": "你的行为悄悄让无辜路人替你买单（或白捡便宜），但这些账单和收益全没算进你的价格里。",
    "defEn": "Side effects of your actions spill onto innocent bystanders—costs you don't pay or benefits you don't collect.",
    "origin": {
      "source": "阿瑟·庇古1920年《福利经济学》系统提出，指出市场失灵的核心原因之一是私人成本与社会成本脱节。",
      "conflict": "工厂只付电费煤费却把黑烟排给全城吸（负外部性），养蜂人免费帮果园授粉却收不到钱（正外部性）。",
      "mechanism": "将外部性“内部化”的三大工具：① 庇古税（对排污、烟草、拥堵征税，逼制造者把社会代价算回账里）；② 补贴正外部性（免费疫苗、基础科研）；③ 科斯产权交易。",
      "pitfall": "外部性有负也有正——接种疫苗保护周围人、把家门口花园打理漂亮提升整条街房价，都是正外部性。"
    },
    "originEn": {
      "source": "Arthur Pigou (1920) in The Economics of Welfare, identifying the gap between private costs and total social costs as a core market failure.",
      "conflict": "A factory pays for coal but dumps smoke on neighbors for free (negative externality), while a beekeeper pollinates nearby orchards unpaid (positive externality).",
      "mechanism": "Internalize spillovers via Pigouvian taxes (carbon/congestion fees), subsidies for positive spillovers (vaccines, basic science), or tradable property rights.",
      "pitfall": "Externalities aren't always bad—getting vaccinated or restoring a historic facade creates free benefits for everyone around you."
    },
    "related": [
      "coase_theorem",
      "tragedy_commons",
      "free_rider"
    ],
    "followups": [],
    "ans": [
      [
        "楼上装修周末早上七点开电钻，他只付了工人两百块工钱，却把整栋楼三十户人家的回笼觉全炸没了——这笔睡眠账没算在他报价单里。",
        true,
        "AI",
        "An upstairs neighbor pays a contractor $200 to drill at 7 a.m. Sunday, never paying a cent for the sleep wrecked across thirty apartments.",
        []
      ],
      [
        "化工厂把废水偷排进河里，生产的塑料盆便宜了两块钱，可下游治污和居民看病花了两千万。",
        true,
        "AI",
        "A factory saves $2 per bucket by dumping dye in the river, shifting $2 million in cleanup and health bills downstream.",
        []
      ],
      [
        "果园旁边搬来一位养蜂人，蜜蜂顺手帮果树传粉让苹果大丰收，果农一分钱没花白捡了正外部性。",
        true,
        "AI",
        "A beekeeper moves next to an orchard; the bees pollinate every blossom for free, doubling the farmer's apple harvest.",
        []
      ],
      [
        "在地铁车厢里外放短视频看爽的是他一个人，被迫听完三十分钟洗脑配乐的全车乘客都在替他承受负外部性。",
        false,
        "@求戴耳机星人",
        "Blasting TikTok audio on a quiet train gives one rider entertainment while taxing the sanity of fifty strangers.",
        []
      ]
    ]
  },
  {
    "id": "price_discrim",
    "cat": "econ",
    "name": "价格歧视",
    "nameEn": "Price Discrimination",
    "wiki": "价格歧视",
    "wikiEn": "Price_discrimination",
    "baike": "价格歧视",
    "def": "成本一模一样的东西，靠各种门槛把有钱怕麻烦的人和省钱有时间的人筛开，分别收不同的价。",
    "defEn": "Selling the exact same item at different prices by sorting time-poor big spenders from bargain hunters.",
    "origin": {
      "source": "阿瑟·庇古1920年经典三分法：一级（按人头精准要价）、二级（按数量/版本自选分层）、三级（按身份群体分价如学生票）。",
      "conflict": "统一定高价会丢掉穷人市场，统一定低价又白白少赚了富人的钱（消费者剩余）。",
      "mechanism": "商家用“时间/不便”做筛子：愿意熬夜蹲券、转机红眼航班、买周二早场电影票的人对价格敏感，给低价；临时出差报销的商务客对时间敏感，收全价。",
      "pitfall": "经济学里的“歧视”是中性词（指区分定价）；很多时候价格歧视反而让原本买不起的学生和老人用低价享受到了服务。"
    },
    "originEn": {
      "source": "Arthur Pigou (1920) classified three degrees: personalized pricing (1st), self-selection tiers/coupons (2nd), and group pricing like student discounts (3rd).",
      "conflict": "One flat high price locks out budget buyers; one flat low price leaves money on the table from high-willingness buyers.",
      "mechanism": "Sellers use friction as a filter—coupons, early-bird sales, and Tuesday matinees sort price-sensitive buyers from last-minute corporate travelers.",
      "pitfall": "In economics 'discrimination' is neutral; tiered pricing often expands access so students and seniors can afford tickets at all."
    },
    "related": [
      "elasticity",
      "marginal_util",
      "deadweight_loss"
    ],
    "followups": [],
    "ans": [
      [
        "同一架飞机同时起飞同时降落，提前一个月抢的特价票 600 块，起飞前两小时出差临时买的全价票 2400 块——座椅宽度一毫米都没差。",
        true,
        "AI",
        "Two passengers sit side by side on the exact same flight: the vacationer who booked a month ago paid $180; the last-minute business traveler paid $900.",
        []
      ],
      [
        "大促期间平台故意设计复杂的满减券、组队盖楼任务，不是为了折腾所有人，而是精准筛选出“有时间想省钱”的人给折扣，让“嫌麻烦直接付原价”的人多掏钱。",
        true,
        "AI",
        "Complex coupon codes aren't bad UX—they're a filter that discounts bargain hunters while charging convenience-first shoppers full sticker price.",
        []
      ],
      [
        "精装书刚上市卖 98 元收割迫不及待的死忠粉，半年后出内容一字不差的平装版卖 35 元收割普通读者。",
        true,
        "AI",
        "Publishers release a $30 hardcover for eager fans first, then drop the identical text as a $12 paperback six months later.",
        []
      ],
      [
        "咖啡店同一款拿铁，在柜台原价 32 块，点开小程序领券只要 9 块 9——其实店里靠你愿不愿意点三下手机，就把两波客群自然分开了。",
        false,
        "@绝不原价买咖啡人",
        "The exact same latte costs $6 at the counter or $3 via an app promo code—three taps sort the buyers automatically.",
        []
      ]
    ]
  },
  {
    "id": "prisoner_dilemma",
    "cat": "econ",
    "name": "囚徒困境",
    "nameEn": "Prisoner's Dilemma",
    "wiki": "囚徒困境",
    "wikiEn": "Prisoner%27s_dilemma",
    "baike": "囚徒困境",
    "def": "两个同伙如果都死扛本来都能轻判，可每个人算完自己的最优解后都选择出卖对方，双双坐穿牢底。",
    "defEn": "Two partners would both win by cooperating, yet self-interest pushes each to betray the other—sinking them both.",
    "origin": {
      "source": "梅里尔·弗勒德与梅尔文·德雷舍1950年在兰德公司构思，阿尔伯特·塔克用“审讯两名囚犯”故事命名，成博弈论最著名模型。",
      "conflict": "无论对方选合作还是背叛，单看自己利益永远是“背叛更划算”（占优策略），导致合作崩溃。",
      "mechanism": "破解困境靠把“一锤子买卖”变成“无限重复博弈”：阿克塞尔罗德计算机锦标赛证明，“一报还一报”（Tit-for-Tat：首轮合作、之后照抄对手上一轮动作）最能促成稳定合作。",
      "pitfall": "囚徒困境不只是坏人互坑——价格战、军备竞赛、广告内卷与补课内卷全都是现实版的囚徒困境。"
    },
    "originEn": {
      "source": "Conceived by Flood & Dresher (1950) at RAND and framed as two interrogated suspects by Albert Tucker; the flagship puzzle of game theory.",
      "conflict": "Betrayal beats cooperation no matter what the other player does, locking both sides into a mutually worse outcome.",
      "mechanism": "Escaped through repeated interaction: Axelrod's tournaments showed 'Tit-for-Tat' (start nice, mirror the other's last move) sustains long-term cooperation.",
      "pitfall": "It isn't just about criminals—price wars, arms races, and tutoring escalations all run on the exact same matrix."
    },
    "related": [
      "nash",
      "tragedy_commons",
      "pareto_opt"
    ],
    "followups": [],
    "ans": [
      [
        "两个品牌本来都不投天价电梯广告各赚五百万，但谁都怕对方偷投抢走自己客源，结果两家各砸四百万打广告互相抵消，利润双双只剩一百万。",
        true,
        "AI",
        "Two rival sodas could each skip billion-dollar ads and keep their market share, yet each fears the other will advertise—so both burn cash just to stay even.",
        []
      ],
      [
        "全班本来都睡够八小时考完照样按排名发奖学金，可大家互相怕别人半夜卷，结果全班一起熬到凌晨两点，名次没变、全员脱发。",
        true,
        "AI",
        "A curved class could all sleep eight hours and get the same grades, yet fear of being out-studied pushes everyone to pull 2 a.m. all-nighters.",
        []
      ],
      [
        "两个同伙被分开审讯：都不招各判1年；你招他不招你无罪释放他判10年；都招各判5年。为了不当那个傻等10年的冤大头，两人都秒招了。",
        true,
        "AI",
        "Split into two interrogation rooms, staying silent means 1 year each, but fearing a 10-year betrayal makes both suspects confess and serve 5.",
        []
      ],
      [
        "两条街上的外卖店本来按原价都能活，一家搞满减另一家不敢不跟，最后两家天天忙到冒烟，钱全被平台赚走了。",
        false,
        "@餐饮内卷亲历者",
        "Two neighboring restaurants could both thrive at normal prices, yet matching each other's steep discounts left both working twice as hard for zero profit.",
        []
      ]
    ]
  },
  {
    "id": "pareto_opt",
    "cat": "econ",
    "name": "帕累托最优",
    "nameEn": "Pareto Optimality",
    "wiki": "帕累托最优",
    "wikiEn": "Pareto_efficiency",
    "baike": "帕累托最优",
    "def": "蛋糕已经切到榨干最后一丝浪费：想让任何一个人多吃一口，就必然得从别人嘴里抢走一口。",
    "defEn": "Zero slack left on the table: you can no longer make anyone better off without making someone else worse off.",
    "origin": {
      "source": "意大利经济学家维尔弗雷多·帕累托1906年提出，是福利经济学衡量资源配置效率的黄金标尺。",
      "conflict": "效率极致（没有白白浪费的改进空间）与分配公平（贫富悬殊）之间毫无必然联系。",
      "mechanism": "实用工具其实是“帕累托改进”：在不损害任何人利益的前提下让至少一个人变好（如你爱吃肥肉我爱吃瘦肉，互换一下双双变爽），直到再无改进空间即达帕累托最优。",
      "pitfall": "帕累托最优绝不等于“公平正义”——一个人独吞 100 块蛋糕、其他人饿肚子，只要不抢他蛋糕就给不了别人，在定义上居然也是帕累托最优！"
    },
    "originEn": {
      "source": "Vilfredo Pareto (1906), the standard benchmark of allocative efficiency in welfare economics.",
      "conflict": "Maximum efficiency (zero wasted trades) says nothing whatsoever about fairness or equality.",
      "mechanism": "In practice we hunt for 'Pareto improvements'—win-win swaps that help at least one person without hurting anyone—until no free wins remain.",
      "pitfall": "Pareto optimal does NOT mean fair: one billionaire hoarding every loaf of bread while everyone else starves is technically Pareto optimal."
    },
    "related": [
      "prisoner_dilemma",
      "coase_theorem",
      "deadweight_loss"
    ],
    "followups": [],
    "ans": [
      [
        "同桌分盒饭：你爱吃鸡腿讨厌青菜，他爱吃青菜讨厌鸡腿。交换之前是浪费，互换完两人都笑开花——这就是一次帕累托改进，换无可换就到了帕累托最优。",
        true,
        "AI",
        "You hate broccoli and love chicken; your friend loves broccoli and hates chicken. Swapping makes both happier—that's a Pareto improvement until no better trade exists.",
        []
      ],
      [
        "千万别把帕累托最优当成“人间天堂”：就算桌上一百个包子全归村长一个人、全村饿肚子，只要你想分半个给别人就得动村长的包子，它照样满足“帕累托最优”。",
        true,
        "AI",
        "Even if one king owns every apple in the kingdom and everyone else starves, it's still Pareto optimal because you can't feed anyone without taking an apple from the king.",
        []
      ],
      [
        "电梯本来每层都停大家全慢，改成单双层分流后低层没变慢、高层快了一倍，无人受损有人受益就是帕累托改进。",
        true,
        "AI",
        "Splitting express and local elevators cuts travel time for upper floors without slowing lower floors—a clean Pareto improvement.",
        []
      ],
      [
        "以前我和室友抢阳台晾衣杆，后来发现我习惯晚上洗衣服他习惯早上洗，错峰安排好后谁都没退让，俩人都舒坦了。",
        false,
        "@错峰生活大师",
        "My roommate and I stopped fighting over the washing machine once we realized I wash at night and he washes in the morning—a zero-cost win-win.",
        []
      ]
    ]
  },
  {
    "id": "coase_theorem",
    "cat": "econ",
    "name": "科斯定理",
    "nameEn": "Coase Theorem",
    "wiki": "科斯定理",
    "wikiEn": "Coase_theorem",
    "baike": "科斯定理",
    "def": "只要把产权划清楚、而且双方谈买卖几乎不费劲，不管地盘当初判给谁，市场自己都能谈出最高效的用法。",
    "defEn": "When property rights are clear and bargaining is cheap, people negotiate the most efficient outcome regardless of who owns the right.",
    "origin": {
      "source": "罗纳德·科斯1960年发表《社会成本问题》（获1991年诺奖），用“农夫麦田 vs 牧场主牛群”故事颠覆了“有外部性只能靠政府征税”的旧观念。",
      "conflict": "现实世界的交易成本（律师费、扯皮、信息不透明）从来不为零，这才是法律和制度真正必须介入的地方。",
      "mechanism": "科斯真正想强调的是反面推论：在交易成本高昂的现实世界里，法律必须把初始产权直接判给“能以最低成本避免损害”或“最看重该权利”的一方，省去扯皮损耗。",
      "pitfall": "产权判给谁虽然在零交易成本下不影响“效率”，但极大影响“谁掏钱、谁发财”（财富分配）。"
    },
    "originEn": {
      "source": "Ronald Coase (1960), 'The Problem of Social Cost' (1991 Nobel Prize), using a rancher's straying cattle and a farmer's crops to rethink externalities.",
      "conflict": "Real-world transaction costs—lawyers, haggling, holdouts—are rarely zero, which is why legal allocation actually matters.",
      "mechanism": "Coase's true lesson: when bargaining is costly, law should assign rights directly to whoever values them most or can prevent harm cheapest.",
      "pitfall": "Even with zero transaction costs, who gets the initial right doesn't change efficiency, but it completely decides who pays whom."
    },
    "related": [
      "externality",
      "endowment_effect",
      "pareto_opt"
    ],
    "followups": [],
    "ans": [
      [
        "高铁上你想把椅背放倒睡觉（值 50 块），后座乘客想放笔记本加班（值 100 块）。只要规则明晰且方便商量：不管椅子放倒权归谁，只要他给你 70 块买下你的放倒权，两人都赚了。",
        true,
        "AI",
        "You value reclining your plane seat at $20; the person behind values laptop space at $50. With clear rights and easy bargaining, a $35 deal makes both happier regardless of who owned the recline right.",
        []
      ],
      [
        "糖果厂的机器震动吵到了隔壁诊所：如果诊所搬隔音墙只要 1 万，工厂搬家要 100 万，不管法院把“安静权”判给谁，最后谈下来的结果一定是花 1 万修隔音墙，区别只在谁出这 1 万。",
        true,
        "AI",
        "A noisy bakery shakes a doctor's wall. Soundproofing costs $1k while moving the bakery costs $100k—regardless of who wins in court, they'll negotiate to soundproof; the verdict only decides who pays.",
        []
      ],
      [
        "现实里化工厂污染上万户居民没法靠私下谈判解决，正是因为找一万人挨家挨户签字的“交易成本”高到天上，所以才必须靠环保法直接介入。",
        true,
        "AI",
        "A factory polluting 10,000 homes can't bargain individually—sky-high transaction costs are exactly why environmental law must step in.",
        []
      ],
      [
        "楼下烧烤摊油烟熏我家，与其天天报警吵架，物业协调他出钱给我家换套新风密封窗，比他关店或我搬家都省钱多了。",
        false,
        "@务实解决派",
        "Instead of endless fights over smoke from the cafe below, splitting the cost of sealed windows solved it far cheaper than anyone moving out.",
        []
      ]
    ]
  },
  {
    "id": "elasticity",
    "cat": "econ",
    "name": "价格弹性",
    "nameEn": "Price Elasticity",
    "wiki": "需求价格弹性",
    "wikiEn": "Price_elasticity_of_demand",
    "baike": "需求价格弹性",
    "def": "涨价 10% 之后，销量是纹丝不动还是直接腰斩？测的就是买家有多“离得开”你。",
    "defEn": "How sharply sales drop when you raise prices—a direct measure of how easily buyers can walk away.",
    "origin": {
      "source": "阿尔弗雷德·马歇尔1890年《经济学原理》正式定义弹性公式：需求量变动百分比 ÷ 价格变动百分比。",
      "conflict": "同样是涨价，缺乏替代品的救命刚需（低弹性）越涨越赚，替代品满大街的普通商品（高弹性）一涨价客户全跑光。",
      "mechanism": "定价与税收分摊密码：对低弹性商品（胰岛素、食盐、高峰期网约车）加税，账单几乎全转嫁给消费者；对高弹性商品（某品牌奶茶）加价，销量暴跌导致总营收反降。",
      "pitfall": "弹性会随时间变化——油价刚暴涨时你短期只能硬加（低弹性），拉长到三年大家全换电动车了（高弹性）。"
    },
    "originEn": {
      "source": "Alfred Marshall (1890) in Principles of Economics: percentage change in quantity demanded divided by percentage change in price.",
      "conflict": "Raising prices boosts revenue on necessities with no substitutes (inelastic), yet crashes revenue on easily replaced goods (elastic).",
      "mechanism": "Predicts both pricing power and tax incidence: taxes on inelastic goods fall mostly on buyers, while elastic buyers simply switch away.",
      "pitfall": "Elasticity changes over time—gasoline is inelastic tomorrow morning, but very elastic over five years as people buy EVs."
    },
    "related": [
      "price_discrim",
      "deadweight_loss",
      "marginal_util"
    ],
    "followups": [],
    "ans": [
      [
        "食盐涨价一倍，你炒菜该放一勺还是放一勺（低弹性）；某家普通奶茶涨价五块，你转身就进了隔壁店（高弹性）。",
        true,
        "AI",
        "Double the price of table salt and you buy the exact same amount (inelastic); hike one boba shop's price by $2 and everyone walks next door (elastic).",
        []
      ],
      [
        "糖尿病患者离不开胰岛素，所以药厂哪怕乱涨价销量也几乎不跌——这也是为什么救命药绝不能放任垄断自由定价。",
        true,
        "AI",
        "Insulin has near-zero elasticity because patients cannot skip it—which is why unchecked monopolies on lifesaving drugs are so dangerous.",
        []
      ],
      [
        "平时坐高铁票价稍贵你就嫌弃，可春运除夕前一天哪怕涨价一倍车票照样秒光，因为那一刻回家没有替代品。",
        true,
        "AI",
        "A $50 flight hike in October sends you looking at trains; on Christmas Eve, doubled fares still sell out because substitutes vanish.",
        []
      ],
      [
        "暴雨夜打车软件加价 1.8 倍我骂骂咧咧还是点了确认，天晴时多收两块钱我都立刻切去坐地铁。",
        false,
        "@天气决定弹性",
        "In a downpour I grumble and pay 2× surge pricing; on a sunny day, $2 extra sends me straight to the subway.",
        []
      ]
    ]
  },
  {
    "id": "network_effect",
    "cat": "econ",
    "name": "网络效应",
    "nameEn": "Network Effect",
    "wiki": "网络效应",
    "wikiEn": "Network_effect",
    "baike": "网络效应",
    "def": "用的人越多，这东西对你来说就越值钱，滚雪球滚到最后赢家通吃、后来者根本打不动。",
    "defEn": "Every new user makes the product more valuable to everyone already on it, snowballing into winner-take-all dominance.",
    "origin": {
      "source": "罗伯特·梅特卡夫（梅特卡夫定律：网络价值与用户数平方成正比）与卡茨、夏皮罗1985年系统研究提出。",
      "conflict": "技术稍微更好一点的新产品，面对已经圈住十亿用户的旧网络，往往因为“上面没朋友”而活活冷死。",
      "mechanism": "分直接网络效应（微信、电话：朋友都在上面）和间接/双边网络效应（外卖平台、操作系统：买家多吸引卖家，卖家多吸引买家）。破局只能靠跨代新场景切入或强制互联互通。",
      "pitfall": "并非用户越多永远越好——超过承载极限会出现“负网络效应”（如早高峰堵死的道路、充斥垃圾广告的社交平台）。"
    },
    "originEn": {
      "source": "Formalized by Katz & Shapiro (1985) and popularized via Metcalfe's Law (a network's value scales roughly with the square of its users).",
      "conflict": "A technically superior newcomer often dies cold because everyone's friends, drivers, or apps are locked into the older network.",
      "mechanism": "Comes in direct form (messaging apps) and two-sided form (riders attract drivers, drivers attract riders). Beaten only by a new paradigm or forced interoperability.",
      "pitfall": "Can flip negative past saturation—too many cars jam a highway, and too many spammers ruin a social network."
    },
    "related": [
      "path_dependence",
      "economies_scale",
      "hotelling_law"
    ],
    "followups": [],
    "ans": [
      [
        "全世界只有你一个人有电话时，电话就是块废塑料；全城装上电话，它值一万块；全世界都装上，谁不用谁就被社会淘汰。",
        true,
        "AI",
        "The first telephone on earth was a useless paperweight; once everyone owned one, you couldn't function without it.",
        []
      ],
      [
        "哪怕有人做出一款界面比微信清爽十倍的聊天软件，你装了三天还是会卸载——因为你妈、老板和快递群全在微信里。",
        true,
        "AI",
        "Even if a startup builds a chat app ten times cleaner than WhatsApp, you uninstall it in three days because your family and boss aren't on it.",
        []
      ],
      [
        "网约车平台乘客越多，司机空驶率越低越爱来接单；司机越多，乘客叫车越快越离不开它，飞轮越转越快。",
        true,
        "AI",
        "More riders mean less idle time for drivers; more drivers mean two-minute pickups for riders—spinning an unbeatable two-sided flywheel.",
        []
      ],
      [
        "我买电脑明明更喜欢小众系统，但公司文档、专业软件和游戏全只适配主流系统，最后还是老老实实换回来了。",
        false,
        "@被生态绑架的用户",
        "I loved an indie operating system's design, yet switched back because every work tool and game is built for the dominant ecosystem.",
        []
      ]
    ]
  },
  {
    "id": "free_rider",
    "cat": "econ",
    "name": "搭便车问题",
    "nameEn": "Free Rider Problem",
    "wiki": "搭便车问题",
    "wikiEn": "Free-rider_problem",
    "baike": "搭便车问题",
    "def": "只要不花钱也能照样蹭到好处，大家就会一起装死不掏钱，最后谁也不愿修路点灯。",
    "defEn": "Whenever people can enjoy a benefit without paying for it, everyone waits for someone else to foot the bill.",
    "origin": {
      "source": "曼瑟尔·奥尔森1965年《集体行动的逻辑》奠基，揭示大群体中公共品供给必然严重不足的结构难题。",
      "conflict": "公共品具有“非排他性”（路灯亮了没法挡住不交钱的人看），导致个体最优选择是偷偷白嫖。",
      "mechanism": "三大解法：① 强制征税或物业费（消除逃费）；② 把免费公共品与私享福利捆绑（如会员专属徽章、线下特权）；③ 缩小群体规模靠熟人声誉约束。",
      "pitfall": "开源软件、维基百科和小组作业划水，本质全都是现实世界里的搭便车难题。"
    },
    "originEn": {
      "source": "Mancur Olson (1965), The Logic of Collective Action, explaining why large groups routinely underfund shared goods.",
      "conflict": "Non-excludable goods (like streetlights or national defense) let non-payers enjoy the benefit anyway, tempting everyone to hold back.",
      "mechanism": "Solved via mandatory taxes/dues, bundling exclusive private perks for contributors, or keeping groups small enough for social accountability.",
      "pitfall": "Group-project slackers, open-source burnout, and public-radio pledge drives all run into the exact same free-rider trap."
    },
    "related": [
      "tragedy_commons",
      "bystander",
      "externality"
    ],
    "followups": [],
    "ans": [
      [
        "大学五人小组作业全组拿同一个分数，总有两个人从头到尾隐身躺平，因为知道最后学霸为了保绩点肯定会通宵兜底。",
        true,
        "AI",
        "When a five-person class project gets one shared grade, two members vanish knowing the perfectionist will pull an all-nighter to save their GPA.",
        []
      ],
      [
        "村里打算众筹修一座路灯，每家出两百。张三想“反正灯亮了我也照样能借光，我先装穷不交”，结果家家都这么想，村道黑了十年。",
        true,
        "AI",
        "Every villager hopes neighbors will pay for the streetlight so they can enjoy the glow for free—leaving the road pitch-black for a decade.",
        []
      ],
      [
        "维基百科和许多核心开源代码养活了全世界的互联网巨头，可绝大部分受益者连一杯咖啡钱都没捐过。",
        true,
        "AI",
        "Millions of people and billion-dollar companies rely on Wikipedia and open-source tools every day while fewer than 1% ever donate.",
        []
      ],
      [
        "我们楼道灯坏了半个月没人换，每户都等着对门先买灯泡，最后我实在受不了黑灯瞎火花十五块买了个装上，全层跟着亮了。",
        false,
        "@楼道冤大头是我",
        "Our hallway bulb stayed dead for two weeks as every apartment waited for a neighbor to buy one—until I finally caved and bought a $3 bulb for everyone.",
        []
      ]
    ]
  },
  {
    "id": "rent_seeking",
    "cat": "econ",
    "name": "寻租",
    "nameEn": "Rent-Seeking",
    "wiki": "寻租",
    "wikiEn": "Rent-seeking",
    "baike": "寻租",
    "def": "不想着把蛋糕做大，而是花大钱去搞特权、设路障，专门向认真干活的人收过路费。",
    "defEn": "Spending energy to capture monopolies or tollbooths instead of creating new value—skimming wealth without growing the pie.",
    "origin": {
      "source": "戈登·塔洛克1967年揭示其社会损耗，安妮·克鲁格1974年正式命名为“寻租”（Rent-Seeking）。",
      "conflict": "寻租者赚得盆满钵满，但全社会投入去游说、跑关系、抢牌照的资源却没有生产出一粒新粮食，纯属社会净浪费。",
      "mechanism": "区分“寻利”（造更好更便宜的产品赚钱）与“寻租”（靠行政审批牌照、人为制造稀缺或专利流氓收保护费）。破局靠放宽准入竞争、透明规则与缩减自由裁量权。",
      "pitfall": "这里的“租”不是指房租，而是指凭借稀缺特权获得的超额垄断收益。"
    },
    "originEn": {
      "source": "Gordon Tullock (1967) identified the waste; Anne Krueger (1974) coined 'rent-seeking' studying import-license lobbying.",
      "conflict": "Lobbying, bribery, and license-hoarding enrich the winner while burning real resources that produce zero new goods for society.",
      "mechanism": "Contrast profit-seeking (building better products) with rent-seeking (erecting legal tollbooths). Curbed by open competition and transparent rules.",
      "pitfall": "'Rent' here does not mean apartment rent—it means unearned monopoly surplus extracted through artificial scarcity."
    },
    "related": [
      "deadweight_loss",
      "creative_destruct",
      "goodhart"
    ],
    "followups": [],
    "ans": [
      [
        "两家修路队，甲队花钱研发更省料耐用的沥青（寻利），乙队花同样的钱请人批文把别的队全拦在城外、自己独霸这条路收高价过路费（寻租）。",
        true,
        "AI",
        "One builder invents a cheaper, stronger bridge (profit-seeking); another lobbies to ban rival bridges and charge double tolls on the old one (rent-seeking).",
        []
      ],
      [
        "专利流氓自己从不造一台手机、不写一行产品代码，专门囤积几百条含糊旧专利，等着真正做研发的公司卖火了就起诉索赔。",
        true,
        "AI",
        "Patent trolls never build a single product—they hoard vague patents and ambush actual inventors with lawsuits once a product succeeds.",
        []
      ],
      [
        "本来人人能靠手艺开的理发店，如果突然设个极难考的天价牌照限制名额，拿到牌照的人啥手艺没涨，光是把牌照转租就能躺赚。",
        true,
        "AI",
        "Cap taxi medallions artificially low and owners get rich leasing out metal plates without driving a single safer mile.",
        []
      ],
      [
        "景区门口那条本来免费走的河边小道，被人圈上铁丝网搭个铁皮棚子就开始收 30 块卫生费，一分风景没多造，纯收过路钱。",
        false,
        "@旅游最恨拦路收费",
        "Someone threw a chain-link fence across a free riverside trail and charged $10 entry—zero value added, pure tollbooth.",
        []
      ]
    ]
  },
  {
    "id": "creative_destruct",
    "cat": "econ",
    "name": "创造性破坏",
    "nameEn": "Creative Destruction",
    "wiki": "创造性破坏",
    "wikiEn": "Creative_destruction",
    "baike": "创造性破坏",
    "def": "新技术像推土机一样把旧巨头和旧饭碗连根铲平，却在废墟上长出效率高十倍的新世界。",
    "defEn": "Relentless innovation tears down old empires and jobs while clearing ground for far more productive industries.",
    "origin": {
      "source": "约瑟夫·熊彼特1942年《资本主义、社会主义与民主》提出，视其为市场经济长期增长的真正引擎。",
      "conflict": "创新带来的巨大长期繁荣，必然伴随旧行业从业者与既得利益巨头的剧烈阵痛与淘汰。",
      "mechanism": "数码相机干掉胶卷巨头柯达，智能手机干掉数码相机和MP3，汽车干掉马车夫。正确治理姿态是“保护受冲击的劳动者（再培训与社保），而不是保护落后的旧岗位”。",
      "pitfall": "如果为了保住旧饭碗强行立法禁止新技术，短期看似安稳，长期只会被外部更高效的对手一锅端。"
    },
    "originEn": {
      "source": "Joseph Schumpeter (1942), Capitalism, Socialism and Democracy—calling it the essential engine of long-run economic growth.",
      "conflict": "Breakthroughs create immense prosperity while painfully wiping out legacy firms and obsolete occupations.",
      "mechanism": "Digital cameras killed film, smartphones killed point-and-shoots, cars killed carriage makers. Smart policy protects workers via retraining rather than freezing obsolete jobs.",
      "pitfall": "Outlawing new technology to save legacy jobs buys brief calm at the cost of long-term stagnation."
    },
    "related": [
      "path_dependence",
      "rent_seeking",
      "network_effect"
    ],
    "followups": [],
    "ans": [
      [
        "汽车普及后，全城的马车夫、马鞍匠和清理马粪的工人全失业了，但随之诞生的公路、加油站、汽车制造与外卖物流创造了十倍以上的新工作。",
        true,
        "AI",
        "Automobiles wiped out carriage makers and stable hands, yet birthed highways, mechanics, and logistics industries ten times larger.",
        []
      ],
      [
        "当年街头遍地都是租碟店，后来流媒体一夜之间让它们全关了门，但你现在瘫在沙发上花一杯咖啡钱就能看全球电影。",
        true,
        "AI",
        "Streaming wiped out neighborhood DVD rental chains overnight, yet put the entire history of cinema on your couch for the price of a lunch.",
        []
      ],
      [
        "森林里一场受控的林火烧掉了枯死遮光的老树，阳光重新照到地面，反而让更有生命力的新树苗破土而出。",
        true,
        "AI",
        "A controlled wildfire clears out dead, light-blocking timber so fresh saplings can finally shoot toward the sun.",
        []
      ],
      [
        "我表哥早年开数码冲印店赚得盆满钵满，后来手机拍照普及店倒闭了，他咬牙转型做短视频剪辑，现在收入翻了番。",
        false,
        "@亲历行业洗牌",
        "My cousin's photo-printing shop collapsed when smartphones took over; he pivoted to video editing and now earns twice as much.",
        []
      ]
    ]
  },
  {
    "id": "principal_agent",
    "cat": "econ",
    "name": "委托代理问题",
    "nameEn": "Principal-Agent Problem",
    "wiki": "委托代理问题",
    "wikiEn": "Principal%E2%80%93agent_problem",
    "baike": "委托代理问题",
    "def": "你花钱请人替你办事，但你没法 24 小时盯着他，他的私心和你的利益一旦分叉，他准先紧着自己。",
    "defEn": "You hire someone to act on your behalf, but when their incentives diverge from yours, they quietly serve themselves first.",
    "origin": {
      "source": "迈克尔·詹森与威廉·梅克林1976年公司治理经典论文奠基，核心揭示所有权与经营权分离后的激励错位。",
      "conflict": "委托人（业主/股东/病人）与代理人（中介/CEO/医生）目标不一致，且代理人掌握专业信息优势。",
      "mechanism": "对齐利益的三板斧：① 绩效与长期结果深度绑定（高管股权锁定期、律师胜诉分成）；② 透明化监督与第三方审计；③ 保留随时更换代理人的竞争压力。",
      "pitfall": "只要“拿别人钱办别人的事”就天然存在代理问题，光靠口头呼吁职业道德治标不治本，必须靠激励设计对齐。"
    },
    "originEn": {
      "source": "Michael Jensen & William Meckling (1976) formalized agency costs when ownership separates from day-to-day control.",
      "conflict": "The agent knows more than the principal and has different financial incentives, tempting them to optimize for themselves.",
      "mechanism": "Align incentives via long-term equity vesting, outcome-based fees, transparent audits, and credible competition to replace poor agents.",
      "pitfall": "Preaching ethics alone rarely fixes misaligned paychecks—whenever someone spends other people's money, structure decides behavior."
    },
    "related": [
      "moral_hazard",
      "goodhart",
      "lemon"
    ],
    "followups": [],
    "ans": [
      [
        "你委托房产中介卖房：多卖 10 万中介只多拿 2000 块佣金，却要多带看两个月；中介最划算的策略是劝你赶紧降价 10 万今天成交，拿钱走人。",
        true,
        "AI",
        "An extra $20k on your home sale only nets your real-estate agent $600 more in commission—so their fastest payday is convincing you to accept a lowball offer today.",
        []
      ],
      [
        "基金经理不管帮你赚还是亏，每年都稳稳按管理规模收 1.5% 管理费；于是他们最上心的不是帮基民赚钱，而是拼命发新基金把规模吹大。",
        true,
        "AI",
        "A fund manager charging a flat 2% asset fee gets richer by marketing a bigger fund—even if your portfolio bleeds.",
        []
      ],
      [
        "请装修工头包工包料，你想要环保耐用住十年，他想要材料越便宜工期越短赚差价，不写死验收标准必然偷工减料。",
        true,
        "AI",
        "A fixed-price contractor profits from cheap hidden pipes while you want a house that lasts thirty years—unless milestones are verified independently.",
        []
      ],
      [
        "理发店办卡的托尼老师使劲给我推销 888 的护理套餐，后来才醒悟他拿 30% 提成，根本不是在替我发质着想。",
        false,
        "@被推销清醒的人",
        "My stylist swore I desperately needed a $150 hair treatment—until I realized he got a 30% commission on add-ons.",
        []
      ]
    ]
  },
  {
    "id": "impossible_trinity",
    "cat": "econ",
    "name": "不可能三角",
    "nameEn": "Impossible Trinity",
    "wiki": "三元悖论",
    "wikiEn": "Impossible_trinity",
    "baike": "三元悖论",
    "def": "汇率稳定、资金随便进出、央行自己定利率——这三件好事一个国家最多只能同时占两样。",
    "defEn": "A country can pick at most two of three goals: a fixed exchange rate, free capital flow, and an independent interest-rate policy.",
    "origin": {
      "source": "罗伯特·蒙代尔与马库斯·弗莱明20世纪60年代提出（蒙代尔-弗莱明模型），又称“三元悖论”，获1999年诺贝尔经济学奖。",
      "conflict": "若资金自由进出且汇率锁死，一旦别国加息而你不跟着加，热钱瞬间搬空你的外汇储备，独立货币政策立刻失效。",
      "mechanism": "世界三大经典选法：① 美国/欧元区（资金自由+独立利率，放弃固定汇率）；② 中国香港（固定汇率+资金自由，放弃独立利率，美联储加息香港必须跟）；③ 资本管制型（汇率稳定+独立利率，限制资金自由进出）。",
      "pitfall": "三者并非只能非黑即白 0 或 1——许多经济体会在“有限浮动汇率+部分资本管理”之间取折中组合。"
    },
    "originEn": {
      "source": "Robert Mundell & Marcus Fleming (1960s), the Mundell–Fleming trilemma (1999 Nobel Prize).",
      "conflict": "With open capital borders and a pegged currency, cutting your own interest rate triggers instant capital flight that breaks the peg.",
      "mechanism": "Countries choose two: the US lets the dollar float; Hong Kong pegs to the USD and mirrors Fed rates; others keep stable rates and policy autonomy via capital controls.",
      "pitfall": "In practice it is a sliding triangle—many nations pick partial blends rather than extreme corners."
    },
    "related": [
      "liq_trap",
      "money_illusion",
      "phillips_curve"
    ],
    "followups": [],
    "ans": [
      [
        "三个水桶连着水管：你既想把水管完全敞开让水自由流（资本自由），又想把两桶水面死死锁在同一高度（固定汇率），那你就绝对不可能自己单独调节自家水桶水位（独立利率）。",
        true,
        "AI",
        "Connect two tanks with an open pipe (free capital) and demand identical water levels (fixed exchange rate), and you lose all power to set your own tank's level (independent rates).",
        []
      ],
      [
        "香港金管局为了死守港币和美元 7.8 左右的固定汇率，又允许资金全球自由进出，只要美联储半夜宣布加息，香港天亮前必须同步跟着加。",
        true,
        "AI",
        "Hong Kong keeps open capital flows and pegs its dollar to the US dollar—so whenever the Federal Reserve hikes rates, Hong Kong must follow within hours.",
        []
      ],
      [
        "日常买东西的“质量好、价格低、交付快”不可能三角同理：非要三个全占，最后往往在看不见的地方炸雷。",
        true,
        "AI",
        "Just like 'fast, cheap, and high-quality,' insisting on all three macroeconomic levers at once inevitably blows up under market pressure.",
        []
      ],
      [
        "1997 年亚洲金融危机很多国家就是既想死守美元汇率、又彻底放开热钱进出、还想自己降息救经济，结果被索罗斯们冲垮了外汇储备。",
        false,
        "@金融史笔记",
        "In the 1997 Asian crisis, countries tried defending fixed pegs with open capital borders and loose domestic credit—until speculators drained their reserves.",
        []
      ]
    ]
  },
  {
    "id": "paradox_thrift",
    "cat": "econ",
    "name": "节俭悖论",
    "nameEn": "Paradox of Thrift",
    "wiki": "节俭悖论",
    "wikiEn": "Paradox_of_thrift",
    "baike": "节俭悖论",
    "def": "经济冷清时每个人捂紧钱包攒钱看似最聪明，可全社会一起不花钱，大家的收入反而集体暴跌。",
    "defEn": "Saving more feels prudent for one household, yet if everyone stops spending at once, everyone's income shrinks.",
    "origin": {
      "source": "约翰·梅纳德·凯恩斯1936年《通论》发扬光大（溯源1714年曼德维尔《蜜蜂的寓言》），揭示宏观合成谬误。",
      "conflict": "我的支出就是你的收入：个体防风险缩减开支在局部理性，汇总到宏观却导致企业没订单、裁员降薪，最终全社会总储蓄不升反降。",
      "mechanism": "凯恩斯破局逻辑：当私人部门集体不敢花钱陷入通缩螺旋时，必须由政府逆周期发债花钱（基建、补贴、减税）充当“最后消费人”，把资金循环重新转起来。",
      "pitfall": "它主要发生在经济萧条、产能过剩时期；在经济过热、缺钱投资扩产的增长期，高储蓄转化为生产性投资依然是好事。"
    },
    "originEn": {
      "source": "Popularized by John Maynard Keynes (1936) in The General Theory (echoing Bernard Mandeville's 1714 Fable of the Bees).",
      "conflict": "One person's spending is another's paycheck: simultaneous belt-tightening starves businesses of revenue, triggering layoffs that shrink total savings.",
      "mechanism": "When households and firms freeze spending in a slump, counter-cyclical government spending or tax cuts act as a circuit breaker to restart circulation.",
      "pitfall": "Applies mainly in recessions with idle capacity; during booming periods needing capital investment, higher saving fuels growth."
    },
    "related": [
      "liq_trap",
      "nash",
      "phillips_curve"
    ],
    "followups": [],
    "ans": [
      [
        "一个小镇只有理发师、面包师和裁缝三个人，平时互相花一百块生活美滋滋；突然三人同时决定省钱过冬谁也不消费，结果下个月三个人收入全变成零。",
        true,
        "AI",
        "A barber, baker, and tailor normally spend $100 at each other's shops; the week all three decide to hoard cash, everyone's income drops to zero.",
        []
      ],
      [
        "体育场里一人站起来看得更清楚，全场上万人同时站起来谁也没看得更清；经济低迷时一人省钱能防身，全民同时停消费大家一起丢饭碗。",
        true,
        "AI",
        "One fan standing up gets a better view; everyone standing up ruins it for all. One family saving builds a cushion; every family freezing spending triggers layoffs.",
        []
      ],
      [
        "血液必须不断流动全身器官才能活，要是每个器官都怕缺血把流进来的血死死存住不往外泵，整个人一分钟就休克了。",
        true,
        "AI",
        "If every organ hoarded blood 'just in case' instead of pumping it onward, the whole body would collapse in minutes.",
        []
      ],
      [
        "去年我们公司全员听说要降本增效，大家中午全带饭不下楼了，结果楼下三家最喜欢的快餐店倒了两家，剩下的涨价更贵了。",
        false,
        "@写字楼消费观察",
        "When everyone in our office started bringing lunch to save money, two of our favorite downstairs diners went bust.",
        []
      ]
    ]
  },
  {
    "id": "winner_curse",
    "cat": "econ",
    "name": "赢家诅咒",
    "nameEn": "Winner's Curse",
    "wiki": "赢家诅咒",
    "wikiEn": "Winner%27s_curse",
    "baike": "赢家诅咒",
    "def": "在信息不透明的竞拍里，最后夺标的那位通常不是最精明的，而是全场上头估价最离谱的冤大头。",
    "defEn": "In a blind bidding war over an uncertain prize, the winner is usually just the person who overestimated its value the worst.",
    "origin": {
      "source": "石油工程师卡彭、克拉普与坎贝尔1971年研究墨西哥湾海上油田竞标发现，夺标油企常年亏钱，后由塞勒推广至拍卖与并购领域。",
      "conflict": "每个竞拍者的估价围绕真实价值上下浮动，但拍卖机制专门挑出误差最偏高、最乐观的那一个人来买单。",
      "mechanism": "理性竞拍策略：别按你心里估计的真实价值出价，必须主动做“竞标折价”（Bid Shading）——竞拍对手越多，你越要把自己的出价往下砍一截，才能防止赢了拍卖、输了利润。",
      "pitfall": "主要发生在“共同价值拍卖”（如油田、矿山、企业并购、古董投资），买回家自己开心不转手的私藏品不适用。"
    },
    "originEn": {
      "source": "Capen, Clapp & Campbell (1971) noticed oil companies winning offshore drilling leases routinely lost money—later generalized to M&A and auctions.",
      "conflict": "Individual estimates scatter around true value, yet an auction systematically hands the bill to the single most over-optimistic bidder.",
      "mechanism": "Smart bidders use 'bid shading'—intentionally discounting their offer further the more rivals enter the room.",
      "pitfall": "Applies to common-value assets (oil fields, acquisitions, resale items), not private-value keepsakes you buy purely for personal joy."
    },
    "related": [
      "lemon",
      "anchoring",
      "sunk"
    ],
    "followups": [],
    "ans": [
      [
        "桌上放一个装满硬币的透明罐子（真实价值 50 元），二十个人盲猜竞拍：猜 30 到 70 的都有，最后喊 72 块拿走罐子的赢家一打开必亏 22 块。",
        true,
        "AI",
        "Twenty people bid on a jar holding $50 in coins. Guesses range from $30 to $72—so whoever 'wins' the auction at $72 immediately loses $22.",
        []
      ],
      [
        "十家房企抢一块底价十亿的地皮，九家算完账觉得最多值十二亿都停手了，第十家算错了拆迁成本喊出十五亿拍下——欢呼声还没落，亏损已经注定。",
        true,
        "AI",
        "Nine developers stop bidding on a plot at $12M; the tenth miscalculates costs, wins at $15M, and locks in a loss before pouring concrete.",
        []
      ],
      [
        "自由球员市场里十支球队抢一位明星球员，能开出最高价签下他的球队，往往是高估了他未来状态最严重的那一支。",
        true,
        "AI",
        "In sports free agency, the team that outbids ten rivals for a star is usually the one that overestimated his remaining prime the most.",
        []
      ],
      [
        "双十一拍卖二手相机，跟十来个人你来我往杀红了眼，最后我比别人多加两百抢到手，冷静下来一搜闲鱼发现比全新还贵。",
        false,
        "@拍卖上头选手",
        "I got into a bidding war over a used lens, triumphantly won by $30, then checked retail prices and realized I paid more than brand new.",
        []
      ]
    ]
  },
  {
    "id": "deadweight_loss",
    "cat": "econ",
    "name": "无谓损失",
    "nameEn": "Deadweight Loss",
    "wiki": "无谓损失",
    "wikiEn": "Deadweight_loss",
    "baike": "无谓损失",
    "def": "因为乱限价、高抽税或垄断卡脖子，把本来买卖双方都能双赢的交易硬生生吓没了，谁也没赚到这笔钱。",
    "defEn": "Value that vanishes into thin air when taxes, monopolies, or price caps kill win-win trades—nobody gets it.",
    "origin": {
      "source": "阿诺德·哈伯格1954年用供需图中的“哈伯格三角形”量化估算垄断与税收带来的社会净福利蒸发。",
      "conflict": "金钱从买家转移到卖家或政府只是换了个口袋，但被扭曲规则吓退的交易，对应的福利是彻彻底底人间蒸发。",
      "mechanism": "减少无谓损失的原则：税收尽量采用宽税基、低税率（无谓损失与税率的平方成正比，税率翻倍损失变四倍）；慎用一刀切的行政最高限价。",
      "pitfall": "很多人以为收税的成本就是税款本身，其实最大暗伤是被高税率扼杀掉的那些原本能创造就业与财富的交易。"
    },
    "originEn": {
      "source": "Quantified by Arnold Harberger (1954) as the 'Harberger triangle' of lost surplus from monopolies, tariffs, and distortionary taxes.",
      "conflict": "Transferring money from buyer to seller or government merely moves wealth; killing mutually beneficial trades destroys wealth for good.",
      "mechanism": "Deadweight loss scales with the square of the tax rate, so broad bases with low rates do far less damage than steep narrow taxes or rigid price caps.",
      "pitfall": "The true cost of a heavy tariff or price cap isn't just what gets paid—it's the thousands of profitable trades that never happen."
    },
    "related": [
      "elasticity",
      "pareto_opt",
      "rent_seeking"
    ],
    "followups": [],
    "ans": [
      [
        "理发师成本 30 块，你愿意花 50 块剪头，本来成交俩人各赚 20 块喜大普奔；结果突然每剪一次收 30 块理发税，你干脆自己在家拿推子剃——政府一分税没收到，理发师没赚到钱，你顶着狗啃头，三方全输。",
        true,
        "AI",
        "A barber charges $30 and you value a trim at $50—a $20 win-win. Add a $30 haircut tax and you buzz it yourself: the barber earns nothing, the taxman collects $0, and your hair looks awful.",
        []
      ],
      [
        "过节硬塞给亲戚一盒花 500 块买但他完全不吃、心里只值 100 块的燕窝礼盒，中间凭空消失的 400 块幸福感就是送礼的无谓损失。",
        true,
        "AI",
        "Spending $100 on a gift your cousin would only pay $25 for destroys $75 of value on the spot—holiday gift-giving's classic deadweight loss.",
        []
      ],
      [
        "把城市房租硬性限价到市场价一半，结果房东干脆把房子空着不租或改做仓库，租客拿着钱死活租不到房，双双受损。",
        true,
        "AI",
        "Capping rent far below market makes landlords convert units or stop building, leaving renters empty-handed and housing supply frozen.",
        []
      ],
      [
        "某些平台对小商品抽成抽太狠，卖家干脆下架不卖了，我本来想买的东西搜不到，平台也没拿到佣金，三家全亏。",
        false,
        "@网购老买家",
        "When a marketplace hiked seller fees too high, indie shops pulled their listings—buyers lost out and the platform got zero commission.",
        []
      ]
    ]
  },
  {
    "id": "economies_scale",
    "cat": "econ",
    "name": "规模经济",
    "nameEn": "Economies of Scale",
    "wiki": "规模经济",
    "wikiEn": "Economies_of_scale",
    "baike": "规模经济",
    "def": "东西越做越多，把巨额固定成本摊到海量产量上，单件成本就像坐滑梯一样直往下掉。",
    "defEn": "Making more spreads huge fixed costs across massive output, sending the cost per unit tumbling down.",
    "origin": {
      "source": "亚当·斯密1776年《国富论》制针厂分工实验奠基，工业化流水线与现代软件边际成本趋零将其推向极致。",
      "conflict": "小作坊前期投入低但单价下不去，大工厂前期砸钱惊人但一旦起量就能靠成本优势横扫市场。",
      "mechanism": "来源包括固定成本摊薄（研发、模具、服务器）、批量采购议价权与专业化分工。但规模并非越大越好——大到官僚臃肿沟通失灵就会触发“规模不经济”。",
      "pitfall": "盲目追求规模扩张却卖不出去，巨额固定成本反而会瞬间变成压垮企业的致命负债。"
    },
    "originEn": {
      "source": "Rooted in Adam Smith's 1776 pin factory in The Wealth of Nations, amplified by assembly lines and near-zero-marginal-cost software.",
      "conflict": "Small shops stay nimble but expensive per unit; giant operations risk huge upfront investment to unlock unbeatable unit costs.",
      "mechanism": "Driven by amortizing fixed R&D/tooling, bulk purchasing power, and specialization—until bloat and bureaucracy trigger diseconomies of scale.",
      "pitfall": "Scaling capacity before demand arrives turns fixed overhead from a superpower into a bankruptcy trap."
    },
    "related": [
      "network_effect",
      "comp_adv",
      "baumol_cost"
    ],
    "followups": [],
    "ans": [
      [
        "印一本书要先花五万块排版开模，只印 1 本成本五万块；要是印 10 万本，每本摊下来的排版费只要五毛钱。",
        true,
        "AI",
        "Setting up a printing press costs $50,000: print one book and it costs $50,000; print 100,000 copies and setup is fifty cents a book.",
        []
      ],
      [
        "自己在家花两小时买菜切肉炖一锅红烧肉算上人工水电要八十块；大食堂一口大锅一次炖五百份，每份成本不到十二块。",
        true,
        "AI",
        "Cooking one elaborate stew from scratch takes two hours and $25; a cafeteria kettle cooking 500 portions drops the cost to $3 a bowl.",
        []
      ],
      [
        "研发一款芯片前期砸进去十个亿，卖第一片亏十亿，卖到一亿片时每片研发摊销只有十块钱。",
        true,
        "AI",
        "Designing a new microchip burns $1 billion upfront; the first chip costs a billion dollars, while the hundred-millionth chip carries just $10 of R&D.",
        []
      ],
      [
        "楼下独立小超市进十箱矿泉水批发价两块一瓶，连锁大商超一次进十万箱拿货价只要八毛，小店根本打不过价格战。",
        false,
        "@便利店店主叹气",
        "My corner store buys ten cases of water at $0.40 a bottle; the supermarket chain orders a million cases at $0.12—I can't compete on price.",
        []
      ]
    ]
  },
  {
    "id": "path_dependence",
    "cat": "econ",
    "name": "路径依赖",
    "nameEn": "Path Dependence",
    "wiki": "路径依赖",
    "wikiEn": "Path_dependence",
    "baike": "路径依赖",
    "def": "一旦沿着某条老路走久了、周围全按它配齐了套，哪怕后来冒出好十倍的新方案，也因为换轨太贵死活改不掉。",
    "defEn": "Once an early choice gets locked in by habits and infrastructure, even far better alternatives can't overcome the switching cost.",
    "origin": {
      "source": "经济史学家保罗·大卫1985年研究 QWERTY 键盘布局与布莱恩·阿瑟1989年收益递增理论共同确立。",
      "conflict": "历史偶然形成的早期标准，凭借庞大配套生态与学习沉淀，把整个社会永久锁死在次优方案上。",
      "mechanism": "经典样本：QWERTY 键盘当年本是为了防机械打字机连杆卡死才故意把常用字母隔开，如今全换成了电子屏，但全球几十亿人肌肉记忆与键盘产线已彻底锁定，更快的 Dvorak 布局始终推不开。",
      "pitfall": "提醒我们在做架构、标准或人生早期选择时，头几步的权重远大于想象，因为后面的路会自我加固。"
    },
    "originEn": {
      "source": "Paul David (1985) on the QWERTY keyboard and W. Brian Arthur (1989) on increasing returns and technological lock-in.",
      "conflict": "Early historical accidents build massive ecosystems and habits that lock society into inferior standards.",
      "mechanism": "QWERTY was originally designed to slow mechanical typewriters so keys wouldn't jam; today's screens don't jam, yet billions of trained fingers lock QWERTY in forever.",
      "pitfall": "Early architectural and career decisions carry outsized weight because switching costs compound over time."
    },
    "related": [
      "network_effect",
      "creative_destruct",
      "sunk"
    ],
    "followups": [],
    "ans": [
      [
        "现代标准铁轨宽度是 1435 毫米，一路往回倒推竟来自两千年前古罗马双马战车两匹马屁股的宽度——因为后来的马车、轨道和火车头全得兼容旧轨。",
        true,
        "AI",
        "Modern standard railway gauge (4 ft 8.5 in) traces back to historic horse-cart ruts—every new train had to fit the tracks already laid.",
        []
      ],
      [
        "手机早就没了机械按键卡壳的烦恼，但全球键盘依然沿用一百五十年前故意放慢打字速度的 QWERTY 字母排布，因为没人愿意重学打字。",
        true,
        "AI",
        "Touchscreens never jam, yet we still type on the 1870s QWERTY layout designed to prevent mechanical jams because nobody wants to relearn typing.",
        []
      ],
      [
        "一家老公司早年随手用 Excel 搭了一套奇葩报销表，十年后招了五百人全围着这张表建流程，哪怕买了新系统大家还是偷偷导回那张 Excel。",
        true,
        "AI",
        "A quirky spreadsheet hacked together by a startup founder ten years ago still runs a 500-person company because every workflow grew around it.",
        []
      ],
      [
        "我高中第一部手机用了某个品牌，里面存了十年的照片、笔记和云备份，现在哪怕别家性价比更高，一想到迁移数据我就放弃换机了。",
        false,
        "@被云空间锁死的人",
        "Ten years of photos and notes live in one phone ecosystem—even when rivals look better, migration headaches keep me locked in.",
        []
      ]
    ]
  },
  {
    "id": "cobra_effect",
    "cat": "econ",
    "name": "眼镜蛇效应",
    "nameEn": "Cobra Effect",
    "wiki": "眼镜蛇效应",
    "wikiEn": "Perverse_incentive",
    "baike": "眼镜蛇效应",
    "def": "本来想用赏罚解决一个麻烦，结果规则有漏洞，反而精准激励大家疯狂制造更多麻烦来领赏。",
    "defEn": "A clumsy reward meant to fix a problem accidentally pays people to manufacture more of the problem.",
    "origin": {
      "source": "德国经济学家霍斯特·西伯特2001年命名，源自英属印度德里政府悬赏死眼镜蛇却诱发市民在家养蛇的著名历史典故。",
      "conflict": "政策制定者只盯住表面现象开赏金，忽略了人性会顺着激励漏洞套利反向放大原问题。",
      "mechanism": "防反噬设计铁律：推出任何奖惩规则前，先以“恶意套利者”视角做红队推演——如果有人想钻空子刷奖金，他会怎么做？把结果指标与过程防作弊绑定。",
      "pitfall": "与古德哈特定律是近亲，但眼镜蛇效应特指奖励不仅让指标失灵，还把原本想消灭的问题变得比治理前更严重。"
    },
    "originEn": {
      "source": "Coined by Horst Siebert (2001) after colonial Delhi's bounty on dead cobras led residents to breed cobras for cash—and release them once the bounty ended.",
      "conflict": "Naive incentives reward a proxy symptom, prompting clever actors to farm the symptom for profit.",
      "mechanism": "Before launching any bonus or fine, red-team it like a hustler: ask how someone could game the payout while making the real problem worse.",
      "pitfall": "A cousin of Goodhart's Law—specifically where the fix leaves the original disaster worse than if you had done nothing."
    },
    "related": [
      "goodhart",
      "reactance",
      "principal_agent"
    ],
    "followups": [],
    "ans": [
      [
        "软件公司规定程序员“每修复一个 Bug 奖两百块”，结果下个月大家写代码时故意留一堆低级 Bug，白天埋雷晚上自己修，奖金领到手软。",
        true,
        "AI",
        "A software firm offered $50 per fixed bug—within a month engineers were quietly planting bugs in the morning and collecting bounties fixing them at night.",
        []
      ],
      [
        "殖民政府悬赏死眼镜蛇来灭蛇，市民转头在后院大规模养蛇换钱；政府发现上当取消悬赏，养殖户把满院子蛇全放上街，毒蛇比治理前翻了一倍。",
        true,
        "AI",
        "A city paid cash for dead cobras, so citizens started cobra farms; when the city canceled the bounty, breeders freed the snakes and doubled the infestation.",
        []
      ],
      [
        "幼儿园为了治家长接娃迟到，规定迟到一次罚款 20 块，结果迟到率反倒翻倍——家长心里愧疚感消失了，觉得“花 20 块买一小时托管真划算”。",
        true,
        "AI",
        "A daycare added a small late-pickup fine and tardiness doubled—parents stopped feeling guilty and treated the fine as cheap extra babysitting.",
        []
      ],
      [
        "之前公司搞安全演练按“发现隐患条数”发奖，有人干脆自己把灭火器挪歪拍张照上报再挪回去，报表隐患创历史新高。",
        false,
        "@规则漏洞目击者",
        "When our warehouse paid bonuses per reported safety hazard, people nudged cones out of place just to photograph and 'fix' them.",
        []
      ]
    ]
  },
  {
    "id": "money_illusion",
    "cat": "econ",
    "name": "货币幻觉",
    "nameEn": "Money Illusion",
    "wiki": "货币幻觉",
    "wikiEn": "Money_illusion",
    "baike": "货币幻觉",
    "def": "只盯着工资条上印的钞票数字变大了乐开花，却忘了物价涨得更狠，手里其实更穷了。",
    "defEn": "Cheering because your paycheck's dollar number rose, while missing that inflation quietly shrank what it can buy.",
    "origin": {
      "source": "欧文·费雪1928年《货币幻觉》系统阐述，凯恩斯与沙菲尔、戴蒙德、特沃斯基1997年实证验证人类普遍混淆名义值与实际购买力。",
      "conflict": "钞票面额是直观可见的锚点，真实购买力需要扣除通胀再换算，大脑本能只看票面数字。",
      "mechanism": "经典对比：零通胀时降薪 2% 全员造反，通胀 5% 时加薪 2%（实际购买力降了 3%）大家居然高高兴兴签字。理财与谈薪铁律：所有长期合同与收益率必须先减去通胀率看“实际值”。",
      "pitfall": "房子、股票十年涨了 50% 别急着得意，先扣除十年累计通胀，可能真实购买力原地踏步。"
    },
    "originEn": {
      "source": "Irving Fisher (1928) and Shafir, Diamond & Tversky (1997), showing people anchor on nominal dollar numbers rather than inflation-adjusted purchasing power.",
      "conflict": "Nominal numbers are effortless to read, while real purchasing power requires mental math subtracting inflation.",
      "mechanism": "A 2% pay cut at 0% inflation sparks outrage, yet a 2% raise during 5% inflation (a 3% real cut!) feels fine. Always judge long-term pay and returns in real terms.",
      "pitfall": "A house selling for 50% more than fifteen years ago may barely have broken even once cumulative inflation is stripped out."
    },
    "related": [
      "framing_effect",
      "phillips_curve",
      "impossible_trinity"
    ],
    "followups": [],
    "ans": [
      [
        "今年通胀 6%，老板给你涨薪 3% 你欢天喜地请朋友吃饭——其实你的真实购买力反倒缩水了 3%，比去年零通胀不涨薪还惨。",
        true,
        "AI",
        "Your boss gives you a 3% raise during 6% inflation and you celebrate—even though you just took a 3% cut in what your paycheck actually buys.",
        []
      ],
      [
        "把尺子刻度拉长一倍，小孩量身高从 1 米变成 2 米高兴得蹦起来，其实他一厘米也没长高。",
        true,
        "AI",
        "Switching your tape measure from inches to centimeters makes your height jump from 70 to 178—you didn't grow a millimeter.",
        []
      ],
      [
        "三十年前一万块能在市中心买套房，如今手里存了十万块数字翻了十倍，可连个卫生间都买不起。",
        true,
        "AI",
        "Having ten times as many bills in the bank as your grandparents did means little if groceries cost twelve times more.",
        []
      ],
      [
        "前几年把一套老破小卖了比十年前买入价多赚八十万觉得发财了，结果一打听同小区新盘价格，卖完钱居然换不回原来面积的房子。",
        false,
        "@被数字骗过的房东",
        "I felt rich selling my old condo for $100k more than I paid ten years ago—until I saw that same cash couldn't buy the identical unit down the street.",
        []
      ]
    ]
  },
  {
    "id": "baumol_cost",
    "cat": "econ",
    "name": "鲍莫尔成本病",
    "nameEn": "Baumol's Cost Disease",
    "wiki": "鲍莫尔成本病",
    "wikiEn": "Baumol%27s_cost_disease",
    "baike": "鲍莫尔成本病",
    "def": "有些活几百年没法靠机器提速（比如看病、上课、理发），可为了留住人不转行去高薪厂，收费只能跟着全社会水涨船高。",
    "defEn": "Hands-on jobs like teaching, nursing, and haircuts can't speed up like factories—yet their wages must still rise to keep workers from leaving.",
    "origin": {
      "source": "威廉·鲍莫尔与威廉·鲍恩1966年研究演艺行业提出：今天演奏一首贝多芬弦乐四重奏，和两百年前一样需要四个人花四十分钟，效率一秒没涨。",
      "conflict": "制造业与科技业靠自动化效率暴涨、工资飙升；人力密集型服务业效率没法翻倍，但若不跟着涨薪就没人肯干，导致医疗、教育、理发和家政越来越贵。",
      "mechanism": "它其实是社会整体变富的“幸福副作用”：彩电、衣服、电脑越来越便宜，腾出来的购买力刚好用来支付变贵的教育、医疗和人工服务。",
      "pitfall": "看病、请保姆、剪头发变贵，并不一定是行业贪婪或效率退步，往往是全社会生产力提升的自然代价。"
    },
    "originEn": {
      "source": "William Baumol & William Bowen (1966): playing a Beethoven string quartet takes four musicians and 40 minutes today—exact same productivity as in 1826.",
      "conflict": "Tech and factories boost output per worker and pay more; labor-heavy services can't double speed, yet must match rising wages to retain talent.",
      "mechanism": "It is actually a side effect of prosperity: as TVs, clothes, and gadgets get dirt cheap, society can afford pricier healthcare, teachers, and human care.",
      "pitfall": "Rising tuition, medical bills, or barber prices don't necessarily mean those sectors got lazier or greedier."
    },
    "related": [
      "economies_scale",
      "comp_adv",
      "money_illusion"
    ],
    "followups": [],
    "ans": [
      [
        "一百年前四个人花四十分钟拉完一首贝多芬四重奏，今天还是四个人花四十分钟，效率没涨一毫秒——但音乐家总不能还拿一百年前的工资，所以音乐会门票必然越来越贵。",
        true,
        "AI",
        "A Beethoven quartet still takes four players and forty minutes, zero productivity gain since 1826—yet musicians need modern wages, so concert tickets keep climbing.",
        []
      ],
      [
        "五十寸电视从一万块跌到一千五，可楼下理发师剪个头却从十块涨到六十——因为电视靠机器人一秒造一台，理发师一小时最多剪三个头，不涨价他就转行送外卖去了。",
        true,
        "AI",
        "Flat-screen TVs plunged from $3,000 to $250 while haircuts climbed from $10 to $45—robots build TVs faster every year, but a barber still cuts one head at a time.",
        []
      ],
      [
        "大学老师带一个班讨论课没法靠快进两倍速讲完，所以虽然课本便宜了，学费和私教费却年年跑赢通胀。",
        true,
        "AI",
        "You can't double-speed a nurse's bedside care or a kindergarten class, so tuition and healthcare outpace inflation even as electronics get cheaper.",
        []
      ],
      [
        "我家空调修了三十年越买越便宜，请师傅上门清洗一次的工费却从五十涨到了三百，因为肯爬外墙干活的年轻人都在抢高薪岗位。",
        false,
        "@家电维修付费感叹",
        "Air conditioners keep getting cheaper to buy, yet hiring a technician to climb out and service one tripled in price.",
        []
      ]
    ]
  },
  {
    "id": "hotelling_law",
    "cat": "econ",
    "name": "霍特林定律",
    "nameEn": "Hotelling's Law",
    "wiki": "霍特林定律",
    "wikiEn": "Hotelling%27s_law",
    "baike": "霍特林定律",
    "def": "本来分散开服务大家最方便，可两家竞争对手互相怕丢客，最后居然紧挨着扎堆开在正中间。",
    "defEn": "Rivals don't spread out to serve everyone—they inch toward each other until both open side by side in the dead center.",
    "origin": {
      "source": "哈罗德·霍特林1929年提出“沙滩卖冰激凌模型”（又称最小差异化原则），解释商业选址与政党纲领趋同现象。",
      "conflict": "两个摊位分守沙滩 1/4 和 3/4 处对游客最省脚力，但只要一方偷偷往中间挪一步就能多抢对手地盘，最后双双背靠背挤在 1/2 中点。",
      "mechanism": "同样适用于内容同质化与产品设计：为了抢占最大公约数的中间客群，竞争对手越做越像（如肯德基隔壁必有麦当劳、手机长得一模一样）。唯有强差异化溢价能打破扎堆。",
      "pitfall": "扎堆有时还有“集聚效应”加成（逛汽车城、美食街方便货比三家），不纯粹是内耗。"
    },
    "originEn": {
      "source": "Harold Hotelling (1929) modeled two ice-cream carts on a beach—known as the Principle of Minimum Differentiation.",
      "conflict": "Stationing at the 25% and 75% marks minimizes customer walking, yet each vendor gains sales by edging inward until both park back-to-back at 50%.",
      "mechanism": "Explains why McDonald's and Burger King sit across the street, why gas stations cluster on the same corner, and why rival smartphones look identical.",
      "pitfall": "Clustering can also help shoppers compare options in one trip (like auto malls or restaurant rows), not just waste walking distance."
    },
    "related": [
      "nash",
      "prisoner_dilemma",
      "network_effect"
    ],
    "followups": [],
    "ans": [
      [
        "一公里长的沙滩上两家冰激凌车，本来分占东西两端游客走最少路；可西边小贩往东挪一点就能抢客，东边立刻往西挪，最后两辆车贴着车门停在沙滩正中央。",
        true,
        "AI",
        "Two ice-cream carts on a mile-long beach should split the ends, yet each inches inward to steal customers until they're parked bumper-to-bumper in the middle.",
        []
      ],
      [
        "你会发现肯德基对面十有八九开着麦当劳，星巴克隔壁紧挨着瑞幸，药店、加油站和奶茶店永远爱扎堆在同一个十字路口。",
        true,
        "AI",
        "Whenever you spot a CVS pharmacy, a Walgreens sits across the intersection; Burger King almost always parks next to McDonald's.",
        []
      ],
      [
        "两家主流视频网站一开始定位迥异，为了抢占最庞大的中间观众群，最后首页推荐、会员价格和自制剧风格长得几乎一模一样。",
        true,
        "AI",
        "Two streaming rivals start with distinct niches, then chase the giant mainstream middle until their homepages look like clones.",
        []
      ],
      [
        "我们家楼下新开了家兰州拉面生意火爆，不到三个月隔壁紧贴着又开了两家拉面馆，整条街别的地方一家没有。",
        false,
        "@十字路口观察员",
        "The moment one noodle shop got busy on our block, two rival noodle shops opened right next door instead of three blocks away.",
        []
      ]
    ]
  },
  {
    "id": "signaling_theory",
    "cat": "econ",
    "name": "信号传递理论",
    "nameEn": "Signaling Theory",
    "wiki": "信号传递理论",
    "wikiEn": "Signalling_(economics)",
    "baike": "信号传递理论",
    "def": "口说无凭谁都会吹牛，所以靠谱的一方必须干一件“只有真大佬才付得起代价”的苦差事来证明自己。",
    "defEn": "Cheap talk proves nothing, so high-quality players deliberately pay a heavy, hard-to-fake cost to prove they're the real deal.",
    "origin": {
      "source": "迈克尔·斯彭斯1973年《劳动力市场信号》提出（与阿克洛夫、斯蒂格利茨共获2001年诺奖），用名校文凭解释如何打破信息不对称。",
      "conflict": "HR 没法一眼看透求职者真本事，能力差的人也会把简历写得天花乱坠，光靠嘴说完全失效。",
      "mechanism": "有效信号必须满足“成本差异条件”：真高手拿到名校文凭/熬过严苛认证的成本远低于水货，水货模仿不起，于是文凭就算课本内容工作用不上，依然是极有效的筛选信号。",
      "pitfall": "若大家都疯狂卷同一个信号（学历通胀），信号区分度会下降，全社会被迫付出越来越高的内卷成本。"
    },
    "originEn": {
      "source": "Michael Spence (1973), 'Job Market Signaling' (2001 Nobel Prize), showing how costly credentials solve asymmetric information.",
      "conflict": "Anyone can claim 'I'm hardworking and smart,' so words alone carry zero credibility when hiring or lending.",
      "mechanism": "A credible signal must be much cheaper for high-ability players than for fakers—even if a degree's coursework isn't used daily, surviving it proves grit and ability.",
      "pitfall": "When everyone chases the same credential (degree inflation), the signal weakens while society burns more years just proving the same trait."
    },
    "related": [
      "lemon",
      "principal_agent",
      "red_queen"
    ],
    "followups": [],
    "ans": [
      [
        "孔雀拖着又大又重、逃跑时极易被老鹰抓到的绚丽尾巴，不是为了好看，而是向雌孔雀发硬核信号：“我背着这么大累赘还能活蹦乱跳，基因绝对顶级，弱鸡根本长不出来。”",
        true,
        "AI",
        "A peacock's massive tail makes escaping predators harder—that's the point: only a top-tier, healthy bird can survive carrying such a heavy handicap.",
        []
      ],
      [
        "一家刚开张的电器店拍胸脯说“我家质量最好”没人信；可它白纸黑字写上“十年只换不修、坏了倒赔”，大家立刻信了——因为卖假货的敢这么写三天就破产。",
        true,
        "AI",
        "Saying 'our appliances are reliable' is cheap talk; offering a 10-year free replacement warranty works because junk makers would go bankrupt trying to copy it.",
        []
      ],
      [
        "很多公司招人卡名校学历，未必是因为上班真要用到高数，而是因为能杀进名校本身已经低成本替 HR 验过一遍智商、自律和抗压能力。",
        true,
        "AI",
        "Firms screen for tough degrees not because you'll use calculus in marketing, but because surviving the degree proves grit and focus that fakers struggle to imitate.",
        []
      ],
      [
        "银行大厦非要把大堂修得像宫殿一样用一整块大理石，其实是在无声告诉你“我们家底厚得跑不了路，把钱存这儿放心”。",
        false,
        "@逛银行看门道",
        "Banks build marble palaces not for aesthetics, but to signal 'we've sunk fortunes into staying right here—your deposit is safe.'",
        []
      ]
    ]
  },
  {
    "id": "phillips_curve",
    "cat": "econ",
    "name": "菲利普斯曲线",
    "nameEn": "Phillips Curve",
    "wiki": "菲利普斯曲线",
    "wikiEn": "Phillips_curve",
    "baike": "菲利普斯曲线",
    "def": "短期里物价上涨和失业率像跷跷板两头：猛印钱能压低失业率，但代价往往是把通胀抬上天。",
    "defEn": "In the short run, inflation and unemployment sit on opposite ends of a seesaw: pumping the economy cuts joblessness but heats up prices.",
    "origin": {
      "source": "新西兰经济学家威廉·菲利普斯1958年统计英国百年数据发现失业率与工资涨幅负相关；弗里德曼与菲尔普斯后指出该替代关系仅在短期有效。",
      "conflict": "央行想同时实现“人人有工作”和“物价不乱涨”，但在短期总需求刺激下二者往往互相打架。",
      "mechanism": "短期 vs 长期：短期内工人们存在货币幻觉，放水刺激能扩大招聘；长期一旦全社会形成高通胀预期，工人提前要求涨薪、商家提前涨价，就会出现高通胀与高失业并存的“滞胀”，曲线变垂直。",
      "pitfall": "别以为可以靠长期多印钱换永久低失业——70年代欧美滞胀已经证明，透支通胀预期后跷跷板会直接折断。"
    },
    "originEn": {
      "source": "A.W. Phillips (1958) charted a century of UK data linking low unemployment with faster wage growth; Friedman & Phelps later showed the trade-off vanishes long-term.",
      "conflict": "Central banks want both full employment and stable prices, yet short-term stimulus pulls one down while pushing the other up.",
      "mechanism": "Short-run stimulus works while inflation surprises people; once workers and firms expect high inflation, wages and prices spiral together into stagflation.",
      "pitfall": "You cannot permanently buy low unemployment with higher inflation—the 1970s stagflation proved expectations eventually break the seesaw."
    },
    "related": [
      "money_illusion",
      "liq_trap",
      "impossible_trinity"
    ],
    "followups": [],
    "ans": [
      [
        "汽车爬坡时猛踩油门（央行降息印钱），车速确实立刻提起来了（就业变好），但水温表也跟着飙红（通胀起飞），踩太久发动机就直接开锅。",
        true,
        "AI",
        "Flooring the gas pedal (loose money) gets the car moving faster (more jobs), but the engine temperature (inflation) spikes into the red if you hold it too long.",
        []
      ],
      [
        "餐厅生意突然爆满，老板急着招人只好加薪抢服务员，人力成本涨了菜价自然跟着涨；等生意冷清裁员时，菜价反而稳住了。",
        true,
        "AI",
        "When diners pack every restaurant, owners bid up wages to hire cooks and raise menu prices; when business cools and layoffs hit, prices flatten out.",
        []
      ],
      [
        "偶尔熬夜喝两杯浓缩咖啡能短期提神赶完活，可要是天天拿咖啡当水喝，身体产生耐受后不仅照样犯困，心跳还飙到一百二——这就是长期失效变成滞胀。",
        true,
        "AI",
        "One espresso buys a short burst of energy; chugging six a day builds tolerance until you're both exhausted and jittery—the macro equivalent of stagflation.",
        []
      ],
      [
        "每次看新闻里美联储在“加息压通胀”和“怕把经济加衰退”之间走钢丝，本质就是在菲利普斯曲线这个跷跷板上找平衡。",
        false,
        "@宏观新闻听众",
        "Watching the Fed walk a tightrope between cooling inflation and triggering layoffs is the Phillips Curve playing out live.",
        []
      ]
    ]
  }
];
