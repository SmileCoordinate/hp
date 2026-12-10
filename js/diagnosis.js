// ページ読み込み時に最初の質問を表示
document.addEventListener("DOMContentLoaded", () => {
   displayQuestion();
});

// 状態管理用変数
let currentQuestion = 1; // 現在の質問番号
let selectedAnswers = {}; // 選択された回答を格納するオブジェクト

const questions = {
   1: {
      text: "この診断で何を求めますか？",
      options: {
         1: "自分を知る（性格や特徴、強み）",
         2: "悩みを解消する",
         3: "人との関わり方の改善、解消",
         4: "子育て、教育のアドバイス",
         5: "恋愛、パートナーとの関係",
         6: "自分を変えたい、一歩踏み出したい",
         7: "仕事、職場のこと"
      },
      next: (answer) => [11, 21, 31, 41, 51, 61, 71][answer - 1] || null
   },
   //1: 自分を知る（性格や特徴、強み）
   11: {
      text: "自分を知りたい理由を教えてください。",
      options: {
         1: "自分らしくいたいから",
         2: "強みを知りたいから",
         3: "何となく"
      },
      next: (answer) => 12
   },
   12: {
      text: "あなたは自分の性格を理解していますか？",
      options: {
         1: "理解している",
         2: "少し理解できている気がする",
         3: "分からない"
      },
      next: (answer) => 13
   },
   13: {
      text: "あなたは自分の特徴を知っていますか？",
      options: {
         1: "知っている",
         2: "少し知っている気がする",
         3: "知らない"
      },
      next: (answer) => 14
   },
   14: {
      text: "「理想の自分」や「理想の生活」はありますか？",
      options: {
         1: "ある",
         2: "ない"
      },
      next: (answer) => 15
   },
   15: {
      text: "以前に自分診断をしたことがありますか？",
      options: {
         1: "ある",
         2: "ない",
         3: "あるけど、しっくりこなかった"
      },
      next: () => 91 // 意向の質問へ
   },//1: 自分を知る（性格や特徴、強み）end

   //2: 悩みを解消する
   21: {
      text: "いつまでに解消したいですか？",
      options: {
         1: "今すぐにでも解消したい",
         2: "近いうちに解消したい",
         3: "そのうち解消したい",
         4: "解消しなくてもいい",
      },
      next: (answer) => 22
   },
   22: {
      text: "その悩みは誰の悩みですか？",
      options: {
         1: "あなた（自分）の悩み",
         2: "友人・家族の悩み",
         3: "職場の上司、部下の悩み",
         4: "その他関わりのない人の悩み"
      },
      next: (answer) => 23
   },
   23: {
      text: "あなたは悩みやすい性格だと思いますか？",
      options: {
         1: "頻繁に悩み事が出てくる",
         2: "たまに悩むことがある",
         3: "ほとんど悩まない"
      },
      next: (answer) => 24
   },
   24: {
      text: "悩み事は、あなたに関わりのある事ですか？",
      options: {
         1: "関わりがある",
         2: "関わりがない",
         3: "時と場合による"
      },
      next: () => 91 // 意向の質問へ
   },//2: 悩みを解消する end

   //3: 人との関わり方の改善、解消
   30: {
      text: "どうして、人との関わり方を改善、解消したいと思いますか？",
      options: {
         1: "職場や家族とのコミュニケーションがうまくできないと感じているから",
         2: "友達が少なくて友達を作りたいと思うから",
         3: "恋人との関係が上手くいっていないから",
         4: "私生活で生きづらさを感じているから",
         5: "その他"
      },
      next: (answer) => 31
   },

   31: {
      text: "人と話すことは苦手だと感じる時はありますか？",
      options: {
         1: "話すことが好きで沢山話すことが多い",
         2: "話し上手だと思う",
         3: "そこそこ普通に話せる",
         4: "話すことが苦手だと思う",
         5: "話すことは苦手ではないが、共通の話題が見つからず、何を話したらよいか分からなくなり、話せないことがある",
         5: "分からない"
      },
      next: (answer) => 32
   },
   //質問32
   32: {
      text: "人の話を聞くことは苦手だと感じますか？",
      options: {
         1: "話を聞くことが好き",
         2: "聞き上手だと思う",
         3: "そこそこ話を聞いていられる",
         4: "聞くことが苦手だと思う",
         5: "話を聞くことは出来るが、興味や共感できないことだと苦痛に感じながら、聞き手になることが多い",
         6: "分からない"
      },
      next: (answer) => 33
   },
   //質問33
   33: {
      text: "あなたは、自分が思い込みや決めつけが多いと感じますか？",
      options: {
         1: "思い込みや決めつけることはしていないと思う",
         2: "物事に対して、思い込みや決めつけが多い",
         3: "思い込みは少ないと思う",
         4: "決めつけは少ないと思う"
      },
      next: (answer) => 34
   },
   34: {
      text: "あなたは自分の思うとおりに、物事が運ばない時に何が思い浮かびますか？",
      options: {
         1: "最悪",
         2: "しょうがない、そんな時もある",
         3: "ま、大丈夫でしょ",
         4: "どうしようかな？",
         5: "その他"
      },
      next: () => 91 // 意向の質問へ
   },//3: 人との関わり方の改善、解消 end

   //4: 子育て、教育のアドバイス
   41: {
      text: "どうして、子育てや教育のアドバイスが欲しいと思いますか？",
      options: {
         1: "自分の子どもにきちんとした教育をしたいから",
         2: "自分の子どもに対して接し方が分からないから",
         3: "家族や友人、親戚が子育てに苦戦していたから",
         4: "今のやり方で良いのか不安だから",
         5: "どうしたらいいのか分からないから",
         6: "その他"
      },
      next: (answer) => 42
   },
   //質問42
   42: {
      text: "あなたは否定語を使うことはありますか？",
      options: {
         1: "時々使う",
         2: "使わない",
         3: "分からない"
      },
      next: (answer) => 43
   },
   //質問43
   43: {
      text: "あなたは何を思って、注意しますか",
      options: {
         1: "周囲にいる他人の迷惑になるから",
         2: "あなたが〇〇と思ったから",
         3: "子どもが〇〇と思ったから",
         4: "その他"
      },
      next: (answer) => 44
   },
   44: {
      text: "あなたは自分の子どもにとって良い親だと思いますか？",
      options: {
         1: "そう思う",
         2: "そうなりたいと思う",
         3: "そうは思わない"
      },
      next: (answer) => 45
   },
   45: {
      text: "あなたの良い親の基準はどんな基準ですか？",
      options: {
         1: "所有する金と時間の量",
         2: "地位や名誉、経歴や学歴",
         3: "経験、人脈",
         4: "優しさや柔軟性",
         5: "その他"
      },
      next: () => 91 // 意向の質問へ
   },//4: 子育て、教育のアドバイス end

   //5: 恋愛、パートナーとの関係
   51: {
      text: "どうして、恋愛やパートナーとの関係を見直したいと思いますか？",
      options: {
         1: "相手と気持ちがすれ違っているから",
         2: "自分の気持ちが分からなくなっているから",
         3: "相手に合わせすぎて疲れているから",
         4: "恋愛がうまくいかず、自分に自信が持てないから",
         5: "その他"
      },
      next: (answer) => 52
   },
   52: {
      text: "相手の言動が気になって、頭から離れないことはありますか？",
      options: { 1: "よくある", 2: "たまにある", 3: "ほとんどない" },
      next: (answer) => 53
   },
   53: {
      text: "自分の本音を、相手に伝えられていますか？",
      options: { 1: "伝えられている", 2: "伝えたいけど伝えられない", 3: "伝えようと思わない" },
      next: (answer) => 54
   },
   54: {
      text: "「こうあるべき」という理想が、関係を苦しくしていると感じることはありますか？",
      options: { 1: "ある", 2: "ない", 3: "分からない" },
      next: (answer) => 55
   },
   55: {
      text: "関係の中で、一番変えたいのは何ですか？",
      options: { 1: "自分の捉え方", 2: "相手との話し合い方", 3: "自分らしくいること", 4: "分からない" },
      next: () => 91
   },

   //6: 自分を変えたい、一歩踏み出したい
   61: {
      text: "どうして、自分を変えたいと思いますか？",
      options: {
         1: "今の自分に自信が持てないから",
         2: "やりたいことがあるのに動けないから",
         3: "同じことで繰り返し悩むから",
         4: "人生をより良くしたいから",
         5: "その他"
      },
      next: (answer) => 62
   },
   62: {
      text: "考えすぎて、行動が止まってしまうことはありますか？",
      options: { 1: "よくある", 2: "たまにある", 3: "ほとんどない" },
      next: (answer) => 63
   },
   63: {
      text: "変わることに対して、不安を感じますか？",
      options: { 1: "強く感じる", 2: "少し感じる", 3: "感じない" },
      next: (answer) => 64
   },
   64: {
      text: "あなたが本当に望んでいるものは、言葉にできますか？",
      options: { 1: "できる", 2: "ぼんやりしている", 3: "分からない" },
      next: (answer) => 65
   },
   65: {
      text: "まず一歩として、何から始めたいですか？",
      options: { 1: "自分の思考のクセを知る", 2: "小さな行動を決める", 3: "誰かに話を聴いてもらう", 4: "分からない" },
      next: () => 91
   },

   //7: 仕事、職場のこと
   71: {
      text: "どうして、仕事や職場のことで悩んでいますか？",
      options: {
         1: "職場の人間関係がうまくいかないから",
         2: "仕事にやりがいを感じられないから",
         3: "自分に合っているのか分からないから",
         4: "疲れが取れず、気持ちが重いから",
         5: "その他"
      },
      next: (answer) => 72
   },
   72: {
      text: "職場で、自分の意見を言えていますか？",
      options: { 1: "言えている", 2: "言いたいけど言えない", 3: "言おうと思わない" },
      next: (answer) => 73
   },
   73: {
      text: "仕事のことを考えると、気持ちはどうなりますか？",
      options: { 1: "前向きになる", 2: "特に何も感じない", 3: "重くなる" },
      next: (answer) => 74
   },
   74: {
      text: "あなたにとって、働くことは何のためですか？",
      options: { 1: "生活のため", 2: "自分の成長のため", 3: "誰かの役に立つため", 4: "分からない" },
      next: (answer) => 75
   },
   75: {
      text: "職場で一番変えたいのは何ですか？",
      options: { 1: "自分の捉え方", 2: "人との関わり方", 3: "働き方そのもの", 4: "分からない" },
      next: () => 91
   },

   //自分で確認するための質問
   91: {
      text: "今の自分の心の状態は、どれに近いですか？",
      options: { 1: "落ち着いている", 2: "少し疲れている", 3: "かなり疲れている", 4: "分からない" },
      next: (answer) => 92
   },
   92: {
      text: "自分の本音に気づけていますか？",
      options: { 1: "気づけている", 2: "あまり気づけていない", 3: "分からない" },
      next: (answer) => 93
   },
   93: {
      text: "自分の思考のクセ（捉え方の傾向）に気づいていますか？",
      options: { 1: "気づいている", 2: "気づいていない", 3: "分からない" },
      next: (answer) => 95
   },

   //意向の質問（受け取る側が知りたいこと）
   95: {
      text: "あなたは、どうなりたいですか？",
      options: {
         1: "自分らしく生きたい",
         2: "心を軽くしたい",
         3: "人間関係を良くしたい",
         4: "自信を持ちたい",
         5: "まだ分からない"
      },
      next: (answer) => 96
   },
   96: {
      text: "変わりたいと思いますか？",
      options: { 1: "強く思う", 2: "少し思う", 3: "まだ分からない" },
      next: (answer) => 97
   },
   97: {
      text: "相談してみたいと思いますか？",
      options: { 1: "相談してみたい", 2: "まずは話だけ聞いてみたい", 3: "今は考えていない" },
      next: (answer) => 98
   },

   98: {
      text: "最後にこの診断をどこで知りましたか？",
      options: {
         1: "紹介",
         2: "口コミ",
         3: "検索",
         4: "その他"
      },
      next: () => 99 // 診断結果へ
   },
   // 最後の質問（結果表示、ID: 99）
   99: {
      text: "診断結果: 今伝えられる簡単な結果",
      options: {} // 結果画面には選択肢がない
   }
};

