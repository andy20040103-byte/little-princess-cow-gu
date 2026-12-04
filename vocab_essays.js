/* ═══════════════════════════════════════
   單字閱讀寫作區：時事觀點文章 & 英文寫作解析
   ════════════════════════════════════════ */

const VOCAB_ESSAYS_DATA = [
  {
    id: 'ai-competence',
    category: '科技與教育',
    title: 'Beyond Automation: Rethinking Competence in the Age of Generative AI',
    subtitle: '生成式 AI 時代的「能力」重定義：當工具變得聰明，人類的價值何在？',
    readingMinutes: 3,
    paragraphs: [
      {
        role: '引言與主旨 (Introduction & Thesis)',
        en: 'The rapid rise of generative artificial intelligence has sparked an intense controversy across universities and corporate boardrooms alike. Advocates argue that these sophisticated tools will dramatically enhance human productivity, relieving professionals of repetitive tasks and making complex analysis more accessible. Skeptics, however, remain reluctant to embrace this shift without scrutiny, warning that overreliance on automated outputs may gradually erode independent critical thinking.',
        zh: '生成式人工智慧的迅速崛起，在大學校園與企業董事會中引發了激烈的爭議。支持者主張這些精密的工具將大幅提升人類生產力，讓專業者免於重複性任務，並使複雜的分析變得更加平易近人。然而，抱持懷疑態度的人士在未經嚴密檢視前仍不願全盤接受此轉變，並警告過度依賴自動化產出可能會逐漸侵蝕獨立的批判性思考。'
      },
      {
        role: '深入剖析 (Body 1: Superficial vs. Substantive Competence)',
        en: 'At the heart of this debate lies a fundamental question: what constitutes genuine competence when algorithms can draft lucid essays and synthesize vast amounts of empirical data in seconds? In many conventional settings, standardized output was treated as a reliable proxy for intellectual mastery. Yet as AI renders superficial fluency abundant and cheap, the ability to merely summarize existing information is rapidly becoming obsolete. Instead, individuals must cultivate the judgment to interpret nuanced contexts, detect subtle biases, and identify deceptive or fabricated claims.',
        zh: '這場辯論的核心在於一個根本問題：當演算法能在幾秒內撰寫出清晰流暢的文章並整合大量實證數據時，什麼才構成真正的「能力」？在許多傳統場域中，標準化的產出常被視為智識掌握度的可靠指標。然而，隨著 AI 讓表面的流暢變得充沛且廉價，僅僅歸納既有資訊的能力正迅速遭到淘汰。相反地，人們必須培養判斷力，以解讀細微的語境脈絡、察覺隱晦的偏見，並辨識具欺騙性或捏造的說法。'
      },
      {
        role: '反方思考與倫理界線 (Body 2: Risks & Ethical Boundaries)',
        en: 'Equally urgent is the need to establish transparent ethical regulations before technology outpaces institutional governance. Without clear accountability, organizations risk amplifying systemic inequalities or deploying flawed models with severe real-world consequences. Rather than viewing human judgment and machine efficiency as adversaries, prudent leaders recognize that the two should complement each other. Technology can accelerate exploration, yet humans must retain responsibility for defining goals and evaluating moral trade-offs.',
        zh: '同樣迫切的是，在科技超越制度治理之前，建立透明的倫理規範。若缺乏明確的課責機制，組織可能面臨放大系統性不平等的風險，或部署有缺陷的模型而造成嚴重的現實後果。審慎的領導者不會將人類判斷與機器效率視為對立面，而是認知到兩者應相輔相成。科技可以加速探索，但人類必須保留定義目標與評估道德權衡的責任。'
      },
      {
        role: '結論與展望 (Conclusion)',
        en: 'Ultimately, generative AI does not eliminate the value of education; it raises the bar for what education must achieve. To thrive in a dynamic labor market, learners cannot afford to remain passive consumers of algorithmic answers. Only by pairing technological fluency with rigorous scrutiny and ethical integrity can society ensure that innovation serves human prosperity rather than undermining it.',
        zh: '歸根結底，生成式 AI 並未消除教育的價值，而是提高了教育必須達成的門檻。為了在動態變化的勞動市場中蓬勃發展，學習者不能只當演算法答案的被動消費者。唯有將科技素養與嚴謹的檢視力及倫理操守結合，社會才能確保創新服務於人類的繁榮，而非削弱它。'
      }
    ],
    writingNotes: {
      structureSummary: '採用標準「四段式議論文（Four-Paragraph Argumentative Essay）」：首段以社會爭議破題並提出核心張力（Advocates vs. Skeptics）；第二段重新定義「能力」並對比舊標準與新需求；第三段轉折探討倫理治理與人機互補（Concession & Balance）；末段收束並重申立場。',
      keyPatterns: [
        {
          pattern: 'At the heart of this debate lies a fundamental question: ...',
          usage: '用於第二段開頭，精準聚焦討論的核心議題，避免空泛敘述。',
          example: 'At the heart of this debate lies a fundamental question: what constitutes genuine competence?'
        },
        {
          pattern: 'Rather than viewing A and B as adversaries, prudent leaders recognize that...',
          usage: '用於破除「非黑即白」的二元對立，展現研究所英文作文最看重的批判性與平衡視角。',
          example: 'Rather than viewing human judgment and machine efficiency as adversaries, prudent leaders recognize that the two should complement each other.'
        },
        {
          pattern: 'Only by [V-ing] can society ensure that...',
          usage: '倒裝句型置於結論段，強化語氣與說服力（Only + 介系詞片語置於句首，後接助動詞 can + 主詞）。',
          example: 'Only by pairing technological fluency with rigorous scrutiny can society ensure that innovation serves human prosperity.'
        }
      ]
    }
  },
  {
    id: 'green-growth',
    category: '永續與經濟',
    title: 'The Illusion of Green Growth: Navigating Sustainability and Consumer Skepticism',
    subtitle: '綠色成長的迷思：企業永續承諾與消費者懷疑主義之間的拉鋸',
    readingMinutes: 3,
    paragraphs: [
      {
        role: '引言與現象觀察 (Introduction & Phenomenon)',
        en: 'Walk down any supermarket aisle today, and you will encounter an abundance of products labeled "eco-friendly," "carbon-neutral," or "sustainable." On the surface, this trend suggests a welcome consensus between businesses and consumers on preserving our fragile ecosystem. Yet beneath these reassuring slogans lies a growing wave of public skepticism, as watchdog groups increasingly expose the gap between corporate rhetoric and measurable impact.',
        zh: '如今走進任何一間超市走道，你都會看到大量標榜「環境友善」、「碳中和」或「永續」的產品。表面上，這股趨勢似乎顯示企業與消費者在保護脆弱生態系統上達成了令人欣喜的共識。然而，在這些令人安心的口號背後，卻隱藏著一股日益升高的公眾懷疑浪潮，因為監督團體不斷揭露企業修辭與實際可衡量影響之間的落差。'
      },
      {
        role: '問題核心：漂綠與動機 (Body 1: Lucrative Marketing vs. Reality)',
        en: 'Critics point out that environmental branding has become a lucrative marketing strategy, tempting some firms to deliberately exaggerate minor adjustments while leaving their core operations intact. When a company highlights a recyclable package to obscure excessive emissions in its supply chain, it engages in what economists call "greenwashing." Such deceptive practices do more than mislead well-intentioned shoppers; they also undermine reputable businesses that invest substantial capital in genuine ecological reform.',
        zh: '批評者指出，環保品牌塑造已成為有利可圖的行銷策略，誘使部分企業蓄意誇大微小的調整，卻對核心營運模式紋風不動。當一家公司高調宣傳可回收包裝，藉此掩蓋供應鏈中的過度排放時，便構成了經濟學家所稱的「漂綠」。這類欺騙性的做法不僅誤導了立意良善的消費者，也削弱了那些真正投入大量資金進行生態改革的信譽企業。'
      },
      {
        role: '制度與解方 (Body 2: Regulations & Empirical Validation)',
        en: 'Addressing this credibility crisis requires more than voluntary pledges; it demands enforceable regulations and standardized reporting. Without independent audits to validate environmental claims, consumers lack a reliable basis for distinguishing authentic progress from superficial gestures. Encouragingly, several jurisdictions have begun imposing strict penalties on unsubstantiated green claims, compelling industries to adopt transparent supply-chain tracking and mitigate their carbon footprints with empirical rigor.',
        zh: '解決這場信任危機需要的不只是自願性的承諾，更需要可執行的法規與標準化的揭露機制。若缺乏獨立稽核來驗證環保宣稱，消費者便沒有可靠的依據來區分真實進展與表面功夫。令人鼓舞的是，已有數個司法管轄區開始對缺乏實證的綠色宣稱處以嚴厲罰則，迫使產業採用透明的供應鏈追蹤，並以嚴謹的實證標準減輕碳足跡。'
      },
      {
        role: '結論 (Conclusion)',
        en: 'True sustainability is rarely convenient or immediately profitable, yet the consequences of inaction are far more costly. If markets are to align economic prosperity with environmental stewardship, businesses must treat ecological responsibility not as a temporary trend, but as an enduring structural commitment.',
        zh: '真正的永續很少是輕鬆便利或立即可獲利的，然而不作為的後果代價更為高昂。若市場要將經濟繁榮與環境守護結合，企業就必須將生態責任視為持久的結構性承諾，而非一時的流行趨勢。'
      }
    ],
    writingNotes: {
      structureSummary: '「現象—問題—解方—結論（Phenomenon–Problem–Solution–Conclusion）」架構：先用具體生活場景引入主題，接著分析商業誘因造成的「漂綠」問題，第三段提出法規與驗證機制作為解方，最後以經濟與環境的長期權衡作結。',
      keyPatterns: [
        {
          pattern: 'On the surface, ... Yet beneath [X] lies [Y]...',
          usage: '經典「表象 vs. 本質」對比開頭法，適合分析社會現象或商業趨勢。',
          example: 'On the surface, this trend suggests a welcome consensus... Yet beneath these reassuring slogans lies a growing wave of public skepticism.'
        },
        {
          pattern: 'Such [noun] do more than [verb A]; they also [verb B].',
          usage: '遞進句型，用來說明某現象除了表面問題外，還有更深層的連帶影響。',
          example: 'Such deceptive practices do more than mislead well-intentioned shoppers; they also undermine reputable businesses.'
        },
        {
          pattern: 'Addressing this crisis requires more than X; it demands Y.',
          usage: '在提出對策段落時，用來強調必須從「軟性呼籲」升級到「制度性改革」。',
          example: 'Addressing this credibility crisis requires more than voluntary pledges; it demands enforceable regulations.'
        }
      ]
    }
  },
  {
    id: 'attention-economy',
    category: '媒體與社會',
    title: 'The Fragile Attention Span: How Algorithmic Feeds Reshape Public Discourse',
    subtitle: '脆弱的專注力：演算法推播如何重塑公共討論與我們的思考習慣',
    readingMinutes: 3,
    paragraphs: [
      {
        role: '引言與現象 (Introduction)',
        en: 'In an era of unprecedented information abundance, human attention has quietly become our scarcest resource. Every scroll through a social media feed exposes users to a relentless stream of headlines, short videos, and urgent alerts. While digital platforms have lowered barriers to global communication, many researchers worry that constant cognitive overload is eroding our capacity for sustained reflection.',
        zh: '在資訊前所未有充沛的時代，人類的注意力已悄然成為最稀缺的資源。每一次滑動社群媒體動態，都讓使用者暴露在源源不絕的標題、短影音與緊急推播之中。雖然數位平台降低了全球溝通的門檻，許多研究者仍擔憂，持續的認知超載正在侵蝕我們進行深度反思的能力。'
      },
      {
        role: '機制分析 (Body 1: Algorithmic Amplification)',
        en: 'The issue is not merely the volume of content, but the incentives governing its distribution. Recommendation algorithms are calibrated to maximize engagement, meaning they often amplify outrage, controversy, and emotionally charged fragments at the expense of calm, nuanced analysis. Complex policy debates are frequently condensed into polarized slogans, leaving users with a distorted perspective that rewards impulse over deliberation.',
        zh: '問題不僅在於內容的數量，更在於主導其分發的誘因機制。推薦演算法經過校準以最大化互動率，這意味著它們經常放大憤怒、爭議與情緒化的片段，而犧牲了冷靜且細緻的分析。複雜的政策辯論常被濃縮成兩極化的口號，讓使用者帶著扭曲的視角，獎勵衝動反應而非深思熟慮。'
      },
      {
        role: '心理與社會影響 (Body 2: Apathy vs. Moderation)',
        en: 'Over time, this fragmented media environment can produce two seemingly contradictory outcomes: heightened anxiety among those who feel compelled to react to every crisis, and growing apathy among those who simply tune out. Neither reaction fosters a healthy civic culture. To withstand the pull of endless distraction, individuals must practice deliberate moderation—curating reputable sources, limiting passive consumption, and reclaiming quiet space for uninterrupted reading.',
        zh: '久而久之，這種碎片化的媒體環境會產生兩種看似矛盾的結果：一部分人因感到必須對每場危機做出反應而高度焦慮，另一部分人則因疲乏而日益冷漠、選擇抽離。這兩種反應都無法培養健康的公民文化。為了抵擋無止盡分心的誘惑，個人必須練習刻意的節制——篩選具公信力的資訊來源、限制被動消費，並為不受干擾的閱讀奪回安靜的空間。'
      },
      {
        role: '結論 (Conclusion)',
        en: 'Digital tools are neither inherently harmful nor automatically liberating; their impact depends on how we govern our habits. Rebuilding collective focus will require both smarter platform design and a conscious commitment from users to value depth over speed.',
        zh: '數位工具本質上既非必然有害，也非自動帶來解放；它們的影響取決於我們如何管理自己的習慣。重建集體的專注力，既需要更聰明的平台設計，也需要使用者有意識地重視深度勝於速度。'
      }
    ],
    writingNotes: {
      structureSummary: '「資源稀缺隱喻—演算法機制—社會心理雙重後果—個人與平台解方」：這是一篇典型的現象評論（Expository & Analytical Essay），特別適合用來練習因果鏈結（Cause & Effect）與對比修辭。',
      keyPatterns: [
        {
          pattern: 'The issue is not merely X, but Y.',
          usage: '將討論從表層現象推進到深層結構原因的轉折句型。',
          example: 'The issue is not merely the volume of content, but the incentives governing its distribution.'
        },
        {
          pattern: 'Over time, this environment can produce two seemingly contradictory outcomes: A, and B.',
          usage: '同時分析一個現象帶來的兩種相反極端後果，讓論述更立體全面。',
          example: 'Over time, this fragmented media environment can produce two seemingly contradictory outcomes: heightened anxiety... and growing apathy...'
        },
        {
          pattern: 'X are neither inherently A nor automatically B; their impact depends on...',
          usage: '結論段常見的「去極端化」收尾句，展現客觀理性態度。',
          example: 'Digital tools are neither inherently harmful nor automatically liberating; their impact depends on how we govern our habits.'
        }
      ]
    }
  },
  {
    id: 'hybrid-work',
    category: '職場與管理',
    title: 'Flexibility vs. Cohesion: The Evolving Consensus on Hybrid Work',
    subtitle: '彈性與凝聚力之間：後疫情時代混合辦公模式的演變與管理挑戰',
    readingMinutes: 3,
    paragraphs: [
      {
        role: '引言與背景 (Introduction)',
        en: 'Before the global pandemic, daily commuting to a central office was an unquestioned convention of white-collar life. Once lockdowns forced organizations to experiment with remote operations, however, many employees discovered that flexible schedules could significantly relieve burnout and improve overall job satisfaction. Today, as the dust settles, companies and workers are locked in a delicate negotiation over what the permanent workplace should look like.',
        zh: '在全球大流行之前，每天通勤到集中辦公室是白領生活中毫無疑問的慣例。然而，一旦封鎖迫使組織嘗試遠距運作，許多員工發現彈性工時能顯著減輕職業倦怠，並提升整體工作滿意度。如今隨著塵埃落定，企業與員工正就未來常態性的工作場所樣貌進行一場微妙的協商。'
      },
      {
        role: '管理者的兩難 (Body 1: Cohesion & Mentorship)',
        en: 'On one hand, rigid return-to-office mandates often provoke fierce resistance and risk driving away top talent in a competitive market. On the other hand, executives worry that prolonged physical separation weakens team cohesion and leaves junior staff vulnerable to professional isolation. Subtle knowledge transfer—the spontaneous questions asked across a desk or informal mentorship after a meeting—is difficult to replicate through scheduled video calls.',
        zh: '一方面，僵化的重返辦公室強制令經常引發強烈抵制，並可能在競爭激烈的市場中流失頂尖人才。另一方面，高階主管擔憂長期的實體分離會削弱團隊凝聚力，使資淺員工容易陷入職場孤立。細微的知識傳遞——例如隔著辦公桌的即興提問，或會議後的非正式指導——很難透過預先排定的視訊會議來複製。'
      },
      {
        role: '建立新共識 (Body 2: Intentional Collaboration)',
        en: 'Rather than clinging to an all-or-nothing ideology, forward-looking firms are adopting structured hybrid models that accommodate both autonomy and connection. In this arrangement, solitary tasks requiring deep focus are handled remotely, while in-person days are reserved for brainstorming, conflict reconciliation, and strategic alignment. Crucially, this shift forces managers to evaluate staff based on measurable outcomes rather than mere physical attendance.',
        zh: '具前瞻性的企業不再執著於「全有或全無」的意識形態，而是採用結構化的混合辦公模式，同時兼顧自主性與連結感。在此安排下，需要深度專注的獨立任務由遠距完成，而實體進辦公室的日子則保留給腦力激盪、衝突協調與策略對齊。關鍵在於，這項轉變迫使管理者改以可衡量的工作成果，而非單純的實體出席率來評估員工。'
      },
      {
        role: '結論 (Conclusion)',
        en: 'There is no universal blueprint that suits every industry, and policies will inevitably require tentative adjustments as norms evolve. Yet one lesson is clear: sustainable workplace culture rests not on surveillance, but on mutual trust and clear expectations.',
        zh: '沒有一套通用藍圖能適用於所有產業，隨著規範演變，政策也必然需要試探性的調整。然而有一項教訓十分明確：永續的職場文化並非建立在監控之上，而是建立在相互信任與明確的期望之上。'
      }
    ],
    writingNotes: {
      structureSummary: '「歷史對比—正反兩難—折衷方案—管理原則結論」：企管所與商研所最常見的管理議題寫作結構，示範如何在兩個看似衝突的價值觀（彈性 vs. 凝聚力）之間提出務實的管理解方。',
      keyPatterns: [
        {
          pattern: 'On one hand, [A]... On the other hand, [B]...',
          usage: '最清晰穩健的雙向論述架構，適合呈現企業決策中的兩難（Trade-offs）。',
          example: 'On one hand, rigid return-to-office mandates often provoke fierce resistance... On the other hand, executives worry that prolonged physical separation weakens team cohesion.'
        },
        {
          pattern: 'Crucially, this shift forces [stakeholders] to [action A] rather than [action B].',
          usage: '指出某項政策或趨勢帶來的「關鍵附加價值」與管理思維轉變。',
          example: 'Crucially, this shift forces managers to evaluate staff based on measurable outcomes rather than mere physical attendance.'
        },
        {
          pattern: 'X rests not on A, but on B.',
          usage: '簡潔有力的結論句型，用來點出制度成功的核心本質。',
          example: 'Sustainable workplace culture rests not on surveillance, but on mutual trust and clear expectations.'
        }
      ]
    }
  },
  {
    id: 'longevity-economy',
    category: '人口與政策',
    title: 'The Longevity Paradox: Adapting Economic Infrastructure for an Aging World',
    subtitle: '長壽的悖論：為高齡化世界重塑經濟與社會基礎設施',
    readingMinutes: 3,
    paragraphs: [
      {
        role: '引言與悖論 (Introduction & Paradox)',
        en: 'Advances in medicine and sanitation have achieved one of humanity’s greatest triumphs: dramatic gains in global longevity. Yet this remarkable success brings an urgent demographic challenge. As birth rates decline and life expectancy rises, many industrialized nations face shrinking workforces and mounting pressure on pension and healthcare infrastructure.',
        zh: '醫學與公共衛生的進步成就了人類最偉大的勝利之一：全球壽命的大幅延長。然而，這項非凡的成功卻帶來了迫切的人口結構挑戰。隨著出生率下降與預期壽命上升，許多工業化國家面臨勞動力萎縮，以及退休金與醫療基礎設施壓力日益沉重的困境。'
      },
      {
        role: '破除迷思 (Body 1: Challenging Outdated Assumptions)',
        en: 'Public commentary often frames aging populations exclusively as an economic burden, yet this perspective overlooks the substantial potential of older adults. Many people in their sixties and seventies remain energetic, experienced, and eager to contribute. Treating a fixed retirement age as an absolute boundary is an obsolete policy inherited from an era when lifespans were far shorter. When societies discard seasoned workers prematurely, they needlessly worsen labor scarcity and lose invaluable institutional memory.',
        zh: '公共評論經常將高齡人口單純框定為經濟負擔，然而這種觀點忽略了年長族群的龐大潛力。許多六、七十歲的人依然精力充沛、經驗豐富且渴望有所貢獻。將固定退休年齡視為絕對界線，是承襲自人類壽命遠較短暫時代的過時政策。當社會過早捨棄資深工作者時，不僅無謂地惡化了勞動力稀缺，也失去了寶貴的組織記憶。'
      },
      {
        role: '前瞻改革 (Body 2: Lifelong Learning & Inclusive Design)',
        en: 'Adapting to this demographic reality requires transformative investment in lifelong education and flexible career pathways. Rather than viewing a career as a linear climb that terminates abruptly at sixty-five, employers can redesign roles to accommodate part-time consulting, phased retirement, and continuous reskilling. At the same time, urban planners must upgrade transit and housing so that neighborhoods remain accessible and vibrant for residents of every generation.',
        zh: '適應這項人口現實，需要在終身教育與彈性職涯路徑上進行具變革性的投資。雇主不應將職涯視為在六十五歲戛然而止的線性攀升，而可以重新設計職務，容納兼職顧問、階段性退休與持續的技能再培訓。同時，都市規劃者必須升級交通與住宅，使社區對每個世代的居民都保持易於通行且充滿活力。'
      },
      {
        role: '結論 (Conclusion)',
        en: 'An aging society does not inevitably lead to economic stagnation. If governments and businesses have the foresight to align public policy with longer, healthier lives, demographic change can become a catalyst for more inclusive and resilient prosperity.',
        zh: '高齡化社會並不必然導致經濟停滯。如果政府與企業有遠見將公共政策與更長壽、更健康的人生對齊，人口變遷就能成為更具包容性與韌性繁榮的催化劑。'
      }
    ],
    writingNotes: {
      structureSummary: '「成就與悖論—破除刻板印象—制度與空間雙軌改革—樂觀但有條件的結論」：示範如何處理看似悲觀的總體經濟議題，先反駁常見迷思（oversimplified framing），再提出具體可行的政策方向。',
      keyPatterns: [
        {
          pattern: 'Yet this remarkable success brings an urgent [noun] challenge.',
          usage: '在首段製造「好消息背後的隱憂（Paradox）」張力，迅速吸引讀者注意。',
          example: 'Yet this remarkable success brings an urgent demographic challenge.'
        },
        {
          pattern: 'Public commentary often frames X exclusively as Y, yet this perspective overlooks...',
          usage: '標準「破題反駁（Counter-framing）」句型，用於挑戰主流但片面的看法。',
          example: 'Public commentary often frames aging populations exclusively as an economic burden, yet this perspective overlooks the substantial potential of older adults.'
        },
        {
          pattern: 'X does not inevitably lead to Y. If [condition], Z can become a catalyst for...',
          usage: '「破除宿命論 + 條件式展望」結尾，展現政策分析的建設性。',
          example: 'An aging society does not inevitably lead to economic stagnation. If governments... demographic change can become a catalyst for more inclusive and resilient prosperity.'
        }
      ]
    }
  },
  {
    id: 'supply-chain-resilience',
    category: '永續與經濟',
    title: 'From Efficiency to Resilience: Rethinking Global Supply Chains',
    subtitle: '從極致效率轉向韌性：全球供應鏈重組的代價與審慎策略',
    readingMinutes: 3,
    paragraphs: [
      {
        role: '引言與現象 (Introduction & Shift)',
        en: 'For decades, multinational corporations built their logistics around a dominant principle: lean efficiency. By sourcing components from the lowest-cost regions and keeping minimal inventory, firms enjoyed lucrative profit margins and steady consumer prices. However, recent pandemic disruptions and geopolitical tensions have exposed how vulnerable this tightly stretched infrastructure truly is, triggering a profound reassessment of global trade.',
        zh: '數十年來，跨國企業圍繞著一項主導原則建立物流體系：精實效率。透過向成本最低的地區採購零組件並維持最低庫存，企業享有豐厚的利潤率與穩定的消費價格。然而，近年的大流行衝擊與地緣政治緊張局勢，揭露了這套高度緊繃的基礎設施究竟有多麼脆弱，進而引發對全球貿易的深刻重新評估。'
      },
      {
        role: '反思與代價 (Body 1: The Hidden Cost of Hyper-Efficiency)',
        en: 'Critics now acknowledge that pursuing short-term savings while ignoring geographic concentration was a reckless gamble. When a single port closes or a natural disaster strikes a key manufacturing hub, shortages ripple across entire industries with severe economic consequences. In response, many executives have grown reluctant to rely exclusively on one supplier, choosing instead to diversify production across multiple regions to mitigate future shocks.',
        zh: '批評者如今承認，只顧追求短期節省而忽略地理集中度是一場魯莽的賭博。當單一港口關閉或天然災害襲擊關鍵製造樞紐時，缺貨潮會伴隨嚴重的經濟後果波及整個產業。作為回應，許多高階主管已不願再獨家依賴單一供應商，轉而選擇將生產分散至多個區域，以減輕未來的衝擊。'
      },
      {
        role: '現實權衡 (Body 2: Balancing Buffers & Cost)',
        en: 'Yet building resilient networks is neither simple nor inexpensive. Maintaining backup inventory and redundant shipping routes requires substantial capital, and some analysts remain skeptical that consumers will tolerate higher prices once memories of scarcity fade. Prudent managers must therefore interpret market signals carefully, striking a dynamic balance between cost discipline and operational stability rather than swinging blindly toward costly isolation.',
        zh: '然而，建立具韌性的網絡既不簡單也不便宜。維持備用庫存與冗餘運輸路線需要龐大資本，部分分析師也懷疑一旦稀缺的記憶淡去，消費者是否仍願意忍受較高的價格。因此，審慎的管理者必須仔細解讀市場訊號，在成本紀律與營運穩定性之間取得動態平衡，而非盲目擺向代價高昂的孤立主義。'
      },
      {
        role: '結論 (Conclusion)',
        en: 'Ultimately, global commerce cannot eliminate every external risk, but it can absorb shocks far more effectively. Only by treating supply-chain resilience as a core strategic investment—rather than a temporary emergency measure—can businesses preserve long-term prosperity in an unpredictable world.',
        zh: '歸根結底，全球商業無法消除所有外部風險，但能更有效地吸收衝擊。唯有將供應鏈韌性視為核心策略投資——而非暫時性的應急措施——企業才能在難以預測的世界中保有長遠繁榮。'
      }
    ],
    writingNotes: {
      structureSummary: '「舊典範回顧—危機暴露弱點—轉型成本與兩難—策略結論」：標準商管與經濟議題分析架構，示範如何用具體因果鏈說明「效率 vs. 韌性」的權衡。',
      keyPatterns: [
        {
          pattern: 'For decades, [actors] built [X] around a dominant principle: ... However, recent events have exposed how vulnerable...',
          usage: '用歷史沿革對比近期轉折，是商業評論最常見的高效破題法。',
          example: 'For decades, multinational corporations built their logistics around a dominant principle: lean efficiency. However, recent pandemic disruptions... have exposed how vulnerable this tightly stretched infrastructure truly is.'
        },
        {
          pattern: 'Yet [doing X] is neither simple nor inexpensive.',
          usage: '在提出改革方案後主動點出限制與成本，能大幅提升文章的客觀說服力。',
          example: 'Yet building resilient networks is neither simple nor inexpensive.'
        },
        {
          pattern: 'Prudent managers must therefore..., striking a dynamic balance between A and B rather than...',
          usage: '在複雜決策中提出「動態平衡」建議，避免流於極端。',
          example: 'Prudent managers must therefore interpret market signals carefully, striking a dynamic balance between cost discipline and operational stability.'
        }
      ]
    }
  },
  {
    id: 'creator-economy',
    category: '職場與管理',
    title: 'The Mirage of Instant Fame: Labor, Algorithms, and the Creator Economy',
    subtitle: '爆紅的幻象：創作者經濟背後的演算法焦慮與勞動現實',
    readingMinutes: 3,
    paragraphs: [
      {
        role: '引言與迷思 (Introduction & Allure)',
        en: 'To many young observers, earning a living as an independent digital creator appears far more attractive than following a conventional corporate career. Social platforms frequently highlight stories of overnight success, fueling the perception that anyone with a smartphone can build a lucrative personal brand. Yet beneath this vibrant surface lies a harsh economic reality: extreme income inequality and relentless algorithmic pressure.',
        zh: '在許多年輕觀察者眼中，成為獨立數位創作者維生似乎比遵循傳統企業職涯更具吸引力。社群平台經常強調一夕爆紅的故事，助長了「只要有一支手機就能打造獲利豐厚的個人品牌」的印象。然而，在這充滿活力的表面之下，卻隱藏著嚴酷的經濟現實：極端的收入不平等與無止盡的演算法壓力。'
      },
      {
        role: '結構脆弱性 (Body 1: Algorithmic Volatility & Burnout)',
        en: 'Unlike traditional employees protected by labor regulations, full-time creators operate in a precarious ecosystem where visibility can vanish overnight. A subtle change in recommendation code can abruptly reduce a channel’s reach, leaving livelihoods vulnerable to forces entirely beyond the worker’s control. To appease opaque platforms and satisfy constant audience demand, many creators accumulate exhausting schedules, leading to chronic cognitive overload and creative burnout.',
        zh: '不同於受勞動法規保障的傳統受僱者，全職創作者運作在一個能見度可能一夕蒸發的脆弱生態系中。推薦程式碼的細微改動就可能驟然削減頻道的觸及率，使生計容易受到完全超出工作者掌控的力量衝擊。為了迎合不透明的平台並滿足觀眾持續的需求，許多創作者累積了令人精疲力竭的排程，導致長期的認知超載與創作倦怠。'
      },
      {
        role: '務實轉向 (Body 2: Diversification & Competence)',
        en: 'As initial enthusiasm cools, a more realistic consensus is emerging among seasoned practitioners. Relying exclusively on ad revenue or viral trends is rarely sustainable; instead, resilient creators treat digital media as one component of a broader professional portfolio. By developing transferable competence—such as storytelling, community management, and product design—they can withstand platform shifts and avoid being reduced to passive content suppliers.',
        zh: '隨著最初的熱情冷卻，資深從業者之間正形成更務實的共識。單靠廣告分潤或爆紅趨勢很少能永續經營；相反地，具韌性的創作者將數位媒體視為更廣泛專業組合的一環。透過培養可遷移的能力——例如說故事、社群經營與產品設計——他們能經受住平台變動，避免淪為被動的內容供應商。'
      },
      {
        role: '結論 (Conclusion)',
        en: 'The creator economy has undeniably lowered barriers to independent expression, offering genuine autonomy to millions. Still, lasting success requires looking past superficial glamour and building durable skills that remain valuable even when the algorithm moves on.',
        zh: '創作者經濟無疑降低了獨立表達的門檻，為數百萬人提供了真正的自主權。儘管如此，長久的成功仍需要看穿表面的光環，並建立即使在演算法轉向時依然保值的持久技能。'
      }
    ],
    writingNotes: {
      structureSummary: '「光鮮表象 vs. 殘酷現實—平台脆弱性剖析—務實職涯轉型—去魅結論」：適合分析新興數位勞動型態（如自媒體、外送平台、自由工作者），展現對科技與勞動關係的細膩觀察。',
      keyPatterns: [
        {
          pattern: 'To many observers, [X] appears far more attractive than... Yet beneath this vibrant surface lies...',
          usage: '破除流行迷思的經典開頭：先承認大眾印象，再用轉折詞揭露底層結構問題。',
          example: 'To many young observers, earning a living as an independent digital creator appears far more attractive... Yet beneath this vibrant surface lies a harsh economic reality.'
        },
        {
          pattern: 'Unlike [Group A] protected by..., [Group B] operate in a precarious ecosystem where...',
          usage: '透過制度對比，精準點出新興產業工作者缺乏保障的結構原因。',
          example: 'Unlike traditional employees protected by labor regulations, full-time creators operate in a precarious ecosystem where visibility can vanish overnight.'
        },
        {
          pattern: 'Relying exclusively on X is rarely sustainable; instead, resilient [actors] treat X as...',
          usage: '提出多元避險策略的實用句型，邏輯清晰且具建設性。',
          example: 'Relying exclusively on ad revenue or viral trends is rarely sustainable; instead, resilient creators treat digital media as one component of a broader professional portfolio.'
        }
      ]
    }
  },
  {
    id: 'urban-housing-crisis',
    category: '人口與政策',
    title: 'Priced Out of the City: Housing Scarcity and the Future of Urban Vitality',
    subtitle: '被擠出城市的人：居住稀缺性與都市活力的危機',
    readingMinutes: 3,
    paragraphs: [
      {
        role: '引言與矛盾 (Introduction & Urban Paradox)',
        en: 'Major metropolitan centers have long served as engines of innovation, drawing talent with dynamic job markets and rich cultural amenities. Yet across many thriving cities today, acute housing scarcity is quietly undermining that very promise. When essential workers—teachers, nurses, and service staff—can no longer afford to live near their workplaces, urban prosperity begins to erode from within.',
        zh: '主要大都會中心長期以來一直是創新的引擎，以充滿活力的就業市場與豐富的文化設施吸引人才。然而，在當今許多繁榮城市中，嚴重的住房稀缺正悄然削弱這項承諾。當教師、護理師與服務業人員等關鍵工作者再也負擔不起住在工作地點附近時，都市的繁榮便開始從內部侵蝕。'
      },
      {
        role: '成因分析 (Body 1: Speculation & Regulatory Barriers)',
        en: 'This affordability crisis stems from a combination of speculative investment and outdated regulatory barriers. In many sought-after districts, restrictive zoning laws prohibit denser multi-family housing, deliberately preserving low-density neighborhoods at the expense of newcomers. Meanwhile, when residential units are treated primarily as financial assets rather than shelter, soaring prices deepen wealth inequality and force younger generations into exhausting, long-distance commutes.',
        zh: '這場可負擔性危機源自投機性投資與過時法規障礙的雙重影響。在許多搶手區域，限制性的分區法規禁止興建高密度集合住宅，刻意以犧牲新住民為代價來維持低密度社區。與此同時，當住宅單位主要被視為金融資產而非居所時，飆升的房價加深了財富不平等，並迫使年輕世代承受精疲力竭的長途通勤。'
      },
      {
        role: '政策解方 (Body 2: Transit & Balanced Reform)',
        en: 'Solving this dilemma requires both courageous policy reform and strategic investment in public infrastructure. Relaxing rigid building restrictions around transit hubs can substantially expand housing supply without sacrificing green space. At the same time, targeted subsidies and transparent tenant protections help shield vulnerable households from abrupt displacement. Critics often worry that new development will alter local character, yet empirical studies suggest that well-planned density actually supports vibrant, accessible neighborhoods.',
        zh: '解決這個兩難需要勇敢的政策改革與對公共基礎設施的策略性投資。放寬交通樞紐周邊僵化的建築限制，能在不犧牲綠地的前提下實質擴大住房供給。同時，精準的補貼與透明的租客保障有助於保護弱勢家庭免於驟然流離失所。批評者常擔憂新開發案會改變地方風貌，然而實證研究顯示，妥善規劃的密度實際上能支撐充滿活力且易於親近的社區。'
      },
      {
        role: '結論 (Conclusion)',
        en: 'A city cannot remain economically productive if it becomes an exclusive enclave for the wealthy. Preserving urban vitality demands treating affordable housing not as an optional charity, but as foundational infrastructure essential to shared growth.',
        zh: '如果一座城市淪為富裕階層的排他飛地，便無法維持經濟生產力。保全都市活力要求我們將可負擔住宅視為共享成長不可或缺的基礎設施，而非可有可無的施捨。'
      }
    ],
    writingNotes: {
      structureSummary: '「都市吸引力悖論—供給限制與金融化雙重成因—基礎設施與密度改革—結論重申」：公共政策與經濟學考題的高頻主題，示範如何以「實證研究（empirical studies）」反駁對高密度開發的常見迷思。',
      keyPatterns: [
        {
          pattern: 'When [essential actors] can no longer afford to..., [X] begins to erode from within.',
          usage: '用具體族群的困境帶出系統性危機，讓抽象的經濟數據更有感染力。',
          example: 'When essential workers—teachers, nurses, and service staff—can no longer afford to live near their workplaces, urban prosperity begins to erode from within.'
        },
        {
          pattern: 'Critics often worry that..., yet empirical studies suggest that...',
          usage: '標準「先讓步後反駁」句型，用實證證據回應反對者的顧慮。',
          example: 'Critics often worry that new development will alter local character, yet empirical studies suggest that well-planned density actually supports vibrant, accessible neighborhoods.'
        },
        {
          pattern: 'A [city/society] cannot remain [positive trait] if it becomes an exclusive enclave for...',
          usage: '強而有力的結論警示句，將具體議題提升至公平（Equity）與永續發展層次。',
          example: 'A city cannot remain economically productive if it becomes an exclusive enclave for the wealthy.'
        }
      ]
    }
  },
  {
    id: 'data-privacy-ethics',
    category: '科技與教育',
    title: 'The Invisible Bargain: Data Privacy, Convenience, and Algorithmic Trust',
    subtitle: '看不見的交易：數位便利、個人隱私與演算法信任的界線',
    readingMinutes: 3,
    paragraphs: [
      {
        role: '引言與隱形代價 (Introduction & The Free-Service Illusion)',
        en: 'Most modern consumers readily accept "free" digital services—from navigation apps to cloud photo storage—without pausing to read the terms of agreement. On the surface, this arrangement feels like an effortless gain in daily convenience. Yet beneath this seamless user experience lies an invisible bargain: individuals continuously surrender personal behavioral data that corporations accumulate, analyze, and monetize.',
        zh: '大多數現代消費者毫不猶豫地接受「免費」數位服務——從導航應用程式到雲端相簿——卻鮮少停下來閱讀服務條款。表面上，這種安排像是日常便利性的輕鬆收穫。然而，在這流暢的使用者體驗背後，隱藏著一場看不見的交易：個人不斷交出企業用來累積、分析並變現的行為數據。'
      },
      {
        role: '機制與風險 (Body 1: Deceptive Consent & Bias)',
        en: 'For years, technology firms justified sweeping data collection by pointing to lengthy privacy notices that few users could reasonably interpret. Critics argue that such obscure disclosures represent a deceptive form of consent, leaving ordinary citizens susceptible to manipulation and targeted persuasion. Worse still, when massive datasets are used to train automated credit or hiring systems, hidden correlations can quietly amplify historical biases with little opportunity for public scrutiny.',
        zh: '多年來，科技公司藉由指出冗長且少有使用者能合理理解的隱私聲明，來正當化全面性的數據蒐集。批評者主張，這類晦澀的揭露方式構成了一種具欺騙性的同意，使一般民眾容易受到操縱與精準說服。更糟的是，當龐大數據集被用來訓練自動化的信用或招募系統時，隱藏的關聯性可能會在幾乎沒有公眾檢視的機會下，悄然放大歷史偏見。'
      },
      {
        role: '治理與信任 (Body 2: Transparent Regulations)',
        en: 'As public awareness grows, indifference is giving way to urgent demands for ethical accountability. Encouragingly, stricter privacy regulations in major markets have set an important precedent, requiring companies to minimize unnecessary data retention and explain algorithmic decisions in lucid language. Far from stifling innovation, transparent safeguards actually validate consumer trust and reward reputable firms that compete on security rather than surveillance.',
        zh: '隨著公眾意識抬頭，漠不關心正讓位於對倫理課責的迫切要求。令人鼓舞的是，主要市場更嚴格的隱私法規已樹立重要先例，要求企業將不必要的數據留存降至最低，並以清晰易懂的語言解釋演算法決策。透明的防護機制非但沒有扼殺創新，反而能驗證消費者信任，並獎勵那些靠安全性而非監控來競爭的信譽企業。'
      },
      {
        role: '結論 (Conclusion)',
        en: 'Convenience and privacy do not have to be mutually exclusive. Only when digital infrastructure is governed by clear boundaries and genuine user choice can technological progress earn enduring public confidence.',
        zh: '便利與隱私不必彼此互斥。唯有當數位基礎設施受到明確界線與真實使用者選擇權的規範時，科技進步才能贏得持久的公眾信任。'
      }
    ],
    writingNotes: {
      structureSummary: '「免費服務表象—不對等同意機制與演算法偏見—法規先例與信任紅利—雙贏結論」：涵蓋「隱私 vs. 創新」的經典辯證，特別示範如何反駁「法規必然阻礙創新」的常見論點。',
      keyPatterns: [
        {
          pattern: 'For years, [actors] justified [practice] by pointing to..., yet critics argue that...',
          usage: '揭露企業或機構常見的卸責修辭，並引入批判視角。',
          example: 'For years, technology firms justified sweeping data collection by pointing to lengthy privacy notices... Critics argue that such obscure disclosures represent a deceptive form of consent.'
        },
        {
          pattern: 'Far from stifling [X], transparent safeguards actually validate [Y] and reward...',
          usage: '高分反駁句型：「非但不會阻礙 X，反而能強化 Y」，極適合用於政策與商業規範討論。',
          example: 'Far from stifling innovation, transparent safeguards actually validate consumer trust and reward reputable firms.'
        },
        {
          pattern: 'A and B do not have to be mutually exclusive.',
          usage: '在結論段打破「非此即彼」的假性對立，引出建設性收尾。',
          example: 'Convenience and privacy do not have to be mutually exclusive.'
        }
      ]
    }
  },
  {
    id: 'fast-fashion-consumption',
    category: '永續與經濟',
    title: 'Disposable Culture: The Hidden Environmental Cost of Fast Fashion',
    subtitle: '拋棄式文化：快時尚背後的環境代價與消費主義反思',
    readingMinutes: 3,
    paragraphs: [
      {
        role: '引言與現象 (Introduction & Impulse Culture)',
        en: 'Over the past two decades, the global apparel industry has undergone a dramatic transformation. Guided by ultra-rapid production cycles, fast-fashion retailers deliver runway-inspired garments at remarkably low prices, encouraging shoppers to buy on impulse and discard items after only a few wears. While this accessible abundance initially seemed to democratize style, its ecological consequences have become impossible to ignore.',
        zh: '過去二十年來，全球服飾產業經歷了劇烈的轉型。在超高速生產週期的引導下，快時尚零售商以極低價格提供受伸展台啟發的服飾，鼓勵消費者衝動購物，並在僅穿過幾次後就將衣物丟棄。雖然這種平易近人的充沛供應起初看似讓時尚民主化，但其生態後果已變得無法忽視。'
      },
      {
        role: '環境衝擊 (Body 1: Excessive Waste & Ecosystem Damage)',
        en: 'Behind every bargain-priced shirt lies a resource-intensive chain that strains fragile ecosystems. Manufacturing synthetic fibers consumes vast quantities of water and energy, while chemical dyes frequently contaminate local rivers and threaten regional biodiversity. Worse yet, garments engineered for speed rather than durability quickly degrade, leaving developing nations to absorb mountains of textile waste that persist in landfills for decades.',
        zh: '每件廉價上衣的背後，都隱藏著一條耗費資源且壓迫脆弱生態系統的供應鏈。製造合成纖維消耗大量水與能源，而化學染料經常污染當地河川並威脅區域生物多樣性。更糟的是，為了追求速度而非耐用度而設計的服飾很快就會損壞，使開發中國家不得不承擔堆積如山、並在掩埋場持續存在數十年的紡織廢棄物。'
      },
      {
        role: '產業與消費轉向 (Body 2: Moderation & Accountability)',
        en: 'Critics note that superficial recycling bins inside retail stores cannot relieve a problem rooted in excessive overproduction. Meaningful change demands both stricter supply-chain regulations and a cultural shift toward moderation among consumers. Encouragingly, a growing segment of buyers is choosing quality over quantity, supporting transparent brands that repair, reuse, and preserve materials rather than treating clothing as disposable.',
        zh: '批評者指出，零售店內表面的回收箱無法緩解根源於過度生產的問題。有意義的改變既需要更嚴格的供應鏈法規，也需要消費者在文化上轉向節制。令人鼓舞的是，越來越多買家選擇重質不重量，支持那些修補、重複使用並妥善保存材料的透明品牌，而非將衣物視為拋棄式物品。'
      },
      {
        role: '結論 (Conclusion)',
        en: 'True affordability cannot be measured solely by a low price tag at checkout; it must account for the long-term toll on our planet. By embracing slower, more deliberate consumption, society can align everyday habits with genuine environmental stewardship.',
        zh: '真正的可負擔性不能僅以結帳時的低價標籤來衡量；它必須計入對地球造成的長期代價。透過擁抱更慢、更審慎的消費方式，社會才能讓日常習慣與真正的環境守護一致。'
      }
    ],
    writingNotes: {
      structureSummary: '「商業模式興起—生態鏈外部成本—治標 vs. 治本檢討—價值重定義結論」：經濟學「外部成本（Externalities）」與永續消費的標準結合寫法。',
      keyPatterns: [
        {
          pattern: 'While this [phenomenon] initially seemed to [benefit], its [negative] consequences have become impossible to ignore.',
          usage: '在首段平滑地從「表面好處」轉折到「隱藏代價」。',
          example: 'While this accessible abundance initially seemed to democratize style, its ecological consequences have become impossible to ignore.'
        },
        {
          pattern: 'Superficial [measures] cannot relieve a problem rooted in excessive [cause].',
          usage: '用來區分「治標（表面功夫）」與「治本（結構問題）」，邏輯力道極強。',
          example: 'Superficial recycling bins inside retail stores cannot relieve a problem rooted in excessive overproduction.'
        },
        {
          pattern: 'True [concept] cannot be measured solely by X; it must account for Y.',
          usage: '在結尾重新定義常見概念（如成本、成功、財富），製造深刻餘韻。',
          example: 'True affordability cannot be measured solely by a low price tag at checkout; it must account for the long-term toll on our planet.'
        }
      ]
    }
  },
  {
    id: 'echo-chambers-dialogue',
    category: '媒體與社會',
    title: 'Beyond the Echo Chamber: Why Civic Dialogue Requires Intellectual Humility',
    subtitle: '走出同溫層：為何公民對話需要「智識謙遜」與傾聽的能力',
    readingMinutes: 3,
    paragraphs: [
      {
        role: '引言與現象 (Introduction & Polarization)',
        en: 'Public debate today often resembles a shouting match rather than a genuine exchange of ideas. On contentious issues—from economic policy to climate action—citizens increasingly retreat into ideological echo chambers where every headline validates their existing beliefs. While passionate advocacy can energize civic participation, rigid partisanship makes compromise feel like betrayal and leaves democratic institutions vulnerable to paralysis.',
        zh: '當今的公共辯論往往更像是一場互相叫囂，而非真誠的思想交流。在從經濟政策到氣候行動等具爭議性的議題上，公民越來越退縮到意識形態的同溫層中，在那裡每一則標題都只會驗證他們既有的信念。雖然充滿熱情的倡議能激發公民參與，但僵化的黨派之見讓妥協感覺像是背叛，並使民主制度容易陷入癱瘓。'
      },
      {
        role: '認知偏誤 (Body 1: Confirmation Bias & Oversimplification)',
        en: 'Psychologists observe that humans are naturally susceptible to confirmation bias, readily accepting claims that flatter their group while dismissing evidence that contradicts their worldview. Digital media amplifies this impulse by rewarding mockery and partisan certainty over cautious inquiry. When complex social challenges are reduced to good-versus-evil narratives, subtle nuances disappear, and citizens lose the ability to interpret opposing perspectives with fairness.',
        zh: '心理學家觀察到，人類天生容易受到確認偏誤影響，輕易接受迎合自身群體的主張，同時排斥與其世界觀矛盾的證據。數位媒體透過獎勵嘲諷與黨派式的篤定、而非謹慎的探究，進一步放大了這種衝動。當複雜的社會挑戰被簡化為善惡對立的敘事時，細微的差別隨之消失，公民也失去了公平解讀對立觀點的能力。'
      },
      {
        role: '重建對話 (Body 2: Intellectual Humility)',
        en: 'Reversing this trend does not require abandoning moral conviction; rather, it calls for intellectual humility—the willingness to acknowledge the limitations of one’s own knowledge. Engaging directly with reputable counterarguments forces thinkers to refine their reasoning and test whether their assumptions rest on empirical reality or mere habit. Over time, respectful scrutiny builds the mutual trust needed for durable reconciliation.',
        zh: '扭轉這股趨勢並不需要放棄道德信念；相反地，它需要「智識謙遜」——即願意承認自身知識的侷限性。直接與具公信力的反面論點交鋒，能迫使思考者精煉自己的推理，並檢驗其假設究竟建立在實證現實還是單純的習慣之上。久而久之，抱持尊重的審視能建立持久和解所需的相互信任。'
      },
      {
        role: '結論 (Conclusion)',
        en: 'A vibrant democracy does not depend on universal agreement, which is neither realistic nor desirable. Instead, it endures when citizens remain curious enough to listen across divides and prudent enough to separate disagreement from hostility.',
        zh: '一個充滿活力的民主社會並不依賴全民一致的意見——那既不現實也非理想。相反地，當公民保持足夠的好奇心跨越分歧傾聽彼此，並保持足夠的審慎將意見不合與敵意區分開來時，民主才能長久維繫。'
      }
    ],
    writingNotes: {
      structureSummary: '「公共討論兩極化現況—心理偏誤與媒體推波助瀾—智識謙遜作為解方—多元共存結論」：人文、社會與傳播領域極具說服力的寫作示範，語氣沉穩且詞彙精準。',
      keyPatterns: [
        {
          pattern: 'Public debate today often resembles [metaphor A] rather than [ideal B].',
          usage: '用鮮明比喻開門見山點出溝通失靈的現況。',
          example: 'Public debate today often resembles a shouting match rather than a genuine exchange of ideas.'
        },
        {
          pattern: 'Reversing this trend does not require abandoning [X]; rather, it calls for [Y].',
          usage: '消弭讀者的防衛心理（不要求放棄立場），進而提出建設性的態度轉變。',
          example: 'Reversing this trend does not require abandoning moral conviction; rather, it calls for intellectual humility.'
        },
        {
          pattern: 'A vibrant [system] does not depend on [impossible ideal], which is neither realistic nor desirable. Instead, it endures when...',
          usage: '成熟穩健的結論句型，展現對複雜社會運作的深刻理解。',
          example: 'A vibrant democracy does not depend on universal agreement, which is neither realistic nor desirable.'
        }
      ]
    }
  },
  {
    id: 'lifelong-reskilling',
    category: '科技與教育',
    title: 'The Half-Life of Skills: Navigating Career Transitions in a Volatile Economy',
    subtitle: '技能的半衰期：在劇烈變動的經濟中如何應對職涯轉型',
    readingMinutes: 3,
    paragraphs: [
      {
        role: '引言與轉變 (Introduction & Shortening Skill Lifespan)',
        en: 'For previous generations, earning a university degree or mastering a specialized trade often guaranteed steady employment for decades. Today, however, rapid automation and shifting global markets have dramatically shortened the half-life of technical skills. Tools that seemed indispensable five years ago can abruptly become obsolete, leaving even seasoned professionals anxious about their long-term relevance.',
        zh: '對過去的世代而言，取得大學學位或精通一門專業技藝，往往就能保證數十年的穩定就業。然而今日，快速的自動化與不斷變遷的全球市場已大幅縮短了技術技能的半衰期。五年前看似不可或缺的工具可能驟然遭到淘汰，讓即使是資深的專業者也對自己的長期價值感到焦慮。'
      },
      {
        role: '教育侷限 (Body 1: Narrow Training vs. Adaptability)',
        en: 'Traditional education systems, designed around front-loaded degrees in early adulthood, struggle to accommodate this accelerated pace. When training focuses exclusively on narrow, procedural tasks, graduates remain vulnerable whenever software or industry standards disrupt their field. Moreover, workers facing mid-career transitions often encounter formidable financial and psychological barriers, making them reluctant to step away from familiar routines to retrain.',
        zh: '以成年初期一次性學位為核心設計的傳統教育體系，難以適應這種加速的節奏。當培訓僅專注於狹隘的程序性任務時，一旦軟體或產業標準顛覆該領域，畢業生便會顯得脆弱。此外，面臨職涯中期轉型的工作者常遭遇龐大的財務與心理障礙，使他們不願離開熟悉的常規去重新受訓。'
      },
      {
        role: '系統解方 (Body 2: Modular Learning & Shared Responsibility)',
        en: 'Navigating continuous change therefore requires a shared commitment from individuals, employers, and policymakers. Rather than treating learning as a finite phase that terminates at graduation, organizations should complement formal education with flexible, modular training integrated directly into the workday. Meanwhile, professionals who pair domain expertise with broad analytical and communication competence can adapt more smoothly as industries evolve.',
        zh: '因此，駕馭持續變遷需要個人、雇主與政策制定者的共同承諾。組織不應將學習視為在畢業時結束的有限階段，而應以融入日常工作的彈性模組化培訓來互補正式教育。同時，能將領域專長與廣泛分析及溝通能力相結合的專業者，在產業演變時也能更平順地適應。'
      },
      {
        role: '結論 (Conclusion)',
        en: 'Economic volatility is an inevitable feature of modern innovation, yet widespread displacement is not. By building accessible pathways for lifelong reskilling, societies can turn technological disruption from a source of fear into an engine of shared opportunity.',
        zh: '經濟波動是現代創新不可避免的特徵，但大規模的職涯失所並非必然。透過建立平易近人的終身再培訓途徑，社會能將科技顛覆從恐懼的來源轉化為共享機會的引擎。'
      }
    ],
    writingNotes: {
      structureSummary: '「過去穩定 vs. 今日半衰期—教育與轉型障礙—多方共擔的模組化學習—把顛覆轉化為機會」：商管與科技教育領域常見的「未來工作（Future of Work）」標準論述模板。',
      keyPatterns: [
        {
          pattern: 'For previous generations, [X] often guaranteed... Today, however, [Y] has dramatically shortened...',
          usage: '跨世代對比開頭法，迅速凸顯時代變遷的急迫性。',
          example: 'For previous generations, earning a university degree... often guaranteed steady employment for decades. Today, however, rapid automation... have dramatically shortened the half-life of technical skills.'
        },
        {
          pattern: 'Rather than treating [X] as a finite phase that terminates at..., organizations should complement [A] with [B].',
          usage: '提出制度改革建議時，先否定舊思維假設，再給出具體互補方案。',
          example: 'Rather than treating learning as a finite phase that terminates at graduation, organizations should complement formal education with flexible, modular training.'
        },
        {
          pattern: '[X] is an inevitable feature of..., yet [negative outcome] is not.',
          usage: '經典「區分必然趨勢與可避免後果」的結尾句型，積極且具說服力。',
          example: 'Economic volatility is an inevitable feature of modern innovation, yet widespread displacement is not.'
        }
      ]
    }
  }
];

