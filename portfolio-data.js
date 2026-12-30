/**
 * =========================================================================
 * 范馨雅个人作品集 —— 唯一数据配置文件（portfolio-data.js）
 * =========================================================================
 *
 * 【如何修改网站内容】
 * 1. 你不需要懂编程，只需要修改下面引号 "" 里的中文、链接或图片路径。
 * 2. 修改完成后，按 Ctrl+S 保存，再刷新浏览器里的 index.html 即可生效！
 * 3. 如果要新增一条经历、奖项或作品，只需复制花括号 { ... } 那一整段，
 *    粘贴到后面并记得加上英文逗号 ","。
 * 4. 图片放在 assets/images/ 文件夹，视频放在 assets/videos/ 文件夹。
 * =========================================================================
 */

window.PORTFOLIO_DATA = {
  // ---------- 1. 网站标题与首屏封面 ----------
  meta: {
    pageTitle: "馨雅 · 作品集 | Portfolio",
    author: "范馨雅",
    brandMark: "馨雅·作品集",
    years: "2024 ~ 2026",
    title: "馨雅·简历",
    subtitle: "Portfolio",
    tagline: "",
    portrait: "./assets/images/portrait.jpg",
    portraitAlt: "范馨雅个人肖像照",
  },

  // ---------- 2. 顶部导航栏 ----------
  navItems: [
    { label: "个人情况", href: "#profile" },
    { label: "获奖经历", href: "#awards" },
    { label: "图文报道", href: "#articles" },
    { label: "视频出镜", href: "#videos" },
    { label: "播客音频", href: "#podcasts" },
    { label: "内容运营", href: "#social-media" },
  ],

  // ---------- 3. 个人情况（教育背景 + 实践经历） ----------
  profile: {
    heading: "个人情况",
    education: [
      { label: "学校", value: "深圳大学传播学院 28届本科在读（现大三）" },
      { label: "专业", value: "新闻系" },
      { label: "GPA", value: "4.20（1/52）", highlight: true },
    ],
    honorsSummary: "校级学习之星、公益之星，国家励志奖学金、学生工作积极分子",
    // 筛选标签定义（无需改动）
    filters: [
      { key: "all", label: "全部" },
      { key: "internship", label: "媒体与内容实习" },
      { key: "campus", label: "校园与竞赛" },
      { key: "volunteer", label: "志愿服务" },
    ],
    // 实践经历列表：category 可填 "internship"（实习）/ "campus"（校园与竞赛）/ "volunteer"（志愿服务）
    experiences: [
      {
        org: "深圳大学传播学院学生会",
        role: "传播学院文体部干事",
        date: "2024.10-2025.10",
        category: "campus",
      },
      {
        org: "深圳大学传播学院辩论队",
        role: "队员",
        date: "2024.10-2025.06",
        category: "campus",
      },
      {
        org: "深圳大学融媒体中心",
        role: "深度报道组编辑部",
        date: "2024.10-今",
        category: "campus",
      },
      {
        org: "2024深圳南山半程马拉松志愿者记者",
        role: "获“优秀志愿者记者”称号",
        date: "2024.11-2024.12",
        category: "volunteer",
      },
      {
        org: "深圳新闻网·南山通",
        role: "实习记者",
        date: "2025.03-2025.08",
        category: "internship",
      },
      {
        org: "解困式报道中国案例库",
        role: "案例库成员",
        date: "2025.03-2025.10",
        category: "campus",
      },
      {
        org: "调研中国比赛十强队伍",
        role: "核心队员",
        date: "2025.04-2025.09",
        category: "campus",
      },
      {
        org: "世界汉学大会志愿者记者",
        role: "大会宣传组志愿者记者",
        date: "2025.05-2025.06",
        category: "volunteer",
      },
      {
        org: "深度训练营",
        role: "营员&播客组统筹",
        date: "2025.07-今",
        category: "campus",
      },
      {
        org: "十五运会和残特奥会深圳赛区志愿者",
        role: "礼仪志愿者",
        date: "2025.08-2025.12",
        category: "volunteer",
      },
      {
        org: "成都唱吧开飞科技有限公司",
        role: "内容运营实习生",
        date: "2026.01-2026.03",
        category: "internship",
      },
      {
        org: "深圳新闻网传媒股份有限公司",
        role: "实习记者",
        date: "2026.05-2026.07",
        category: "internship",
      },
      {
        org: "新文科大赛",
        role: "项目主持人 · 课题《屏里看财，心中有数？——短视频财经内容接触与深圳高校学生财经认知及投资理财意向的关联研究》",
        date: "2026.07-2026.09",
        category: "campus",
      },
      {
        org: "36氪（北京多氪信息科技有限公司）",
        role: "硬氪作者实习生",
        date: "2026.03-2026.12",
        category: "internship",
      },
    ],
  },

  // ---------- 4. 获奖经历 ----------
  awards: {
    heading: "获奖经历",
    // major: true 会在该奖项前加上朱砂色小圆点，突出国家级 / 十强 / 一等奖等重点荣誉
    items: [
      { year: "2024年", title: "南山半程马拉松优秀大学生志愿记者", major: false },
      { year: "2025年", title: "调研中国10强·二等奖", major: true },
      { year: "2025年", title: "调研中国·优秀专题奖", major: true },
      { year: "2025年", title: "第五届大学生校园媒体大赛·优秀校园报道奖", major: true },
      { year: "2025-2026学年", title: "深圳大学学习之星三等奖", major: false },
      { year: "2025-2026学年", title: "深圳大学公益之星二等奖", major: false },
      { year: "2025-2026学年", title: "国家励志奖学金", major: true },
      { year: "2026-2027学年", title: "深圳大学学生工作积极分子", major: false },
      { year: "2026-2027学年", title: "深圳大学学习之星一等奖", major: true },
      { year: "2026-2027学年", title: "国家励志奖学金", major: true },
      { year: "2026年", title: "第六届大学生校园媒体大赛·深度报道三等奖", major: true },
    ],
  },

  // ---------- 5. 作品展示板块（按作品类型排布） ----------
  sections: {
    // --- 01 图文报道（按平台分组上下排列；后续新增如 36氪·硬氪 直接往 groups 里追加即可） ---
    articles: {
      number: "01",
      title: "图文报道",
      hint: "点击任意卡片即可阅读原文",
      groups: [
        {
          name: "深圳大学报",
          theme: "warm",
          items: [
            {
              title: "《我们染的不是布，是东方美学DNA~》",
              image: "./assets/images/szu-1-tiedye.jpg",
              url: "https://mp.weixin.qq.com/s/onrhj7RJ3CaKcL53Mi1-3w",
              tag: "特色课堂",
              linkLabel: "阅读原文",
            },
            {
              title: "《我的“玻璃心”，被这门课拿捏了……》",
              image: "./assets/images/szu-2-glass.jpg",
              url: "https://mp.weixin.qq.com/s/2dhjInZStxI2CvHpV2gb_w",
              tag: "特色课堂",
              linkLabel: "阅读原文",
            },
            {
              title: "《大模型技术与开发开课啦！》",
              image: "./assets/images/szu-3-llm.jpg",
              url: "https://wx.ihwrm.com/baokan/article/info.html?doc_id=4635685",
              secondaryUrl:
                "https://my.feishu.cn/wiki/I6BuwfX89iT6BDkg9VPcA4KBnjd?from=from_copylink",
              secondaryLabel: "飞书备份",
              tag: "课程报道",
              linkLabel: "阅读报刊原文",
            },
            {
              title: "《太好了，是高交会，我们有救了！》",
              image: "./assets/images/szu-4-hitech.jpg",
              url: "https://mp.weixin.qq.com/s/UaAGVt3osT5WkjjR-W6jQQ",
              tag: "活动现场",
              linkLabel: "阅读原文",
            },
            {
              title: "《当深大学子站上讲台：一场跨越山海的青春奔赴》",
              image: "./assets/images/szu-5-podium.jpg",
              url: "https://mp.weixin.qq.com/s/GyAcQ03xqwiWgk4Av5AlwQ",
              tag: "人物专题",
              linkLabel: "阅读原文",
            },
            {
              title: "《深大人的科研，是什么颜色？》",
              image: "./assets/images/szu-6-research-color.jpg",
              url: "https://xhslink.com/o/3LbGmW29zoA",
              tag: "问卷调研",
              linkLabel: "阅读原文",
              objectPosition: "center 52%",
            },
          ],
        },
        {
          name: "新新 NewsTimes",
          theme: "navy",
          items: [
            {
              title: "《黎宇琳：“解困叙事网络”如何为传统媒体培养新人？》",
              image: "./assets/images/newstimes-1-liyulin.jpg",
              url: "https://mp.weixin.qq.com/s/eKmAMXI_R0yNNqZciRfiHg",
              featured: true,
              tag: "深度访谈",
            },
            {
              title: "《深圳面孔 | 蔡蔡：在浪潮里找自己的位置》",
              image: "./assets/images/newstimes-2-caicai.jpg",
              url: "https://mp.weixin.qq.com/s/4u6aOlVX93AYfmjlDfEJRA",
              tag: "人物报道",
            },
            {
              title: "《前调查记者刘万永：提高新闻专业性，永远在路上》",
              image: "./assets/images/newstimes-3-liuwanyong.jpg",
              url: "https://mp.weixin.qq.com/s/G5Y1__40Mok3teokzq3A9A",
              highlight: "阅读量 1.5w · 多转载",
              tag: "业界对话",
            },
            {
              title: "《以一腔热忱穿透现实 ——新闻学子的青衿之志》",
              image: "./assets/images/newstimes-4-qingjin.jpg",
              url: "https://mp.weixin.qq.com/s/TwiuupKN4fYgBFuLcsMTig",
              tag: "学院特稿",
            },
            {
              title: "《OPC盛行，创业变简单了吗？》",
              image: "./assets/images/newstimes-5-opc.jpg",
              url: "https://mp.weixin.qq.com/s/ZA5QIar4EnFzCHyjFeEeRw",
              highlight: "获评校媒大赛深度报道三等奖",
              tag: "深度观察",
              objectPosition: "center 20%",
            },
          ],
        },
        // 【以后新增文章平台模板】去掉下面注释即可使用：
        // {
        //   name: "36氪 · 硬氪",
        //   desc: "硬科技商业报道与深度选题",
        //   theme: "warm",
        //   items: [ ... ],
        // },
      ],
    },

    // --- 02 视频与出镜 ---
    videos: {
      number: "02",
      title: "视频与出镜",
      hint: "滑动至视频区自动静音播放，点击画面可开启声音，或进入影院模式观看",
      nanshantong: {
        name: "深圳报业·南山通",
        desc: "参与报题、采写、拍摄、出镜、剪辑工作 · 产出特色活动视频、探馆/探店视频、活动消息通稿",
        items: [
          {
            title: "敦煌文物“天团”重磅登陆南山",
            subtitle: "大成敦煌 · 探展预告",
            video: "./assets/videos/nanshantong-1-dunhuang-exhibit.mp4",
            poster: "./assets/images/nanshantong-video-1.jpg",
          },
          {
            title: "敦煌文化艺术大展 · 现场出镜",
            subtitle: "出镜探馆报道",
            video: "./assets/videos/nanshantong-2-dunhuang-host.mp4",
            poster: "./assets/images/nanshantong-video-2.jpg",
          },
          {
            title: "“全民健身日”南山分会场同步启动",
            subtitle: "活动消息报道",
            video: "./assets/videos/nanshantong-3-fitness-day.mp4",
            poster: "./assets/images/nanshantong-video-3.jpg",
          },
          {
            title: "寻味南山 · 夏天没胃口怎么办",
            subtitle: "美食探店出镜",
            video: "./assets/videos/nanshantong-4-hotpot.mp4",
            poster: "./assets/images/nanshantong-video-4.jpg",
          },
        ],
      },
      sznews: {
        name: "深圳新闻网",
        desc: "2026.05–2026.07 · 民生问政、文博会与文旅短视频采编制作",
        items: [
          {
            title: "问政深圳丨路牌“站”在路中央？已拆！ 龙华区慢行系统持续优化中",
            subtitle: "民生问政",
            video: "./assets/videos/sznews-1-roadsign.mp4",
            poster: "./assets/images/sznews-video-1.jpg",
            url: "https://www.sznews.com/news/content/2026-06/26/content_32103642.htm",
            secondaryUrl: "https://mp.weixin.qq.com/s/ImLiKWlbumg01IA5UbwQTg",
            secondaryLabel: "微信推文",
          },
          {
            title: "连续五年参加文博会，宜兴紫砂数字化项目集中亮相",
            subtitle: "文博会报道",
            video: "./assets/videos/sznews-2-yixing.mp4",
            poster: "./assets/images/sznews-video-2.jpg",
            url: "https://www.sznews.com/news/content/2026-05/22/content_32060840.htm",
          },
          {
            title: "东江源头江西寻乌有多美？11条研学线路推出，感受客家韵、红土风、橘乡情",
            subtitle: "文旅推介",
            video: "./assets/videos/sznews-3-xunwu.mp4",
            poster: "./assets/images/sznews-video-3.jpg",
            url: "https://www.sznews.com/news/content/2026-05/22/content_32060770.htm",
          },
        ],
      },
    },

    // --- 03 播客音频 ---
    podcasts: {
      number: "03",
      title: "播客音频",
      hint: "点击播客主页或单集即可跳转小宇宙收听",
      yingke: {
        groupName: "36氪 · 硬氪播客（0→1 冷启动）",
        period: "2026.08–2026.12",
        groupDesc:
          "全流程负责从 0 到 1 建号定位、选题策划、嘉宾约访、采访提纲、录制剪辑、小宇宙上架与宣发",
        showTitle: "硬氪 · 36氪旗下硬科技官方播客",
        showSub: "专注硬件、硬科技、全球化报道 · 跑通「深度专题对谈 + 硬科技半月刊」双栏目",
        cover: "./assets/images/podcast-yingke-cover.jpg",
        url: "https://www.xiaoyuzhoufm.com/podcast/6a165cd663bc99a3679b8f9f",
        stats: [
          { value: "11 期", label: "累计上线节目" },
          { value: "42.46%", label: "总完播率", accent: true },
          { value: "3,231", label: "总播放量" },
          { value: "425", label: "总订阅 · 143 分享" },
        ],
        episodes: [
          {
            ep: "EP.01",
            title: "00后文科大学生在给哪些大模型买单？",
            plays: "1,033 播放",
            duration: "54 min",
            cover: "./assets/images/podcast-ep01.jpg",
            url: "https://www.xiaoyuzhoufm.com/episode/6a792290c4079d62c57fe005",
          },
          {
            ep: "EP.04",
            title: "采访了30家量子计算公司后，36kr欧雪和我们聊了聊这轮资本热",
            plays: "454 播放",
            duration: "46 min",
            cover: "./assets/images/podcast-ep04.jpg",
            url: "https://www.xiaoyuzhoufm.com/episode/6ab2ad2393d5eb3bdc797396",
          },
          {
            ep: "EP.08",
            title: "对话《“对不起，我们不投具身智能了”》爆款作者：行业要迎来倒闭潮了吗？",
            plays: "313 播放",
            duration: "61 min",
            cover: "./assets/images/podcast-ep08.jpg",
            url: "https://www.xiaoyuzhoufm.com/episode/6af2763f5b7c4709bfe3b8d3",
          },
          {
            ep: "EP.05",
            title: "半月刊：谷歌AI芯片上天、长鑫DRAM新架构、Claude向警方递假线索、华为手机添镜头、千问眼镜追视线",
            plays: "281 播放",
            duration: "32 min",
            cover: "./assets/images/podcast-ep05.jpg",
            url: "https://www.xiaoyuzhoufm.com/episode/6ad176f60e4e410a05bd9681",
          },
          {
            ep: "EP.07",
            title: "半月刊：特斯拉飞行跑车、AI发现高危漏洞、大模型挑战自动驾驶、宇树机器人秀功夫、谷歌模型开始“造世界”",
            plays: "277 播放",
            duration: "40 min",
            cover: "./assets/images/podcast-ep07.jpg",
            url: "https://www.xiaoyuzhoufm.com/episode/6ae713b897726cd4675af674",
          },
        ],
      },
      moreLabel: "监制与统筹实践",
      moreDesc: "深度训练营播客组编委 / 监制，及校园原创播客全流程统筹",
      moreHint: "点击封面或链接即可跳转小宇宙收听",
      moreItems: [
        {
          badge: "编委 · 监制 · 原统筹",
          title: "深度训练营 · 播客组",
          role: "参与节目制作与播客组统筹，现担任编委及监制",
          image: "./assets/images/podcast-shendu-cover.jpg",
          url: "https://www.xiaoyuzhoufm.com/podcast/69cc8a943a042fed4c9cbfc8",
          cta: "前往小宇宙主页",
        },
        {
          badge: "总统筹 · 全流程",
          title: "解困者说 | 被剥夺的土地与被压抑的声音，如何捍卫出嫁女的土地权益？",
          role: "跟进报题、策划、录制与后期制作全过程",
          image: "./assets/images/podcast-land-sq.jpg",
          url: "https://www.xiaoyuzhoufm.com/episode/683e615231215eb506028a78",
          cta: "收听单集",
        },
        {
          badge: "总统筹 · 全流程",
          title: "我们如何与幸福相处？大学生幸福感来源于_____",
          role: "深度参与框架搭建、采访、录制与剪辑全过程",
          image: "./assets/images/podcast-happiness-sq.jpg",
          url: "https://www.xiaoyuzhoufm.com/episode/6ae6f394c96c8942ec157691",
          cta: "收听单集",
        },
      ],
    },

    // --- 04 自媒体与内容运营（36氪·硬氪公众号复盘 + 个人小红书） ---
    socialMedia: {
      number: "04",
      title: "自媒体与内容运营",
      hint: "点击任意月度复盘即可在线交互浏览",
      xhsHint: "点击卡片即可跳转小红书主页或原笔记",
      yingkeOps: {
        groupName: "36氪 · 硬氪公众号运营与数据复盘",
        groupDesc:
          "2026.03–2026.08 · 负责公众号日常排版与月度内容数据复盘",
        reports: [
          {
            month: "2026.04",
            shortMonth: "4月",
            abbr: "APR",
            tone: "rose",
            title: "阅读分层与栏目诊断",
            keywords: ["二八分层", "四象限", "发布时机"],
            file: "./reports/yingke-2026-04.html",
          },
          {
            month: "2026.05",
            shortMonth: "5月",
            abbr: "MAY",
            tone: "slate",
            title: "原创增长与转化分析",
            keywords: ["日趋势", "标题特征", "关注漏斗"],
            file: "./reports/yingke-2026-05.html",
          },
          {
            month: "2026.06",
            shortMonth: "6月",
            abbr: "JUN",
            tone: "sage",
            title: "社交裂变与公域拆解",
            keywords: ["传播路径", "群发对比", "四大榜单"],
            file: "./reports/yingke-2026-06.html",
          },
          {
            month: "2026.07",
            shortMonth: "7月",
            abbr: "JUL",
            tone: "ochre",
            title: "环比追踪与爆款归因",
            keywords: ["月度环比", "未群发爆款", "赛道洞察"],
            file: "./reports/yingke-2026-07.html",
          },
        ],
      },
      xhsGroupName: "个人小红书自媒体运营",
      platform: "小红书",
      accountsTitle: "个人账号主页",
      accountsSummary: "累计获赞与收藏 6,350",
      accounts: [
        {
          handle: "@每到周末我要离开地球_o",
          stats: "4,824 次赞与收藏",
          image: "./assets/images/xhs-account-1.jpg",
          url: "https://xhslink.com/o/4FEPiAriAh2",
          label: "前往主页",
        },
        {
          handle: "@木山",
          stats: "1,526 次赞与收藏",
          image: "./assets/images/xhs-account-2.jpg",
          url: "https://xhslink.com/o/2U2oEfWiLke",
          label: "前往主页",
        },
      ],
      notesTitle: "高阅读代表笔记",
      notesSummary: "单篇最高阅读量 7w",
      viralNotes: [
        {
          views: "阅读量 2.4w",
          title: "plog | 发现了一种很新的plog方式",
          image: "./assets/images/xhs-note-plog-24k.jpg",
          url: "https://xhslink.com/o/3wiLtnMzInc",
        },
        {
          views: "阅读量 7w",
          title: "毕淑敏别太会写！尸体暖暖的TAT",
          image: "./assets/images/xhs-note-bishumin-70k.jpg",
          url: "https://xhslink.com/o/8N8dabh9fVS",
        },
      ],
    },
  },

  // ---------- 6. 页脚联系方式（来自你的通用简历，可随时修改或留空隐藏） ----------
  contact: {
    heading: "未完待续",
    note: "感谢观看，欢迎合作交流",
    email: "fxy2559188134@163.com",
    wechat: "17322823866",
    copyright: "© 2024–2026 范馨雅 · Journalism Portfolio",
  },
};
