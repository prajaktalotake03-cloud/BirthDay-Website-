/**
 * ============================================================================
 *  PERSONALIZATION CONFIGURATION — "A LOVE STORY WRITTEN IN THE STARS ❤️"
 * ============================================================================
 *  Edit the values below to personalize every name, date, message, poem,
 *  memory photo, caption, and music track without touching the app code.
 * ============================================================================
 */

window.BIRTHDAY_CONFIG = {
  // 1. Names & Special Date
  boyfriendName: "My Love",          // Replace with his name (e.g., "Aarav")
  yourName: "Prajakta",              // Replace with your name
  birthdayDate: "28 December 2026",  // Replace with his birthday date

  // 2. Background Music File (relative path to assets/music/)
  // To use the actual MP3, save it as "assets/music/love-you-na-yar.mp3" and update musicFile below:
  musicFile: "assets/music/romantic-theme.wav",
  musicTitle: "Love You Na Yaar ❤️",

  // 3. Personal Messages Across All Scenes
  personalMessages: {
    // Scene 1: Cinematic Intro
    introLine1: "Some stories are written in books...",
    introLine2: "Some are written in the stars...",
    introLine3: "But my favourite story is ours.",

    // Scene 2: Birthday Reveal
    birthdaySubtitle: "Today is special because YOU were born.",
    birthdayWishGranted: "May every silent wish you just made find its way into your life. Happy Birthday!",

    // Scene 4: Love Letter (supports multi-line string)
    loveLetter: `My favourite person,

Words can never explain how special you are to me.

Thank you for being a beautiful part of my life.

I hope your life is always filled with happiness, success and endless smiles.

Happy Birthday, My Love. ❤️`,

    // Scene 6: 10 Reasons Why I Love You
    // Each item has a short front label or number and the revealed romantic reason
    reasons: [
      {
        title: "Reason #1",
        text: "Your beautiful smile.",
        whisper: "One smile from you turns my hardest days into calm, warm evenings."
      },
      {
        title: "Reason #2",
        text: "The way you make me happy.",
        whisper: "You never even have to try — just being near you feels like joy."
      },
      {
        title: "Reason #3",
        text: "Your caring nature.",
        whisper: "The gentle way you look out for me makes me feel endlessly safe."
      },
      {
        title: "Reason #4",
        text: "Your presence in my life.",
        whisper: "Everything feels brighter, steadier, and fuller with you beside me."
      },
      {
        title: "Reason #5",
        text: "Your little efforts.",
        whisper: "I notice every small, thoughtful thing you do — they mean the universe to me."
      },
      {
        title: "Reason #6",
        text: "Your honesty.",
        whisper: "With you, every word feels real, genuine, and worth trusting completely."
      },
      {
        title: "Reason #7",
        text: "The happiness you bring.",
        whisper: "Your laughter is my favourite sound in the entire world."
      },
      {
        title: "Reason #8",
        text: "The memories we create.",
        whisper: "Every ordinary moment becomes a treasure whenever I share it with you."
      },
      {
        title: "Reason #9",
        text: "The person you are.",
        whisper: "Kind, strong, and quietly wonderful in ways you don't even realize."
      },
      {
        title: "Reason #10",
        text: "Simply because you are YOU. ❤️",
        whisper: "Out of billions of souls, my heart chose yours — today and every tomorrow."
      }
    ],

    // Scene 7: Final Secret Surprise Message
    // Note: [YOUR NAME] is automatically replaced with `yourName` above if left in,
    // or you can write your own closing signature directly.
    finalMessage: `Out of all the people in this universe,
I am so lucky that my story has you in it.

You are my favourite chapter,
My sweetest memory,
And my beautiful today.

Happy Birthday, My Love! ❤️

Forever yours,
[YOUR NAME]`,

    // Hidden Clickable Heart Messages (Easter eggs floating across the universe)
    secretHearts: [
      "Psst... you are still my favourite notification every single day. ❤️",
      "If I could relive one moment forever, it would be laughing with you until midnight. ✨",
      "Thank you for being my peace in a noisy world. 🌙",
      "Every star in this sky reminds me of a reason I adore you. 💫",
      "Secret note: No matter what happens, I am always rooting for you. 🌹"
    ]
  },

  // 4. Scene 5: Special Poem (Editable — easy to replace with your Marathi poem later!)
  // Group lines into stanzas (arrays of strings). Devanagari / Marathi Unicode works seamlessly.
  poemHeading: "A Few Words From My Heart",
  poem: [
    [
      "🍫 माझा Chocolate Boy ❤️"
    ],
    [
      "तुझं हसणं म्हणजे माझ्यासाठी चॉकलेटची गोडी,",
      "तुझ्याशिवाय अपुरी वाटते आयुष्याची प्रत्येक घडी..."
    ],
    [
      "तुझा रागसुद्धा मला गोड वाटतो,",
      "तुझा प्रत्येक हट्ट मला आवडतो..."
    ],
    [
      "कधी लहान मुलासारखा भांडतोस,",
      "तर कधी माझी काळजी घेऊन मन जिंकतोस..."
    ],
    [
      "तुझ्या एका स्माईलवर माझं मन हरवतं,",
      "तुझ्या एका मिठीत सगळं जग विसरतं..."
    ],
    [
      "तू आहेस माझा लाडका, माझा गोडुला,",
      "माझ्या हृदयाचा एकमेव राजा..."
    ],
    [
      "असाच कायम माझ्यासोबत राहा,",
      "माझ्या प्रत्येक आनंदाचं कारण बनून राहा..."
    ],
    [
      "Happy Birthday माझ्या Chocolate Boy! 🍫❤️"
    ],
    [
      "तुझ्यावर खूप खूप प्रेम आहे रे! 🫶😘"
    ]
  ],

  // 5. Scene 3: Memory Gallery Photos & Captions (minimum 6 items)
  // Replace paths with your own photos inside assets/images/ (e.g., "assets/images/photo1.jpg")
  memoryPhotos: [
    "assets/images/memory-1.svg",
    "assets/images/memory-2.svg",
    "assets/images/memory-3.svg",
    "assets/images/memory-4.svg",
    "assets/images/memory-5.svg",
    "assets/images/memory-6.svg"
  ],

  photoCaptions: [
    {
      title: "Under The Stars",
      caption: "The night the sky felt quieter and every conversation felt endless.",
      date: "Chapter I • Starlit Evening"
    },
    {
      title: "Coffee & Laughs",
      caption: "Turning an ordinary afternoon into one of my favourite memories.",
      date: "Chapter II • Sweet Afternoon"
    },
    {
      title: "Golden Hour",
      caption: "When the evening light caught your smile and time stood still.",
      date: "Chapter III • Sunset Glow"
    },
    {
      title: "Late Night Talks",
      caption: "Stories, dreams, and quiet laughter long past midnight.",
      date: "Chapter IV • Midnight Sky"
    },
    {
      title: "Our Little Adventures",
      caption: "Every road feels like the right one as long as it's with you.",
      date: "Chapter V • Together Always"
    },
    {
      title: "Forever & Always",
      caption: "To a hundred more chapters, birthdays, and moments side by side.",
      date: "Chapter VI • Happy Birthday ❤️"
    }
  ]
};
