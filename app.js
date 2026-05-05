const screens = [
  "screenWelcome",
  "screenRoom",
  "screenQuiz",
  "screenBDSMIntro",
  "screenSafety",
  "screenWaiting",
  "screenReport",
];

const mainQuestions = [
  {
    category: "事前",
    title: "我愿意见面前把性偏好、禁区和是否过夜讲清楚",
    hint: "包括角色、项目、禁区、是否过夜。",
    key: "pre_talk",
    answers: [
      ["yes", "可以，越清楚越好", "见面前直接说清楚会让我更安心。"],
      ["maybe", "可以聊重点", "安全、禁区和角色可以先说，细节见面再确认。"],
      ["no", "不想提前聊太细", "可以确认安全，但不想在见面前展开太多。"],
    ],
  },
  {
    category: "事前",
    title: "HIV/性病检测确认方式",
    hint: "把口头告知、近期报告、当面快检、PrEP/PEP/U=U 合并成一个层级。",
    key: "hiv_check",
    answers: [
      ["love", "希望当面快检或互看报告", "可以确认检测日期、窗口期，也可以当面快检。"],
      ["accept", "接受近期报告或明确告知", "报告、PrEP/PEP、U=U、检测时间都可以说清。"],
      ["try", "口头告知即可", "可以聊保护方式和近期状态，但不强求报告。"],
      ["no", "不想讨论", "不想把约会变成检测或医学讨论。"],
    ],
  },
  {
    category: "事前",
    title: "我坚持肛交时使用安全套",
    hint: "这是高优先级边界。不同答案必须先谈清楚。",
    key: "condom_anal",
    match: "strictYes",
    answers: [
      ["yes", "必须戴套", "没有安全套就不进行肛交。"],
      ["maybe", "看检测和关系", "需要报告、PrEP 或固定关系等条件。"],
      ["no", "不坚持戴套", "可以接受不戴套。"],
    ],
  },
  {
    category: "事前",
    title: "我希望提前说清润滑、清洁和身体准备",
    hint: "尤其涉及肛交、玩具、时间安排和身体舒适度。",
    key: "prep_clean",
    answers: [
      ["yes", "要提前说", "润滑、清洁、时间和身体状态都要确认。"],
      ["maybe", "现场确认也行", "有基础准备，细节见面再看。"],
      ["no", "不想提前聊", "觉得太事务化或破坏气氛。"],
    ],
  },
  {
    category: "事前",
    title: "我要求双方清醒时再发生性行为",
    hint: "同意必须清醒、明确、可撤回。",
    key: "substance",
    match: "strictYes",
    answers: [
      ["yes", "必须清醒", "喝多或用药后不继续。"],
      ["maybe", "少量可以", "轻微饮酒可以，但状态不对就停。"],
      ["no", "不介意", "我不把这作为硬性限制。"],
    ],
  },
  {
    category: "事前",
    title: "我不允许拍照、录音、截图或保存聊天记录",
    hint: "这类内容默认不应发生，除非双方明确同意。",
    key: "privacy_media",
    match: "strictYes",
    answers: [
      ["yes", "绝对不允许", "不拍、不录、不截图、不转发。"],
      ["maybe", "明确同意才可以", "只接受提前说清用途和删除时间。"],
      ["no", "不太介意", "但仍希望对方尊重基本隐私。"],
    ],
  },
  {
    category: "事前",
    title: "我希望房费和用品费用提前说清楚",
    hint: "提前说清楚，避免结束后尴尬或隐性压力。",
    key: "room_fee",
    answers: [
      ["yes", "AA 分担", "房费、用品等提前说清，尽量平摊。"],
      ["maybe", "谁邀请谁多出", "可以根据主动邀约、收入或地点协商。"],
      ["no", "不想分担房费", "希望对方承担，或不接受开房成本。"],
    ],
  },
  {
    category: "事前",
    title: "地点和订房方案",
    hint: "多选。把酒店、去谁家、谁订房合并确认。",
    key: "place_booking",
    type: "multi",
    answers: [
      ["hotel", "酒店/民宿", "中立地点，不暴露住址。"],
      ["my_home", "来我住处", "我可以提供地点。"],
      ["partner_home", "去对方住处", "地址、交通和离开方式清楚即可。"],
      ["public_first", "先公共场合见", "先喝东西或见一面，再决定是否继续。"],
      ["i_book", "我来订房", "我愿意负责订房和入住流程。"],
      ["partner_books", "对方订房", "我不想用自己的身份或支付方式订房。"],
      ["either_books", "谁方便谁订", "信息和费用透明即可。"],
    ],
  },
  {
    category: "事前",
    title: "我希望提前说清交通、到达和离开安排",
    hint: "包括谁接送、打车、是否能随时离开。",
    key: "transport_exit",
    answers: [
      ["yes", "必须说清楚", "我需要知道怎么到、怎么走、能否随时离开。"],
      ["maybe", "大概确认即可", "地点和时间清楚就行。"],
      ["no", "不用提前说", "到时再看。"],
    ],
  },
  {
    category: "事前",
    title: "我不接受临时加人、临时改地点或重大变更",
    hint: "临时加人必须重新取得明确同意。",
    key: "last_minute_change",
    match: "strictYes",
    answers: [
      ["yes", "不接受临时加人/改地点", "任何变化都要提前确认，否则取消。"],
      ["maybe", "小变化可以", "迟到或附近换地点可以，加人不行。"],
      ["no", "可以临场调整", "只要沟通即可。"],
    ],
  },
  {
    category: "事前",
    title: "你的角色偏好更接近哪一种？",
    hint: "偏 1 和偏 0 可能互补；两个都偏同一侧则需要沟通。",
    key: "role",
    match: "role",
    answers: [
      ["yes", "偏 1 / 主动插入", "我更常处在主动进入的一方。"],
      ["maybe", "可 1 可 0", "看对象、状态和当晚氛围。"],
      ["no", "偏 0 / 被进入", "我更常处在被进入的一方。"],
    ],
  },
  {
    category: "事前",
    title: "我可以接受结束后过夜或留宿",
    hint: "避免一方以为是短约，另一方期待陪伴。",
    key: "sleepover",
    answers: [
      ["yes", "可以过夜", "如果体验不错，可以一起睡或留宿。"],
      ["maybe", "看状态", "先不承诺，到时看安全感和时间。"],
      ["no", "不接受过夜", "结束后希望各自离开。"],
    ],
  },
  {
    category: "事中",
    title: "我喜欢接吻",
    hint: "很多人对接吻比性行为更亲密，应该单独问。",
    key: "kiss",
    answers: [
      ["yes", "喜欢接吻", "接吻会让我更进入状态。"],
      ["maybe", "看对象和口气", "有感觉才可以，不默认。"],
      ["no", "不接受接吻", "不希望接吻。"],
    ],
  },
  {
    category: "事中",
    title: "我喜欢口交",
    hint: "包括主动、被动、是否射入口中等边界。",
    key: "oral",
    answers: [
      ["yes", "喜欢，也愿意主动", "可以具体聊主动/被动和射精边界。"],
      ["maybe", "看状态", "可以接受一部分，但需要现场确认。"],
      ["no", "不接受", "这项不要默认发生。"],
    ],
  },
  {
    category: "事中",
    title: "我可以接受口交时射入口中或吞咽",
    hint: "这是具体边界，不应该临场默认。",
    key: "oral_finish",
    answers: [
      ["yes", "可以接受", "对方提前确认后可以。"],
      ["maybe", "只接受射入口中不吞", "或者看状态再说。"],
      ["no", "不接受", "不要射入口中。"],
    ],
  },
  {
    category: "事中",
    title: "我可以接受肛交",
    hint: "需要确认角色、保护、润滑、节奏和停止信号。",
    key: "anal",
    answers: [
      ["yes", "可以", "前提是保护、润滑和节奏都明确。"],
      ["maybe", "可以讨论", "要看对象、身体状态和准备程度。"],
      ["no", "不接受", "这项属于我的红线。"],
    ],
  },
  {
    category: "事中",
    title: "我不希望对方临场提出无套肛交",
    hint: "哪怕只是提出，也可能让人有压力。",
    key: "bareback_ask",
    match: "strictYes",
    answers: [
      ["yes", "不要提出", "我不希望对方临场要求无套。"],
      ["maybe", "可以讨论但不施压", "只能事前谈，现场不能催。"],
      ["no", "可以提出", "我不介意双方临场讨论。"],
    ],
  },
  {
    category: "事中",
    title: "我可以接受手指、玩具或扩张类玩法",
    hint: "需要确认清洁、润滑、尺寸、节奏和停止信号。",
    key: "toys",
    answers: [
      ["yes", "可以", "愿意提前确认工具和卫生。"],
      ["maybe", "只接受轻量", "手指或小尺寸可以，大尺寸不行。"],
      ["no", "不接受", "不要加入手指或玩具。"],
    ],
  },
  {
    category: "事中",
    title: "我可以接受舔肛或相关口腔接触",
    hint: "这是具体项目，也涉及卫生和感染风险。",
    key: "rimming",
    answers: [
      ["yes", "可以接受", "准备充分时可以。"],
      ["maybe", "看清洁和对象", "不默认，需要现场确认。"],
      ["no", "不接受", "不要进行这类接触。"],
    ],
  },
  {
    category: "事中",
    title: "我喜欢对方在过程中直接说需求",
    hint: "例如更快、更慢、换姿势、停一下。",
    key: "verbal",
    answers: [
      ["yes", "喜欢直接说", "明确指令和反馈会让我更投入。"],
      ["maybe", "可以温和说", "可以表达，但希望不要命令式。"],
      ["no", "不太喜欢", "我更喜欢靠身体反应慢慢确认。"],
    ],
  },
  {
    category: "事中",
    title: "我可以接受脏话、命令或更粗暴的语言",
    hint: "不进入 BDSM 附加题时，也可以先问语言边界。",
    key: "dirty_talk",
    answers: [
      ["yes", "可以接受", "只要不触碰身份、人身攻击或羞辱红线。"],
      ["maybe", "只接受轻度", "调情可以，贬低不行。"],
      ["no", "不接受", "不希望出现脏话或命令。"],
    ],
  },
  {
    category: "事中",
    title: "我说停、疼或不舒服时，对方必须立刻停下确认",
    hint: "这是硬性安全题，不是偏好题。",
    key: "stop",
    answers: [
      ["yes", "立刻停下", "先确认身体和情绪，再决定是否继续。"],
      ["maybe", "暂停并调整", "可以继续，但必须换方式或降强度。"],
      ["no", "我还没想清楚", "需要先建立明确停止机制。"],
    ],
  },
  {
    category: "事后",
    title: "结束后我希望有温柔收尾或基本照顾",
    hint: "包括拥抱、洗澡、聊天、独处、是否留宿。",
    key: "aftercare",
    answers: [
      ["yes", "需要温柔收尾", "拥抱、清洁、喝水、确认感受。"],
      ["maybe", "简单确认就好", "不用太黏，但希望有基本照顾。"],
      ["no", "更想各自冷静", "结束后我可能需要独处或离开。"],
    ],
  },
  {
    category: "事后",
    title: "结束后我希望确认身体状况和情绪感受",
    hint: "尤其是第一次见面、强度较高或有边界探索时。",
    key: "checkin",
    answers: [
      ["yes", "希望确认", "至少问一句是否舒服、有没有不适。"],
      ["maybe", "简单问一下", "不要复盘太久，但需要基本关照。"],
      ["no", "不需要", "结束后我更想安静处理。"],
    ],
  },
  {
    category: "事后",
    title: "我可以接受事后复盘或下次邀约",
    hint: "避免一方想继续联系，另一方只想停在当晚。",
    key: "followup",
    answers: [
      ["yes", "可以继续联系", "可以聊感受，也可以约下次。"],
      ["maybe", "看体验再说", "当晚不承诺，之后看彼此感受。"],
      ["no", "不期待后续", "更偏一次性或低联系。"],
    ],
  },
  {
    category: "事后",
    title: "我希望本次答案和匹配报告短期保存或自动销毁",
    hint: "实际版本建议默认短期保存或只保存在本地。",
    key: "privacy_report",
    answers: [
      ["yes", "结束后自动销毁", "不留下可被反复查看的记录。"],
      ["maybe", "短期保留", "方便复盘，但需要过期时间。"],
      ["no", "不保存", "只看当场结果，离开即清除。"],
    ],
  },
];

