// All editable text for Chaitra's birthday surprise
export const birthdayConfig = {
  friendName: "HEEBU",
  fromName: "",

  opening: {
    greeting: "Hey BBG...😘",
    line1: "I made something for you 💌...",
    line2: "Just a tiny little surprise ♡",
    button: "Start ♡",
  },

  cards: {
    title: "Pick a little card 🎀",
    items: [
      {
        id: "about",
        title: " ",
        image: "/images/your-future.gif",
        message:
          "To the girl who stole my heart and made me feel like life is brighter and sweeter with you by my side 😚🎀 ",
      },
      {
        id: "future",
        title: " ",
        image: "/images/last-one.gif",
        message:
          "Wishing you a future filled with peace, happiness, and tons of unforgettable moments with me aswell 😁✨",
      },
      {
        id: "surprise",
        title: "",
        image: "/images/about-you-2.gif",
        message:
          "Another year, another chapter.Hope this one brings you good memories, new experiences, and happier days 😽🍃 ",
      },
    ],
    unlockText: "There is something more ✨",
  },

  countdown: {
    intro: "Are youuu READYYY Chokeee👻",
    ready: "Ready?",
  },

  hero: {
    title: "HAPPY BIRTHDAY CHOKEEEE",
    funnyLine: "Hope you have a great birthday my babyyy and an even better year ahead. Wishing you happiness, success, peace, and plenty of good memories🐮",
    wish:
      "Today is your day—hope it's filled with good moments, genuine smiles, and everything that makes you happy. Have a wonderful birthday guddii! 🎂✨",
  },

  timeline: {
    title: "Our Little Memories",
    items: [
      { img: "/photos/img1.jpg", caption: "sooo Beautifull" },
      { img: "/photos/img2.jpg", caption: "soo Elegent" },
      { img: "/photos/img3.jpg", caption: "just looking " },
      { img: "/photos/img4.jpg", caption: "likeaaaa" },
      { img: "/photos/img5.jpg", caption: "wow.....😽🐮" },
    ],
  },

  gift: {
    prompt: "Tap to open 🎀",
    content:"",
  },

  letter: {
    prompt: "Open me ♡",
    body: `Heebuu,

happiest birthday bbg🎂🎉🎁

your the one who brings endless light,laughter, and warmth into my life every single day

Today, I want to celebrate everything that makes you so special, your kind heart, your beautiful smile, and the amazing way you love. May this year bring you all the happiness, success, and love you deserve, because you truly deserve the world. Happy birthday, my love😘`,
  },

  ending: {
    title: "Happy Birthday once again, Heebuuu ♡",
    message: "Just be you and keep that smile going. Hope life treats you kindly and brings you happiness, peace, and good things wherever you go.",
    replay: "Replay Surprise",
  },
};

export type BirthdayConfig = typeof birthdayConfig;
