/* ==========================================================================
   沈暄词 · 2026 AIGC 作品集结构化数据（V2 分类重构 + 官方举办方完整标注）
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "沈暄词",
    englishName: "XUANCI SHEN",
    school: "南通大学人工智能与计算机学院",
    major: "2024级软件工程专业",
    phone: "19732363906",
    wechat: "xcs321221",
    douyinHandle: "买菜不卖肉"
  },

  lifestylePhotos: [
    {
      src: "assets/img/profile_lifestyle_1.jpg",
      alt: "沈暄词生活照 1 · 滨江夜色露台",
      caption: "生活照 01 / 03 · 滨江夜色与城市天际线"
    },
    {
      src: "assets/img/profile_lifestyle_2.jpg",
      alt: "沈暄词生活照 2 · 临江登高晴日",
      caption: "生活照 02 / 03 · 狼山临江晴日远眺"
    },
    {
      src: "assets/img/profile_lifestyle_3.jpg",
      alt: "沈暄词生活照 3 · 长江江畔渡轮",
      caption: "生活照 03 / 03 · 暮色长江渡轮甲板"
    }
  ],

  formalPhoto: {
    src: "assets/img/profile_formal.jpg",
    alt: "沈暄词正式形象照",
    caption: "正式形象照 · 南通大学软件工程"
  },

  linedeltaEvidence: [
    { src: "assets/img/linedelta_hero.jpg", caption: "终审路演主视觉｜LineDelta Studio v2.0 核心指标总览" },
    { src: "assets/img/linedelta_fig1.jpg", caption: "项目说明书图1｜双盲独立证据链与非编/AIGC补录工业闭环架构" },
    { src: "assets/img/linedelta_fig2.jpg", caption: "项目说明书图2｜四级递进取证内核与近音/同音防误放护栏" },
    { src: "assets/img/linedelta_fig3.jpg", caption: "项目说明书图3｜84项五层实证对照与7.2 dB强配乐抗噪压力曲线" },
    { src: "assets/img/linedelta_fig4.jpg", caption: "项目说明书图4｜三级商业化演进路径与审片SOP工序压缩实测" },
    { src: "assets/img/linedelta_ui1.jpg", caption: "实机截图｜真人实录《深夜急件》双轨声波与词级焦点审片台" },
    { src: "assets/img/linedelta_ui2.jpg", caption: "实机截图｜2.66 ms 一键校准外挂 SRT 与导出非编标记闭环" },
    { src: "assets/img/linedelta_ui4.jpg", caption: "实机截图｜多集微短剧批量出厂巡检看板（4集联检门禁）" }
  ],

  projects: [
    /* ==================== 独立重点类目：全国终审入围项目 ==================== */
    {
      id: "linedelta",
      sectionGroup: "spotlight",
      categoryLabel: "AI 系统工程 · 全国终审",
      featured: true,
      statusBadge: "已入围终审 · 12.27线上路演",
      statusType: "final",
      competition: "第二届 AIGC 青年大学生就业创业促进行动暨 AI 微短剧作品征集活动 · AIGC 技术应用方案单元（校园组）",
      organizer: "新华社联合人力资源和社会保障部发起（教育部支持）· 中国新闻发展深圳有限公司主办（华为云、十方融海、DataEye 剧查查等协办）",
      title: "改词回检 LineDelta Studio v2.0",
      subtitle: "微短剧成片交付前的双盲跨模态修订取证与管线闭环工作站",
      role: "主申报人 / 答辩人（搭档：刘卓妍 · 指导教师：王舒雅、唐增阳）",
      specs: "100% 本机离线推理（CPU int8）· 84项五层实测 0 例旧词误放",
      date: "2026.11 — 2026.12（已入围并完成线上路演）",
      cover: "assets/img/linedelta_hero.jpg",
      summary: "针对 AIGC 微短剧高频改词引发的“音旧字新、音新字旧、整轨错位”交片痛点，首创无提示双盲声字取证引擎与 2.66 ms 毫秒级字幕/非编/AIGC补录修复闭环。",
      description: "《改词回检 LineDelta》定位微短剧成片总装与送审前最后一公里质检工作站。系统输入“旧稿 + 批准定稿 + 成片媒体 + 外挂 SRT”，通过物理隔离的离线 Whisper 零提示词独立盲转写（根除条件顺从幻觉）与自研 1,030 行动态规划+普通话音韵引擎，将每处改词追踪至词级声波窗与字幕块，并一键打通外挂 SRT 校准、Premiere/达芬奇/FCPXML 时间轴标记及 AIGC 锁画补录包。项目已顺利入围全国终审，并于 2026 年 12 月 27 日完成线上终审路演答辩。",
      tags: ["Python", "faster-whisper int8", "动态规划", "Flask+Canvas", "EDL/FCPXML"],
      highlights: [
        "【核心实证】构建五层共 84 项独立改词事件评测集（含团队真人实录 5/5、决赛六集 30/30、锁定哈希盲测 9/10），全集实现 0 例旧词误放行。",
        "【极限抗噪】在 7.2 dB 强配乐+雨声+混响及 +2.50s 片头垫片错位压力测试下保持 100% 稳健检出。",
        "【工业闭环】2.66 ms 一键回拨校准外挂 SRT 并导出非编标记与 AIGC 补录包，单场人工审片工序压缩 75%–80%。",
        "【隐私安全】100% 本机 CPU int8 离线运行、零云端 API 出境，内置便携运行时与评委离线体验包。"
      ],
      complianceNote: "已完成 2026.12.27 全国终审线上路演；本页同步提供 60s 实机精华演示视频与 7 页终审项目说明书 PDF 阅览。",
      gallery: [
        { src: "assets/img/linedelta_hero.jpg", caption: "终审路演主视觉横版" },
        { src: "assets/img/linedelta_cover.jpg", caption: "作品官方竖版封面" },
        { src: "assets/img/linedelta_fig1.jpg", caption: "图1｜本机双盲独立证据链与非编/AIGC补录工业闭环架构" },
        { src: "assets/img/linedelta_fig2.jpg", caption: "图2｜四级递进取证内核与同音/近音防误放机制" },
        { src: "assets/img/linedelta_fig3.jpg", caption: "图3｜84项五层实证与 7.2 dB 强配乐抗噪压力测试" },
        { src: "assets/img/linedelta_fig4.jpg", caption: "图4｜三级商业化跃迁与审片 SOP 工序压缩实测" },
        { src: "assets/img/linedelta_ui1.jpg", caption: "实机界面｜单场深度审片台（真人实录《深夜急件》双轨声波）" },
        { src: "assets/img/linedelta_ui2.jpg", caption: "实机界面｜一键校准滞后 SRT 与非编时间轴标记导出" },
        { src: "assets/img/linedelta_ui4.jpg", caption: "实机界面｜多集微短剧批量出厂巡检看板" }
      ]
    },

    /* ==================== 第一大类：城市公共品牌 IP ＆ 工业级文创设计 ==================== */
    {
      id: "aibeijing",
      sectionGroup: "ip",
      categoryLabel: "城市公共品牌 IP",
      featured: true,
      statusBadge: "重点冲金 · 全套三视图+爆款周边",
      statusType: "wip",
      competition: "2026 北京国际设计周“AI北京”城市公共品牌 IP 共创大赛 · 赛道一方向三：IP 产业转化",
      organizer: "主办：北京国际设计周组委会、北京反侵权假冒联盟（CAASA）",
      title: "中轴守时 · 京华三灵",
      subtitle: "万宁桥双世界遗产交汇点 · 京派宫廷新国潮原创灵兽矩阵",
      role: "核心 IP 架构师 / 产业转化策划",
      specs: "3 大灵兽定妆与全部标准三视图 + 全家福 KV + 五层藻井磁吸盘/毛绒渲染",
      date: "2026.12（冲刺至 2027.04 截稿）",
      cover: "assets/img/beijing_kv.jpg",
      portraitFocus: true,
      summary: "锚定北京唯一“中轴线 × 大运河”双世界遗产黄金交汇点——元代万宁桥，原创镇小宁（镇水兽）、燕小轴（北京雨燕）、鼓小辰（钟鼓楼瑞兽）三灵家族与五层可拆解星空藻井磁吸文创。",
      description: "立足北京国际设计周“IP 产业转化”赛道评审维度，以明快京派宫廷新国潮（天坛琉璃蓝 × 故宫霁红 × 运河翡翠青 × 皇家鎏金 × 汉白玉宣白）建立强差异化材质语言：水脉主 C【镇小宁】采用汉白玉哑光搪胶配半透明琉璃水鬃、手提通州燃灯塔提灯；天脉【燕小轴】佩戴天坛蓝金飞行护目镜串起中轴 15 景；时脉【鼓小辰】怀抱朱漆金钉小更鼓。爆款周边对标“天宫藻井”级断货逻辑，设计五层可拆解景泰蓝星空磁吸盘与“万宁不焦虑”京绣换装毛绒包挂。",
      tags: ["Muse AI", "京派五维色谱", "双世遗文脉", "五层磁吸文创", "IP产业转化"],
      highlights: [
        "【极低撞题率双世遗切口】以 700 年元代万宁桥一桥连起中轴线与京杭大运河，兼冲中轴文脉、运河文脉与商业转化三项大奖。",
        "【全员差异化 CMF】汉白玉瓷感搪胶 + 翡翠琉璃水鬃 / 玄墨丝绒瓷羽 / 霁红大漆瓷感 + 青铜鎏金响铃冠冕。",
        "【全套 9 组核心资产定稿】三灵高清定妆、全部三套工业标准三视图、万宁桥×天坛全家福 KV、五层藻井盲盒圆盘与毛绒包挂均已渲染定稿。"
      ],
      complianceNote: "注：本赛事截稿期为 2027 年 4 月 15 日，当前展示已定稿的 9 组核心 IP 家族视觉、三视图与爆款周边概念渲染。",
      gallery: [
        { src: "assets/img/beijing_kv.jpg", caption: "主视觉全家福 KV｜《中轴贯古都 · 运河润京华》三灵齐聚万宁桥" },
        { src: "assets/img/beijing_c1.jpg", caption: "NO.01 水脉主 C｜镇小宁（万宁桥元代镇水兽 · H 98mm）" },
        { src: "assets/img/beijing_c2.jpg", caption: "NO.02 天脉向导｜燕小轴（正阳门北京雨燕 · H 104mm）" },
        { src: "assets/img/beijing_c3.jpg", caption: "NO.03 时脉守望｜鼓小辰（钟鼓楼报时瑞兽 · H 106mm）" },
        { src: "assets/img/beijing_t1.jpg", caption: "工业标准三视图 01｜镇小宁（正视 / 90°侧视 / 背视）" },
        { src: "assets/img/beijing_t2.jpg", caption: "工业标准三视图 02｜燕小轴（正视 / 90°侧视 / 背视）" },
        { src: "assets/img/beijing_t3.jpg", caption: "工业标准三视图 03｜鼓小辰（正视 / 90°侧视 / 背视）" },
        { src: "assets/img/beijing_blindbox.jpg", caption: "爆款周边｜《中轴十五景》盲盒 × 五层可拆解景泰蓝星空磁吸盘" },
        { src: "assets/img/beijing_plush.jpg", caption: "高频单品｜《万宁不焦虑》镇小宁可换京绣披肩毛绒包挂" }
      ]
    },

    {
      id: "jiangling",
      sectionGroup: "ip",
      categoryLabel: "体育 IP ＆ 工业文创",
      featured: true,
      statusBadge: "全案交付 · 16页方案书+5联展板",
      statusType: "normal",
      competition: "2026 第九届江苏体育文化创意与设计大赛 · 赛道四：“苏超”及周边文创设计",
      organizer: "主办：江苏省体育局（承办：江苏省体育信息中心 / 江苏省体育文化中心）",
      title: "微笑开球 · 江灵三小将",
      subtitle: "江苏水天地生态原创 IP 家族与十三城非遗磁吸潮玩生态全案",
      role: "核心策划 / 视觉与工业文创主创",
      specs: "5 联 A3 300dpi 展板 · 16 页完整评审方案书 · 10 大 SKU BOM 测算",
      date: "2026.12",
      cover: "assets/img/jiangling_kv.jpg",
      portraitFocus: true,
      summary: "紧扣“苏超”与江苏全域文化，以宋韵新国潮塑造江豚“豚宝”、丹鹤“鹤灵”、麋鹿“鹿小运”三灵家族，首创 13 城非遗磁吸换帽盲盒与 27.69° 十三合璧烤漆圆盘。",
      description: "本案跳脱表层玩梗与同质化纪念品思维，以温润宋韵陶瓷色彩体系结合 POP MART 级 2.25 头身潮玩比例，提炼江苏三大生态精灵铸就绿茵家族。项目不仅完成标准工业三视图与 5 层开模拆件规范，更原创设计了 360°÷13=27.69° 十三城独色烤漆磁吸圆盘、毫米级三联百宝匣包装刀版、竹编助威响铃声学剖面与宜兴紫砂青瓷杯热工剖面，100% 依托江苏十三市本土非遗与智造产带落地，测算综合毛利率 71.2%。",
      tags: ["Muse AI", "原创矢量徽标", "5层开模工程", "CAD包装刀版", "供应链BOM"],
      highlights: [
        "【水天地三脉 IP】豚宝（长江江豚·前锋）、鹤灵（盐城丹顶鹤·门神）、鹿小运（大丰麋鹿·队长）同一基准面等比校准。",
        "【爆款复购机制】单城磁吸章 ¥29 引流 + 13 城非遗磁吸换帽盲盒 ¥69 + 集齐 13 枚拼成 Ø138mm 完整金球圆盘。",
        "【硬核工业交付】含原创主徽标制图规范、GB 6675 防吞咽安全剖面、三联百宝匣 CNC EVA 模切图与 6m 雕塑 36㎡ 快闪空间方案。"
      ],
      complianceNote: "注：本赛事正处于评审窗口期，线上作品集展示精选主视觉、展板与 16 页评审方案书缩略全景，严守赛事匿名与首发规范。",
      gallery: [
        { src: "assets/img/jiangling_kv.jpg", caption: "主视觉 KV｜水韵绿茵 · 微笑开球" },
        { src: "assets/img/jiangling_scale.jpg", caption: "江灵三小将同台等比标尺定妆（95 / 108 / 102 mm）" },
        { src: "assets/img/jiangling_blindbox.jpg", caption: "爆款核心线｜《十三城变装》磁吸换帽盲盒 × 27.69° 十三合璧圆盘" },
        { src: "assets/img/jiangling_giftbox.jpg", caption: "典藏礼赠天花板｜《绿茵江山》宋韵三联百宝匣" },
        { src: "assets/img/jiangling_popup.jpg", caption: "空间场景落地｜6m 豚宝地标雕塑 × 36㎡ 宋韵快拆展亭" },
        { src: "assets/img/jiangling_b01.jpg", caption: "A3 参赛展板 01｜品牌破题与宋韵视觉识别系统" },
        { src: "assets/img/jiangling_b03.jpg", caption: "A3 参赛展板 03｜盲盒徽章与看台穿戴" },
        { src: "assets/img/jiangling_pdf1.jpg", caption: "完整评审方案书（第 01–08 页全景总览）" },
        { src: "assets/img/jiangling_pdf2.jpg", caption: "完整评审方案书（第 09–16 页全景总览）" }
      ]
    },

    {
      id: "taihe",
      sectionGroup: "ip",
      categoryLabel: "景区 IP 视觉矩阵",
      featured: true,
      statusBadge: "三册全案 · 视觉规范+文创延展",
      statusType: "normal",
      competition: "2026“数字武当杯”AI 应用创新大赛 · 赛道一：张三丰主体 IP 视觉设计",
      organizer: "指导：武当山文旅集团 · 主办：湖北省太和武当数字文化有限公司（支持：中国文化产业促进会 AI 文创/短剧分会）",
      title: "太和有灵 · 山中三友",
      subtitle: "张三丰主体 IP 与灵鼠“檐宝”、灵鹤“云翎”子 IP 矩阵与文创延展体系",
      role: "核心 IP 策划 / 视觉规范与三册设计手册排印",
      specs: "文件1 主体三视图 + 文件2 十页子IP与文创延展手册 + 文件3 世界观设计说明",
      date: "2026.12",
      cover: "assets/img/wudang_world_1.jpg",
      summary: "“太极不是招式，而是相处的方式。”以武当古建飞檐、松林与太极动静哲学为原型，塑造三丰·执衡、檐宝·寻迹、云翎·御风山中三友 IP 家族与完整手办/毛绒/竹编/礼盒矩阵。",
      description: "将武当山文化符号深度转译为可识别的角色造型语言：金殿飞檐化为灵鼠“檐宝”的金檐帽与耳檐，古建瓦片化为灵鹤“云翎”的青黛叠羽，石阶与青松织入张三丰的靛蓝道袍；配套原创《檐山回环》品牌标识、六维色谱、24cm 三丰收藏手办、可拆软檐帽檐宝毛绒、云翎瓦羽竹编摆件、《山间三友》三联山水典藏礼盒及社交表情包矩阵。",
      tags: ["ChatGPT", "Muse AI", "IP 三视图规范", "品牌 VI", "文创衍生矩阵"],
      highlights: [
        "【东方哲思叙事】通过“一颗松果、一次相遇、一份守望”让三丰、檐宝、云翎呈现一动、一静、一和的太极平衡感。",
        "【严苛比例与子 IP 矩阵】统一脚底基线标尺（三丰 100 / 檐宝 38 / 云翎 102），配齐三大角色神态动作表与结构特写。",
        "【实体文创全链构想】涵盖 24cm 群峰石阶手办、可拆飞檐软帽毛绒、青黛竹编鹤摆件与三联山水礼盒完整概念呈现。"
      ],
      complianceNote: "注：展示正式提交的主体三视图、子 IP 表情动作设定、三款衍生文创产品、典藏礼盒与社交表情包矩阵。",
      gallery: [
        { src: "assets/img/wudang_world_1.jpg", caption: "文件3 世界观主视觉｜一山藏万象 · 山中三友相遇石阶" },
        { src: "assets/img/wudang_turnaround.jpg", caption: "文件1 主体规范｜三丰·执衡者标准三视图（正面 / 90°侧面 / 背面）" },
        { src: "assets/img/wudang_sub_p2.jpg", caption: "文件2 子IP设定｜武当灵鼠「檐宝·寻迹者」神态表情与动作集" },
        { src: "assets/img/wudang_sub_p3.jpg", caption: "文件2 子IP设定｜武当灵鹤「云翎·御风者」神态与展翅姿态集" },
        { src: "assets/img/wudang_sub_p5.jpg", caption: "文件2 文创延展｜三丰 24cm 宗师收藏手办与石阶拂尘局部特写" },
        { src: "assets/img/wudang_sub_p6.jpg", caption: "文件2 文创延展｜檐宝可拆金殿飞檐软帽毛绒玩具概念" },
        { src: "assets/img/wudang_sub_p7.jpg", caption: "文件2 文创延展｜云翎青黛瓦羽竹编工艺摆件与纹理细节" },
        { src: "assets/img/wudang_world_3.jpg", caption: "文件2 礼盒包装｜《山间三友》太和有灵家族典藏三联礼盒" },
        { src: "assets/img/wudang_world_2.jpg", caption: "文件2 场景陈列｜《山间三友》连续山水屏风 × 实体家族陈列" },
        { src: "assets/img/wudang_stickers.jpg", caption: "文件2 数字衍生｜《太和有灵》微信社交表情包矩阵" }
      ]
    },

    {
      id: "zoucheng_merch",
      sectionGroup: "ip",
      categoryLabel: "博物馆高定文创",
      statusBadge: "四件套系全锁定定案",
      statusType: "normal",
      competition: "圣城杯·“Hi邹城”文旅 AI 创意大赛 · 赛道二：文创产品设计类",
      organizer: "主办：中共邹城市委宣传部、邹城市文化和旅游局、邹城市融媒体中心（承办：邹城圣城文旅集团等）",
      title: "织雪 · 孟府有矩",
      subtitle: "孟母断机 × 孟府三百年流苏树 · 博物馆高定四件套文创体系",
      role: "总策划 / CMF 材质定义与 AI 定向精修",
      specs: "4 大锁定核心单品（历经 V1→V7 显微级多轮精雕定案）",
      date: "2026.12",
      cover: "assets/img/zoucheng_board.jpg",
      summary: "深度挖掘邹城孟府“孟母断机”“七篇贻矩”与三百年古流苏树“四月雪”意象，打造黑胡桃黄铜磁吸文房、赐书楼纸艺扩香灯、宋明瓷釉潮玩与花窗流沙冰箱贴四件套系。",
      description: "打破常规旅游纪念品拼贴套路，全系严格锁定统一视觉 DNA（流苏雪白 70% × 黑胡桃深褐 × 赐书黛瓦青 × 淡香槟拉丝黄铜 × ≤8% 孟府朱砂红）。通过双垫图一致性重构与局部显微级精雕，让四件产品形成 1:1 跨产品实物咬合——少年潮玩「孟小梭」手中怀抱的微缩织梭与核心单品「断机·一梭」完全一致，底座呼应「孟府四月雪」石木重台，并全系暗藏纯几何“外方内圆”规矩暗标。",
      tags: ["Muse AI 2K精修", "工业结构设计", "CMF 体系", "Python 排版验收"],
      highlights: [
        "【CORE 01 断机·一梭（V4定案）】黑胡桃+齐平镶铜经纬脊线+指尖解压黄铜滚珠滑轨+0.5mm 精蚀刻流苏书签（¥268–368）。",
        "【CORE 02 孟府四月雪（V5封神版）】100% 全轮廓镂空双层重檐赐书楼棉纸宫灯 + S 形黄铜曲枝托德化素烧白瓷流苏扩香花冠。",
        "【IP 01 孟小梭与雪穗（V7殿堂版）& SKU 02 四月雪冰箱贴（V3-A）】暖白羊脂瓷釉潮玩 + 明清委角花窗立体破框流沙冰箱贴。"
      ],
      complianceNote: "注：阶段 2 四大核心定调样张已全部 100% 锁定，正推进阶段 3/4 印刷级 4K 展板排版。",
      gallery: [
        { src: "assets/img/zoucheng_board.jpg", caption: "阶段 2 收官总览｜《织雪·孟府有矩》四件套系全锁定 DNA 闭环" },
        { src: "assets/img/zoucheng_p01.jpg", caption: "CORE 01｜「断机·一梭」黑胡桃+黄铜磁吸模块化文房（V4 定案）" },
        { src: "assets/img/zoucheng_p02.jpg", caption: "CORE 02｜「孟府四月雪」赐书楼纸艺光影+白瓷流苏扩香灯（V5 定案）" },
        { src: "assets/img/zoucheng_p03.jpg", caption: "IP 01｜「孟小梭与雪穗」宋明瓷釉艺术潮玩（V7 定案 · 1:1 复刻 P01 木梭）" },
        { src: "assets/img/zoucheng_p04.jpg", caption: "SKU 02｜「四月雪」委角花窗破框动态流沙冰箱贴（V3-A 定案）" }
      ]
    },

    /* ==================== 第二大类：AIGC 影视短片 ＆ 程序动画创作 ==================== */
    {
      id: "shilanji",
      sectionGroup: "film",
      categoryLabel: "AIGC 动画短片",
      featured: true,
      statusBadge: "八版精修定稿 · 3分23秒",
      statusType: "normal",
      competition: "2026 咪咕·南通崇川“AIGC”创作大赛 · 人文南通·烟火暖心赛道",
      organizer: "主办：中共南通市崇川区委、崇川区人民政府（联合承办：咪咕数字传媒、江苏移动南通分公司、港闸经开区管委会）",
      title: "拾蓝记（Stitches of Indigo）",
      subtitle: "国家级非遗南通蓝印花布 · 定格毛毡风 AI 原创动画微短剧",
      role: "导演 / 编剧 / 全流程制片（搭档：刘卓妍）",
      specs: "3分23秒（4,872帧）· 1080P 24fps · 累计 8 版法医级精修",
      date: "2026.11 — 2026.12",
      cover: "assets/img/shilanji_hero.jpg",
      summary: "“以身抽蓝线，缝尽人间暖。”以南通蓝印花布为魂塑造棉麻布偶“阿蓝”，全片采用拟真定格毛毡质感、零写实人脸，串联 1978 至 2026 四十八载崇川烟火记忆。",
      description: "梅雨黄昏，寺街老染坊的老染匠遗落亡妻 1978 年缝制的牡丹荷包。蓝蝶唤醒棉麻布偶阿蓝，她冒雨穿巷、跃水濠河救回荷包，并闭眼从自己衣角抽出一缕蓝棉线以双十字针脚重新缝紧。技术上依托“导演分镜 Skill + 多模型协同”，以角色 Visual Bible 锁死阿蓝造型与针脚，调度即梦 Seedance、Dreamina、Vidu Q2-Q4 与可灵生成实动镜头，配合开源 Qwen3-TTS 原速配音、DiffRhythm2 配乐、Real-ESRGAN/RIFE 超分补帧与 8 轮逐帧质检精修，严守 GB 45438-2025 双标合规。",
      tags: ["即梦/Dreamina", "Vidu/可灵", "Qwen3-TTS", "DiffRhythm2", "RIFE/超分"],
      highlights: [
        "【五重蓝线闭环叙事】开场微光 → 蓝蝶报信 → 抽衣角蓝线 → 双十字缝补 → 晨光摩挲，48 镜电影级逐镜分镜。",
        "【八代法医级精修】历经 Stage4 测试片至 Stage6G 终极版共 8 次迭代，完成精细去标、神经超分、五层六角文峰塔地标校准。",
        "【全链路工程凭证】独立编纂《AI 创作全流程工程凭证画册》与 460 字精校创作阐述，响应线性 -16.0 LUFS 广播标准。"
      ],
      complianceNote: "注：线上展示高清角色基准设定图、电影级精选剧照与 20 镜全片质检总览图。",
      gallery: [
        { src: "assets/img/shilanji_hero.jpg", caption: "开场主标题帧｜《拾蓝记 Stitches of Indigo》老染坊蓝印花布" },
        { src: "assets/img/shilanji_ref.jpg", caption: "角色 Visual Bible｜棉麻布偶“阿蓝”唯一基准设定图" },
        { src: "assets/img/shilanji_s1.jpg", caption: "高清剧照｜梅雨黄昏，蓝蝶入室唤醒阿蓝" },
        { src: "assets/img/shilanji_s2.jpg", caption: "高潮剧照｜阿蓝抽衣角蓝棉线，双十字针脚缝补牡丹荷包" },
        { src: "assets/img/shilanji_s3.jpg", caption: "尾声剧照｜文峰塔晨光与街坊蟹黄包，崇川烟火暖心收束" },
        { src: "assets/img/shilanji_grid.jpg", caption: "Stage 6G 终审质检｜全片 20 关键镜全景对照图" }
      ]
    },

    {
      id: "zhenjiang",
      sectionGroup: "film",
      categoryLabel: "AIGC 文旅大片",
      statusBadge: "中英双语 + 原创主题曲",
      statusType: "normal",
      competition: "“江河交汇 · 诗意镇江”长江大运河文化 AI 短视频大赛",
      organizer: "指导：中共镇江市委宣传部 · 主办：镇江文广集团（镇江市广播电视台）",
      title: "五口通江 · 诗意镇江",
      subtitle: "3分45秒大运河文化史诗 AI 短片 & 原创主题曲《一水入画·五口千年》",
      role: "总导演 / 编剧 / 后期精修（搭档：刘卓妍）",
      specs: "1080P 广播级母版 · 48 句中英诗意双语字幕 · 16 枚宋韵地标展签",
      date: "2026.12",
      cover: "assets/img/zhenjiang_hero.jpg",
      summary: "以“五口通江”历史脉络为轴，串联丹徒口、大京口、甘露口、小京口至现代谏壁巨闸，将辛弃疾、王湾、沈括诗韵与镇江香醋、锅盖面、梅庵古琴融于流动山水长卷。",
      description: "影片以长江与京杭大运河金色十字交汇航拍震撼开篇，原创主题曲《一水入画·五口千年》贯穿全片。视觉包装对标故宫博物院宋代展陈美学：定制朱雀仿宋中英双语字幕、朱砂篆印“壹至伍”五口序号标与无框极细竖线非遗展签，逐镜整合可灵、即梦等模型素材与 Python 精细后期 VFX 合成，完成 v1 至 v3 终审金奖冲刺定稿。",
      tags: ["可灵 AI", "即梦 AI", "原创AI主题曲", "故宫宋韵排印", "Python/FFmpeg"],
      highlights: [
        "【五口通江结构】以秦汉丹徒口、北宋大京口澳闸、北固甘露口、西津渡小京口到现代谏壁船闸五幕跨越千年。",
        "【博物馆级平面包装】专门搭建字体与字幕实验室，对比 7 套宋版字体方案，终选朱雀仿宋配精译英文诗句。",
        "【高密度镇江风物】涵括金山慈寿塔、焦山《瘗鹤铭》、梦溪园、恒顺香醋、锅盖面、梅庵古琴、五峰山高铁悬索桥等 16 处坐标。"
      ],
      complianceNote: "注：赛事评审保护期内展示 v2/v3 终审版 14 点质检高清剧照，暂不公开发布完整成片母版。",
      gallery: [
        { src: "assets/img/zhenjiang_hero.jpg", caption: "序幕航拍｜长江与京杭大运河金色十字交汇" },
        { src: "assets/img/zhenjiang_s1.jpg", caption: "宋韵篆印展签｜贰 · 大京口北宋复式澳闸" },
        { src: "assets/img/zhenjiang_s2.jpg", caption: "诗词字幕排版｜北固楼与辛弃疾《永遇乐》意境" },
        { src: "assets/img/zhenjiang_s3.jpg", caption: "时代新章｜世界首座高铁悬索桥五峰山长江大桥" },
        { src: "assets/img/zhenjiang_s4.jpg", caption: "宣纸卷轴落版｜一水入画永流芳" },
        { src: "assets/img/zhenjiang_grid.jpg", caption: "全片 14 节点金奖版视听质检总览长图" }
      ]
    },

    {
      id: "thermal",
      sectionGroup: "film",
      categoryLabel: "AIGC 科普短片",
      statusBadge: "自研科学特效引擎 · 双语",
      statusType: "normal",
      competition: "首届江苏省消防宣传 AIGC 短视频创作大赛 · 新业态与新风险类",
      organizer: "主办：中共江苏省委宣传部、省委网信办、省人社厅、省数据局、省广电局、省消防救援总队（承办：江苏广电总台）",
      title: "热失控零点（THERMAL ZERO）",
      subtitle: "锂电池储能电站热失控机理与 AI 极早期预警硬核消防科普大片",
      role: "独立主创（导演 / 科学特效编程 / 原创配乐合成）",
      specs: "1分54秒 · 1080P 30fps · -14 LUFS 广播响度 · GB 45438-2025 双标",
      date: "2026.12",
      cover: "assets/img/thermal_hero.jpg",
      summary: "拒绝枯燥说教！以 10 幕电影级双语视听语言，将微米级锂枝晶穿刺、AI 极早期时空回溯预警、新国标 3 小时持续降温与上风向 119 避险铁律凝练于 114 秒。",
      description: "紧扣江苏新能源储能装机大省的消防新风险，严守“零伪科普”标准：精准呈现 90–120°C SEI 膜分解 → 135°C+ 隔膜熔融 → >300°C 正极释氧链式热失控三阶段，深度宣贯 GB/T 42288-2022 与 2026 新实施国标 GB/T 51048-2025（固定消防给水 ≥3 小时）。视觉上协同 Muse AI 与 Gemini 图像生成，并完全自研 Python/OpenCV/NumPy/SciPy 科学特效与五幕交响音频合成引擎，实现 100% 版权清白与影院级视觉冲击。",
      tags: ["Muse AI", "Gemini图像", "Python特效引擎", "SciPy原创配乐", "消防国标科普"],
      highlights: [
        "【硬核科学可视化】自研亚像素运镜、多倍频体积毒烟（H₂/CO/HF）与 3D 玻璃全息数字孪生预警界面。",
        "【零版权纠纷声场】五幕交响氛围配乐与激光扫描、高压继电器毫秒断电等全部拟音由 Python/SciPy 程序原创合成。",
        "【实用保命铁律】第 7 幕实战画面清晰标定风向流线、上风安全撤离区与涉锂火情应急三守则。"
      ],
      complianceNote: "注：赛事处于评审阶段，此处展示电影级官方主海报与全片关键幕高清定帧截图。",
      gallery: [
        { src: "assets/img/thermal_hero.jpg", caption: "官方主视觉封面｜《热失控零点 THERMAL ZERO》" },
        { src: "assets/img/thermal_s1.jpg", caption: "S03 微观电芯｜锂枝晶穿刺隔膜与 >300°C 正极释氧链式放热" },
        { src: "assets/img/thermal_s2.jpg", caption: "S05 AI 极早期预警｜三路特征曲线融合与 BMS <15ms 断电隔离" },
        { src: "assets/img/thermal_s3.jpg", caption: "S06 新国标防线｜GB/T 51048-2025 固定消防水幕 ≥3 小时持续降温" },
        { src: "assets/img/thermal_s4.jpg", caption: "S07 实战避险｜一线消防员佩戴 SCBA 上风向移动水炮与热成像监测" },
        { src: "assets/img/thermal_s5.jpg", caption: "S08 江南绿电夜景｜让每一度绿色电能安心抵达万家灯火" }
      ]
    },

    {
      id: "jianghai",
      sectionGroup: "film",
      categoryLabel: "AIGC 动画短片",
      statusBadge: "V14.2 动作叙事精修 · 4分45秒",
      statusType: "normal",
      competition: "2026 咪咕·南通崇川“AIGC”创作大赛 · 生态南通·山水共生赛道",
      organizer: "主办：中共南通市崇川区委、崇川区人民政府（联合承办：咪咕数字传媒、江苏移动南通分公司、港闸经开区管委会）",
      title: "江海有归（Where the River Leads Home）",
      subtitle: "五山滨江生态修复与长江江豚救援 · 东方手绘漫画风 AI 动画",
      role: "联合主创（跨学院合作：刘卓妍 · 沈暄词）",
      specs: "4分45秒 · 1080P 24fps · 历时 V14.2 全片动作与叙事重制",
      date: "2026.11 — 2026.12",
      cover: "assets/img/jianghai_hero.jpg",
      summary: "小屿带着母亲留下的旧山水卷从濠河走向狼山脚下，在暴雨湿岩上宁舍旧卷也要挥巾救下被废网缠住的幼年江豚——“家不只在画里，也在万物平安归去的地方”。",
      description: "以南通五山滨江“腾退旧工业岸线、重现江豚逐浪”的生态巨变为现实底色，采用清雅东方手绘漫画美学把灰墨旧岸与苍翠绿岸并置同一江边。制作打通 AI 原画补绘、角色一致性母图体系、图生视频与本地动画合成，历经 14 轮以上动作、镜头节奏与暴雨救援情绪精修，交付成片、横竖双版海报、8 张高清代表剧照与完整 AI 工程凭证。",
      tags: ["AI原画补绘", "图生视频", "东方手绘风", "角色一致性", "跨学院协作"],
      highlights: [
        "【两次落笔首尾呼应】开头母亲为小屿画山水，结尾小屿看着江豚母子重逢，在新纸上画下江豚背弧与守护江岸的人。",
        "【V14.2 电影级品控】针对奔跑步态、暴雨举巾求援、落卷抉择等核心情绪镜头做半速/原速逐帧动作审计重制。",
        "【完整视觉物料】配套横竖双版电影海报、角色三视图设定与 8 幅关键叙事高清剧照集。"
      ],
      complianceNote: "注：展示正式提交的横版电影海报与代表性高清剧照集。",
      gallery: [
        { src: "assets/img/jianghai_hero.jpg", caption: "正式横版电影海报｜一卷山河，万物有归" },
        { src: "assets/img/jianghai_s1.jpg", caption: "剧照 01｜母亲与旧山水卷（00:19）" },
        { src: "assets/img/jianghai_s2.jpg", caption: "剧照 05｜暴雨湿岩舍旧卷、举巾向监测船求援（03:15）" },
        { src: "assets/img/jianghai_s3.jpg", caption: "剧照 06｜幼年江豚获救，母子江面重逢（03:39）" },
        { src: "assets/img/jianghai_s4.jpg", caption: "剧照 08｜五山滨江日出，江海有归（04:42）" }
      ]
    },

    {
      id: "weifang_wind",
      sectionGroup: "film",
      categoryLabel: "AIGC 程序动画",
      statusBadge: "Python 逐帧程序动画 · 42.5s",
      statusType: "normal",
      competition: "“用AI讲好潍坊故事”潍坊 AIGC 创意视频大赛 · 文脉潍坊",
      organizer: "指导：中共潍坊市委宣传部、市文旅局等七部门 · 主办：潍坊市融媒体中心、潍坊银行",
      title: "有风就能游",
      subtitle: "杨家埠木版年画 × 潍坊风筝 · 祖孙问答温情动画短片",
      role: "独立主创（策划 / 动画编程 / 声音合成）",
      specs: "42.5秒 · 1920×1080 · OpenAI 图像生成 + Codex/Python 分层动画",
      date: "2026.12",
      cover: "assets/img/weifang_hero.jpg",
      summary: "“没水，怎么游啊？”在潍坊杨家埠，姥爷从木版年画剪下一尾红鱼，祖孙合力扎成风筝；窗一开，红鱼游上蓝天，影子却悄悄游回了画里。",
      description: "突破纯视频模型随机抽卡局限，本片采用“AI 美术底图 + Python 程序分层逐帧动画”的混合工程路线：用 OpenAI 图像生成绘制木案、白浪河岸与朱红石青纸鱼，再用 Codex 编写 Python 动画引擎将鱼身、尾鳍、竹架与双翼精细分层，程序精确控制纸鱼离画弹起、风筝掠水泛起年画卷浪纹及尾声鱼影回画的诗意闭环，并配以 OpenAI Sound 虚构祖孙声线与剪纸/刷浆/放线拟音。",
      tags: ["OpenAI Codex", "Python 动画引擎", "OpenAI 图像生成", "OpenAI Sound", "FFmpeg"],
      highlights: [
        "【代码级镜头控制】通过 Python 逐帧程序动画替代黑盒抽卡，彻底解决手势扎架与纸鱼形变一致性难题。",
        "【克制的特写电影语言】只保留眼睛、嘴角与祖孙双手的细腻特写，凝练“画里少了一条鱼，天上多了一只风筝”的东方含蓄诗意。",
        "【严谨合规档案】完整保留场景底稿、动画源码、分轨音轨、生成记录与 2 页精装《作品简介与 AI 创作说明》。"
      ],
      complianceNote: "注：赛事处于未公开首发保护期，此处展示成片 4 个核心时间码高清定帧截图。",
      gallery: [
        { src: "assets/img/weifang_hero.jpg", caption: "成片 30.5s｜纸鱼风筝掠过白浪河面，倒影泛起年画卷浪纹" },
        { src: "assets/img/weifang_s1.jpg", caption: "成片 13.8s｜纸鱼离画，木版年画跃出朱红鳞纹" },
        { src: "assets/img/weifang_s2.jpg", caption: "成片 20.5s｜祖孙合手扎竹架、系紧提线" },
        { src: "assets/img/weifang_s3.jpg", caption: "成片 36.0s｜鱼影悄然游回木案年画缺口，一条鱼有了两个家" }
      ]
    },

    {
      id: "zoucheng_film",
      sectionGroup: "film",
      categoryLabel: "AIGC 微电影",
      statusBadge: "导演圣经 + 3A 先导验收",
      statusType: "wip",
      competition: "圣城杯·“Hi邹城”文旅 AI 创意大赛 · 赛道一：文旅短视频创作类",
      organizer: "主办：中共邹城市委宣传部、邹城市文化和旅游局、邹城市融媒体中心（承办：邹城圣城文旅集团等）",
      title: "飞不出一个字",
      subtitle: "82 秒横屏微电影 · 山东邹城北周铁山摩崖刻经《石颂》",
      role: "导演 / 文献考据 / 视觉资产研发",
      specs: "82秒（1,968帧）· 24fps · 7 页导演学术考据 + 3A 六组先导样片",
      date: "2026.12（冲刺成片合成阶段）",
      cover: "assets/img/zoucheng_kf2.jpg",
      summary: "“一个孩子想把写坏的字折起来；一座山，偏偏把字留给了后来的人。”一架载着歪撇“石”字的红纸飞机飞入千年铁山摩崖刻经槽谷，与公元 579 年古人“後葉何觀”的设问隔空相望。",
      description: "拒绝浮泛风光堆砌，本片深入查阅雷德侯《Stone Hymn》、海德堡科学院 Stone Sutras 文献、《山东省志·文物库》与《邹城年鉴》，严格核准铁山南坡 45° 花岗岩石坪、《石颂》纵列题额与十二列题跋的空间尺度。全片无口播，仅以孩子的心声字幕、真实纸声与一次落笔完成 19 镜三幕叙事（Ⅰ藏 → Ⅱ认 → Ⅲ写），现已完成阶段 1.5 可行性验收、阶段 2 全套导演考据/逐秒分镜/视觉圣经及阶段 3A 六组先导实测样片。",
      tags: ["文献学术考据", "三维岩面建模", "AI 关键帧", "无口播电影叙事"],
      highlights: [
        "【学术级文物考据】引用海德堡科学院 Stone Sutras 与雷德侯原著第 101–115 页校录，严守古篆残损与现代童字边界。",
        "【精妙双回扣叙事】00:04 朱红格缺印与 01:06 山风纸翼回扣，00:26 悬停笔锋与 01:11 最终落笔呼应。",
        "【阶段 3A 先导验证】已完成 6 组独立先导样片、三维源工程与 AB 无损声音对听验证。"
      ],
      complianceNote: "注：项目正处于阶段 3 最终成片冲刺期，此处展示阶段 1.5/3A 关键帧与考据验收画面。",
      gallery: [
        { src: "assets/img/zoucheng_kf2.jpg", caption: "核心视觉意象 KF02｜千年古篆残“石”与孩子写歪的红纸飞机隔空相遇" },
        { src: "assets/img/zoucheng_kf1.jpg", caption: "可行性验收 KF01｜红纸飞机掠过北周花岗岩刻经槽壁微距实测" },
        { src: "assets/img/zoucheng_t1_s1.jpg", caption: "阶段 3A 先导样片｜山东邹城铁山摩崖刻经（北周大象元年 · 579）石坪构图" }
      ]
    },

    /* ==================== 第四大类：交互式数字艺术 ＆ 宋韵海报画册 ==================== */
    {
      id: "yinian",
      sectionGroup: "other",
      categoryLabel: "交互式数字文创",
      featured: true,
      statusBadge: "离线 HTML5 交互原型 · V13.0",
      statusType: "normal",
      competition: "2026“数字武当杯”AI 应用创新大赛 · 赛道四：数字文创",
      organizer: "指导：武当山文旅集团 · 主办：湖北省太和武当数字文化有限公司（支持：中国文化产业促进会 AI 文创/短剧分会）",
      title: "一念武当 V13.0 — 一笔生万象",
      subtitle: "融 AI 景观与参数化墨意引擎的离线交互式山水数字艺术作品",
      role: "核心创意策划 / 前端算法与视听工程实现",
      specs: "单文件离线 HTML5 + Canvas 2D + SVG + Web Audio · 300DPI 输出",
      date: "2026.12",
      cover: "assets/img/yinian_hero.jpg",
      summary: "面向武当山游客与数字展陈空间，以金顶、紫霄、南岩三境为卷：游客落笔一划即可通过笔迹动力学实时驱动云流、刚柔与声景，生成专属三联画与可复现“山水印码”。",
      description: "《一念武当 V13.0》融合赛道四“数字艺术 + 互动体验”双方向，经过 V3 至 V13 十余轮代码与美学重构。系统零联网依赖，内置“AI 景观+实时云雾光影”与“参数化水墨”双艺术引擎：独创“一笔合势”算法采集用户笔迹总长、曲直比与平均纵向位置，映射武当三境气象并让微光沿弧长流动；独创“山水印码”支持同设备无损复现创作瞬间，并一键导出 2400×3000px 300DPI 印刷纪念画与 1080×1350 社交传播卡。",
      tags: ["HTML5 Canvas 2D", "SVG", "Web Audio合成", "AI 景观融合", "参数化艺术"],
      highlights: [
        "【从观看者到创作者】构建“入山、观象、悟道、造物、归心”五境仪式感交互，一笔同时生成金顶/紫霄/南岩三联画。",
        "【零云端离线展陈】无需账号、服务器或付费 API，单 HTML 文件即可部署至景区触控大屏轮播与现场印刷文创。",
        "【完整溯源归档】保留 13 轮真实迭代脚本、源码参数摘录、字体开源许可与 12 张真实人机协同对话凭证。"
      ],
      complianceNote: "注：本作品按赛事规范处于未公开部署保护期，此处精选 V13 主视觉、一笔三象三联画、传播卡与单境高精度出力图。",
      gallery: [
        { src: "assets/img/yinian_hero.jpg", caption: "V13.0 横版主视觉｜以山水为卷，以一笔为引" },
        { src: "assets/img/yinian_triptych.jpg", caption: "核心输出｜“一笔三象”金顶·紫霄·南岩专属三联画" },
        { src: "assets/img/yinian_jinding.jpg", caption: "300DPI 纪念画单幅输出｜武当金顶意象" },
        { src: "assets/img/yinian_card.jpg", caption: "1080×1350 社交传播卡｜含可复现山水印码设计" }
      ]
    },

    {
      id: "yichun_posters",
      sectionGroup: "other",
      categoryLabel: "AIGC 公益海报",
      statusBadge: "4 幅 300DPI 宋韵木刻组图",
      statusType: "normal",
      competition: "2026 宜春市“弘扬城市精神 讲好宜春故事”AIGC 新原创大赛 · 城市文明类",
      organizer: "指导：中共宜春市委宣传部、市委统战部、市科协（命题：宜春市委宣传部 / 承办：宜春市人工智能学会、市融媒体中心等）",
      title: "四物见宜春",
      subtitle: "崇文 · 厚德 · 实干 · 争先 · 宋韵木刻套色版画城市精神系列海报",
      role: "核心主创（搭档：刘卓妍）",
      specs: "4 幅 2400×3600px（300 DPI）+ 4 幅预留文字底图 + GB/T 45225 隐式标识",
      date: "2026.12",
      cover: "assets/img/yichun_p1.jpg",
      portraitFocus: true,
      summary: "精选四件确凿文献依据的宜春“城魂器物”，以统一宋韵木刻套色版画与古籍双框排印体系，一物一脉诠释宜春“崇文、厚德、实干、争先”城市精神。",
      description: "彻底摒弃口号式宣传图，全套四幅均建立在详实正史文献考据之上：《崇文》取韩愈治袁书简与秀江状元洲；《厚德》取韩愈《应所在典贴良人男女等状》赎放 731 位良人解契归燕；《实干》取全国重点文保单位袁州谯楼铜壶滴漏与宋应星《天工开物》匠心；《争先》取江西首位状元卢肇《竞渡诗》赤金锦标破浪（汉语“锦标”典故之源）。AI 生成无字底图 + 人工高精度中文排印 + 规范显隐式 AI 标识。",
      tags: ["宋韵木刻版画", "正史文献考据", "300DPI 印刷排版", "GB/T 45225 合规"],
      highlights: [
        "【四物见城魂】书简（崇文）、解契归燕（厚德）、铜壶滴漏（实干）、赤金锦标（争先），视觉秩序高度统一。",
        "【双版本交付】同步提供正式排版海报与预留文字空间的纯底图版，方便主办方直接用于城市公益宣发与文创开发。"
      ],
      complianceNote: "注：展示 4 幅正式投稿公益海报高清预览版。",
      gallery: [
        { src: "assets/img/yichun_p1.jpg", caption: "01《崇文》｜韩愈治袁书简笔墨 × 秀江状元洲" },
        { src: "assets/img/yichun_p2.jpg", caption: "02《厚德》｜韩愈赎放 731 位良人解契归燕 × 赣派老街暖檐" },
        { src: "assets/img/yichun_p3.jpg", caption: "03《实干》｜全国重点文保袁州谯楼铜壶滴漏 ×《天工开物》" },
        { src: "assets/img/yichun_p4.jpg", caption: "04《争先》｜卢肇《竞渡诗》赤金锦标破浪（“锦标”典故之源）" }
      ]
    },

    {
      id: "yichun_album",
      sectionGroup: "other",
      categoryLabel: "风物画册 ＆ 考据长文",
      statusBadge: "6 幅十二时辰画册 + 2394 字手记",
      statusType: "normal",
      competition: "2026 宜春市“弘扬城市精神 讲好宜春故事”AIGC 新原创大赛 · 旅游康养类（图片 + 文字双赛道）",
      organizer: "指导：中共宜春市委宣传部、市委统战部、市科协（命题：明月山温泉风景名胜区 / 承办：宜春市人工智能学会、市融媒体中心等）",
      title: "温汤六记 ＆ 未抵明月山，先读一口井",
      subtitle: "一口古井的十二时辰宋韵青绿画册 × 2,394 字跨江史料考据手记",
      role: "核心主创（搭档：刘卓妍）",
      specs: "6 幅 3000×2460px（300 DPI）水彩画册 + 2,394 字非虚构考据正文",
      date: "2026.12",
      cover: "assets/img/yichun_a2.jpg",
      summary: "以“十二时辰”为轴用宋韵青绿淡彩绘就温汤古井一昼夜与八百年文脉，并辅以长三角青年“未到先考据”的 2,394 字严密史料手记，图文双赛道协同出击。",
      description: "图片赛道《温汤六记：一口古井的十二时辰》涵盖寅卯集云问禅、辰巳古井沸珠、午未裂隙清泉、申酉提桶泡脚、戌亥立法守泉与子丑明月入怀六大画卷；文字赛道《未抵明月山，先读一口井》严格区分《太平寰宇记》官修正史与定远禅师砌井传说，客观呈现 68°C–72°C 花岗岩裂隙地热水理化特征（严守绝不夸大医疗功效底线），并致敬 2018 年宜春首部实体地方性法规《温汤地热水资源保护条例》。",
      tags: ["宋韵青绿水彩", "十二时辰叙事", "史料考据写作", "多赛道协同"],
      highlights: [
        "【同景跨昼夜美学呼应】图 2《辰巳·古井沸珠》与图 5《戌亥·立法守泉》以同视角昼夜对照致敬古井法治保护。",
        "【极高合规与科学克制】建立《权威史料与合规溯源库》，零虚假医疗宣称、零真人肖像侵权、100% 附齐显隐式 AI 标识。"
      ],
      complianceNote: "注：展示《温汤六记》精选 4 幅 300DPI 风物画册成图（完整组图 6 幅及 2,394 字考据长文均已打包完赛提交）。",
      gallery: [
        { src: "assets/img/yichun_a1.jpg", caption: "卷之一《寅卯 · 集云问禅》｜明月山晨雾禅韵" },
        { src: "assets/img/yichun_a2.jpg", caption: "卷之二《辰巳 · 古井沸珠》｜严格区分《太平寰宇记》正史与砌井传说" },
        { src: "assets/img/yichun_a4.jpg", caption: "卷之四《申酉 · 提桶泡脚》｜温汤古井泉街人间温情空镜" },
        { src: "assets/img/yichun_a6.jpg", caption: "卷之六《子丑 · 明月入怀》｜明月山夜月云海与万家灯火" }
      ]
    }
  ]
};
