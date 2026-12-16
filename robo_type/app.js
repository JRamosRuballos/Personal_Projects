const WORD_BANK = [
  "the",
  "of",
  "to",
  "and",
  "a",
  "in",
  "is",
  "you",
  "that",
  "it",
  "he",
  "was",
  "for",
  "on",
  "are",
  "with",
  "as",
  "I",
  "his",
  "they",
  "be",
  "at",
  "one",
  "have",
  "this",
  "from",
  "or",
  "had",
  "by",
  "not",
  "word",
  "but",
  "what",
  "some",
  "we",
  "can",
  "out",
  "other",
  "were",
  "all",
  "there",
  "when",
  "up",
  "use",
  "your",
  "how",
  "said",
  "an",
  "each",
  "she",
  "which",
  "do",
  "their",
  "time",
  "if",
  "will",
  "way",
  "about",
  "many",
  "then",
  "them",
  "write",
  "would",
  "like",
  "so",
  "these",
  "her",
  "long",
  "make",
  "thing",
  "see",
  "him",
  "two",
  "has",
  "look",
  "more",
  "day",
  "could",
  "go",
  "come",
  "did",
  "number",
  "sound",
  "no",
  "most",
  "people",
  "my",
  "over",
  "know",
  "water",
  "than",
  "call",
  "first",
  "who",
  "may",
  "down",
  "side",
  "been",
  "now",
  "find",
  "any",
  "new",
  "work",
  "part",
  "take",
  "get",
  "place",
  "made",
  "live",
  "where",
  "after",
  "back",
  "little",
  "only",
  "round",
  "man",
  "year",
  "came",
  "show",
  "every",
  "good",
  "me",
  "give",
  "our",
  "under",
  "name",
  "very",
  "through",
  "just",
  "form",
  "sentence",
  "great",
  "think",
  "say",
  "help",
  "low",
  "line",
  "differ",
  "turn",
  "cause",
  "much",
  "mean",
  "before",
  "move",
  "right",
  "boy",
  "old",
  "too",
  "same",
  "tell",
  "does",
  "set",
  "three",
  "want",
  "air",
  "well",
  "also",
  "play",
  "small",
  "end",
  "put",
  "home",
  "read",
  "hand",
  "port",
  "large",
  "spell",
  "add",
  "even",
  "land",
  "here",
  "must",
  "big",
  "high",
  "such",
  "follow",
  "act",
  "why",
  "ask",
  "men",
  "change",
  "went",
  "light",
  "kind",
  "off",
  "need",
  "house",
  "picture",
  "try",
  "us",
  "again",
  "animal",
  "point",
  "mother",
  "world",
  "near",
  "build",
  "self",
  "earth",
  "father",
  "head",
  "stand",
  "own",
  "page",
  "should",
  "country",
  "found",
  "answer",
  "school",
  "grow",
  "study",
  "still",
  "learn",
  "plant",
  "cover",
  "food",
  "sun",
  "four",
  "between",
  "state",
  "keep",
  "eye",
  "never",
  "last",
  "let",
  "thought",
  "city",
  "tree",
  "cross",
  "farm",
  "hard",
  "start",
  "might",
  "story",
  "saw",
  "far",
  "sea",
  "draw",
  "left",
  "late",
  "run",
  "press",
  "close",
  "night",
  "real",
  "life",
  "few",
  "north",
  "open",
  "seem",
  "together",
  "next",
  "white",
  "children",
  "begin",
  "got",
  "walk",
  "example",
  "ease",
  "paper",
  "group",
  "always",
  "music",
  "those",
  "both",
  "mark",
  "often",
  "letter",
  "until",
  "mile",
  "river",
  "car",
  "feet",
  "care",
  "second",
  "book",
  "carry",
  "took",
  "science",
  "eat",
  "room",
  "friend",
  "began",
  "idea",
  "fish",
  "mountain",
  "stop",
  "once",
  "base",
  "hear",
  "horse",
  "cut",
  "sure",
  "watch",
  "color",
  "face",
  "wood",
  "main",
  "enough",
  "plain",
  "girl",
  "usual",
  "young",
  "ready",
  "above",
  "ever",
  "red",
  "list",
  "though",
  "feel",
  "talk",
  "bird",
  "soon",
  "body",
  "dog",
  "family",
  "direct",
  "pose",
  "leave",
  "song",
  "measure",
  "door",
  "product",
  "black",
  "short",
  "numeral",
  "class",
  "wind",
  "question",
  "happen",
  "complete",
  "ship",
  "area",
  "half",
  "rock",
  "order",
  "fire",
  "south",
  "problem",
  "piece",
  "told",
  "knew",
  "pass",
  "since",
  "top",
  "whole",
  "king",
  "space",
  "heard",
  "best",
  "hour",
  "better",
  "true",
  "during",
  "hundred",
  "five",
  "remember",
  "step",
  "early",
  "hold",
  "west",
  "ground",
  "interest",
  "reach",
  "fast",
  "verb",
  "sing",
  "listen",
  "six",
  "table",
  "travel",
  "less",
  "morning",
  "ten",
  "simple",
  "several",
  "vowel",
  "toward",
  "war",
  "lay",
  "against",
  "pattern",
  "slow",
  "center",
  "love",
  "person",
  "money",
  "serve",
  "appear",
  "road",
  "map",
  "rain",
  "rule",
  "govern",
  "pull",
  "cold",
  "notice",
  "voice",
  "unit",
  "power",
  "town",
  "fine",
  "certain",
  "fly",
  "fall",
  "lead",
  "cry",
  "dark",
  "machine",
  "note",
  "wait",
  "plan",
  "figure",
  "star",
  "box",
  "noun",
  "field",
  "rest",
  "correct",
  "able",
  "pound",
  "done",
  "beauty",
  "drive",
  "stood",
  "contain",
  "front",
  "teach",
  "week",
  "final",
  "gave",
  "green",
  "oh",
  "quick",
  "develop",
  "ocean",
  "warm",
  "free",
  "minute",
  "strong",
  "special",
  "mind",
  "behind",
  "clear",
  "tail",
  "produce",
  "fact",
  "street",
  "inch",
  "multiply",
  "nothing",
  "course",
  "stay",
  "wheel",
  "full",
  "force",
  "blue",
  "object",
  "decide",
  "surface",
  "deep",
  "moon",
  "island",
  "foot",
  "system",
  "busy",
  "test",
  "record",
  "boat",
  "common",
  "gold",
  "possible",
  "plane",
  "stead",
  "dry",
  "wonder",
  "laugh",
  "thousand",
  "ago",
  "ran",
  "check",
  "game",
  "shape",
  "yes",
  "hot",
  "miss",
  "brought",
  "heat",
  "snow",
  "tire",
  "bring",
  "yes",
  "distant",
  "fill",
  "east",
  "paint",
  "language",
  "among",
  "grand",
  "ball",
  "yet",
  "wave",
  "drop",
  "heart",
  "am",
  "present",
  "heavy",
  "dance",
  "engine",
  "position",
  "arm",
  "wide",
  "sail",
  "material",
  "size",
  "vary",
  "settle",
  "speak",
  "weight",
  "general",
  "ice",
  "matter",
  "circle",
  "pair",
  "include",
  "divide",
  "syllable",
  "felt",
  "perhaps",
  "pick",
  "sudden",
  "count",
  "square",
  "reason",
  "length",
  "represent",
  "art",
  "subject",
  "region",
  "energy",
  "hunt",
  "probable",
  "bed",
  "brother",
  "egg",
  "ride",
  "cell",
  "believe",
  "fraction",
  "forest",
  "sit",
  "race",
  "window",
  "store",
  "summer",
  "train",
  "sleep",
  "prove",
  "lone",
  "leg",
  "exercise",
  "wall",
  "catch",
  "mount",
  "wish",
  "sky",
  "board",
  "joy",
  "winter",
  "sat",
  "written",
  "wild",
  "instrument",
  "kept",
  "glass",
  "grass",
  "cow",
  "job",
  "edge",
  "sign",
  "visit",
  "past",
  "soft",
  "fun",
  "bright",
  "gas",
  "weather",
  "month",
  "million",
  "bear",
  "finish",
  "happy",
  "hope",
  "flower",
  "clothe",
  "strange",
  "gone",
  "jump",
  "baby",
  "eight",
  "village",
  "meet",
  "root",
  "buy",
  "raise",
  "solve",
  "metal",
  "whether",
  "push",
  "seven",
  "paragraph",
  "third",
  "shall",
  "held",
  "hair",
  "describe",
  "cook",
  "floor",
  "either",
  "result",
  "burn",
  "hill",
  "safe",
  "cat",
  "century",
  "consider",
  "type",
  "law",
  "bit",
  "coast",
  "copy",
  "phrase",
  "silent",
  "tall",
  "sand",
  "soil",
  "roll",
  "temperature",
  "finger",
  "industry",
  "value",
  "fight",
  "lie",
  "beat",
  "excite",
  "natural",
  "view",
  "sense",
  "capital",
  "won't",
  "chair",
  "danger",
  "fruit",
  "rich",
  "thick",
  "soldier",
  "process",
  "operate",
  "practice",
  "separate",
  "difficult",
  "doctor",
  "please",
  "protect",
  "noon",
  "whose",
  "locate",
  "ring",
  "character",
  "insect",
  "caught",
  "period",
  "indicate",
  "radio",
  "spoke",
  "atom",
  "human",
  "history",
  "effect",
  "electric",
  "expect",
  "bone",
  "rail",
  "imagine",
  "provide",
  "agree",
  "thus",
  "gentle",
  "woman",
  "captain",
  "guess",
  "necessary",
  "sharp",
  "wing",
  "create",
  "neighbor",
  "wash",
  "bat",
  "rather",
  "crowd",
  "corn",
  "compare",
  "poem",
  "string",
  "bell",
  "depend",
  "meat",
  "rub",
  "tube",
  "famous",
  "dollar",
  "stream",
  "fear",
  "sight",
  "thin",
  "triangle",
  "planet",
  "hurry",
  "chief",
  "colony",
  "clock",
  "mine",
  "tie",
  "enter",
  "major",
  "fresh",
  "search",
  "send",
  "yellow",
  "gun",
  "allow",
  "print",
  "dead",
  "spot",
  "desert",
  "suit",
  "current",
  "lift",
  "rose",
  "continue",
  "block",
  "card",
  "breed",
  "cloud",
  "shoe",
  "sweet",
  "control",
  "team",
  "quiet",
  "broke",
  "case",
  "middle",
  "kill",
  "son",
  "lake",
  "moment",
  "scale",
  "loud",
  "spring",
  "observe",
  "child",
  "straight",
  "consonant",
  "nation",
  "dictionary",
  "milk",
  "speed",
  "method",
  "organ",
  "pay",
  "age",
  "section",
  "dress",
  "cloud",
  "surprise",
  "quiet",
  "stone",
  "tiny",
  "climb",
  "cool",
  "design",
  "poor",
  "lot",
  "experiment",
  "bottom",
  "key",
  "iron",
  "single",
  "stick",
  "flat",
  "twenty",
  "skin",
  "smile",
  "crease",
  "hole",
  "trade",
  "melody",
  "trip",
  "office",
  "receive",
  "row",
  "mouth",
  "exact",
  "symbol",
  "die",
  "least",
  "trouble",
  "shout",
  "except",
  "wrote",
  "seed",
  "tone",
  "join",
  "suggest",
  "clean",
  "break",
  "lady",
  "yard",
  "rise",
  "bad",
  "blow",
  "oil",
  "blood",
  "touch",
  "grew",
  "cent",
  "mix",
  "team",
  "wire",
  "cost",
  "lost",
  "brown",
  "wear",
  "garden",
  "equal",
  "sent",
  "choose",
  "fell",
  "fit",
  "flow",
  "fair",
  "bank",
  "collect",
  "save",
  "control",
  "decimal",
  "ear",
  "else",
  "quite",
  "broke",
  "case",
  "cow",
  "cent",
  "tide",
  "planning",
  "dish",
  "strength",
  "rhythm",
  "note",
  "beat",
  "tempo",
  "chord",
  "scale",
  "loop",
  "flow",
  "drum",
  "bass",
  "keys",
  "vibe",
  "energy",
  "melody",
  "lyrics",
  "mix",
  "studio"
];