// ページ読み込み時に最初の質問を表示
window.onload = displayQuestion;

// 質問を表示する関数
function displayQuestion() {
   const questionContainer = document.getElementById("question-container");
   const resultContainer = document.getElementById("result-container");

   questionContainer.style.display = "block";
   resultContainer.style.display = "none";

   const question = questions[currentQuestion];
   if (!question) {
      console.error("質問が存在しません");
      return;
   }

   // 進み具合の表示を更新
   const progressLabel = questionContainer.querySelector(".diag-progress-label");
   const progressFill = questionContainer.querySelector(".diag-progress-fill");
   if (progressLabel && progressFill) {
      const routeTotal = (start) => {
         let n = 0, cur = start, guard = 0;
         while (questions[cur] && guard < 30) {
            n++;
            const nx = questions[cur].next(1);
            if (nx === 99 || !questions[nx]) break;
            cur = nx; guard++;
         }
         return n;
      };
      const routeStarts = [11, 21, 31, 41, 51, 61, 71];
      const start = selectedAnswers[1] ? routeStarts[selectedAnswers[1] - 1] : 11;
      const total = 1 + routeTotal(start);
      const step = Object.keys(selectedAnswers).length + 1;
      progressLabel.textContent = `質問 ${step} / ${total}`;
      progressFill.style.width = `${Math.round((step / total) * 100)}%`;
   }

   const questionText = questionContainer.querySelector(".question");
   const optionsContainer = questionContainer.querySelector(".options");

   questionText.textContent = question.text;
   optionsContainer.innerHTML = "";

   Object.entries(question.options).forEach(([key, value]) => {
      const li = document.createElement("li");
      const button = document.createElement("button");
      button.textContent = value;
      button.onclick = () => handleAnswer(parseInt(key, 10));
      li.appendChild(button);
      optionsContainer.appendChild(li);
   });
}

