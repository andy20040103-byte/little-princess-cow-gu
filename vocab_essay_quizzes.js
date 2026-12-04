/* ═══════════════════════════════════════
   單字閱讀寫作區：每篇文章對應 3 題閱讀測驗
   （包含主旨推論、細節理解、語境單字測驗）
   ════════════════════════════════════════ */

const VOCAB_ESSAY_QUIZZES = {
  'ai-competence': [
    {
      type: '主旨理解',
      question: 'What is the author’s central argument regarding generative AI and human competence?',
      options: [
        'Generative AI will soon replace all human judgment in higher education.',
        'Superficial writing skills are becoming less valuable, raising the importance of critical thinking and ethical judgment.',
        'Universities should ban generative AI tools until all ethical regulations are finalized.',
        'Algorithms are more reliable than humans at interpreting nuanced moral contexts.'
      ],
      answer: 1,
      explanation: '文章第二與第四段指出，AI 讓表面的文字流暢變得廉價，真正的能力轉向「解讀細微語境、察覺偏見與倫理判斷」，教育門檻反而提高了。'
    },
    {
      type: '細節與態度',
      question: 'According to the third paragraph, how should prudent leaders view the relationship between humans and machines?',
      options: [
        'As a zero-sum competition in which machines will inevitably dominate.',
        'As a partnership where machine efficiency complements human goal-setting and moral evaluation.',
        'As a temporary trend that requires minimal institutional governance.',
        'As an arrangement where algorithms define ethical boundaries for organizations.'
      ],
      answer: 1,
      explanation: '第三段明確提到 "prudent leaders recognize that the two should complement each other"，科技加速探索，但人類仍須負責定義目標與道德權衡。'
    },
    {
      type: '語境字彙',
      question: 'In paragraph 2, the word "obsolete" is closest in meaning to:',
      options: [
        'outdated and no longer useful',
        'controversial and widely debated',
        'lucrative and highly rewarded',
        'transparent and easy to verify'
      ],
      answer: 0,
      explanation: 'obsolete 意為「過時的、被淘汰的」，對應文中「僅僅歸納既有資訊的能力正迅速遭到淘汰」。'
    }
  ],
  'green-growth': [
    {
      type: '核心問題',
      question: 'What does the term "greenwashing" refer to in the passage?',
      options: [
        'Investing substantial capital to completely redesign an industrial supply chain.',
        'Using minor eco-friendly claims to distract from excessive environmental harm elsewhere.',
        'Conducting independent audits to validate corporate sustainability reports.',
        'Educating consumers to prefer organic products over conventional ones.'
      ],
      answer: 1,
      explanation: '第二段指出，當企業高調宣傳可回收包裝以掩蓋供應鏈中的過度排放（exaggerate minor adjustments while leaving core operations intact），即構成「漂綠（greenwashing）」。'
    },
    {
      type: '細節推論',
      question: 'Why does the author argue that voluntary corporate pledges are insufficient?',
      options: [
        'Consumers generally prefer cheaper products over sustainable ones.',
        'Without enforceable regulations and independent audits, shoppers cannot distinguish genuine progress from superficial gestures.',
        'Reputable businesses refuse to participate in voluntary environmental programs.',
        'Supply-chain tracking is too expensive for any large corporation to adopt.'
      ],
      answer: 1,
      explanation: '第三段指出，缺乏獨立稽核來驗證宣稱時，消費者沒有可靠依據區分真實進展與表面功夫，因此需要可執行的法規與標準化揭露。'
    },
    {
      type: '語境字彙',
      question: 'In paragraph 1, "skepticism" most nearly means:',
      options: [
        'enthusiastic approval',
        'doubt or questioning attitude',
        'financial investment',
        'complete indifference'
      ],
      answer: 1,
      explanation: 'skepticism 意為「懷疑態度」，文中指監督團體揭露企業口號與實際影響的落差後，公眾抱持懷疑浪潮。'
    }
  ],
  'attention-economy': [
    {
      type: '機制分析',
      question: 'Why do recommendation algorithms often distort public discourse, according to paragraph 2?',
      options: [
        'They are designed to prioritize calm, nuanced analysis over emotional content.',
        'They maximize engagement by amplifying outrage and polarized fragments.',
        'They deliberately block access to reputable news organizations.',
        'They limit the total volume of headlines users can view each day.'
      ],
      answer: 1,
      explanation: '第二段說明演算法為了最大化互動率（maximize engagement），經常放大憤怒、爭議與情緒化片段，把複雜辯論濃縮成兩極化口號。'
    },
    {
      type: '雙重影響',
      question: 'What two contradictory reactions can a fragmented media environment produce?',
      options: [
        'Higher productivity and deeper civic engagement.',
        'Heightened anxiety in some users and growing apathy in others.',
        'Greater trust in algorithms and reduced screen time.',
        'Stronger consensus and faster policy reform.'
      ],
      answer: 1,
      explanation: '第三段明確提到兩種看似矛盾的結果：一部分人因感到必須對每場危機反應而高度焦慮（heightened anxiety），另一部分人則因疲乏而日益冷漠（growing apathy）。'
    },
    {
      type: '語境字彙',
      question: 'In paragraph 3, "moderation" refers to:',
      options: [
        'self-restraint and balanced consumption',
        'strict government censorship of social media',
        'rapid sharing of breaking news alerts',
        'complete abandonment of all digital devices'
      ],
      answer: 0,
      explanation: 'moderation 意為「適度、節制」，文中指個人刻意篩選來源、限制被動消費並保留安靜閱讀時間。'
    }
  ],
  'hybrid-work': [
    {
      type: '管理兩難',
      question: 'What concern do executives express about prolonged remote work in paragraph 2?',
      options: [
        'Employees will demand higher commuting allowances.',
        'Team cohesion and informal mentorship for junior staff may suffer.',
        'Video conferencing software is too expensive to maintain.',
        'Workers are reluctant to complete solitary tasks at home.'
      ],
      answer: 1,
      explanation: '第二段指出高階主管擔憂長期實體分離會削弱團隊凝聚力（team cohesion），並使資淺員工失去非正式指導與知識傳遞的機會。'
    },
    {
      type: '制度轉變',
      question: 'How does a structured hybrid model change the way managers evaluate employees?',
      options: [
        'Managers rely more heavily on digital surveillance tools.',
        'Staff are evaluated based on measurable outcomes rather than physical attendance.',
        'Junior staff are required to work in the office five days a week.',
        'Brainstorming sessions are permanently moved to asynchronous emails.'
      ],
      answer: 1,
      explanation: '第三段提到 "this shift forces managers to evaluate staff based on measurable outcomes rather than mere physical attendance"。'
    },
    {
      type: '語境字彙',
      question: 'In paragraph 2, "replicate" is closest in meaning to:',
      options: [
        'reproduce or imitate',
        'terminate abruptly',
        'criticize openly',
        'postpone indefinitely'
      ],
      answer: 0,
      explanation: 'replicate 意為「複製、重現」，文中指隔著辦公桌的即興提問很難透過視訊會議複製。'
    }
  ],
  'longevity-economy': [
    {
      type: '破除迷思',
      question: 'Why does the author criticize a fixed, mandatory retirement age in paragraph 2?',
      options: [
        'It forces younger workers to take on excessive overtime.',
        'It is an outdated policy that prematurely discards experienced workers and worsens labor scarcity.',
        'It prevents medical advances from extending human life expectancy.',
        'It makes urban transit systems too crowded during rush hour.'
      ],
      answer: 1,
      explanation: '第二段指出固定退休年齡是承襲自壽命較短時代的過時政策（obsolete policy），過早捨棄資深員工會惡化勞動力稀缺並失去組織記憶。'
    },
    {
      type: '解方建議',
      question: 'Which of the following is NOT mentioned as a way to adapt to an aging population?',
      options: [
        'Offering phased retirement and part-time consulting roles.',
        'Investing in lifelong education and continuous reskilling.',
        'Upgrading urban transit and housing for all generations.',
        'Reducing healthcare funding to balance national pension budgets.'
      ],
      answer: 3,
      explanation: '第三段提到終身教育、階段性退休、兼職顧問、技能再培訓與升級都市交通住宅，並未主張削減醫療經費。'
    },
    {
      type: '語境字彙',
      question: 'In paragraph 1, "longevity" means:',
      options: [
        'long life span',
        'economic stagnation',
        'urban density',
        'labor shortage'
      ],
      answer: 0,
      explanation: 'longevity 意為「長壽、持久性」，對應首句醫學與公衛進步帶來的壽命延長。'
    }
  ],
  'supply-chain-resilience': [
    {
      type: '背景與問題',
      question: 'What flaw did recent pandemic disruptions expose in traditional global supply chains?',
      options: [
        'Companies were holding too much backup inventory in local warehouses.',
        'Over-optimizing for low cost and minimal inventory left networks highly vulnerable to regional shocks.',
        'Shipping routes were too diversified to coordinate efficiently.',
        'Consumers refused to buy products manufactured overseas.'
      ],
      answer: 1,
      explanation: '第一、二段說明企業過度追求精實效率與地理集中，導致單一港口或製造樞紐受創時，整個產業鏈便面臨嚴重缺貨後果。'
    },
    {
      type: '作者觀點',
      question: 'What does the author recommend for managers building more resilient supply chains?',
      options: [
        'Eliminate all international suppliers immediately regardless of cost.',
        'Strike a dynamic balance between cost discipline and operational stability.',
        'Wait until consumer memories of scarcity fade before making changes.',
        'Rely exclusively on a single domestic port to simplify logistics.'
      ],
      answer: 1,
      explanation: '第三段明確建議審慎的管理者應在成本紀律與營運穩定性之間取得動態平衡（dynamic balance），而非盲目走向孤立。'
    },
    {
      type: '語境字彙',
      question: 'In paragraph 2, "mitigate" is closest in meaning to:',
      options: [
        'lessen the severity of',
        'deliberately amplify',
        'completely ignore',
        'permanently guarantee'
      ],
      answer: 0,
      explanation: 'mitigate 意為「減輕、緩和」，文中指分散生產區域以減輕未來的衝擊。'
    }
  ],
  'creator-economy': [
    {
      type: '結構分析',
      question: 'What makes full-time digital creators particularly vulnerable compared to traditional employees?',
      options: [
        'They are prohibited from collaborating with corporate brands.',
        'They lack labor protections and depend on opaque algorithms that can abruptly reduce their reach.',
        'They earn fixed salaries that do not reward viral popularity.',
        'They are required to follow rigid nine-to-five office schedules.'
      ],
      answer: 1,
      explanation: '第二段指出全職創作者缺乏勞動法規保障，且推薦演算法的細微改動就可能讓觸及率驟減，生計高度脆弱。'
    },
    {
      type: '應對策略',
      question: 'How do experienced creators achieve more sustainable careers, according to paragraph 3?',
      options: [
        'By posting more frequently to appease recommendation algorithms.',
        'By relying solely on ad revenue from short-form viral videos.',
        'By building transferable competence and diversifying beyond platform ad payouts.',
        'By avoiding audience interaction to prevent cognitive overload.'
      ],
      answer: 2,
      explanation: '第三段說明資深創作者不再單靠廣告分潤，而是將數位媒體視為專業組合一環，培養可遷移的能力（transferable competence）。'
    },
    {
      type: '語境字彙',
      question: 'In paragraph 1, "lucrative" means:',
      options: [
        'profitable and financially rewarding',
        'exhausting and poorly paid',
        'temporary and unreliable',
        'regulated by the government'
      ],
      answer: 0,
      explanation: 'lucrative 意為「有利可圖的、獲利豐厚的」，用來形容大眾眼中個人品牌的吸金潛力。'
    }
  ],
  'urban-housing-crisis': [
    {
      type: '成因理解',
      question: 'According to paragraph 2, what two factors drive the urban housing affordability crisis?',
      options: [
        'Excessive public transit construction and declining birth rates.',
        'Speculative financial investment in housing and restrictive zoning laws.',
        'An oversupply of multi-family apartments and falling wages.',
        'Strict rent caps and subsidized suburban development.'
      ],
      answer: 1,
      explanation: '第二段明確點出雙重成因：投機性投資（speculative investment）與限制性的分區法規（restrictive zoning laws）。'
    },
    {
      type: '反駁迷思',
      question: 'How does the author respond to critics who fear new housing development will harm neighborhood character?',
      options: [
        'By citing empirical studies showing that well-planned density supports vibrant, accessible communities.',
        'By arguing that historic districts should be demolished entirely.',
        'By suggesting that essential workers should commute from rural areas.',
        'By claiming that green spaces are unnecessary in modern cities.'
      ],
      answer: 0,
      explanation: '第三段以實證研究（empirical studies）反駁批評者，指出妥善規劃的密度能支撐充滿活力且易於親近的社區。'
    },
    {
      type: '語境字彙',
      question: 'In paragraph 1, "scarcity" is closest in meaning to:',
      options: [
        'shortage or insufficient supply',
        'rapid expansion',
        'architectural diversity',
        'financial stability'
      ],
      answer: 0,
      explanation: 'scarcity 意為「稀缺性、匱乏」，指都市中可負擔住房的嚴重短缺。'
    }
  ],
  'data-privacy-ethics': [
    {
      type: '核心隱喻',
      question: 'What is the "invisible bargain" described in the first paragraph?',
      options: [
        'Consumers pay higher subscription fees in exchange for ad-free apps.',
        'Users receive "free" digital convenience by continuously surrendering personal behavioral data.',
        'Tech companies share user passwords with public transit agencies.',
        'Governments subsidize cloud storage for low-income households.'
      ],
      answer: 1,
      explanation: '第一段說明使用者看似免費獲得數位便利，實則不斷交出個人行為數據讓企業累積、分析與變現。'
    },
    {
      type: '法規與創新',
      question: 'What does the author say about stricter privacy regulations in paragraph 3?',
      options: [
        'They inevitably stifle technological innovation and hurt startups.',
        'They are ignored by major markets because users remain indifferent.',
        'They validate consumer trust and reward reputable firms competing on security.',
        'They allow companies to retain user data indefinitely without explanation.'
      ],
      answer: 2,
      explanation: '第三段指出嚴格隱私法規非但沒有扼殺創新（Far from stifling innovation），反而驗證了消費者信任並獎勵重視安全的信譽企業。'
    },
    {
      type: '語境字彙',
      question: 'In paragraph 2, "deceptive" most nearly means:',
      options: [
        'misleading',
        'concise',
        'legally binding',
        'voluntary'
      ],
      answer: 0,
      explanation: 'deceptive 意為「欺騙性的、誤導人的」，形容冗長晦澀到一般人難以解讀的隱私條款。'
    }
  ],
  'fast-fashion-consumption': [
    {
      type: '問題剖析',
      question: 'Why does the author consider in-store recycling bins insufficient to solve fast fashion’s environmental impact?',
      options: [
        'Shoppers refuse to bring old clothes back to retail stores.',
        'Superficial recycling measures do not address the root problem of excessive overproduction.',
        'Synthetic fibers cannot be dyed using modern chemical processes.',
        'Developing nations prefer importing disposable textiles.'
      ],
      answer: 1,
      explanation: '第三段指出表面性的回收箱（superficial recycling bins）無法緩解根源於過度生產（excessive overproduction）的問題。'
    },
    {
      type: '結論主旨',
      question: 'What point does the author make about "true affordability" in the conclusion?',
      options: [
        'Clothing prices should be subsidized by governments.',
        'Affordability should be measured not only by the checkout price, but also by the long-term planetary cost.',
        'Impulse buying is harmless as long as garments are made of cotton.',
        'Consumers should avoid buying any new clothing for a decade.'
      ],
      answer: 1,
      explanation: '結論段指出真正的可負擔性不能只看結帳低價，還必須計入對地球造成的長期代價（long-term toll on our planet）。'
    },
    {
      type: '語境字彙',
      question: 'In paragraph 2, "persist" is closest in meaning to:',
      options: [
        'continue to exist',
        'dissolve rapidly',
        'increase in value',
        'transform harmlessly'
      ],
      answer: 0,
      explanation: 'persist 意為「持續存在」，文中指紡織廢棄物在掩埋場中持續存在數十年。'
    }
  ],
  'echo-chambers-dialogue': [
    {
      type: '心理機制',
      question: 'How does confirmation bias affect public debate, according to paragraph 2?',
      options: [
        'It encourages citizens to seek out empirical evidence that challenges their views.',
        'It leads people to accept claims flattering their group while dismissing contradicting evidence.',
        'It eliminates partisan certainty in digital media spaces.',
        'It forces algorithms to promote cautious inquiry over mockery.'
      ],
      answer: 1,
      explanation: '第二段說明確認偏誤（confirmation bias）讓人輕易接受迎合自身群體的主張，同時排斥與其世界觀矛盾的證據。'
    },
    {
      type: '態度與解方',
      question: 'What does "intellectual humility" mean in the context of paragraph 3?',
      options: [
        'Abandoning all personal moral convictions to avoid conflict.',
        'Remaining silent during contentious policy debates.',
        'Recognizing the limitations of one’s own knowledge and engaging fairly with counterarguments.',
        'Assuming that all opposing viewpoints are equally accurate.'
      ],
      answer: 2,
      explanation: '第三段明確定義智識謙遜為「願意承認自身知識的侷限性（acknowledge the limitations of one’s own knowledge）」，並與具公信力的反面論點交鋒以檢驗假設。'
    },
    {
      type: '語境字彙',
      question: 'In paragraph 2, "contradicts" means:',
      options: [
        'conflicts with or opposes',
        'strongly supports',
        'carefully summarizes',
        'privately validates'
      ],
      answer: 0,
      explanation: 'contradict 意為「反駁、與…矛盾」，文中指與個人世界觀相矛盾的證據。'
    }
  ],
  'lifelong-reskilling': [
    {
      type: '時代對比',
      question: 'What does the phrase "the half-life of technical skills" refer to in paragraph 1?',
      options: [
        'The time required to complete a traditional university degree.',
        'The shortening period during which specialized technical skills remain relevant and useful.',
        'The age at which most workers qualify for phased retirement.',
        'The proportion of employees who work remotely half the week.'
      ],
      answer: 1,
      explanation: '第一段指出快速自動化與市場變遷大幅縮短了技術技能的半衰期，使五年前不可或缺的工具如今可能迅速過時（obsolete）。'
    },
    {
      type: '改革建議',
      question: 'How should organizations complement formal education, according to paragraph 3?',
      options: [
        'By hiring only recent graduates with narrow procedural training.',
        'By integrating flexible, modular training directly into the workday.',
        'By eliminating communication skills from corporate training budgets.',
        'By requiring workers to pay for their own mid-career degrees.'
      ],
      answer: 1,
      explanation: '第三段建議組織應將彈性、模組化的培訓直接融入日常工作（flexible, modular training integrated directly into the workday），與正式教育互補。'
    },
    {
      type: '語境字彙',
      question: 'In paragraph 4, "inevitable" is closest in meaning to:',
      options: [
        'unavoidable',
        'unpredictable',
        'unnecessary',
        'unprofitable'
      ],
      answer: 0,
      explanation: 'inevitable 意為「不可避免的、必然發生的」，文中對比「經濟波動是現代創新不可避免的特徵，但大規模失業並非必然」。'
    }
  ]
};