const SONGS = [
  {
    id: "king",
    name: "KING (Will Stetson cover)",
    bpm: 120,
    notes: ["C4", "D4", "E4", "G4", "A4", "G4", "E4", "D4"],
    url: "https://www.youtube.com/watch?v=9RZv-tG0OkU",
    audioSrc: "./audio/king-will-stetson.mp3"
  },
  {
    id: "ado",
    name: "Ado (set song title)",
    bpm: 140,
    notes: ["A3", "C4", "E4", "D4", "F4", "E4", "C4", "B3"],
    url: "",
    audioSrc: ""
  },
  {
    id: "yoasobi",
    name: "YOASOBI (set song title)",
    bpm: 128,
    notes: ["D4", "F4", "A4", "G4", "F4", "E4", "D4", "C4"],
    url: "",
    audioSrc: ""
  }
];

const NOTE_FREQUENCIES = {
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25
};

const wordsEl = document.getElementById("words");
const wordInput = document.getElementById("wordInput");
const retryBtn = document.getElementById("retryBtn");
const timerSelect = document.getElementById("timerSelect");
const songSelect = document.getElementById("songSelect");
const songNameEl = document.getElementById("songName");
const songLinkEl = document.getElementById("songLink");
const timeLeftEl = document.getElementById("timeLeft");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const correctCountEl = document.getElementById("correctCount");
const audioPlayer = document.getElementById("audioPlayer");
const resultsOverlay = document.getElementById("resultsOverlay");
const finalWpmEl = document.getElementById("finalWpm");
const finalAccuracyEl = document.getElementById("finalAccuracy");
const finalCorrectEl = document.getElementById("finalCorrect");
const finalTypedEl = document.getElementById("finalTyped");
const closeResultsBtn = document.getElementById("closeResults");