const VOCAB_ESSAY_QUIZ_KEY = 'vocab_essay_quiz_progress';

let essayState = {
  category: 'all',
  activeEssayId: VOCAB_ESSAYS_DATA[0].id,
  highlightVocab: true,
  showTranslation: false,
  showWritingGuide: true,
  showQuiz: true,
  speakingId: null,
  quizAnswers: JSON.parse(localStorage.getItem(VOCAB_ESSAY_QUIZ_KEY) || '{}')
};

function saveEssayQuizProgress() {
  localStorage.setItem(VOCAB_ESSAY_QUIZ_KEY, JSON.stringify(essayState.quizAnswers));
}

function getEssayQuizList(essayId) {
  if (typeof VOCAB_ESSAY_QUIZZES === 'undefined') return [];
  return VOCAB_ESSAY_QUIZZES[essayId] || [];
}

function getEssayQuizStats(essayId) {
  const quizzes = getEssayQuizList(essayId);
  const ansMap = essayState.quizAnswers[essayId] || {};
  let answered = 0;
  let correct = 0;
  quizzes.forEach((q, idx) => {
    if (ansMap[idx] !== undefined && ansMap[idx] !== null) {
      answered++;
      if (ansMap[idx] === q.answer) correct++;
    }
  });
  return { total: quizzes.length, answered, correct };
}

