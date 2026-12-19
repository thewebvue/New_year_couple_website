/* ==========================================================================
   OUR 2026 — CUSTOMER CONTENT FILE
   --------------------------------------------------------------------------
   This is the ONLY file you edit to make a new couple's website.
   (Plus: drop their photos / videos / songs into /assets and point to them.)

   RULES OF THUMB
   - Dates are written  "YYYY-MM-DD".
   - A photo of  null  shows a tasteful placeholder. Replace with a path
     such as  "assets/photos/beach-1.jpg".
   - Every number on the Recap page is counted from the lists below.
   - Delete any section's list (e.g. videos: []) and that section hides itself.
   ========================================================================== */

window.COUPLE = {

  /* ---------- Site settings ---------- */
  site: {
    title: "Aarav & Meera | Our 2026",
    description: "A private page of our 2026 — every place, every laugh, every day.",
    theme: "bloom",           // "bloom" (rose, purple, blue, green) | "ocean" | "twilight"
    demo: true,               // true = shows the theme switcher (for sales demos). Set false for customers.
    passcode: "",             // optional soft lock, e.g. "0914". Leave "" for none.
    passcodeHint: "Hint: the day we met",
    studio: { name: "The Webvue", url: "https://thewebvue.com" }   // footer credit; set name "" to hide
  },

  /* ---------- The couple ---------- */
  couple: {
    a: { name: "Aarav", photo: null },
    b: { name: "Meera",  photo: null },
    together: "2025-12-14",   // relationship start date (drives day counter + anniversary countdown)
    cover: "assets/photos/cover-lake-sunset.jpg",              // opening background image   e.g. "assets/photos/cover.jpg"
    coverVideo: null,         // optional looping muted video e.g. "assets/videos/cover.mp4"
    couplePhoto: "assets/photos/couple-portrait.jpg"         // main portrait of the two of you
  },

  /* ---------- Opening screen ---------- */
  intro: {
    kicker: "365 days. Countless memories. One beautiful story.",
    headline: "Every moment had you. Every memory has us.",
    button: "Relive our 2026"
  },

  /* ---------- Our love story ---------- */
  story: {
    title: "How it began",
    paragraphs: [
      "We never planned to meet. A friend's sister was getting married, the seating chart was a mess, and somehow the two people who laughed at the same terrible joke ended up at the same table.",
      "By the end of the night we had swapped playlists. By the end of the month we had stopped pretending it was only friendship. This page is for everything that came after."
    ],
    firstMeeting: { date: "2025-12-06", place: "A wedding in Bengaluru", note: "Table 9, near the dessert counter." },
    lovesAboutB: ["The way you hum when you are reading", "How you remember every small thing I say", "Your fearless laugh in quiet restaurants", "That you always share the last bite"],
    lovesAboutA: ["How you plan everything, then happily ditch the plan", "Your terrible puns, delivered with a straight face", "That you never let me walk on the road side", "Your hand finding mine in crowds"]
  },

  /* ---------- Memories (the timeline) ----------
     photos: list of image paths (or null for placeholder). video: optional path.
     message: optional private note shown in the memory window.
     memorable: true on exactly ONE memory = "most memorable day" on the Recap.            */
  memories: [
    { id: "m1",  date: "2026-01-14", place: "Om Beach, Gokarna", title: "Our first beach walk", text: "You carried your sandals the whole way and refused to admit the sand was hot. We watched the sun go down and neither of us wanted to check the time.", photos: ["assets/photos/beach-gokarna.jpg", "assets/photos/sunset-walk.jpg"], message: "I think this is when I knew." },
    { id: "m2",  date: "2026-02-14", place: "Rooftop café, Indiranagar", title: "The table we waited an hour for", text: "Every café was full, so we stood in the queue and invented backstories for strangers. The coffee was average. The evening was not.", photos: ["assets/photos/cafe-menu.jpg"] },
    { id: "m3",  date: "2026-03-08", place: "Lakeside Restaurant, Bengaluru", title: "That beautiful dinner date", text: "You wore the green kurta. I forgot what I was going to order. We stayed until the staff started stacking chairs.", photos: ["assets/photos/dinner-date.jpg"], message: "Still my favourite version of you: laughing with your whole face." },
    { id: "m4",  date: "2026-03-22", place: "Nandi Hills", title: "Sunrise we almost slept through", text: "Alarm at 3:30. Mist, cold hands, and one shared flask of chai. The sun came up and you said nothing, which is how I knew it was perfect.", photos: ["assets/photos/sunrise-above-clouds.jpg"] },
    { id: "m5",  date: "2026-04-10", place: "Home", title: "Meera's birthday surprise", text: "Twelve friends hiding behind a sofa and one very bad poker face. You cried before the cake even came out.", photos: ["assets/photos/birthday-her.jpg", "assets/photos/birthday-cake.jpg"] },
    { id: "m6",  date: "2026-05-03", place: "Chamundi Hill, Mysuru", title: "A quiet morning at the temple", text: "Bare feet, bells, and a stillness that made both of us lower our voices. We made one wish each and promised not to tell.", photos: ["assets/photos/temple-couple.jpg"] },
    { id: "m7",  date: "2026-06-21", place: "Coorg", title: "Our unplanned road trip", text: "No hotel booked, no route, half a tank of petrol. We found a homestay at dusk and the owner fed us until we couldn't move.", photos: ["assets/photos/roadtrip-fields.jpg", "assets/photos/selfie.jpg", "assets/photos/couple-embrace-sunset.jpg"], message: "Let's get lost like this every year." },
    { id: "m8",  date: "2026-07-19", place: "Chikmagalur", title: "Rain, filter coffee and nowhere to be", text: "The window seat, the plantation mist, and a board game we both claimed to be good at. Neither of us was.", photos: ["assets/photos/rainy-window.jpg"] },
    { id: "m9",  date: "2026-08-15", place: "PVR Cinemas, Bengaluru", title: "Movie night, third row", text: "You cried at the trailer. I pretended I didn't. The popcorn was gone in ten minutes.", photos: ["assets/photos/cinema.jpg"] },
    { id: "m10", date: "2026-09-06", place: "Cubbon Park", title: "The silly fight and the long walk after", text: "It was about nothing, really. We sat on separate benches for six minutes before you laughed first. Best apology I have ever received.", photos: ["assets/photos/park-bench.jpg"], message: "Thank you for always coming back to the bench." },
    { id: "m11", date: "2026-10-12", place: "Hampi", title: "A day we will never forget", text: "We cycled between ruins, got caught in a thunderstorm, and sheltered inside a thousand-year-old pillared hall. You held my hand and said, 'Imagine the stories this place has heard.'", photos: ["assets/photos/hampi-ruins.jpg", "assets/photos/temple-steps.jpg"], message: "I hope our story is heard for a thousand years too.", memorable: true },
    { id: "m12", date: "2026-11-08", place: "Home", title: "Our first Diwali together", text: "Diyas on the balcony, your mother's laddoos, and fireworks we watched from the terrace with our shoulders touching.", photos: ["assets/photos/diwali-diyas.jpg", "assets/photos/diwali-lamps.jpg"] },
    { id: "m13", date: "2026-12-05", place: "Pondicherry", title: "Cycles, crêpes and a quiet promenade", text: "The yellow walls, the sea air, and a weekend that felt like the pause button we didn't know we needed.", photos: ["assets/photos/pondicherry-street.jpg", "assets/photos/pondicherry-yellow.jpg"] }
  ],

  /* ---------- Places ----------
     lat / lng: find them in Google Maps (right-click a spot, click the numbers to copy).
     category: any of Restaurant, Cafe, Hotel, Temple, Beach, Tourist, Cinema, Mall, Road trip, Other */
  places: [
    { name: "Om Beach, Gokarna",       category: "Beach",     date: "2026-01-14", lat: 14.5, lng: 74.32, photos: ["assets/photos/beach-gokarna.jpg"], experience: "Our first long walk, barefoot and quiet. The waves kept erasing our footprints and we kept making new ones.", favourite: "Racing the tide, and losing." },
    { name: "Rooftop café, Indiranagar", category: "Cafe",    date: "2026-02-14", lat: 12.97, lng: 77.64, photos: ["assets/photos/cafe-menu.jpg"], experience: "The queue was an hour long and we did not mind once.", favourite: "Inventing stories about the couple at the next table." },
    { name: "Lakeside Restaurant",     category: "Restaurant", date: "2026-03-08", lat: 13.03, lng: 77.59, photos: ["assets/photos/dinner-date.jpg"], experience: "Candlelight, a window table and a dessert we shared with two spoons.", favourite: "The waiter pretending not to notice we were holding hands." },
    { name: "Nandi Hills",             category: "Tourist",   date: "2026-03-22", lat: 13.37, lng: 77.68, photos: ["assets/photos/sunrise-above-clouds.jpg"], experience: "Cold, misty, and completely worth the 3:30 alarm.", favourite: "The first ray of sun on your face." },
    { name: "Chamundi Hill, Mysuru",   category: "Temple",    date: "2026-05-03", lat: 12.27, lng: 76.67, photos: ["assets/photos/temple-couple.jpg"], experience: "A calm morning, and the first time we prayed side by side.", favourite: "The silence on the steps going down." },
    { name: "Coorg homestay",          category: "Road trip", date: "2026-06-21", lat: 12.42, lng: 75.74, photos: ["assets/photos/roadtrip-fields.jpg", "assets/photos/selfie.jpg"], experience: "No plan. Found a homestay at sunset and an owner who fed us like family.", favourite: "Singing along to the radio on the hairpin bends." },
    { name: "Chikmagalur plantation stay", category: "Hotel", date: "2026-07-19", lat: 13.32, lng: 75.77, photos: ["assets/photos/rainy-window.jpg"], experience: "Rain on a tin roof, filter coffee, board games.", favourite: "Meera winning at Ludo and demanding a trophy." },
    { name: "PVR Cinemas",             category: "Cinema",    date: "2026-08-15", lat: 12.93, lng: 77.62, photos: ["assets/photos/cinema.jpg"], experience: "Third row, shared popcorn, a very emotional trailer.", favourite: "Your hand on my arm at the interval." },
    { name: "Hampi",                   category: "Tourist",   date: "2026-10-12", lat: 15.34, lng: 76.46, photos: ["assets/photos/hampi-ruins.jpg", "assets/photos/temple-steps.jpg"], experience: "Ruins, boulders, a cycle ride, and a thunderstorm that gave us the best afternoon of the year.", favourite: "Sheltering in the stone hall, soaked and laughing." },
    { name: "Pondicherry promenade",   category: "Beach",     date: "2026-12-05", lat: 11.93, lng: 79.83, photos: ["assets/photos/pondicherry-yellow.jpg"], experience: "Yellow walls, cycle rides and crêpes by the sea.", favourite: "Walking the promenade at night with nothing to say." }
  ],

  /* ---------- Gallery ----------
     month: 1–12.  ratio: "3/4" portrait, "4/3" landscape, "1/1" square, "2/3" tall.
     fav: true puts it in the Favourites filter.                                           */
  gallery: [
    { src: "assets/photos/beach-gokarna.jpg", month: 1, ratio: "3/4", caption: "Sand, sunset, and sandals in hand", fav: true },
    { src: "assets/photos/sunset-walk.jpg", month: 1, ratio: "3/2", caption: "The long way home" },
    { src: "assets/photos/coffee-kiss.jpg", month: 2, ratio: "2/3", caption: "Coffee for the third time" },
    { src: "assets/photos/dinner-date.jpg", month: 3, ratio: "3/2", caption: "The table by the window", fav: true },
    { src: "assets/photos/cafe-menu.jpg", month: 3, ratio: "2/3", caption: "Choosing the menu together" },
    { src: "assets/photos/sunrise-above-clouds.jpg", month: 3, ratio: "2/3", caption: "Above the clouds", fav: true },
    { src: "assets/photos/birthday-her.jpg", month: 4, ratio: "2/3", caption: "The cake that made you cry" },
    { src: "assets/photos/temple-couple.jpg", month: 5, ratio: "2/3", caption: "Bells and bare feet" },
    { src: "assets/photos/roadtrip-fields.jpg", month: 6, ratio: "3/2", caption: "Half a tank, no plan", fav: true },
    { src: "assets/photos/selfie.jpg", month: 6, ratio: "3/2", caption: "Hairpin bends" },
    { src: "assets/photos/rainy-window.jpg", month: 7, ratio: "2/3", caption: "Rain on the window" },
    { src: "assets/photos/cinema.jpg", month: 8, ratio: "2/3", caption: "Third row, centre" },
    { src: "assets/photos/park-bench.jpg", month: 9, ratio: "7/5", caption: "The bench after the fight" },
    { src: "assets/photos/hampi-ruins.jpg", month: 10, ratio: "3/4", caption: "Between the ruins", fav: true },
    { src: "assets/photos/temple-steps.jpg", month: 10, ratio: "2/3", caption: "Resting on ancient steps" },
    { src: "assets/photos/diwali-lamps.jpg", month: 11, ratio: "2/3", caption: "Diyas on the balcony" },
    { src: "assets/photos/pondicherry-yellow.jpg", month: 12, ratio: "9/16", caption: "Yellow walls, blue sky", fav: true },
    { src: "assets/photos/couple-embrace-sunset.jpg", month: 12, ratio: "2/3", caption: "Golden hour, always", fav: true },
    { src: "assets/photos/couple-portrait.jpg", month: 12, ratio: "3/5", caption: "Us, in one frame" }
  ],

  /* ---------- Videos ---------- (src = path to an .mp4 under ~25 MB; poster = optional image) */
  videos: [
    { title: "Hand in hand, every day", kind: "Everyday", date: "2026-05-03", src: "assets/videos/walking-together.mp4", poster: null, note: "No plan, just walking." },
    { title: "Beach at golden hour", kind: "Travel", date: "2026-01-14", src: "assets/videos/beach-sunset.mp4", poster: null, note: "Running toward the waves, again." },
    { title: "Coffee, third date", kind: "Special", date: "2026-02-14", src: "assets/videos/coffee-date.mp4", poster: null, note: "The queue was worth it." },
    { title: "Make a wish", kind: "Birthday", date: "2026-04-10", src: "assets/videos/birthday-candles.mp4", poster: null, note: "The second the candles came on." },
    { title: "Diyas on the balcony", kind: "Special", date: "2026-11-08", src: "assets/videos/diwali-diyas.mp4", poster: null, note: "Short, soft, and ours." }
  ],

  /* ---------- Little things ----------
     type "who":  answer is "a", "b" or "both" (viewer guesses first).
     type "text": answer is any short text.                                                */
  little: [
    { type: "who",  q: "Who apologises first?",         answer: "a", note: "Aarav, usually within six minutes." },
    { type: "who",  q: "Who gets angry first?",         answer: "b", note: "Meera. It never lasts past dessert." },
    { type: "who",  q: "Who is always late?",           answer: "b", note: "'Five minutes' means twenty." },
    { type: "who",  q: "Who takes more selfies?",       answer: "both", note: "Our camera roll has 3,000 near-duplicates." },
    { type: "text", q: "Our funniest moment",           answer: "The dhoti and the bicycle.", note: "October 11, Hampi." },
    { type: "text", q: "Our favourite food",            answer: "Hot masala dosa at midnight.", note: "Any place that's open." },
    { type: "text", q: "Our favourite place",           answer: "Anywhere with a window seat.", note: "Hampi comes close." },
    { type: "text", q: "The word we say most",          answer: "'Okay, five more minutes'", note: "It's never five." },
    { type: "text", q: "Our silliest nickname",         answer: "Dosa & Pickle", note: "Do not ask who is who." },
    { type: "text", q: "Our song",                      answer: "'Tum Se Hi' on repeat", note: "Played at least once a day." }
  ],

  /* ---------- Special days ---------- */
  specialDays: [
    { date: "2026-01-03", title: "Our first date", note: "Filter coffee, a long bench, and two hours that felt like twenty minutes.", photo: "assets/photos/coffee-kiss.jpg" },
    { date: "2026-02-14", title: "Valentine's Day", note: "The queue, the cold coffee, the evening we didn't want to end.", photo: "assets/photos/dinner-date.jpg" },
    { date: "2026-04-10", title: "Meera's birthday", note: "Surprise! Twelve friends and a very bad poker face.", photo: "assets/photos/birthday-her.jpg" },
    { date: "2026-08-23", title: "Aarav's birthday", note: "You made a cake. It was lopsided. It was perfect.", photo: "assets/photos/birthday-him.jpg" },
    { date: "2026-11-08", title: "Diwali", note: "Our first festival of lights, together.", photo: "assets/photos/diwali-diyas.jpg" },
    { date: "2026-12-14", title: "Our first anniversary", note: "One year of choosing each other. Every single day.", photo: "assets/photos/couple-embrace-sunset.jpg" }
  ],

  /* ---------- If I could relive one day ---------- */
  reliveDay: {
    date: "2026-10-12",
    title: "If I could relive one day",
    intro: "It would be Hampi. Not because everything went right, but because everything that went wrong turned into the best part.",
    moments: [
      { time: 6,  text: "Dawn. We rented two creaky bicycles and promised not to race. We raced." },
      { time: 10, text: "Ruin after ruin, and you reading every board aloud in a museum-guide voice." },
      { time: 13, text: "Lunch of banana-leaf thali. You stole half of mine and called it 'sharing'." },
      { time: 16, text: "Thunder. Then rain. Then the two of us inside a thousand-year-old stone hall." },
      { time: 19, text: "Golden hour on the river. You said, 'Imagine the stories this place has heard.'" },
      { time: 22, text: "Wet shoes, a warm room, and the feeling that nothing could be better." }
    ],
    closing: "If I could live only one day twice, I'd pick this one, with you."
  },

  /* ---------- Scrapbook (drag-and-shuffle page; photos come from the gallery) ---------- */
  scrapbook: {
    title: "Our scrapbook",
    hint: "Drag the photos around, or shuffle to lay out a new page.",
    notes: ["our song: Tum Se Hi", "best day: 12 October", "coffee, always", "five more minutes"]
  },

  /* ---------- Open when... (sealed notes). unlock: optional "YYYY-MM-DD" keeps one sealed until that day ---------- */
  openWhen: [
    { when: "you miss me", text: ["Close your eyes for ten seconds.", "I am thinking of you right now, probably smiling about something ridiculous you said last week.", "Distance is only a number of minutes. Call me. I'll pick up on the first ring.", "Yours, always"] },
    { when: "you can't sleep", text: ["Take a slow breath in, and out.", "Remember Coorg, the radio, the hairpin bends and your terrible singing. Hold that picture until your eyes get heavy.", "Tomorrow I'll bring the coffee. Sleep now.", "Goodnight, my love"] },
    { when: "we've had a fight", text: ["I'm sorry before I even know whose fault it was.", "Meet me at the bench. I'll be the one pretending not to look at you.", "We are an 'us' first and a disagreement second.", "Already walking over"] },
    { when: "you need a laugh", text: ["Say it with me: 'Dosa and Pickle'.", "Now remember the dhoti and the bicycle. You are not allowed to stay sad after that.", "Love you, silly"] },
    { when: "it's Valentine's Day 2027", unlock: "2027-02-14", text: ["You waited for this one, and that's very you.", "A year ago we queued for an hour for coffee and it was the best date ever. Let's do it again.", "Happy Valentine's, always"] }
  ],

  /* ---------- Dreams for next year (visitors can tick them off; ticks are saved on their own phone) ---------- */
  dreams: {
    title: "Dreams for 2027",
    items: ["Watch a sunrise from a hilltop we've never climbed", "Take another trip with no plan", "Learn to cook one dish together", "Dance at a friend's wedding", "Write each other a letter every month", "See snow together", "Visit five temples on our list", "Say yes to one scary thing, together"]
  },

  /* ---------- Messages ---------- */
  letters: [
    { from: "Aarav", to: "Meera", text: [
        "Meera,",
        "I used to think memories were things you keep. Photographs, tickets, a pressed flower. This year taught me that memories are things you are inside of.",
        "I am inside every one of these days with you: the beach, the bench, the thunderstorm in Hampi. And on the days when nothing happened, I was still inside a memory, because you were there.",
        "Thank you for your patience, your laughter, and your terrible taste in horror movies. I would choose all of it again.",
        "Always yours,",
        "Aarav" ] },
    { from: "Meera", to: "Aarav", text: [
        "Aarav,",
        "You will never admit that you are the romantic one of us, so I'll say it for you.",
        "You remember small things: how I take my coffee, the name of my childhood dog, the song from the first night. You make a home out of ordinary days.",
        "Thank you for the long drives, the short fights, the long apologies and the longest hugs. I never knew I could feel this safe.",
        "Here's to the next year, and the one after that.",
        "Meera" ] }
  ],
  favouriteMessages: [
    { from: "a", date: "2026-01-14", text: "I'm still thinking about the beach. Can we do that again, like, every week?" },
    { from: "b", date: "2026-01-14", text: "Only if you carry the sandals this time." },
    { from: "b", date: "2026-09-06", text: "I'm sorry. The bench was cold. Come sit with me?" },
    { from: "a", date: "2026-09-06", text: "Already walking over." },
    { from: "a", date: "2026-10-12", text: "Best. Day. Ever." }
  ],
  promises: [
    "To always come back to the bench.",
    "To plan one trip a year that has no plan.",
    "To keep saying 'five more minutes' and meaning it.",
    "To say sorry sooner, and thank you more often.",
    "To keep this page, and add to it, every year."
  ],

  /* ---------- Soundtrack ----------
     src: path to a song you have rights to use (e.g. "assets/audio/song.mp3").
     Leave src null to use the soft built-in demo ambience.                                 */
  soundtrack: [
    { role: "Our favourite song",            title: "Tum Se Hi",         artist: "Mohit Chauhan", src: null, why: "It was playing in the car on our very first long drive." },
    { role: "The song that is you",          title: "Khwaja Mere Khwaja", artist: "A. R. Rahman", src: null, why: "Because it sounds the way your laugh feels." },
    { role: "The one from Hampi",            title: "Raabta",             artist: "Arijit Singh", src: null, why: "The rain, the ruins, the radio in the auto." },
    { role: "Our wedding-dance dream",       title: "Perfect",            artist: "Ed Sheeran",   src: null, why: "A promise for later." }
  ],

  /* ---------- Recap overrides (optional) ----------
     Everything is counted automatically from your lists above.
     Leave favouriteMonth / memorableDay empty to compute them.                              */
  recap: { favouriteMonth: "", memorableDay: "", extras: [] },

  /* ---------- Ending ---------- */
  ending: {
    gift: { label: "A small gift is waiting", message: "You are my favourite person, my favourite place, and my favourite memory. See you in 2027." },
    headline: "2026 was beautiful because we had each other.",
    line: "This chapter ends here, but our story doesn't.",
    button: "Replay our memories"
  }
};