const bdsmQuestions = [
  {
    category: "BDSM 附加题",
    title: "我对支配/服从关系有兴趣",
    hint: "例如命令、规则、称呼、服从感。只代表兴趣，不代表同意。",
    key: "bdsm_power",
    answers: [
      ["yes", "有明确兴趣", "愿意在边界和安全词内探索。"],
      ["maybe", "好奇但谨慎", "可以轻量尝试，需要提前说清规则。"],
      ["no", "没有兴趣", "不要把这类互动带入本次。"],
    ],
  },
  {
    category: "BDSM 附加题",
    title: "我对束缚或限制行动有兴趣",
    hint: "必须能随时解除，避免颈部、呼吸和神经压迫风险。",
    key: "bdsm_restraint",
    answers: [
      ["yes", "有兴趣", "可以聊工具、姿势、时长和解除方式。"],
      ["maybe", "只接受轻量", "例如手腕、眼罩，且必须可立即停止。"],
      ["no", "不接受", "这项属于红线。"],
    ],
  },
  {
    category: "BDSM 附加题",
    title: "我对羞辱、脏话或称呼玩法有兴趣",
    hint: "语言很容易越界，需要提前列出可以说和绝对不能说的词。",
    key: "bdsm_humiliation",
    answers: [
      ["yes", "有兴趣", "可以提前约定词汇和强度。"],
      ["maybe", "只接受轻度", "只能调情式，不能攻击人格或身份。"],
      ["no", "不接受", "不要使用羞辱或贬低称呼。"],
    ],
  },
  {
    category: "BDSM 附加题",
    title: "我对疼痛或强刺激有兴趣",
    hint: "需要确认部位、强度、次数和停止信号。",
    key: "bdsm_impact",
    answers: [
      ["yes", "有兴趣", "可以细分强度和可接受部位。"],
      ["maybe", "只接受很轻", "只能从低强度开始，并随时确认。"],
      ["no", "不接受", "不要加入疼痛或强刺激。"],
    ],
  },
  {
    category: "BDSM 附加题",
    title: "我对控制射精或高潮有兴趣",
    hint: "例如允许/不允许、延迟、命令。仍然必须可停止。",
    key: "bdsm_orgasm",
    answers: [
      ["yes", "有兴趣", "可以在明确规则下尝试。"],
      ["maybe", "可以轻量试", "不接受压力过强或持续太久。"],
      ["no", "不接受", "这部分不要被控制。"],
    ],
  },
];