function answerEssayQuiz(essayId, qIndex, optIndex) {
  if (!essayState.quizAnswers[essayId]) {
    essayState.quizAnswers[essayId] = {};
  }
  if (essayState.quizAnswers[essayId][qIndex] !== undefined) return;
  essayState.quizAnswers[essayId][qIndex] = optIndex;
  saveEssayQuizProgress();
  renderVocabEssays();
}

function resetEssayQuiz(essayId) {
  if (essayState.quizAnswers[essayId]) {
    delete essayState.quizAnswers[essayId];
    saveEssayQuizProgress();
  }
  renderVocabEssays();
}

function toggleEssayQuiz() {
  essayState.showQuiz = !essayState.showQuiz;
  const quizEl = document.getElementById('essay-quiz-section');
  const btn = document.getElementById('essay-toggle-quiz');
  if (quizEl) quizEl.classList.toggle('hidden', !essayState.showQuiz);
  if (btn) {
    btn.classList.toggle('active', essayState.showQuiz);
    btn.textContent = essayState.showQuiz ? '📝 隱藏閱讀測驗' : '📝 閱讀測驗';
  }
}

function getEssayCategories() {
  const cats = Array.from(new Set(VOCAB_ESSAYS_DATA.map(e => e.category)));
  return ['all', ...cats];
}

