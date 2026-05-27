const questions = [
  {
    module: "显性磨损区",
    title: "嗓子还属于你吗？",
    risk: "嗓子",
    text: "连续上完两节大课，再加一节临时班会后，你的嗓子通常是？",
    barrage: "选到高分的老师，你的声带已经进入磨砂模式。",
    options: [
      "还能正常输出，喝水就恢复",
      "有点发干，声音开始变低配",
      "明显沙哑，说话像自带砂纸音效",
      "接近失声，学生都开始读唇语了"
    ]
  },
  {
    module: "显性磨损区",
    title: "颈椎被作业本压弯了吗？",
    risk: "颈椎",
    text: "批改完一摞作业后，你的脖子状态是？",
    barrage: "你的颈椎可能已经被作业本悄悄压平了。",
    options: ["没什么感觉", "有点酸，转一转还能缓解", "僵硬酸痛，需要用手按一按", "低头困难，甚至头晕恶心"]
  },
  {
    module: "显性磨损区",
    title: "腰还能站完一整天吗？",
    risk: "腰背",
    text: "一天站下来，上课、看操、辅导、开会之后，你的腰背通常是？",
    barrage: "讲台不高，但真的很磨腰。",
    options: ["站一天也没事", "有点酸，坐下就缓解", "腰背明显僵硬，弯腰都费劲", "疼到直不起来，甚至腿麻"]
  },
  {
    module: "显性磨损区",
    title: "小腿是不是偷偷变沉了？",
    risk: "腿部",
    text: "下午最后一节课结束时，你的双腿感觉如何？",
    barrage: "你不是站得稳，是腿在硬撑。",
    options: ["轻盈如初", "小腿有点胀，抬高后好些", "明显肿胀，按压有印，或青筋凸起", "沉重疼痛，晚上还会抽筋"]
  },
  {
    module: "显性磨损区",
    title: "膝盖还愿意陪你上下楼吗？",
    risk: "膝盖",
    text: "上下楼梯或长时间站立后，你的膝盖会怎样？",
    barrage: "你的膝盖可能比你的教龄更沧桑。",
    options: ["完全正常", "偶尔咔咔响，但不痛", "上下楼梯酸痛，需要扶一下", "肿胀疼痛，甚至无法下蹲"]
  },
  {
    module: "隐形消耗区",
    title: "眼睛是不是快被PPT榨干了？",
    risk: "眼睛",
    text: "连续批改电子作业或做PPT两小时后，你的眼睛通常是？",
    barrage: "你的眼睛正在申请离开电子屏。",
    options: ["稍微干涩，休息一下就好", "干涩发红，需要滴眼药水", "视线模糊，看东西重影", "头痛恶心，无法继续看屏幕"]
  },
  {
    module: "隐形消耗区",
    title: "手腕是不是批改到抗议了？",
    risk: "手腕",
    text: "长期握笔批改或使用鼠标后，你的手腕会怎样？",
    barrage: "教师手不是荣誉勋章，是身体提醒你该停一停。",
    options: ["完全正常", "偶尔酸胀，休息后恢复", "手腕内侧疼痛，握拳时加重", "无法用力，手指也开始卡顿"]
  },
  {
    module: "隐形消耗区",
    title: "胃是不是成了情绪回收站？",
    risk: "肠胃",
    text: "因为早自习、开会、赶课，你的三餐通常是？",
    barrage: "胃很少抱怨，但它真的会记账。",
    options: ["基本按时吃饭", "偶尔错过早餐或午餐", "经常狼吞虎咽，或者吃冷饭", "长期胃痛、反酸、便秘或腹泻"]
  },
  {
    module: "隐形消耗区",
    title: "你多久没自然醒了？",
    risk: "睡眠",
    text: "普通工作日晚上，你入睡通常需要多久？",
    barrage: "你已经多久没睡过一个不用闹钟的觉了？",
    options: ["15分钟内，一觉到天亮", "30分钟左右，中途不醒", "超过1小时，或夜里醒一次", "长期失眠、多梦、早醒"]
  },
  {
    module: "系统透支区",
    title: "下班后的你还剩多少电？",
    risk: "情绪",
    text: "下班回到家后，你最常见的状态是？",
    barrage: "身体累会喊疼，情绪累往往只会沉默。",
    options: ["还能聊天、做喜欢的事", "累得不想说话，但还能做家务", "一句话不想说，只想躺着刷手机", "莫名烦躁、容易发火，或偷偷崩溃"]
  },
  {
    module: "系统透支区",
    title: "免疫力还站在你这边吗？",
    risk: "免疫",
    text: "过去一个学期，你感冒、喉咙发炎或生病的次数是？",
    barrage: "免疫力是最后一道防线，别总让它加班。",
    options: ["0次", "1到2次，很快恢复", "3到4次，每次拖很久", "5次以上，或出现过较严重感染"]
  },
  {
    module: "系统透支区",
    title: "身体节奏有没有被压力打乱？",
    risk: "节律",
    text: "你是否出现过这些情况？",
    barrage: "高压不会只停在脑子里，它会影响整个身体节奏。",
    options: ["身体节律基本正常", "偶尔长痘、脱发、周期紊乱或状态波动", "经常出现明显疲惫、心慌、情绪波动", "已经体检发现相关异常，需要持续关注"]
  },
  {
    module: "系统透支区",
    title: "头痛是不是成了老熟人？",
    risk: "头痛",
    text: "备课、监考或连续开会后，你是否会头痛？",
    barrage: "头痛不是矫情，是大脑在提醒你过载了。",
    options: ["从不头痛", "偶尔轻微头痛，睡一觉就好", "每月发作几次，需要吃药或休息", "每周发作，伴随恶心、畏光，影响工作"]
  },
  {
    module: "系统透支区",
    title: "耳朵是不是开始自动屏蔽世界？",
    risk: "听力",
    text: "长期处在嘈杂教室、下课铃和学生喧闹中，你的听力状态是？",
    barrage: "教室很热闹，但你的耳朵可能真的累了。",
    options: ["完全正常", "偶尔耳鸣，几秒消失", "经常耳鸣，或小声说话听不清", "听力明显下降，需要别人重复"]
  },
  {
    module: "系统透支区",
    title: "呼吸道是不是吸够了粉笔灰？",
    risk: "呼吸",
    text: "你是否经常出现鼻塞、咳嗽、咽炎等情况？",
    barrage: "粉笔灰、空调房和高频说话，是教师呼吸道的三连击。",
    options: ["无明显不适", "偶尔打喷嚏、鼻塞", "慢性咽炎、咳嗽有痰", "明显喘憋、长期咳嗽，或体检提示需关注"]
  },
  {
    module: "恶化风险区",
    title: "皮肤是不是替你喊压力大？",
    risk: "皮肤",
    text: "高压工作期间，你的皮肤状态通常是？",
    barrage: "皮肤有时候比嘴更诚实。",
    options: ["基本正常", "偶尔爆痘或干燥", "痤疮、湿疹或荨麻疹明显加重", "出现过严重皮肤问题，影响生活"]
  },
  {
    module: "恶化风险区",
    title: "大脑是不是开始自动省电？",
    risk: "记忆",
    text: "你是否感觉记忆力下降、丢三落四，或者刚备的内容上课突然卡住？",
    barrage: "这不一定是老了，可能是大脑真的太累了。",
    options: ["从不", "偶尔，但能想起来", "经常，已经影响工作", "很明显，同事或家人多次提醒"]
  },
  {
    module: "恶化风险区",
    title: "你是不是又打算忍到寒暑假？",
    risk: "拖延",
    text: "当出现身体不适时，你通常会怎么做？",
    barrage: "拖延，是教师身体磨损加速的最后一脚油门。",
    options: ["及时调整或就医", "先自己买药、贴膏药、扛一扛", "忍到寒暑假再说", "完全不理会，觉得当老师都这样"]
  }
];