const groupDefinitions = [
  {
    title: "见面前：沟通与健康",
    hint: "先确认能不能聊、怎么确认检测与保护、准备到什么程度。",
    keys: ["pre_talk", "hiv_check", "condom_anal", "prep_clean"],
  },
  {
    title: "见面前：地点、费用与离开",
    hint: "把开房、去谁那里、谁订房、房费和离开安排放在同一页。",
    keys: ["place_booking", "room_fee", "transport_exit", "last_minute_change", "sleepover"],
  },
  {
    title: "事中：角色与主要项目",
    hint: "先确认大方向，再决定是否进入具体细节。",
    keys: ["role", "kiss", "oral", "oral_finish", "anal", "bareback_ask"],
  },
  {
    title: "事中：玩法、表达与停止",
    hint: "把可试探项目、语言边界和停止机制一起确认。",
    keys: ["toys", "rimming", "verbal", "dirty_talk", "stop"],
  },
  {
    title: "事后：照顾、联系与隐私",
    hint: "结束后的相处方式，也会影响这次体验是否安全舒服。",
    keys: ["aftercare", "checkin", "followup", "privacy_report"],
  },
  {
    title: "BDSM 附加题",
    hint: "仅在双方有兴趣时继续确认，任何一项都不代表自动同意。",
    keys: ["bdsm_power", "bdsm_restraint", "bdsm_humiliation", "bdsm_impact", "bdsm_orgasm"],
  },
];

