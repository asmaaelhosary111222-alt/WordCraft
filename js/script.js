// Your JavaScript goes here. Start with Task 1.1.
const words = [
   {
    term: "Iteration",
    definition: "The process of repeating an action or set of steps to achieve or improve a result.",
    example: "Each iteration of the development process made the application better.",
    category: "Noun",
    learned: false,
  },
  {
    term: "Efficiently",
    definition: "In a way that achieves a result without wasting time, energy, or resources.",
    example: "She organized her JavaScript code efficiently.",
    category: "Adverb",
    learned: false,
  },
  {
    term: "Consistent",
    definition: "Always behaving or performing in the same reliable way.",
    example: "Consistent practice helped him improve his programming skills.",
    category: "Adjective",
    learned: false,
  },
  {
    term: "Accumulate",
    definition: "To gradually collect or gather something over time.",
    example: "The application accumulates points whenever the user answers correctly.",
    category: "Verb",
    learned: false,
  },
  {
    term: "Retrieve",
    definition: "To get or bring back information that was previously stored.",
    example: "JavaScript retrieves the user's best score from localStorage.",
    category: "Verb",
    learned: false,
  },
  {
    term: "Validate",
    definition: "To check whether something is correct, acceptable, or meets specific requirements.",
    example: "We validate the form before adding a new vocabulary word.",
    category: "Verb",
    learned: false,
  },
  {
    term: "Temporary",
    definition: "Lasting for only a limited period of time.",
    example: "The success message is temporary and disappears after five seconds.",
    category: "Adjective",
    learned: false,
  },
  {
    term: "Persistent",
    definition: "Continuing to exist or remain over time despite changes or difficulties.",
    example: "LocalStorage provides persistent storage for the user's best score.",
    category: "Adjective",
    learned: false,
  },
  {
    term: "Manipulate",
    definition: "To control, handle, or change something skillfully.",
    example: "JavaScript allows developers to manipulate HTML elements through the DOM.",
    category: "Verb",
    learned: false,
  },
  {
    term: "Implement",
    definition: "To put a plan, idea, or solution into action.",
    example: "We implemented a search feature to help users find vocabulary words.",
    category: "Verb",
    learned: false,
  },
];
const wordList = document.querySelector("#wordList");
const wordForm = document.querySelector("#wordForm");
const termInput = document.querySelector("#termInput");
const formMessage = document.querySelector("#formMessage");

const definitionInput = document.querySelector("#definitionInput");
const exampleInput = document.querySelector("#exampleInput");
const categoryInput = document.querySelector("#categoryInput");
const removeLastBtn = document.querySelector("#removeLastBtn");
const searchInput = document.querySelector("#searchInput");
const detailsEmpty = document.querySelector("#detailsEmpty");
const detailsContent = document.querySelector("#detailsContent");
const detailTerm = document.querySelector("#detailTerm");
const detailCategory = document.querySelector("#detailCategory");
const detailDefinition = document.querySelector("#detailDefinition");
const detailExample = document.querySelector("#detailExample");
const detailCounts = document.querySelector("#detailCounts");
const questionCountInput = document.querySelector("#questionCount");
const startQuizBtn = document.querySelector("#startQuizBtn");
const quizStart = document.querySelector("#quizStart");
// the div holding the input and btn
const quizForm = document.querySelector("#quizForm");
const quizMessage = document.querySelector("#quizMessage");
const questionNumber = document.querySelector("#questionNumber");
const questionText = document.querySelector("#questionText");
const answerInput = document.querySelector("#answerInput");
const scoreText = document.querySelector("#scoreText");
const nextBtn = document.querySelector("#nextBtn");
const quizQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let answered = false;
const totalWords = document.querySelector("#totalWords");
const learnedWords = document.querySelector("#learnedWords");
const progressText = document.querySelector("#progressText");
const bestScore = document.querySelector("#bestScore");
const progressBar = document.querySelector("#progressBar");

let bestScoreValue = Number(localStorage.getItem("wordcraft-best-score"));

const stats = {
  totalWords: 0,
  learnedWords: 0,
  progress: 0,
  bestScore: bestScoreValue,

  update: function () {
    this.totalWords = words.length;
    this.learnedWords = 0;
    for (let i = 0; i < words.length; i++) {
      if (words[i].learned) {
        this.learnedWords++;
      }
    }
    if (this.totalWords > 0) {
      this.progress = Math.round( (this.learnedWords / this.totalWords) * 100);
    } else {
      this.progress = 0;
    }

    totalWords.textContent = this.totalWords;
    learnedWords.textContent = this.learnedWords;
    progressText.textContent = this.progress + "%";
    progressBar.style.width = this.progress + "%";
    this.bestScore = bestScoreValue;
    bestScore.textContent = this.bestScore + "%";
  },
};

function renderWords(list) {
  stats.update();
  wordList.textContent = "";

  for (let i = 0; i < list.length; i++) {
    const li = document.createElement("li");
    li.textContent = list[i].term;
    li.classList.add("liStyle");
    const learnedBadge = document.createElement("span");
    learnedBadge.classList.add("word-badge");
    if (list[i].learned) {
      learnedBadge.textContent = "Learned ✓";
      learnedBadge.classList.add("learned");
    } else {
      learnedBadge.textContent = "Not learned";
      learnedBadge.classList.add("not-learned");
    }
    li.appendChild(learnedBadge);

    li.addEventListener("click", () => {
      toggleLearned(words.indexOf(list[i]));

      // toggle is a function that switch the boolean value of learned
      // we pass the index as a parameter to this function so we pass the index of the matching objects inside the originale array
      showWordDetails(list[i]);
    });
    wordList.appendChild(li);
  }
}