const levels = [
  {
    min: 0,
    max: 8,
    name: "讲台新机型",
    subtitle: "你的身体状态还不错，但别急着骄傲。",
    text: "你属于准新机状态。不过教师职业的磨损通常不是突然发生，而是一点点累积。现在保养，成本最低。",
    advice: "每天5分钟颈肩拉伸，上课尽量使用扩音器。"
  },
  {
    min: 9,
    max: 17,
    name: "勤恳续航型",
    subtitle: "你已经出现一些教师标配小毛病。",
    text: "现在还扛得住，但身体已经开始偷偷扣电。越早建立课间修复习惯，越不容易拖成老问题。",
    advice: "每周安排2次热敷颈肩，批改作业时使用支架。"
  },
  {
    min: 18,
    max: 26,
    name: "燃烧输出型",
    subtitle: "你不是偶尔累，而是多个部位在超负荷。",
    text: "继续靠忍一忍，身体会开始记账。你需要的不是再坚持一下，而是把高风险部位排个优先级。",
    advice: "优先处理最明显的疼痛部位，别把小问题拖成老问题。"
  },
  {
    min: 27,
    max: 35,
    name: "战损讲台型",
    subtitle: "你的身体已经出现高频报警区。",
    text: "嗓子、颈椎、腰背、睡眠或情绪，可能已经被长期输出磨损太久。你不是不够敬业，是身体真的需要系统修复。",
    advice: "立刻减少连续站立和连续用嗓，安排一次系统检查或康复咨询。"
  },
  {
    min: 36,
    max: 44,
    name: "人体加班机型",
    subtitle: "多个系统都在提醒你，不能只靠意志力续命。",
    text: "你的身体像一台长期不保养的设备。继续硬撑会让恢复成本越来越高，是时候把保养排进日程了。",
    advice: "尽快安排体检，并减少非必要加班、代课和高强度输出。"
  },
  {
    min: 45,
    max: 54,
    name: "红色警报型",
    subtitle: "你已经不是简单的累，而是身体在连续求救。",
    text: "请认真对待这份结果，尽快安排检查、休息和必要的工作调整。把它当成一次提醒，而不是再忍一次的理由。",
    advice: "优先就医和休息，把这份结果给家人或可信任的同事看。"
  }
];

