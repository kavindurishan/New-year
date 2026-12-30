// ============================================================
// ❤️ CUSTOMIZE YOUR NEW YEAR 2027 WEBSITE HERE ❤️
// Edit the names, photos, messages, and promises below!
// ============================================================

const SITE_CONFIG = {
  // Her name or cute nickname
  gfName: "Bae ❤️🌍",

  // Your name (shown at the bottom of the letter)
  yourName: "Yours Forever ❤️",

  // -------------------- PHOTOS --------------------
  photos: {
    // Two couple portraits shown on the Welcome Cover & Celebration header
    herPhoto: "images/her.jpg",
    herCaption: "My Favorite Smile",

    yourPhoto: "images/us.jpg",
    yourCaption: "Us Forever",

    // Polaroid Memory Gallery shown on the Celebration page
    galleryHeading: "Our Favorite Moments",
    galleryEyebrow: "24 Memories • 2026 → 2027",
    gallery: [
      { src: "images/photo01.jpg", caption: "The way you look at me ❤️", date: "Awurudu 2026" },
      { src: "images/photo02.jpg", caption: "My favorite place is in your arms", date: "Us • 2026" },
      { src: "images/photo03.jpg", caption: "City lights & your smile", date: "Night Out" },
      { src: "images/photo04.jpg", caption: "Coffee dates with my favorite person", date: "Date Day" },
      { src: "images/photo05.jpg", caption: "Ocean waves & matching white", date: "Beach Day" },
      { src: "images/photo06.jpg", caption: "Never stop being silly with me", date: "My Fav" },
      { src: "images/photo07.jpg", caption: "Holding your hand into 2027", date: "Together" },
      { src: "images/photo08.jpg", caption: "Sunny days are better with you", date: "2026" },
      { src: "images/photo09.jpg", caption: "Two smiles, one heart", date: "Always Us" },
      { src: "images/photo10.jpg", caption: "Walking through life together", date: "2026" },
      { src: "images/photo11.jpg", caption: "Every moment with you is magic", date: "2026" },
      { src: "images/photo12.jpg", caption: "The smile that stole my heart ❤️", date: "Baba ❤️" },
      { src: "images/photo13.jpg", caption: "Pure happiness in one frame", date: "Awurudu 2026" },
      { src: "images/photo14.jpg", caption: "My prettiest candid", date: "Awurudu 2026" },
      { src: "images/photo15.jpg", caption: "Brighter than all the lights", date: "Night Out" },
      { src: "images/photo16.jpg", caption: "Glowing under the night sky", date: "Night Out" },
      { src: "images/photo17.jpg", caption: "Effortlessly gorgeous", date: "2026" },
      { src: "images/photo18.jpg", caption: "My favorite view", date: "2026" },
      { src: "images/photo19.jpg", caption: "Cute as always ♥", date: "2026" },
      { src: "images/photo20.jpg", caption: "So pretty in blue", date: "2026" },
      { src: "images/photo21.jpg", caption: "Always looking amazing", date: "2026" },
      { src: "images/photo22.jpg", caption: "That sweet smile again", date: "2026" },
      { src: "images/photo23.jpg", caption: "My favorite face to wake up to", date: "2026" },
      { src: "images/photo24.jpg", caption: "Even when you're shy, you're adorable ❤️", date: "2026" }
    ]
  },

  // Welcome Cover screen (first thing she sees when she opens the link!)
  welcome: {
    badge: "January 1, 2027 • For You",
    headline: "A New Year Surprise for",
    subtitle: "You made my 2026 unforgettable. Ready to step into 2027 together, Baba?",
    buttonText: "Open Your 2027 Surprise",
    highlights: [
      { icon: "🌹", label: "A Rose Bouquet" },
      { icon: "💌", label: "A Love Letter" },
      { icon: "📸", label: "24 Memories" },
      { icon: "🤞", label: "3 Promises" }
    ]
  },

  // Interactive Rose Bouquet Gift (shown on the Celebration page!)
  bouquet: {
    eyebrow: "A Little Gift for You",
    heading: "Roses for My Baba 🌹",
    image: "images/bouquet.jpg",
    subtitle: "Red for my love for you, white for our pure beginning in 2027.",
    buttonText: "Accept These Roses",
    acceptedTitle: "Roses Accepted! 🌹❤️",
    acceptedMessage: "Every rose in this bouquet is a reason I love you, Baba. Happy New Year 2027! 🤍✨"
  },

  // Celebration screen text (shown when she taps to open the surprise!)
  reveal: {
    badge: "January 1, 2027",
    title: "Happy New Year",
    year: "2027",
    subtitle: "To the person who made my 2026 unforgettable.",
    envelopePrompt: "Tap to open your New Year letter",
    letterGreeting: "My Dearest Baba, ❤️🌍",
    letterParagraphs: [
      "As the clock strikes midnight and we step into 2027 ✨🎆, the only thing on my mind is how lucky I am to have you by my side. 🤍❤️",
      "Thank you for every laugh 😊, every late-night talk 🌙💬, every smile, and every quiet moment we shared in 2026. You turned ordinary days into my favorite memories. 🌹💫",
      "I don't know everything 2027 has in store for us, but I know I want to face every single day of it holding your hand. 🤝❤️ Here's to more adventures ✈️🌅, more late-night cravings 🍕☕, more inside jokes 😂, and even more love. 💖✨",
      "🎉 Happy New Year, Baba! ❤️🌍 Thank you for being mine. 🥰💞"
    ],
    letterSignOff: "Always & Forever, 💌",
  },

  // Interactive "2027 Promises" cards (she taps each heart to reveal!)
  promises: [
    {
      label: "Promise I",
      title: "More Adventures",
      text: "More spontaneous trips, sunset drives, and new places to explore together in 2027."
    },
    {
      label: "Promise II",
      title: "Always Listening",
      text: "To always be your safe space, your biggest cheerleader, and the one who makes you laugh on hard days."
    },
    {
      label: "Promise III",
      title: "Endless Little Moments",
      text: "To never stop choosing you in the small things — random surprises, warm hugs, and goodnight calls."
    }
  ]
};