// 回答を処理する関数
function handleAnswer(answer) {
   selectedAnswers[currentQuestion] = answer;

   const nextQuestion = questions[currentQuestion]?.next(answer);

   if (nextQuestion === 99) {
      showContactForm();
   } else if (questions[nextQuestion]) {
      currentQuestion = nextQuestion;
      displayQuestion();
   } else {
      displayResult();
   }
}

// 追加情報入力フォームの表示
function showContactForm() {
   const contactInfo = document.getElementById("contact-info");
   contactInfo.style.display = "block";
   displayResult();
}

// 結果を表示する関数
function displayResult() {
   const questionContainer = document.getElementById("question-container");
   const resultContainer = document.getElementById("result-container");
   const resultText = document.getElementById("result-text");
   //   const adviceContent = document.getElementById("advice-content");

   questionContainer.style.display = "none";
   resultContainer.style.display = "block";

   // 選択された回答をフォーマット
   const formattedAnswers = Object.entries(selectedAnswers)
      .map(([index, answer]) => {
         const question = questions[index];
         const answerText = question.options[answer];
         return `質問：${question.text}<br>選んだ答え：${answerText}`;
      })
      .join("<br><br>");

   // 回答結果を表示
   resultText.innerHTML = `あなたの回答<br>${formattedAnswers}`;

   // アドバイスを生成して表示
   const advice = generateAdvice();


   document.getElementById("reload-button").onclick = () => location.reload();
}