const state = {
  current: 0,
  answers: Array(questions.length).fill(null),
  startedAt: null,
  midShown: false,
  finalHintShown: false,
  idleTimer: null,
  shareCount: 0
};

const $ = (id) => document.getElementById(id);

const introView = $("introView");
const quizView = $("quizView");
const resultView = $("resultView");
const exitBtn = $("exitBtn");
const modalBackdrop = $("modalBackdrop");
const modalTitle = $("modalTitle");
const modalText = $("modalText");
const modalActions = $("modalActions");

function showView(view) {
  [introView, quizView, resultView].forEach((item) => item.classList.remove("active"));
  view.classList.add("active");
  exitBtn.hidden = view !== quizView;
}

function openModal(title, text, actions) {
  modalTitle.textContent = title;
  modalText.textContent = text;
  modalActions.innerHTML = "";
  actions.forEach((action) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = action.kind === "primary" ? "primary-button" : "secondary-button";
    button.textContent = action.label;
    button.addEventListener("click", () => {
      modalBackdrop.hidden = true;
      action.onClick?.();
    });
    modalActions.appendChild(button);
  });
  modalBackdrop.hidden = false;
}

function completedCount() {
  return state.answers.filter((answer) => answer !== null).length;
}

function totalScore() {
  return state.answers.reduce((sum, answer) => sum + (answer ?? 0), 0);
}

function renderQuestion() {
  const question = questions[state.current];
  const answered = completedCount();
  const percent = Math.round((answered / questions.length) * 100);
  const remain = Math.max(1, Math.ceil((questions.length - answered) / 6));

  $("stepLabel").textContent = `第${state.current + 1}/18题`;
  $("percentLabel").textContent = `已完成${percent}%`;
  $("timeLabel").textContent = `预计剩余${remain}分钟`;
  $("progressFill").style.width = `${percent}%`;
  $("modulePill").textContent = question.module;
  $("questionIndex").textContent = `第${state.current + 1}关`;
  $("questionTitle").textContent = question.title;
  $("questionText").textContent = question.text;
  $("prevBtn").disabled = state.current === 0;
  $("statusBtn").textContent = `身体磨损地图生成中：${percent}%`;

  const options = $("options");
  options.innerHTML = "";
  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `option ${state.answers[state.current] === index ? "selected" : ""}`;
    button.innerHTML = `<span class="option-mark">${"ABCD"[index]}</span><span>${option}</span>`;
    button.addEventListener("click", () => chooseOption(index));
    options.appendChild(button);
  });

  resetIdleTimer();
}

function chooseOption(score) {
  const question = questions[state.current];
  state.answers[state.current] = score;
  showBarrage(score >= 2 ? question.barrage : getSoftBarrage());

  window.setTimeout(() => {
    const answered = completedCount();
    if (answered === 9 && !state.midShown) {
      state.midShown = true;
      openModal(
        "你已完成50%的身体年检",
        `你的身体磨损地图已经生成一半。目前你已经触发了${warningCount()}个提醒信号。再完成9题，就能看到完整等级和专属保养方案。`,
        [{ label: "继续解锁完整报告", kind: "primary", onClick: nextQuestion }]
      );
      return;
    }
    if (answered === 15 && !state.finalHintShown) {
      state.finalHintShown = true;
      openModal(
        "最后3题，决定你的最终磨损等级",
        "前15题测的是身体损耗，最后3题测的是恶化风险。很多老师不是不知道自己累，而是一直拖到身体真的扛不住。",
        [{ label: "完成最后3题", kind: "primary", onClick: nextQuestion }]
      );
      return;
    }
    nextQuestion();
  }, 520);
}