let questions = [...mainQuestions];

const partnerPreset = {
  pre_talk: "yes",
  hiv_check: "accept",
  condom_anal: "yes",
  prep_clean: "yes",
  substance: "yes",
  privacy_media: "yes",
  room_fee: "yes",
  place_booking: ["hotel", "partner_home", "either_books"],
  transport_exit: "yes",
  last_minute_change: "yes",
  role: "maybe",
  sleepover: "maybe",
  kiss: "yes",
  oral: "yes",
  oral_finish: "maybe",
  anal: "maybe",
  bareback_ask: "maybe",
  toys: "maybe",
  rimming: "maybe",
  verbal: "yes",
  dirty_talk: "maybe",
  stop: "yes",
  aftercare: "maybe",
  checkin: "yes",
  followup: "maybe",
  privacy_report: "yes",
  bdsm_power: "maybe",
  bdsm_restraint: "yes",
  bdsm_humiliation: "maybe",
  bdsm_impact: "maybe",
  bdsm_orgasm: "yes",
};

const state = {
  screen: "screenWelcome",
  person: "me",
  questionIndex: 0,
  answers: {
    me: {},
    partner: {},
  },
  includeBdsm: false,
  reportTab: "shared",
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function normalizeAnswer(value) {
  if (Array.isArray(value)) return value;
  const legacy = {
    yes: "accept",
    maybe: "try",
    no: "no",
  };
  return legacy[value] || value;
}

function getScaleLabels(question) {
  if (question.match === "strictYes") {
    return ["强烈要求", "接受", "可商量", "不接受"];
  }
  if (question.match === "role") {
    return ["强烈偏 1", "偏 1", "可 1 可 0", "偏 0"];
  }
  return ["很愿意", "接受", "可试探", "不接受"];
}

function getQuestionAnswers(question) {
  if (question.type === "multi") return question.answers;
  if (question.answers.length !== 3) return question.answers;

  const [positive, negotiable, negative] = question.answers;
  const [loveLabel, acceptLabel, tryLabel, noLabel] = getScaleLabels(question);

  return [
    ["love", loveLabel, positive[2]],
    ["accept", acceptLabel, positive[2]],
    ["try", tryLabel, negotiable[2]],
    ["no", noLabel, negative[2]],
  ];
}

function getActiveGroups() {
  return groupDefinitions
    .map((group) => ({
      ...group,
      questions: group.keys
        .map((key) => questions.find((question) => question.key === key))
        .filter(Boolean),
    }))
    .filter((group) => group.questions.length);
}

function hasAnswered(question) {
  const value = state.answers[state.person][question.key];
  if (question.type === "multi") return Array.isArray(value) && value.length > 0;
  return Boolean(value);
}

function showScreen(screenId) {
  state.screen = screenId;
  screens.forEach((id) => {
    document.getElementById(id).classList.toggle("active", id === screenId);
  });
  $("#backButton").style.visibility = screenId === "screenWelcome" ? "hidden" : "visible";
  updateProgress();
}

function updateProgress() {
  const groups = getActiveGroups();
  const progressByScreen = {
    screenWelcome: 7,
    screenRoom: 18,
    screenQuiz: 26 + (state.questionIndex / Math.max(groups.length, 1)) * 38,
    screenBDSMIntro: 66,
    screenSafety: 72,
    screenWaiting: 84,
    screenReport: 100,
  };
  $("#progressBar").style.width = `${progressByScreen[state.screen] || 0}%`;
}

function renderQuestion() {
  const groups = getActiveGroups();
  const group = groups[state.questionIndex];
  $("#questionCategory").textContent = "事件确认";
  $("#questionCounter").textContent = `${state.questionIndex + 1} / ${groups.length}`;
  $("#questionTitle").textContent = group.title;
  $("#questionHint").textContent = group.hint;

  $("#answerGrid").innerHTML = "";

  group.questions.forEach((question) => {
    const block = document.createElement("article");
    block.className = "question-block";
    block.innerHTML = `<h3>${question.title}</h3><p>${question.hint}</p>`;

    const options = document.createElement("div");
    options.className = "question-options";

    if (question.type === "multi") {
      const selected = new Set(state.answers[state.person][question.key] || []);
      getQuestionAnswers(question).forEach(([value, label, description]) => {
        const button = document.createElement("button");
        button.className = "answer-card multi-answer";
        button.type = "button";
        button.setAttribute("aria-pressed", selected.has(value) ? "true" : "false");
        button.innerHTML = `
          <span class="answer-main">
            <strong>${label}</strong>
            <span class="help-dot" aria-label="查看说明" role="button">?</span>
          </span>
          <span class="answer-help">${description}</span>
        `;
        button.addEventListener("click", () => {
          if (selected.has(value)) {
            selected.delete(value);
          } else {
            selected.add(value);
          }
          state.answers[state.person][question.key] = Array.from(selected);
          renderQuestion();
        });
        button.querySelector(".help-dot").addEventListener("click", (event) => {
          event.stopPropagation();
          button.classList.toggle("show-help");
        });
        options.append(button);
      });
    } else {
      const current = normalizeAnswer(state.answers[state.person][question.key]);
      getQuestionAnswers(question).forEach(([value, label, description]) => {
        const button = document.createElement("button");
        button.className = "answer-card";
        button.type = "button";
        button.setAttribute("aria-pressed", current === value ? "true" : "false");
        button.innerHTML = `
          <span class="answer-main">
            <strong>${label}</strong>
            <span class="help-dot" aria-label="查看说明" role="button">?</span>
          </span>
          <span class="answer-help">${description}</span>
        `;
        button.addEventListener("click", () => {
          state.answers[state.person][question.key] = value;
          renderQuestion();
        });
        button.querySelector(".help-dot").addEventListener("click", (event) => {
          event.stopPropagation();
          button.classList.toggle("show-help");
        });
        options.append(button);
      });
    }

    block.append(options);
    $("#answerGrid").append(block);
  });

  const nextButton = document.createElement("button");
  nextButton.className = "primary-button answer-next";
  nextButton.type = "button";
  nextButton.textContent = "这一组完成，继续";
  nextButton.disabled = !group.questions.every(hasAnswered);
  nextButton.addEventListener("click", answerQuestion);
  $("#answerGrid").append(nextButton);
  updateProgress();
}

function answerQuestion() {
  const groups = getActiveGroups();

  if (state.questionIndex < groups.length - 1) {
    state.questionIndex += 1;
    renderQuestion();
    return;
  }

  if (state.person === "me") {
    if (questions.length === mainQuestions.length) {
      showScreen("screenBDSMIntro");
      return;
    }
    showScreen("screenSafety");
  } else {
    buildReport();
    showScreen("screenReport");
  }
}

function simulatePartner() {
  state.answers.partner = { ...partnerPreset };
}

function compareAnswer(question, rawMe, rawPartner) {
  if (question.type === "multi") {
    const me = Array.isArray(rawMe) ? rawMe : [];
    const partner = Array.isArray(rawPartner) ? rawPartner : [];
    if (!me.length || !partner.length) return "discuss";
    const overlap = me.filter((value) => partner.includes(value));
    if (overlap.length >= 2) return "shared";
    if (overlap.length === 1) return "discuss";
    return "limits";
  }
  const me = normalizeAnswer(rawMe);
  const partner = normalizeAnswer(rawPartner);
  if (!me || !partner) return "discuss";
  if (question.match === "role") {
    const meTop = me === "love" || me === "accept";
    const partnerTop = partner === "love" || partner === "accept";
    if ((meTop && partner === "no") || (me === "no" && partnerTop)) {
      return "shared";
    }
    if (me === "try" || partner === "try") return "discuss";
    if (me === partner) return "limits";
  }
  if (question.match === "strictYes") {
    const meStrict = me === "love" || me === "accept";
    const partnerStrict = partner === "love" || partner === "accept";
    if (meStrict && partnerStrict) return "shared";
    if (meStrict || partnerStrict) return "limits";
    if (me === "try" || partner === "try") return "discuss";
    return "shared";
  }
  if (me === "no" && partner === "no") return "shared";
  if (me === "no" || partner === "no") return "limits";
  if (me === "try" || partner === "try") return "discuss";
  if (me === "love" && partner === "love") return "shared";
  if ((me === "love" && partner === "accept") || (me === "accept" && partner === "love")) {
    return "shared";
  }
  if (me === "accept" && partner === "accept") return "shared";
  return "discuss";
}

function formatAnswerLabel(question, rawValue) {
  const answerOptions = getQuestionAnswers(question);
  if (question.type === "multi") {
    const values = Array.isArray(rawValue) ? rawValue : [];
    if (!values.length) return "未填写";
    return values
      .map((value) => answerOptions.find(([optionValue]) => optionValue === value)?.[1])
      .filter(Boolean)
      .join("、");
  }

  const normalized = normalizeAnswer(rawValue);
  return answerOptions.find(([value]) => value === normalized)?.[1] || "未填写";
}

function buildReport() {
  const buckets = {
    shared: [],
    discuss: [],
    limits: [],
  };

  questions.forEach((question) => {
    const me = state.answers.me[question.key];
    const partner = state.answers.partner[question.key];
    const bucket = compareAnswer(question, me, partner);
    const answerLabel = formatAnswerLabel(question, me);
    const partnerLabel = formatAnswerLabel(question, partner);

    buckets[bucket].push({
      title: question.title,
      text: `你：${answerLabel}；对方：${partnerLabel}`,
    });
  });

  const score = Math.round(
    ((buckets.shared.length * 1 + buckets.discuss.length * 0.55) / questions.length) * 100,
  );

  $("#matchScore").textContent = `${score}%`;
  $("#scoreLabel").textContent = score >= 75 ? "适合探索，但仍需逐项确认" : "建议先放慢节奏";
  $("#safeWordSummary").textContent = `安全词：${$("#safeWordInput").value || "未填写"}；暂停信号：${
    $("#pauseSignalInput").value || "未填写"
  }。`;
  $("#aftercareSummary").textContent = `事后照顾：${$("#aftercareInput").value || "未填写"}`;

  state.report = buckets;
  renderReportList();
}

function renderReportList() {
  const copy = {
    shared: ["绿灯：一致", "双方答案一致或互补，可以作为优先确认项。"],
    discuss: ["黄灯：可商量", "这里接近但不完全一致，适合提前约定范围。"],
    limits: ["红灯：不一致", "这里存在明确冲突，不要临场默认触碰。"],
  };
  const classByTab = {
    shared: "",
    discuss: "discuss",
    limits: "limit",
  };
  const list = state.report?.[state.reportTab] || [];
  $("#reportList").innerHTML = "";

  if (!list.length) {
    const empty = document.createElement("div");
    empty.className = `report-item ${classByTab[state.reportTab]}`;
    empty.innerHTML = `<strong>${copy[state.reportTab][0]}</strong><span>本分类暂无项目。</span>`;
    $("#reportList").append(empty);
    return;
  }

  list.forEach((item) => {
    const element = document.createElement("article");
    element.className = `report-item ${classByTab[state.reportTab]}`;
    element.innerHTML = `<strong>${item.title}</strong><span>${item.text}</span><span>${copy[state.reportTab][1]}</span>`;
    $("#reportList").append(element);
  });
}

function resetPrototype() {
  state.person = "me";
  state.questionIndex = 0;
  questions = [...mainQuestions];
  state.answers = { me: {}, partner: {} };
  state.includeBdsm = false;
  state.reportTab = "shared";
  $$(".person-switch button").forEach((button) => {
    button.classList.toggle("active", button.dataset.person === "me");
  });
  $$(".tabs button").forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === "shared");
  });
  showScreen("screenWelcome");
}

