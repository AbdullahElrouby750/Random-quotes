const quotes = [
  { quote: "Exam results don't show your real effort", author: "Abdullah Elrouby" },
  { quote: "If it's working, don't touch it", author: "Some pro developer" },
  { quote: "You either die a hero or live long enough to see yourself become the villain", author: "Harvey Dent" },
  { quote: `"You miss 100% of the shots you don't take." - Wayne Gretzky`, author: "Michael Scott" },
  { quote: "It's gonna be legn-wait for it-DARY legendary", author: "Barney Stinson" },
  { quote: "I wish there was a way to know you're in the good old days before you've actually left them", author: "Andy Bernard" },
  { quote: "Will I get over it? No. But life goes on", author: "Dwight Schrute" },
  { quote: "On your Left", author: "Steve Rogers" },
  { quote: "Sometimes, even if you know how something's gonna end, that doesn't mean you can't enjoy the ride.", author: "Ted Mosby" },
  { quote: "Here's the thing about mistakes: Sometimes, even when you know something's a mistake, you gotta make it anyway.", author: "Ted Mosby" },
  { quote: "If you're not scared, then you're not taking a chance. And if you're not taking a chance, then what the hell are you doing anyway?", author: "Ted Mosby" },
  { quote: "When you love someone you just, you... you don't stop. Ever. Even when people roll their eyes or call you crazy. Even then. Especially then. You just- you don't give up because if I could give up... If I could just, you know, take the whole world's advice and- and move on and find someone else, that wouldn't be love. That would be... That would be some other disposable thing that is not worth fighting for. But that is not what this is.", author: "Ted Mosby" },
  { quote: "Mewo mewo mewo MEWO MEWO MEwo", author: "Cat" },
  { quote: "I'm not a psychopath, I'm a high-functioning sociopath. Do your research.", author: "Sherlock Holms" },
  { quote: "Wake up to reality. Nothing ever goes as planned in this world. The longer you live, the more you realize that only pain, suffering, and futility exist in this reality.", author: "Madara Uchiha" },
  { quote: "It Is Foolish To Fear What We Have Yet To See And Know.", author: "Itachi Uchiha" },
  { quote: "Well, you only need the light when it's burning low", author: "Passenger" },
  { quote: "If we knew what it was we were doing, it would not be called research, would it?", author: "Albert Einstein" }
];

const authCard = document.getElementById("authScreen");
const signInForm = document.getElementById("signInForm");
const signUpForm = document.getElementById("signUpForm");
const signInEmail = document.getElementById("signInEmail");
const signUpName = document.getElementById("signUpName");
const storyTitle = document.getElementById("storyTitle");
const storyText = document.getElementById("storyText");
const quoteScreen = document.getElementById("quoteScreen");
const welcomeHeading = document.getElementById("welcomeHeading");
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const quoteStatus = document.getElementById("quoteStatus");
const newQuoteButton = document.getElementById("newQuoteButton");
const signOutButton = document.getElementById("signOutButton");

let recentQuoteIndexes = [];

function setAuthMode(mode) {
  const isSigningUp = mode === "signup";

  authCard.dataset.mode = mode;
  signInForm.inert = isSigningUp;
  signUpForm.inert = !isSigningUp;
  signInForm.setAttribute("aria-hidden", String(isSigningUp));
  signUpForm.setAttribute("aria-hidden", String(!isSigningUp));

  storyTitle.textContent = isSigningUp
    ? "Make room for a little inspiration."
    : "A good thought can change your night.";
  storyText.textContent = isSigningUp
    ? "Create your demo profile and find a quote for the moment you're in."
    : "Sign in to find a quote for the moment you are in.";

  if (isSigningUp) {
    signUpName.focus();
  } else {
    signInEmail.focus();
  }
}

document.querySelectorAll("[data-mode-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    setAuthMode(button.dataset.modeToggle);
  });
});

document.querySelectorAll("[data-password-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const passwordInput = document.getElementById(button.getAttribute("aria-controls"));
    const shouldShow = passwordInput.type === "password";

    passwordInput.type = shouldShow ? "text" : "password";
    button.textContent = shouldShow ? "Hide" : "Show";
    button.setAttribute("aria-pressed", String(shouldShow));
  });
});

function openQuoteApp(name) {
  authCard.hidden = true;
  quoteScreen.hidden = false;
  welcomeHeading.textContent = `Welcome, ${name}!`;
  showRandomQuote();
  welcomeHeading.focus();
}

signInForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(signInForm);
  const email = formData.get("email");
  const firstName = email.split("@")[0].replace(/[._-]+/g, " ");

  openQuoteApp(firstName || "friend");
});

signUpForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(signUpForm);
  const name = formData.get("name").trim();

  openQuoteApp(name || "friend");
});

function showRandomQuote() {
  let nextIndex = Math.floor(Math.random() * quotes.length);

  while (recentQuoteIndexes.includes(nextIndex)) {
    nextIndex = Math.floor(Math.random() * quotes.length);
  }

  recentQuoteIndexes.push(nextIndex);

  if (recentQuoteIndexes.length > 10) {
    recentQuoteIndexes.shift();
  }

  const quote = quotes[nextIndex];
  quoteText.textContent = quote.quote;
  quoteAuthor.textContent = `— ${quote.author}`;
  quoteStatus.textContent = "A new quote is ready.";
}

newQuoteButton.addEventListener("click", showRandomQuote);

signOutButton.addEventListener("click", () => {
  quoteScreen.hidden = true;
  authCard.hidden = false;
  signInForm.reset();
  signUpForm.reset();
  setAuthMode("signin");
});

