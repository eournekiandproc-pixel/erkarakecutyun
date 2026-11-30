
document.addEventListener("DOMContentLoaded", () => {

  // Տարին footer-ում
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  // Բջջային ցանկ
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("active");
    menuToggle.textContent = mainNav.classList.contains("active") ? "✕" : "☰";
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("active");
      menuToggle.textContent = "☰";
    });
  });

  // Բաժինների բացում և փակում
  document.querySelectorAll(".expand-btn").forEach(button => {
    button.addEventListener("click", () => {
      const card = button.closest(".evidence-card");
      const isOpen = card.classList.toggle("open");

      button.childNodes[0].textContent = isOpen
        ? "Փակել բացատրությունը "
        : "Կարդալ գիտական բացատրությունը ";
    });
  });

  // Հայաստանի կյանքի սպասվող տևողության պաշտոնական տվյալներ
  // Աղբյուր՝ ՀՀ վիճակագրական կոմիտե
  const lifeData = [
    { year: "2019", value: 76.5 },
    { year: "2020", value: 73.5 },
    { year: "2021", value: 72.4 },
    { year: "2022", value: 75.1 },
    { year: "2023", value: 77.7 },
    { year: "2024", value: 78.6 }
  ];

  const chart = document.getElementById("lifeChart");

  // Գրաֆիկի սյուների համեմատական բարձրությունը
  const minValue = 65;
  const maxValue = 85;

  lifeData.forEach(item => {
    const column = document.createElement("div");
    column.className = "chart-column";

    const value = document.createElement("span");
    value.className = "chart-value";
    value.textContent = item.value.toFixed(1);

    const bar = document.createElement("div");
    bar.className = "chart-bar";
    bar.style.height = `${((item.value - minValue) / (maxValue - minValue)) * 100}%`;
    bar.title = `${item.year} թվական՝ ${item.value} տարի`;

    const year = document.createElement("span");
    year.className = "chart-year";
    year.textContent = item.year;

    column.append(value, bar, year);
    chart.appendChild(column);
  });

  // Ֆիզիկական ակտիվության հաշվիչ
  const activityInput = document.getElementById("activityMinutes");
  const activityButton = document.getElementById("calculateActivity");
  const activityResult = document.getElementById("activityResult");

  activityButton.addEventListener("click", () => {
    const minutes = Number(activityInput.value);

    if (activityInput.value.trim() === "" || !Number.isFinite(minutes) ||
        minutes < 0 || minutes > 2000) {
      activityResult.innerHTML =
        "<strong>Ստուգիր մուտքագրածդ թիվը։</strong> Մուտքագրիր 0-ից 2000 միջակայքում գտնվող րոպեների քանակ։";
      return;
    }

    let message = "";

    if (minutes < 150) {
      const difference = 150 - minutes;
      message = `
        <strong>Քո ցուցանիշը՝ ${minutes} րոպե։</strong>
        ԱՀԿ-ի չափավոր ակտիվության նվազագույն ուղենիշից պակաս է ${difference} րոպեով։
        Կարելի է աստիճանաբար ավելացնել շարժումը՝ հաշվի առնելով սեփական հնարավորությունները։
      `;
    } else if (minutes <= 300) {
      message = `
        <strong>Քո ցուցանիշը՝ ${minutes} րոպե։</strong>
        Դու գտնվում ես ԱՀԿ-ի առաջարկած 150–300 րոպե շաբաթական միջակայքում։
      `;
    } else {
      message = `
        <strong>Քո ցուցանիշը՝ ${minutes} րոպե։</strong>
        Այն գերազանցում է 300 րոպեն։ Ավելի մեծ ակտիվությունը կարող է լրացուցիչ օգուտներ ունենալ,
        եթե այն համապատասխանում է քո առողջական վիճակին և հնարավորություններին։
      `;
    }

    activityResult.innerHTML = message;
  });

  // Փաստ, թե առասպել․ գիտելիքների թեստ
  const quizQuestions = [
    {
      question: "Բոլոր սննդային հավելումները երկարացնում են կյանքը։",
      answers: ["Փաստ է", "Առասպել է"],
      correct: 1,
      explanation: "Ճիշտ պատասխանն է՝ առասպել։ Սննդային հավելումները բոլոր մարդկանց համար անհրաժեշտ չեն։ Դրանց ընդունումը պետք է հիմնված լինի իրական կարիքի և մասնագիտական խորհրդատվության վրա։"
    },
    {
      question: "Կանոնավոր ֆիզիկական ակտիվությունը նպաստում է առողջությանը։",
      answers: ["Փաստ է", "Առասպել է"],
      correct: 0,
      explanation: "Ճիշտ պատասխանն է՝ փաստ։ ԱՀԿ-ի տվյալներով՝ ֆիզիկական ակտիվությունը նպաստում է սրտանոթային և ընդհանուր առողջությանը։"
    },
    {
      question: "Կյանքի տևողությունը որոշվում է միայն ժառանգականությամբ։",
      answers: ["Փաստ է", "Առասպել է"],
      correct: 1,
      explanation: "Ճիշտ պատասխանն է՝ առասպել։ Գենետիկայից բացի կարևոր են նաև կենսակերպը, միջավայրը, սոցիալական պայմանները և առողջապահական ծառայությունները։"
    },
    {
      question: "Քնի պակասը կարող է բացասաբար ազդել առողջության վրա։",
      answers: ["Փաստ է", "Առասպել է"],
      correct: 0,
      explanation: "Ճիշտ պատասխանն է՝ փաստ։ Բավարար քունը կարևոր է ուղեղի, նյութափոխանակության և ընդհանուր առողջության համար։"
    },
    {
      question: "Միայն մեկ մթերք կարող է երաշխավորել երկար կյանք։",
      answers: ["Փաստ է", "Առասպել է"],
      correct: 1,
      explanation: "Ճիշտ պատասխանն է՝ առասպել։ Առողջությունը կախված է բազմաթիվ գործոններից և ընդհանուր կենսակերպից, ոչ թե մեկ հրաշագործ մթերքից։"
    }
  ];

  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;

  const quizQuestion = document.getElementById("quizQuestion");
  const quizOptions = document.getElementById("quizOptions");
  const quizFeedback = document.getElementById("quizFeedback");
  const quizProgress = document.getElementById("quizProgress");
  const quizProgressBar = document.getElementById("quizProgressBar");
  const nextQuestion = document.getElementById("nextQuestion");

  function renderQuestion() {
    const question = quizQuestions[quizIndex];

    quizAnswered = false;
    quizQuestion.textContent = question.question;
    quizProgress.textContent = `Հարց ${quizIndex + 1} / ${quizQuestions.length}`;
    quizProgressBar.style.width =
      `${((quizIndex + 1) / quizQuestions.length) * 100}%`;

    quizFeedback.textContent = "";
    nextQuestion.hidden = true;
    nextQuestion.textContent = "Հաջորդ հարցը →";

    quizOptions.innerHTML = "";

    question.answers.forEach((answer, index) => {
      const button = document.createElement("button");
      button.className = "quiz-option";
      button.textContent = answer;

      button.addEventListener("click", () => {
        checkAnswer(index, button);
      });

      quizOptions.appendChild(button);
    });
  }

  function checkAnswer(selectedIndex, selectedButton) {
    if (quizAnswered) return;

    quizAnswered = true;

    const question = quizQuestions[quizIndex];
    const allButtons = quizOptions.querySelectorAll("button");

    allButtons.forEach((button, index) => {
      button.disabled = true;

      if (index === question.correct) {
        button.classList.add("correct");
      }
    });

    if (selectedIndex === question.correct) {
      quizScore++;
      quizFeedback.textContent = "Ճիշտ պատասխան։ " + question.explanation;
    } else {
      selectedButton.classList.add("wrong");
      quizFeedback.textContent = "Այս պատասխանը ճիշտ չէ։ " + question.explanation;
    }

    nextQuestion.hidden = false;

    if (quizIndex === quizQuestions.length - 1) {
      nextQuestion.textContent = "Տեսնել արդյունքը";
    }
  }

  nextQuestion.addEventListener("click", () => {
    if (quizIndex < quizQuestions.length - 1) {
      quizIndex++;
      renderQuestion();
    } else {
      quizQuestion.textContent = `Թեստն ավարտված է։ Քո արդյունքը՝ ${quizScore} / ${quizQuestions.length}`;
      quizOptions.innerHTML = "";
      quizFeedback.textContent =
        quizScore === quizQuestions.length
          ? "Գերազանց արդյունք։ Դու ճիշտ ես պատասխանել բոլոր հարցերին։"
          : "Շնորհակալություն մասնակցության համար։ Վերանայիր բացատրությունները և փորձիր կրկին։";

      quizProgress.textContent = "Թեստն ավարտված է";
      quizProgressBar.style.width = "100%";
      nextQuestion.textContent = "Կրկնել թեստը";
      nextQuestion.onclick = () => {
        quizIndex = 0;
        quizScore = 0;
        nextQuestion.onclick = null;
        renderQuestion();
      };
    }
  });

  renderQuestion();

  // Հարցման արդյունքների ներկայացում
  const surveyBars = document.getElementById("surveyBars");
  const surveyConclusion = document.getElementById("surveyConclusion");
  const surveyTitle = document.getElementById("surveyTitle");
  const surveyTag = document.getElementById("surveyTag");

  function renderSurvey(total, active, sleep, food, isSample = false) {
    const entries = [
      { label: "Կանոնավոր շարժվողներ", count: active },
      { label: "Բավարար քուն ունեցողների թիվը", count: sleep },
      { label: "Ամեն օր միրգ և բանջարեղեն օգտագործողներ", count: food }
    ];

    surveyBars.innerHTML = "";

    entries.forEach(item => {
      const percentage = total > 0 ? (item.count / total) * 100 : 0;

      const wrapper = document.createElement("div");

      const labelRow = document.createElement("div");
      labelRow.className = "survey-bar-label";

      const label = document.createElement("span");
      label.textContent = item.label;

      const result = document.createElement("strong");
      result.textContent = `${item.count} մարդ · ${percentage.toFixed(1)}%`;

      labelRow.append(label, result);

      const track = document.createElement("div");
      track.className = "survey-bar-track";

      const fill = document.createElement("div");
      fill.className = "survey-bar-fill";
      fill.style.width = `${percentage}%`;

      track.appendChild(fill);
      wrapper.append(labelRow, track);
      surveyBars.appendChild(wrapper);
    });

    surveyTitle.textContent = isSample
      ? "Օրինակային արդյունքներ"
      : "Մեր հարցման իրական արդյունքները";

    surveyTag.textContent = isSample
      ? "ՕՐԻՆԱԿԱՅԻՆ ՏՎՅԱԼՆԵՐ"
      : "ՄՈՒՏՔԱԳՐՎԱԾ ՀԱՐՑՄԱՆ ՏՎՅԱԼՆԵՐ";

    if (isSample) {
      surveyConclusion.textContent =
        "Սա միայն ցուցադրման օրինակ է։ Այն իրական հարցման արդյունք չէ։ Իրական հետազոտության համար մուտքագրեք ձեր հավաքագրած տվյալները։";
    } else {
      const activePercent = (active / total * 100).toFixed(1);
      const sleepPercent = (sleep / total * 100).toFixed(1);
      const foodPercent = (food / total * 100).toFixed(1);

      surveyConclusion.textContent =
        `Հարցմանը մասնակցել է ${total} մարդ։ Մասնակիցների ${activePercent}%-ը նշել է կանոնավոր շարժվելու, ` +
        `${sleepPercent}%-ը՝ բավարար քնելու, իսկ ${foodPercent}%-ը՝ ամեն օր միրգ և բանջարեղեն օգտագործելու մասին։ ` +
        "Այս արդյունքները նկարագրում են միայն հարցված խմբին և չեն կարող ինքնաբերաբար տարածվել ամբողջ բնակչության վրա։";
    }
  }

  // Նախնական տվյալները հստակ նշվում են որպես օրինակային
  const sampleData = {
    total: 30,
    active: 18,
    sleep: 20,
    food: 22
  };

  const storageKey = "longevityResearchSurvey";

  function loadSurvey() {
    try {
      const saved = localStorage.getItem(storageKey);

      if (saved) {
        const data = JSON.parse(saved);

        if (
          Number.isInteger(data.total) &&
          Number.isInteger(data.active) &&
          Number.isInteger(data.sleep) &&
          Number.isInteger(data.food) &&
          data.total > 0 &&
          data.active >= 0 && data.active <= data.total &&
          data.sleep >= 0 && data.sleep <= data.total &&
          data.food >= 0 && data.food <= data.total
        ) {
          renderSurvey(data.total, data.active, data.sleep, data.food, false);
          return;
        }
      }
    } catch (error) {
      console.warn("Հարցման տվյալները չհաջողվեց կարդալ։", error);
    }

    renderSurvey(
      sampleData.total,
      sampleData.active,
      sampleData.sleep,
      sampleData.food,
      true
    );
  }

  document.getElementById("showSurveyResults").addEventListener("click", () => {
    const total = Number(document.getElementById("totalRespondents").value);
    const active = Number(document.getElementById("activeRespondents").value);
    const sleep = Number(document.getElementById("sleepRespondents").value);
    const food = Number(document.getElementById("foodRespondents").value);

    const fields = [
      document.getElementById("totalRespondents"),
      document.getElementById("activeRespondents"),
      document.getElementById("sleepRespondents"),
      document.getElementById("foodRespondents")
    ];

    if (
      fields.some(field => field.value.trim() === "") ||
      !Number.isInteger(total) ||
      !Number.isInteger(active) ||
      !Number.isInteger(sleep) ||
      !Number.isInteger(food) ||
      total < 1 ||
      active < 0 || active > total ||
      sleep < 0 || sleep > total ||
      food < 0 || food > total
    ) {
      alert("Ստուգեք բոլոր դաշտերը։ Հարցվածների թիվը պետք է լինի դրական, իսկ յուրաքանչյուր պատասխանի քանակը՝ 0-ից մինչև հարցվածների ընդհանուր թիվը։");
      return;
    }

    const data = { total, active, sleep, food };

    try {
      localStorage.setItem(storageKey, JSON.stringify(data));
    } catch (error) {
      alert("Տվյալները հնարավոր չեղավ պահպանել այս դիտարկիչում։");
    }

    renderSurvey(total, active, sleep, food, false);
  });

  document.getElementById("resetSurvey").addEventListener("click", () => {
    try {
      localStorage.removeItem(storageKey);
    } catch (error) {
      console.warn("Տվյալները հնարավոր չեղավ մաքրել։", error);
    }

    fieldsReset();
    loadSurvey();
  });

  function fieldsReset() {
    document.getElementById("totalRespondents").value = "";
    document.getElementById("activeRespondents").value = "";
    document.getElementById("sleepRespondents").value = "";
    document.getElementById("foodRespondents").value = "";
  }

  loadSurvey();

  // Վերադառնալ վերև
  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

});
