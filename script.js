/* ---------------------------------------
   STHANDWA'S BIRTHDAY WEBSITE
   Interactions and personal content
---------------------------------------- */

// Official label-provided recording on YouTube.
const YOUTUBE_VIDEO_ID = "f1De87ETXwo";

// The 24 personal reasons.
const reasons = [
  ["Your loving heart", "The way you love makes me feel fortunate to be yours."],
  ["Your caring nature", "You care in ways that make me feel seen and appreciated."],
  ["You believe in me", "Even when I doubt myself, you remind me that I am capable."],
  ["Your support", "Having someone who stands by me means more than words can explain."],
  ["Your smile", "Somehow, your smile has a way of making my entire day better."],
  ["The way you make me feel", "I feel something around you that I struggle to put into words."],
  ["Your beautiful soul", "There is something about who you are that makes you different."],
  ["Your presence", "Sometimes I don't need anything else. Just having you around is enough."],
  ["Your uniqueness", "You're special in a way I cannot fully explain, and I wouldn't change that."],
  ["The little things you do", "Even the smallest things you do find a special place in my heart."],
  ["Your encouragement", "You make me want to become a better version of myself."],
  ["Your tenderness", "There is a softness in the way you care that I deeply cherish."],
  ["Your beautiful heart", "I love the person you are, beyond everything that meets the eye."],
  ["The way you make me laugh", "You bring happiness into my ordinary days."],
  ["Your companionship", "I love having you as someone I can share life's moments with."],
  ["Your ability to inspire me", "You remind me that beautiful things are worth working towards."],
  ["The comfort you bring", "Being close to you gives me a feeling I never want to take for granted."],
  ["Your thoughtfulness", "You make me appreciate how meaningful it is to have someone who thinks of you."],
  ["Your imperfections too", "I don't expect perfection from you. I love you as a real person, with all that makes you you."],
  ["The memories we're creating", "Every moment with you becomes another reason to treasure us."],
  ["The way I keep discovering you", "Every day gives me another little reason to fall in love with you."],
  ["Your place in my life", "You have become someone incredibly precious to me."],
  ["The future I imagine with you", "I look forward to growing, learning and building beautiful memories together."],
  ["Simply because you're YOU", "Eish, Sthandwa. I honestly cannot explain it. I just know that I am deeply, genuinely and wholeheartedly in love with you."]
];

// Gallery captions match the six photographs in index.html.
const galleryCaptions = [
  "Every little moment with you means something. ♡",
  "There is comfort in being close to you. ♡",
  "Every little adventure is better with you. ♡",
  "One of my favourite people, in my favourite moments. ♡",
  "Even our random moments become memories. ♡",
  "I could never get tired of admiring you. ♡"
];

const openSiteButton = document.getElementById("openSite");
const intro = document.getElementById("intro");
const experience = document.getElementById("experience");
const musicPlayer = document.getElementById("musicPlayer");
const musicButton = document.getElementById("musicButton");
const youtubePlayer = document.getElementById("youtubePlayer");

openSiteButton.addEventListener("click", () => {
  intro.classList.add("hidden");
  experience.classList.remove("hidden");
  musicPlayer.classList.remove("hidden");
  createPetals(18);
  startMusic();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Build the 24 clickable reason cards from the reasons array.
const reasonsGrid = document.getElementById("reasonsGrid");
const reasonProgress = document.getElementById("reasonProgress");
const finalReason = document.getElementById("finalReason");
let openedReasons = 0;

reasons.forEach((reason, index) => {
  const card = document.createElement("button");
  card.className = "reason-card";
  card.type = "button";
  card.setAttribute("aria-pressed", "false");
  card.innerHTML = `
    <span class="heart-icon">♡</span>
    <span class="reason-number">Reason ${index + 1}</span>
    <span class="reason-title">${reason[0]}</span>
  `;

  card.addEventListener("click", () => {
    if (card.classList.contains("opened")) {
      const title = card.querySelector(".reason-title");
      const isMessage = title.textContent === reason[1];
      title.textContent = isMessage ? reason[0] : reason[1];
      card.setAttribute("aria-pressed", String(!isMessage));
      card.querySelector(".heart-icon").textContent = "♥";
      return;
    }

    card.classList.add("opened");
    card.setAttribute("aria-pressed", "true");
    card.querySelector(".heart-icon").textContent = "♥";
    card.querySelector(".reason-title").textContent = reason[1];
    openedReasons++;
    reasonProgress.textContent = `${openedReasons} of 24 hearts opened ♡`;

    if (openedReasons === 24) {
      finalReason.classList.remove("hidden");
      createPetals(28);
    }
  });

  reasonsGrid.appendChild(card);
});

// Floating petals/hearts are decorative and do not block clicks.
function createPetals(amount) {
  const layer = document.getElementById("petalLayer");
  const symbols = ["♡", "♥", "✿"];
  for (let i = 0; i < amount; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.fontSize = `${14 + Math.random() * 19}px`;
    petal.style.animationDuration = `${5 + Math.random() * 5}s`;
    petal.style.animationDelay = `${Math.random() * 2}s`;
    layer.appendChild(petal);
    window.setTimeout(() => petal.remove(), 12000);
  }
}

// Birthday wish button.
document.getElementById("wishButton").addEventListener("click", () => {
  document.querySelector(".cake").classList.add("blown");
  document.getElementById("wishMessage").classList.remove("hidden");
  document.getElementById("wishButton").textContent = "Wish sent into the universe ♡";
  createPetals(24);
});

// Photo lightbox.
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");

document.querySelectorAll(".photo-button").forEach((button, index) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = galleryCaptions[index];
    lightbox.classList.remove("hidden");
  });
});

function closeLightbox() {
  lightbox.classList.add("hidden");
  lightboxImage.removeAttribute("src");
}
document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

// Keep the same player throughout the birthday page.
 // The browser may require her to press Play inside YouTube.
let musicStarted = false;
function startMusic() {
  if (musicStarted) return;
  const iframe = document.createElement("iframe");
  iframe.src = "https://www.youtube-nocookie.com/embed/" + YOUTUBE_VIDEO_ID
    + "?autoplay=1&loop=1&playlist=" + YOUTUBE_VIDEO_ID + "&playsinline=1&controls=1";
  iframe.title = "Nothing's Gonna Change My Love for You — George Benson";
  iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.allowFullscreen = true;
  const link = document.createElement("a");
  link.href = "https://www.youtube.com/watch?v=" + YOUTUBE_VIDEO_ID;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Open song on YouTube";
  youtubePlayer.replaceChildren(iframe, link);
  youtubePlayer.classList.remove("hidden");
  musicStarted = true;
  musicButton.textContent = "×";
  musicButton.setAttribute("aria-label", "Stop music and close player");
  musicButton.setAttribute("aria-expanded", "true");
}
musicButton.addEventListener("click", () => {
  if (!musicStarted) {
    startMusic();
  } else {
    // Closing removes the embed and stops music. Open again to restart it.
    youtubePlayer.replaceChildren();
    youtubePlayer.classList.add("hidden");
    musicStarted = false;
    musicButton.textContent = "▶";
    musicButton.setAttribute("aria-label", "Start our song");
    musicButton.setAttribute("aria-expanded", "false");
  }
});