// アドバイスを生成する関数（自分を知るための結果）
function generateAdvice() {
   const a = selectedAnswers;
   const routes = {
      1: {
         title: "「自分を知る」ことがテーマの結果です",
         body: "「自分を知りたい」という気持ちは、変わり始める最初の一歩です。自分の性格や特徴を知っていくと、普段の思考のクセや思い込みにも気づきやすくなります。",
         points: [
            [() => a[14] === 1, "理想の姿が描けているのは、あなたの強みです。今の自分との間を、少しずつ埋めていきましょう。"],
            [() => a[14] === 2, "理想は無理に探すものではなく、本音に気づく中で見えてくるものです。"],
            [() => a[12] === 3, "「自分の性格が分からない」は、これから知っていける余地が大きいということです。"],
            [() => a[11] === 1, "「自分らしくいたい」という想いは、変化の原動力になります。"]
         ],
         step: "今日、自分の好きなこと・得意なことを3つ書き出してみてください。"
      },
      2: {
         title: "「悩みを解消する」ことがテーマの結果です",
         body: "悩みの多くは、出来事そのものではなく、捉え方（思考の枠）から生まれます。悩みが「誰の悩みか」「自分に関わりのある事か」を分けて見るだけでも、心は少し軽くなります。",
         points: [
            [() => a[22] >= 2, "他人の悩みを背負っていると、心は疲れてしまいます。自分の悩みと分けることが、最初の一歩です。"],
            [() => a[23] === 1, "悩みやすいのは、真剣に考えられる証拠でもあります。考え方のクセを知ると、悩みとの付き合い方が変わります。"],
            [() => a[21] === 1, "今すぐ解消したいほど辛い時は、一人で抱えず、話を聴いてもらうことから始めてみてください。"]
         ],
         step: "悩みを「自分の悩み」と「他人の悩み」に分けて書き出してみてください。"
      },
      3: {
         title: "「人との関わり方」がテーマの結果です",
         body: "人との関わり方は、相手を変えるのではなく、自分の捉え方をゆるめることで変わっていきます。思い込みや決めつけに気づくことが、その入り口です。",
         points: [
            [() => a[34] === 2, "思い込みに気づけている時点で、もう変化は始まっています。"],
            [() => a[35] === 1, "うまくいかない時に「最悪」と感じるのは、捉え方が固まっているサインかもしれません。別の見方が見つかると、気持ちも変わります。"],
            [() => a[32] === 4 || a[33] === 4, "話すこと・聞くことの苦手さは、性格ではなく捉え方のクセであることが多いものです。"]
         ],
         step: "次に誰かと話すとき、相手の言葉を最後まで聴くことを意識してみてください。"
      },
      4: {
         title: "「子育て・教育」がテーマの結果です",
         body: "子育てに一つの正解はありません。「良い親」の基準は、外の物差しではなく、あなたの中にあります。自分の捉え方が変わると、子どもへの接し方も自然に変わっていきます。",
         points: [
            [() => a[42] === 1, "言葉の選び方を少し変えるだけで、子どもの受け取り方は変わります。気づけたことが第一歩です。"],
            [() => a[45] === 4, "優しさや柔軟性を大切にできているのは、すでにお子さんに向き合えている証拠です。"],
            [() => a[44] === 3, "「良い親ではない」と感じるのは、それだけ真剣に向き合っている証拠です。"]
         ],
         step: "今日、否定語を一つ、肯定的な言葉に言い換えて使ってみてください。"
      },
      5: {
         title: "「恋愛・パートナーとの関係」がテーマの結果です",
         body: "恋愛やパートナーとの関係は、相手を変えるのではなく、自分の捉え方と本音に気づくことで変わっていきます。自分らしくいることが、関係を楽にする第一歩です。",
         points: [
            [() => a[53] === 2, "本音を伝えられないのは、相手を大切に思っているからでもあります。まずは自分の気持ちを言葉にすることから始めてみましょう。"],
            [() => a[52] === 1, "相手の言動が頭から離れない時は、自分の捉え方が固まっていないか、少し離れて見てみることも大切です。"],
            [() => a[54] === 1, "「こうあるべき」という理想が、関係を苦しくしているのかもしれません。理想をゆるめると、相手の見え方も変わります。"]
         ],
         step: "自分の本音を、一つだけ言葉にして書き出してみてください。"
      },
      6: {
         title: "「一歩踏み出したい」ことがテーマの結果です",
         body: "「変わりたい」と思った時点で、すでに変化は始まっています。必要なのは、自分の本当に望んでいるものに気づくことと、その想いに向かって少しずつ動いてみることです。",
         points: [
            [() => a[62] === 1, "考えすぎて止まってしまうのは、真剣に向き合っている証拠です。小さな一歩に分けると、動きやすくなります。"],
            [() => a[63] === 1, "変わることへの不安は、自然なことです。不安があるからこそ、自分のペースで進むことが大切です。"],
            [() => a[64] === 1, "望んでいるものを言葉にできているのは、大きな強みです。"]
         ],
         step: "本当に望んでいることを、一文で書き出してみてください。"
      },
      7: {
         title: "「仕事・職場のこと」がテーマの結果です",
         body: "仕事の悩みも、捉え方（思考の枠）をゆるめることで見え方が変わります。自分が何を大切にして働きたいかに気づくことが、居心地の良い働き方への入り口です。",
         points: [
            [() => a[72] === 2, "意見を言えないのは、周りへの配慮でもあります。自分の本音を知ることから始めてみましょう。"],
            [() => a[73] === 3, "仕事を考えると気持ちが重くなる時は、捉え方や環境との相性を見直すサインかもしれません。"],
            [() => a[74] === 4, "何のために働くか分からなくなった時は、自分の大切にしたいことを見つめ直す機会です。"]
         ],
         step: "自分が大切にしたい働き方を、一つ書き出してみてください。"
      }
   };

   const d = routes[a[1]] || routes[1];
   let advice = "<h2>最終診断結果</h2>";
   advice += `<span>${d.title}</span><br>${d.body}`;
   const pts = d.points.filter(([fn]) => fn()).map(([, t]) => t);
   if (pts.length) {
      advice += "<br><br><span>気づきのポイント</span><br>" + pts.join("<br>");
   }
   advice += `<br><br><span>小さな一歩</span><br>${d.step}`;
   if (a[91] === 2 || a[91] === 3) {
      advice += "<br><br>今は少し疲れている状態かもしれません。まずは自分を整えることから、大切にしてください。";
   }
   if (a[92] === 2) {
      advice += "<br><br>本音に気づくことは、自分らしく生きるための入り口です。";
   }
   if (a[95] && questions[95].options[a[95]]) {
      advice += `<br><br>「${questions[95].options[a[95]]}」という想いを、大切にしてください。`;
   }
   advice += "<br><br>相談・申し込みを希望する方は、下のフォームから送信してください。ここで答えた内容はそのまま伝わるので、改めて説明し直す必要はありません。";

   const adviceContent = document.getElementById("advice-content");
   adviceContent.innerHTML = advice;

   return advice;
}