function getFilteredEssays() {
  if (essayState.category === 'all') return VOCAB_ESSAYS_DATA;
  return VOCAB_ESSAYS_DATA.filter(e => e.category === essayState.category);
}

function setEssayCategory(cat) {
  essayState.category = cat;
  const filtered = getFilteredEssays();
  if (filtered.length && !filtered.some(e => e.id === essayState.activeEssayId)) {
    essayState.activeEssayId = filtered[0].id;
  }
  stopEssaySpeech();
  renderVocabEssays();
}

function selectEssay(id) {
  if (essayState.activeEssayId === id) return;
  essayState.activeEssayId = id;
  stopEssaySpeech();
  renderVocabEssays();
}

function toggleEssayHighlight() {
  essayState.highlightVocab = !essayState.highlightVocab;
  const reader = document.getElementById('essay-reader-card');
  const btn = document.getElementById('essay-toggle-highlight');
  if (reader) reader.classList.toggle('highlight-vocab-on', essayState.highlightVocab);
  if (btn) {
    btn.classList.toggle('active', essayState.highlightVocab);
    btn.textContent = essayState.highlightVocab ? '✨ 已標記單字庫詞彙' : '✨ 標記單字庫詞彙';
  }
}

function toggleEssayTranslation() {
  essayState.showTranslation = !essayState.showTranslation;
  const reader = document.getElementById('essay-reader-card');
  const btn = document.getElementById('essay-toggle-zh');
  if (reader) reader.classList.toggle('show-zh-on', essayState.showTranslation);
  if (btn) {
    btn.classList.toggle('active', essayState.showTranslation);
    btn.textContent = essayState.showTranslation ? '🈶 隱藏中文翻譯' : '🈶 顯示中文翻譯';
  }
}