let words = [];
let currentIndex = 0;
let correctCount = 0;
let typedCount = 0;
let timeLeft = 60;
let timerId = null;
let isRunning = false;
let hasStarted = false;
let audioCtx = null;
let noteIndex = 0;
let audioSliceTimer = null;
let audioPosition = 0;

const initSongs = () => {
  songSelect.innerHTML = "";
  SONGS.forEach((song) => {
    const option = document.createElement("option");
    option.value = song.id;
    option.textContent = song.name;
    songSelect.appendChild(option);
  });
  updateSongInfo();
};

const updateSongInfo = () => {
  const song = getSelectedSong();
  songNameEl.textContent = `${song.name} · ${song.bpm} BPM`;
  if (song.url) {
    songLinkEl.href = song.url;
    songLinkEl.classList.remove("disabled");
  } else {
    songLinkEl.href = "#";
    songLinkEl.classList.add("disabled");
  }
  if (audioPlayer) {
    audioPlayer.src = song.audioSrc || "";
    audioPlayer.currentTime = 0;
    audioPosition = 0;
  }
};

const getSelectedSong = () =>
  SONGS.find((song) => song.id === songSelect.value) || SONGS[0];

const shuffleWords = (count) => {
  const wordsCopy = [...WORD_BANK];
  const results = [];
  while (results.length < count) {
    const idx = Math.floor(Math.random() * wordsCopy.length);
    results.push(wordsCopy[idx]);
  }
  return results;
};