document.addEventListener("DOMContentLoaded", () => {
   const submitButton = document.getElementById("submit-button");
   const reloadButton = document.getElementById("reload-button");

   // 送信中かどうかを判定するフラグ
   let isSubmitting = false;

   // 送信ボタンのクリックイベント
   if (submitButton) {
      // ボタンの type を "button" に変更 (HTMLで対応していない場合の保険)
      submitButton.setAttribute("type", "button");

      // リスナーの重複を防止
      if (!submitButton.hasAttribute("data-listener")) {
         submitButton.setAttribute("data-listener", "true");

         submitButton.addEventListener("click", async () => {
            if (isSubmitting) {
               console.log("送信処理中のため、新たな送信はキャンセルされました。");
               return;
            }
            isSubmitting = true; // フラグを立てる
            submitButton.disabled = true; // ボタンを一時的に無効化

            try {
               await sendToServer();
            } catch (error) {
               console.error("送信中にエラーが発生しました:", error);
            }

            isSubmitting = false; // フラグを解除
            submitButton.disabled = false; // ボタンを再び有効化
         });
      }
   } else {
      console.error("エラー: 'submit-button' が見つかりませんでした。");
   }

   // リロードボタンのクリックイベント
   if (reloadButton) {
      reloadButton.addEventListener("click", () => {
         location.reload();
      });
   }
});