function nextQuestion() {
  if (state.current < questions.length - 1) {
    state.current += 1;
    renderQuestion();
  } else {
    showResult();
  }
}

function warningCount() {
  return state.answers.filter((answer) => answer >= 2).length;
}

function getSoftBarrage() {
  const messages = [
    "这题不算严重，但身体已经收到你的答案。",
    "磨损地图又清晰了一点。",
    "已有很多老师在这里点了同款选项。",
    "继续答，完整保养说明书正在生成。"
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

function showBarrage(message) {
  const barrage = $("barrage");
  barrage.textContent = message;
  barrage.classList.remove("show");
  void barrage.offsetWidth;
  barrage.classList.add("show");
}

function resetIdleTimer() {
  window.clearTimeout(state.idleTimer);
  state.idleTimer = window.setTimeout(() => {
    showBarrage("选择困难？身体已经等不及了。先选最接近的一项，后面还能改。");
  }, 20000);
}

function showResult() {
  window.clearTimeout(state.idleTimer);
  const score = totalScore();
  const level = levels.find((item) => score >= item.min && score <= item.max) ?? levels[0];
  const risks = questions
    .map((question, index) => ({ risk: question.risk, score: state.answers[index] ?? 0 }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  $("scoreValue").textContent = score;
  $("resultName").textContent = level.name;
  $("resultSubtitle").textContent = level.subtitle;
  $("resultText").textContent = level.text;
  $("freeAdvice").textContent = level.advice;
  $("riskList").innerHTML = risks.length
    ? risks.map((item) => `<span>${item.risk} ${item.score}级提醒</span>`).join("")
    : "<span>暂无明显高风险项</span>";
  $("vipPanel").hidden = true;
  state.shareCount = 0;
  $("shareStatus").textContent = "也可以复制分享文案，邀请同事一起测。";
  showView(resultView);
}

function startQuiz() {
  state.current = 0;
  state.answers = Array(questions.length).fill(null);
  state.startedAt = Date.now();
  state.midShown = false;
  state.finalHintShown = false;
  showView(quizView);
  renderQuestion();
}

function unlockVip(source) {
  $("vipPanel").hidden = false;
  $("shareStatus").textContent =
    source === "share" ? "分享任务已完成，完整内容已解锁。" : "演示解锁成功，可在这里接入真实支付。";
  $("vipPanel").scrollIntoView({ behavior: "smooth", block: "start" });
}

$("startBtn").addEventListener("click", () => {
  openModal(
    "确认开始检测？",
    "检测开始后，中途退出不会保存进度。建议一次完成，才能生成完整的身体磨损地图。",
    [
      { label: "先缓一缓", kind: "secondary" },
      { label: "我准备好了", kind: "primary", onClick: startQuiz }
    ]
  );
});

$("prevBtn").addEventListener("click", () => {
  if (state.current > 0) {
    state.current -= 1;
    renderQuestion();
  }
});

exitBtn.addEventListener("click", () => {
  const minutes = Math.max(1, Math.ceil((Date.now() - state.startedAt) / 60000));
  openModal(
    "确定要放弃本次检测吗？",
    `你已经完成了${completedCount()}题，花费约${minutes}分钟。退出后进度将丢失，需要重新开始。`,
    [
      { label: "忍痛退出", kind: "secondary", onClick: () => showView(introView) },
      { label: "继续检测", kind: "primary" }
    ]
  );
});

$("restartBtn").addEventListener("click", () => showView(introView));

$("payBtn").addEventListener("click", () => unlockVip("pay"));

$("shareBtn").addEventListener("click", async () => {
  const text = "我测出了自己的教师身体磨损等级。别只改学生的作业，也看看身体给你交的这份答卷。";
  if (navigator.share) {
    try {
      await navigator.share({ title: "教师身体磨损年检", text, url: window.location.href });
    } catch (error) {
      // User cancelled native share. Keep the fallback counter available.
    }
  } else if (navigator.clipboard) {
    await navigator.clipboard.writeText(`${text} ${window.location.href}`);
  }
  state.shareCount += 1;
  if (state.shareCount >= 3) {
    unlockVip("share");
  } else {
    $("shareStatus").textContent = `分享文案已复制，当前进度 ${state.shareCount}/3。再分享${3 - state.shareCount}位教师即可免费解锁。`;
  }
});