const renderWords = () => {
  wordsEl.innerHTML = "";
  words.forEach((word, index) => {
    const span = document.createElement("span");
    span.textContent = word;
    span.classList.add("word");
    if (index === currentIndex) {
      span.classList.add("active");
    }
    wordsEl.appendChild(span);
  });
};

const appendWords = (newWords) => {
  newWords.forEach((word) => {
    const span = document.createElement("span");
    span.textContent = word;
    span.classList.add("word");
    wordsEl.appendChild(span);
  });
};

const resetGame = () => {
  currentIndex = 0;
  correctCount = 0;
  typedCount = 0;
  noteIndex = 0;
  hasStarted = false;
  timeLeft = Number(timerSelect.value);
  timeLeftEl.textContent = timeLeft;
  wpmEl.textContent = "0";
  accuracyEl.textContent = "100%";
  correctCountEl.textContent = "0";
  words = shuffleWords(160);
  renderWords();
  wordInput.value = "";
  if (resultsOverlay) {
    resultsOverlay.classList.add("hidden");
  }
  if (audioPlayer) {
    audioPlayer.pause();
    audioPlayer.currentTime = 0;
    audioPosition = 0;
  }
};

const activateGame = () => {
  if (isRunning) {
    return;
  }
  if (timeLeft <= 0) {
    resetGame();
  }
  isRunning = true;
  wordInput.focus();
};

const endGame = () => {
  clearInterval(timerId);
  timerId = null;
  isRunning = false;
  hasStarted = false;
  wordInput.blur();
  if (audioPlayer) {
    audioPlayer.pause();
  }
  showResults();
};