// サーバーにデータを送信する関数
async function sendToServer() {
   const name = document.getElementById("name")?.value.trim() || "";
   const address = document.getElementById("address")?.value.trim() || "";
   const consultation = document.getElementById("consultation")?.value.trim() || "なし"; // 相談内容
   const agreeCheckbox = document.querySelector('input[name="agree"]');
   const freeConsultationCheckbox = document.querySelector('input[name="freeConsultation"]'); // 無料相談

   // アドバイス内容（HTMLタグを含めずテキストのみ）
   const advice = document.getElementById("advice-content")?.textContent.trim() || "なし";

   console.log("入力値", { name, address, consultation, freeConsultation: freeConsultationCheckbox?.checked, advice });

   let errorMsg = "";
   if (!name) errorMsg += "氏名が未入力です。\n";
   if (!address) errorMsg += "メールアドレスが未入力です。\n";
   if (!agreeCheckbox || !agreeCheckbox.checked) errorMsg += "プライバシーポリシーに同意してください。\n";

   if (errorMsg) {
      console.log("エラー:", errorMsg);
      alert("入力エラー\n" + errorMsg);
      return;
   }

   // 選択されたチェックボックスの値を取得
   const selectedAnswersElements = document.querySelectorAll('input[name="advice"]:checked');
   const selectedAnswers = Array.from(selectedAnswersElements).map(el => el.value).join(",") || "なし";

   try {
      // 修正: 相談内容と無料相談希望を追加
      const formData = new URLSearchParams();
      formData.append("name", name);
      formData.append("website", document.getElementById("website")?.value || "");
      formData.append("ageGroup", document.getElementById("ageGroup")?.value || "");
      formData.append("gender", document.getElementById("gender")?.value || "");
      formData.append("region", document.getElementById("region")?.value || "");
      formData.append("format", document.getElementById("format")?.value || "");
      formData.append("address", address);
      formData.append("consultation", consultation); // 相談内容を送信
      formData.append("freeConsultation", freeConsultationCheckbox?.checked ? "希望する" : "希望しない"); // チェック有無を送信
      const answersText = Object.entries(selectedAnswers)
         .filter(([index]) => questions[index])
         .map(([index, answer]) => `質問：${questions[index].text}\n選んだ答え：${questions[index].options[answer]}`)
         .join("\n\n");
      formData.append("advice", advice + "\n\n【あなたの回答】\n" + answersText);

      const response = await fetch("https://script.google.com/macros/s/AKfycbznCZySzbSA1F0AmanZsm-jl-3TW9TMYOmgUkuJcwyTQqWCyk-ui_KnSIthvBsfhvHv/exec", {
         method: "POST",
         headers: { "Content-Type": "application/x-www-form-urlencoded" },
         body: formData.toString(),
      });

      const responseText = await response.text();
      console.log("サーバーからのレスポンス:", responseText);

      const jsonResponse = JSON.parse(responseText);
      if (jsonResponse.success) {
         showSuccessModal(); // 送信成功時にモーダルを表示
      } else {
         alert("サーバーエラー:\n" + jsonResponse.message);
      }
   } catch (error) {
      console.error("ネットワークエラー:", error);
      alert("ネットワークエラー:\n" + error.message);
   }
}


// 送信成功時にモーダルを表示する関数
function showSuccessModal() {
   const modal = document.getElementById("successModal");
   const modalMessage = document.getElementById("modalMessage");
   modalMessage.textContent = "送信完了しました！";
   modal.style.display = "block";

   // モーダルを閉じる処理
   document.getElementById("closeModal").addEventListener("click", function () {
      modal.style.display = "none";
   });
}


//送信完了後＝モーダルとメッセージ「送信完了しました」