function toggleEssayWritingGuide() {
  essayState.showWritingGuide = !essayState.showWritingGuide;
  const guide = document.getElementById('essay-writing-guide');
  const btn = document.getElementById('essay-toggle-guide');
  if (guide) guide.classList.toggle('hidden', !essayState.showWritingGuide);
  if (btn) {
    btn.classList.toggle('active', essayState.showWritingGuide);
    btn.textContent = essayState.showWritingGuide ? '✍️ 隱藏寫作拆解' : '✍️ 寫作架構與句型';
  }
}

function stopEssaySpeech() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  essayState.speakingId = null;
  const btn = document.getElementById('essay-speak-btn');
  if (btn) {
    btn.classList.remove('active');
    btn.textContent = '🔊 朗讀全文';
  }
}

function toggleEssaySpeech() {
  if (!('speechSynthesis' in window)) return;
  const essay = VOCAB_ESSAYS_DATA.find(e => e.id === essayState.activeEssayId);
  if (!essay) return;

  if (essayState.speakingId === essay.id) {
    stopEssaySpeech();
    return;
  }

  window.speechSynthesis.cancel();
  const fullText = [essay.title, ...essay.paragraphs.map(p => p.en)].join('. ');
  const utter = new SpeechSynthesisUtterance(fullText);
  utter.lang = 'en-US';
  utter.rate = 0.92;
  utter.onend = () => stopEssaySpeech();
  utter.onerror = () => stopEssaySpeech();

  essayState.speakingId = essay.id;
  const btn = document.getElementById('essay-speak-btn');
  if (btn) {
    btn.classList.add('active');
    btn.textContent = '⏹ 停止朗讀';
  }
  window.speechSynthesis.speak(utter);
}