const showResults = () => {
  if (!resultsOverlay) {
    return;
  }
  finalWpmEl.textContent = wpmEl.textContent;
  finalAccuracyEl.textContent = accuracyEl.textContent;
  finalCorrectEl.textContent = String(correctCount);
  finalTypedEl.textContent = String(typedCount);
  resultsOverlay.classList.remove("hidden");
};

const startTimer = () => {
  if (timerId || !isRunning) {
    return;
  }
  hasStarted = true;
  timerId = setInterval(() => {
    timeLeft -= 1;
    timeLeftEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
};

const retryGame = () => {
  endGame();
  resetGame();
  wordInput.focus();
};

const playAudioSlice = (bpm) => {
  if (!audioPlayer || !audioPlayer.src) {
    return;
  }
  const sliceDuration = Math.min(0.65, (60 / bpm) * 0.85);
  if (audioSliceTimer) {
    clearTimeout(audioSliceTimer);
  }
  if (Number.isFinite(audioPlayer.duration) && audioPlayer.duration > 0) {
    if (audioPosition >= audioPlayer.duration) {
      audioPosition = 0;
    }
  }
  audioPlayer.currentTime = audioPosition;
  audioPlayer.play().catch(() => {});
  audioSliceTimer = setTimeout(() => {
    audioPlayer.pause();
  }, sliceDuration * 1000);
  audioPosition += sliceDuration;
};

const markWord = (index, isCorrect) => {
  const wordSpans = wordsEl.querySelectorAll(".word");
  const target = wordSpans[index];
  if (!target) {
    return;
  }
  target.classList.remove("active");
  target.classList.add(isCorrect ? "correct" : "incorrect");
  const next = wordSpans[index + 1];
  if (next) {
    next.classList.add("active");
    next.scrollIntoView({
      block: "center",
      inline: "nearest",
      behavior: "smooth"
    });
  }
};

const updateStats = () => {
  const minutes = (Number(timerSelect.value) - timeLeft) / 60;
  const grossWpm = minutes > 0 ? Math.round(correctCount / minutes) : 0;
  wpmEl.textContent = String(grossWpm);
  const accuracy =
    typedCount === 0 ? 100 : Math.max(0, Math.round((correctCount / typedCount) * 100));
  accuracyEl.textContent = `${accuracy}%`;
  correctCountEl.textContent = String(correctCount);
};

const ensureAudio = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
};

const playNote = (note, bpm) => {
  ensureAudio();
  if (!audioCtx) {
    return;
  }
  const frequency = NOTE_FREQUENCIES[note] || 440;
  const now = audioCtx.currentTime;
  const gain = audioCtx.createGain();
  const osc = audioCtx.createOscillator();
  const duration = Math.min(0.3, (60 / bpm) * 0.8);
  osc.type = "sine";
  osc.frequency.value = frequency;

  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.65, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  osc.stop(now + duration);
};

const handleWord = (value) => {
  if (!isRunning) {
    return;
  }
  if (!hasStarted) {
    startTimer();
  }
  const currentWord = words[currentIndex];
  const isCorrect = value === currentWord;
  if (isCorrect) {
    correctCount += 1;
    const song = getSelectedSong();
    const note = song.notes[noteIndex % song.notes.length];
    playNote(note, song.bpm);
    playAudioSlice(song.bpm);
    noteIndex += 1;
  }
  typedCount += 1;
  markWord(currentIndex, isCorrect);
  currentIndex += 1;
  if (currentIndex >= words.length - 30) {
    const extraWords = shuffleWords(60);
    words = [...words, ...extraWords];
    appendWords(extraWords);
  }
  updateStats();
};

wordInput.addEventListener("keydown", (event) => {
  if (!isRunning) {
    activateGame();
  }
  if (!hasStarted) {
    startTimer();
  }
  if (event.key === " ") {
    event.preventDefault();
    const value = wordInput.value.trim();
    if (value.length > 0) {
      handleWord(value);
    }
    wordInput.value = "";
  }
});

retryBtn.addEventListener("click", retryGame);
timerSelect.addEventListener("change", resetGame);
songSelect.addEventListener("change", updateSongInfo);
songSelect.addEventListener("change", () => {
  if (audioPlayer) {
    audioPlayer.pause();
  }
});
closeResultsBtn.addEventListener("click", () => {
  if (resultsOverlay) {
    resultsOverlay.classList.add("hidden");
  }
});

resetGame();
initSongs();