renderWords(words);

function createWord() {
  const word = {
    term: capitalizeText(termInput.value),
    definition: definitionInput.value,
    example: formatSentence(exampleInput.value),
    category: categoryInput.value,
    learned: false,
  };
  return word;
}

wordForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (termInput.value.trim() === "") {
    formMessage.textContent =
      "no term added! how you gonna learn without the word itself😅";
    return;
  } else if (definitionInput.value.trim() === "") {
    formMessage.textContent = "no definition added! try to add one 😒";
    return;
  } else if (exampleInput.value.trim() === "") {
    formMessage.textContent =
      "no example added! it is important to make it stick to ur mind 😘";
    return;
  } else if (categoryInput.value.trim() === "") {
    formMessage.textContent =
      "no category added! try to add one to make sure you learn right 😁👌";
    return;
  } else {
    formMessage.textContent = `${termInput.value} is perfectly added !🥰`;

    const word = createWord();
    words.push(word);
    renderWords(words);
  }
});

removeLastBtn.addEventListener("click", () => {
  if (words.length === 0) {
    return;
  }
  words.pop();

  renderWords(words);
});

// the main idea of this function is to mark the word that is learned or not
function toggleLearned(index) {
  words[index].learned = !words[index].learned;
  renderWords(searchWords(words, searchInput.value));
}

function searchWords(list, query) {
  const matchArr = [];
  const searched = query.trim().toLowerCase();
  for (let i = 0; i < list.length; i++) {
    if (
      list[i].term.toLowerCase().indexOf(searched) !== -1 ||
      list[i].category.toLowerCase().indexOf(searched) !== -1
    ) {
      matchArr.push(list[i]);
    }
  }
  return matchArr;
}

searchInput.addEventListener("input", () => {
  const result = searchWords(words, searchInput.value);
  renderWords(result);
});

function capitalizeText(text) {
  const result = text.charAt(0).toUpperCase().concat(text.substring(1));
  return result;
}

function formatSentence(text) {
  const result = text.lastIndexOf(".");
  if (result === text.length - 1) {
    return text;
  }
  const finalResult = text.concat(".");
  return finalResult;
}

function showWordDetails(word) {
  detailTerm.textContent = word.term;
  detailCategory.textContent = word.category;
  detailDefinition.textContent = word.definition;
  detailExample.textContent = word.example;
  detailsEmpty.hidden = true;
  detailsContent.hidden = false;
  const wordCount = word.definition.trim().split(" ").length;
  const letterCount = word.term.split(" ").join("").length;
  // here we want to count the number of the letters so we use split to start seperating the letters from the space" " and then we join the two words for example in Déjà vu we join them Déjàvu and then counting the letters of the whole merged letter
  //  wordcount count the number of words in the definition so we use trim to remove the space at the beggeninig and the end of the definition and then we use splite to seperate the words starting from the space " " and we cacculate the lengh using lengh
  console.log(letterCount);
  detailCounts.textContent = `Letters in term ${letterCount} 
  Words in definition ${wordCount}`;
}

startQuizBtn.addEventListener("click", () => {
  score = 0;
  quizQuestions.length = 0;
  currentQuestionIndex = 0;
  quizMessage.textContent = "";
  if (words.length === 0) {
    quizMessage.textContent = `no words existing try to add a New Word`;

    return;
  }
  const qCnt = Number(questionCountInput.value);
  const minNum = Math.min(qCnt, words.length);
  // we use math.min to prevent the user to request more quastions than the existing words and it picks the smallest num
  const questionTotal = Math.max(minNum, 1);
  // it make sure the user at lest picks one question

  const availableWords = words.slice();

  for (let i = 0; i < questionTotal; i++) {
    const randomIndex = Math.floor(Math.random() * availableWords.length);
    const selectedWord = availableWords.splice(randomIndex, 1)[0];
    quizQuestions.push(selectedWord);
  }
  displayQuestion();
  quizStart.hidden = true;
  quizForm.hidden = false;
});

function displayQuestion() {
scoreText.hidden = false;

  answered = false;
  const currentWord = quizQuestions[currentQuestionIndex];
  questionNumber.textContent = `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;

  questionText.textContent = currentWord.definition;
  answerInput.value = "";
}

quizForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (answered) {
    return;
  }
  const userAnswer = answerInput.value.trim().toLowerCase();
  const correctAnswer = quizQuestions[currentQuestionIndex].term
    .trim()
    .toLowerCase();
  if (userAnswer === correctAnswer) {
    answered = true;
    score++;
    quizMessage.textContent = `good Word 🎉!!`;
    scoreText.textContent = `your score is ${score}`;
  } else {
    quizMessage.textContent = `incorrect answer ! ,Try again.`;
    scoreText.textContent = `your score is ${score}`;
    answered = false;
  }
});

nextBtn.addEventListener("click", () => {
  if (!answered) {
    quizMessage.textContent = `answer first to move to the next question!!`;
    return;
  }

  if (currentQuestionIndex < quizQuestions.length - 1) {
    currentQuestionIndex++;
    displayQuestion();
  } else {
    const currentPercentage = (score / quizQuestions.length) * 100;
    if (currentPercentage > bestScoreValue) {
      bestScoreValue = currentPercentage;
      stats.update();
      try {
        localStorage.setItem("wordcraft-best-score", bestScoreValue);
      } catch (error) {

      }
    }
    quizForm.hidden = true;
    quizMessage.textContent = `you completed the quiz and your final score is ${score}`;
    scoreText.hidden = true;
    quizStart.hidden = true;
    setTimeout(() => {
      quizMessage.textContent = "";

      quizStart.hidden = false;
    }, 5000);
  }
});