$("#startButton").addEventListener("click", () => showScreen("screenRoom"));
$("#joinButton").addEventListener("click", () => showScreen("screenRoom"));
$("#beginQuizButton").addEventListener("click", () => {
  questions = [...mainQuestions];
  state.questionIndex = 0;
  renderQuestion();
  showScreen("screenQuiz");
});
$("#startBdsmButton").addEventListener("click", () => {
  state.includeBdsm = true;
  questions = [...mainQuestions, ...bdsmQuestions];
  state.questionIndex = getActiveGroups().length - 1;
  renderQuestion();
  showScreen("screenQuiz");
});
$("#skipBdsmButton").addEventListener("click", () => {
  state.includeBdsm = false;
  questions = [...mainQuestions];
  showScreen("screenSafety");
});
$("#finishSafetyButton").addEventListener("click", () => {
  showScreen("screenWaiting");
  window.setTimeout(() => {
    simulatePartner();
    buildReport();
    showScreen("screenReport");
  }, 900);
});
$("#restartButton").addEventListener("click", resetPrototype);
$("#resetButton").addEventListener("click", resetPrototype);
$("#backButton").addEventListener("click", () => {
  if (state.screen === "screenQuiz" && state.questionIndex > 0) {
    state.questionIndex -= 1;
    renderQuestion();
    return;
  }
  const order = [
    "screenWelcome",
    "screenRoom",
    "screenQuiz",
    "screenBDSMIntro",
    "screenSafety",
    "screenReport",
  ];
  const index = order.indexOf(state.screen);
  showScreen(order[Math.max(0, index - 1)] || "screenWelcome");
});

$$(".person-switch button").forEach((button) => {
  button.addEventListener("click", () => {
    state.person = button.dataset.person;
    $$(".person-switch button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

$$(".tabs button").forEach((button) => {
  button.addEventListener("click", () => {
    state.reportTab = button.dataset.tab;
    $$(".tabs button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderReportList();
  });
});

showScreen("screenWelcome");
