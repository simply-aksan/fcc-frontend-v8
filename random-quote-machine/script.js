const quotes = [
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
  { text: "Programs must be written for people to read, and only incidentally for machines to execute.", author: "Harold Abelson" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "Make it work, make it right, make it fast.", author: "Kent Beck" },
  { text: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" }
];
let currentIdx = -1;
const textEl = document.getElementById("text");
const authorEl = document.getElementById("author");
const tweetEl = document.getElementById("tweet-quote");
const newBtn = document.getElementById("new-quote");

function showRandomQuote() {
  let idx;
  do {
    idx = Math.floor(Math.random() * quotes.length);
  } while (idx === currentIdx && quotes.length > 1);
  currentIdx = idx;
  const q = quotes[idx];
  textEl.textContent = '"' + q.text + '"';
  authorEl.textContent = "- " + q.author;
  tweetEl.href = "https://twitter.com/intent/tweet?text=" + encodeURIComponent('"' + q.text + '" - ' + q.author);
}

newBtn.addEventListener("click", showRandomQuote);
showRandomQuote();