function collectEssayVocabEntries(readerEl) {
  const foundMap = new Map();
  if (!readerEl || typeof findVocabEntry !== 'function') return [];

  const spans = readerEl.querySelectorAll('.essay-en-text .clickable-word');
  spans.forEach(span => {
    const raw = span.textContent.trim();
    const entry = findVocabEntry(raw);
    if (entry) {
      span.classList.add('essay-vocab-hit', `essay-vocab-prob-${entry.prob}`);
      span.dataset.vocabWord = entry.word;
      if (!foundMap.has(entry.word.toLowerCase())) {
        foundMap.set(entry.word.toLowerCase(), entry);
      }
    }
  });

  const probOrder = { high: 0, medium: 1, low: 2 };
  return Array.from(foundMap.values()).sort((a, b) => {
    const diff = (probOrder[a.prob] ?? 9) - (probOrder[b.prob] ?? 9);
    if (diff !== 0) return diff;
    return a.word.localeCompare(b.word);
  });
}

function openEssayWordChip(word, el, event) {
  if (event) event.stopPropagation();
  if (typeof showWordPopover === 'function') {
    showWordPopover(word, el);
  }
}

function renderVocabEssays() {
  const root = document.getElementById('vocab-essays-container');
  if (!root) return;

  const categories = getEssayCategories();
  const filtered = getFilteredEssays();
  const activeEssay = filtered.find(e => e.id === essayState.activeEssayId) || filtered[0];
  if (!activeEssay) return;
  essayState.activeEssayId = activeEssay.id;

  const catTabsHtml = categories.map(cat => {
    const label = cat === 'all' ? '全部主題' : cat;
    const isActive = essayState.category === cat ? 'active' : '';
    return `<button class="chip ${isActive}" onclick="setEssayCategory('${escapeHtml(cat)}')">${escapeHtml(label)}</button>`;
  }).join('');

  const selectorCardsHtml = filtered.map(essay => {
    const isActive = essay.id === activeEssay.id ? 'active' : '';
    const qStats = getEssayQuizStats(essay.id);
    const quizBadge = qStats.total > 0
      ? `<span class="essay-selector-quiz-badge ${qStats.answered === qStats.total ? 'done' : ''}">${qStats.answered === qStats.total ? `✅ ${qStats.correct}/${qStats.total}` : `📝 ${qStats.answered}/${qStats.total}`}</span>`
      : '';
    return `
      <button class="essay-selector-card ${isActive}" onclick="selectEssay('${essay.id}')">
        <div class="essay-selector-top">
          <span class="essay-selector-cat">${escapeHtml(essay.category)}</span>
          ${quizBadge}
        </div>
        <span class="essay-selector-title">${escapeHtml(essay.title)}</span>
        <span class="essay-selector-sub">${escapeHtml(essay.subtitle)}</span>
      </button>
    `;
  }).join('');

  const paragraphsHtml = activeEssay.paragraphs.map((p, idx) => `
    <div class="essay-paragraph-block">
      <div class="essay-para-role">${idx + 1}. ${escapeHtml(p.role)}</div>
      <p class="essay-en-text">${escapeHtml(p.en)}</p>
      <p class="essay-zh-text">${escapeHtml(p.zh)}</p>
    </div>
  `).join('');

  const patternsHtml = activeEssay.writingNotes.keyPatterns.map(kp => `
    <div class="essay-pattern-item">
      <div class="essay-pattern-code">${escapeHtml(kp.pattern)}</div>
      <div class="essay-pattern-usage">${escapeHtml(kp.usage)}</div>
      <div class="essay-pattern-example">例：<em>${escapeHtml(kp.example)}</em></div>
    </div>
  `).join('');

  const quizzes = getEssayQuizList(activeEssay.id);
  const activeAnsMap = essayState.quizAnswers[activeEssay.id] || {};
  const activeQuizStats = getEssayQuizStats(activeEssay.id);
  const optLetters = ['A', 'B', 'C', 'D'];
  const quizQuestionsHtml = quizzes.map((q, qIdx) => {
    const userChoice = activeAnsMap[qIdx];
    const isAnswered = userChoice !== undefined && userChoice !== null;
    const isCorrect = isAnswered && userChoice === q.answer;
    const optionsHtml = q.options.map((opt, optIdx) => {
      let cls = 'essay-quiz-option';
      if (isAnswered) {
        if (optIdx === q.answer) cls += ' correct';
        else if (optIdx === userChoice) cls += ' wrong';
        else cls += ' muted';
      }
      return `
        <button class="${cls}" onclick="answerEssayQuiz('${activeEssay.id}', ${qIdx}, ${optIdx})" ${isAnswered ? 'disabled' : ''}>
          <span class="essay-quiz-opt-letter">${optLetters[optIdx]}</span>
          <span class="essay-quiz-opt-text">${escapeHtml(opt)}</span>
        </button>
      `;
    }).join('');

    const expHtml = isAnswered ? `
      <div class="essay-quiz-explanation ${isCorrect ? 'is-ok' : 'is-err'}">
        <strong>${isCorrect ? '✅ 答對了！' : `❌ 答錯了（正確答案：${optLetters[q.answer]}）`}</strong>
        <p>${escapeHtml(q.explanation)}</p>
      </div>
    ` : '';

    return `
      <div class="essay-quiz-card">
        <div class="essay-quiz-q-header">
          <span class="essay-quiz-num">Q${qIdx + 1}</span>
          <span class="essay-quiz-type">${escapeHtml(q.type || '閱讀理解')}</span>
        </div>
        <div class="essay-quiz-q-text">${escapeHtml(q.question)}</div>
        <div class="essay-quiz-options">${optionsHtml}</div>
        ${expHtml}
      </div>
    `;
  }).join('');

  root.innerHTML = `
    <div class="essay-controls-bar">
      <div class="essay-category-tabs">${catTabsHtml}</div>
    </div>

    <div class="essay-selector-grid">
      ${selectorCardsHtml}
    </div>

    <div class="essay-reader-card ${essayState.highlightVocab ? 'highlight-vocab-on' : ''} ${essayState.showTranslation ? 'show-zh-on' : ''}" id="essay-reader-card">
      <div class="essay-reader-header">
        <div class="essay-reader-meta">
          <span class="essay-badge-cat">${escapeHtml(activeEssay.category)}</span>
          <span class="essay-badge-time">⏱ 約 ${activeEssay.readingMinutes} 分鐘閱讀</span>
          <span class="essay-badge-vocab" id="essay-vocab-count-badge">載入單字統計中…</span>
        </div>
        <h3 class="essay-reader-title">${escapeHtml(activeEssay.title)}</h3>
        <p class="essay-reader-subtitle">${escapeHtml(activeEssay.subtitle)}</p>

        <div class="essay-toolbar">
          <button id="essay-toggle-highlight" class="essay-tool-btn ${essayState.highlightVocab ? 'active' : ''}" onclick="toggleEssayHighlight()">
            ${essayState.highlightVocab ? '✨ 已標記單字庫詞彙' : '✨ 標記單字庫詞彙'}
          </button>
          <button id="essay-toggle-zh" class="essay-tool-btn ${essayState.showTranslation ? 'active' : ''}" onclick="toggleEssayTranslation()">
            ${essayState.showTranslation ? '🈶 隱藏中文翻譯' : '🈶 顯示中文翻譯'}
          </button>
          <button id="essay-toggle-guide" class="essay-tool-btn ${essayState.showWritingGuide ? 'active' : ''}" onclick="toggleEssayWritingGuide()">
            ${essayState.showWritingGuide ? '✍️ 隱藏寫作拆解' : '✍️ 寫作架構與句型'}
          </button>
          <button id="essay-toggle-quiz" class="essay-tool-btn ${essayState.showQuiz ? 'active' : ''}" onclick="toggleEssayQuiz()">
            ${essayState.showQuiz ? '📝 隱藏閱讀測驗' : '📝 閱讀測驗'}
          </button>
          <button id="essay-speak-btn" class="essay-tool-btn" onclick="toggleEssaySpeech()">🔊 朗讀全文</button>
        </div>
      </div>

      <div class="essay-reader-body">
        ${paragraphsHtml}
        <div class="word-lookup-hint">💡 <strong>點字查義已啟用</strong>：點擊文章中任何英文單字即可查看中文釋義、聆聽發音，或一鍵加入「我的不熟單字本」。</div>
      </div>

      <div class="essay-vocab-summary" id="essay-vocab-summary">
        <div class="essay-vocab-summary-header">
          <h4>📚 本篇自然融入的單字庫詞彙</h4>
          <div class="essay-prob-legend">
            <span class="legend-dot high">高機率</span>
            <span class="legend-dot medium">中機率</span>
            <span class="legend-dot low">低機率</span>
          </div>
        </div>
        <div class="essay-vocab-chips" id="essay-vocab-chips"></div>
      </div>

      ${quizzes.length > 0 ? `
      <div class="essay-quiz-section ${essayState.showQuiz ? '' : 'hidden'}" id="essay-quiz-section">
        <div class="essay-quiz-header">
          <div>
            <h4>📝 本篇閱讀理解與字彙測驗</h4>
            <p class="essay-quiz-score">已作答 ${activeQuizStats.answered} / ${activeQuizStats.total} 題 · 答對 <strong>${activeQuizStats.correct}</strong> 題</p>
          </div>
          ${activeQuizStats.answered > 0 ? `<button class="btn btn-outline btn-sm" onclick="resetEssayQuiz('${activeEssay.id}')">🔄 重寫本篇測驗</button>` : ''}
        </div>
        <div class="essay-quiz-list">
          ${quizQuestionsHtml}
        </div>
      </div>
      ` : ''}

      <div class="essay-writing-guide ${essayState.showWritingGuide ? '' : 'hidden'}" id="essay-writing-guide">
        <h4>✍️ 英文作文結構與寫作技巧拆解</h4>
        <p class="essay-structure-summary">${escapeHtml(activeEssay.writingNotes.structureSummary)}</p>
        <div class="essay-patterns-list">
          ${patternsHtml}
        </div>
      </div>
    </div>
  `;

  // Enable clickable word lookup on every English word in the essay and quiz
  const readerEl = document.getElementById('essay-reader-card');
  if (typeof enableWordLookupOnTargets === 'function') {
    enableWordLookupOnTargets(readerEl, '.essay-en-text, .essay-quiz-q-text, .essay-quiz-opt-text');
  }

  // Detect and tag VOCAB_DATABASE words present in this essay
  const matchedEntries = collectEssayVocabEntries(readerEl);
  const countBadge = document.getElementById('essay-vocab-count-badge');
  if (countBadge) {
    countBadge.textContent = `📖 涵蓋 ${matchedEntries.length} 個單字庫詞彙`;
  }

  const chipsEl = document.getElementById('essay-vocab-chips');
  if (chipsEl) {
    chipsEl.innerHTML = matchedEntries.map(entry => {
      const probLabel = (typeof PROB_LABELS !== 'undefined' && PROB_LABELS[entry.prob]) ? PROB_LABELS[entry.prob] : entry.prob;
      return `
        <button class="essay-vocab-chip prob-${entry.prob}" onclick="openEssayWordChip('${escapeHtml(entry.word)}', this, event)" title="點擊查看詳解或加入不熟單字本">
          <span class="evc-prob">${probLabel}</span>
          <span class="evc-word">${escapeHtml(entry.word)}</span>
          <span class="evc-zh">${escapeHtml(entry.zh)}</span>
        </button>
      `;
    }).join('');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (typeof VOCAB_DATABASE !== 'undefined') {
    renderVocabEssays();
  }
});
