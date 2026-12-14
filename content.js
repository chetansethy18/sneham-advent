/* =========================================================
   ALL TEXT + PHOTOS LIVE HERE. Edit freely.
   Telugu line with English on tap:  [[telugu text|english text]]
   ========================================================= */

const CONFIG = {
  year: 2026,
  month: 11,                 // 0 = Jan ... 11 = Dec
  santaName: "Chetan",
  santaEmoji: "🤜",
  // Optional: your WhatsApp number with country code, no + or spaces (e.g. "919876543210").
  // Leave "" to hide the button on Dec 25.
  whatsapp: "",
  // Secret link to test everything early:  yoursite.vercel.app/?preview=santa
  previewKey: "santa",
};

/* ---------- PHOTOS (put files in /photos) ---------- */
const PHOTOS = {
  convocation: "photos/convocation.jpg",   // Memory Frame (unlocks piece by piece, Dec 19–24)
  puzzle: "photos/puzzle.jpg",             // Dec 24 puzzle (her best photo, square works best)
  santa: "photos/santa.jpg",               // Dec 25 reveal (your photo, or the two of you at convocation)
  gallery: [
    { src: "photos/her1.jpg", cap: "[[Ee navvu ki copyright undali.|This smile should have a copyright.]]" },
    { src: "photos/her2.jpg", cap: "Einstein hair, Einstein birthday. [[Coincidence? Kaadu.|Coincidence? No.]]" },
    { src: "photos/her3.jpg", cap: "[[Ee photo lo nuvvu chaala prashantham ga unnav.|You look so at peace in this one.]]" },
    { src: "photos/convo1.jpg", cap: "DIAT. [[Rendu samvatsaralu, oke campus.|Two years, same campus.]]" },
    { src: "photos/convo2.jpg", cap: "Convocation. [[Konni nimishalu. Chaala gurthu.|A few minutes. Long memory.]]" },
    { src: "photos/her4.jpg", cap: "[[Main character. Anthe.|Main character. That's it.]]" },
  ],
};

/* ---------- HOME PAGE ---------- */
const HOME = {
  heroLine: "[[Nuvvu evariki gurthu levu anukunnava? Okaru gurthupettukunnaru.|Did you think nobody remembers you? Someone did.]]",
  intro: `
    <p>[[Nijam cheppalante, ee website oka chinna thank you.|Honestly, this website is a small thank you.]]</p>
    <p>[[Convocation roju manam matladindi konchem sepe. Kaani adi naaku gurthundi poyindi.|We only talked for a little while on convocation day. But it stayed with me.]]</p>
    <p>You once asked, <em>"2 saal kaha the? Pehle milte toh mazaa aata."</em> This is my answer: slowly, one door a day.</p>
    <p>[[Rojuki oka thalupu terustundi. Tondarapadaku. Prathi okkati nee kosame.|One door opens every day. Don't rush. Every single one is only for you.]]</p>
    <p>[[Chadivaka, roju antha konchem aalochinchu.|After you read it, carry it with you through the day.]]</p>
    <p class="sign">— Your Secret Santa 🎅</p>`,
  doorsTitle: "[[Edu thalupulu|Seven doors]]",
  frameTitle: "[[Gnapakala frame|The Memory Frame]]",
  frameSub: "[[Prathi roju oka mukka. Edu rojulu ayyaka, motham kanipistundi.|One piece every day. After seven days, you'll see the whole thing.]]",
  frameIncomplete: "[[Inka konni mukkalu migilunnayi…|A few pieces are still missing…]]",
  frameComplete: "[[Frame complete. Kaani oka photo inka teeyaledu…|The frame is complete. But one photo hasn't been taken yet…]]",
  galleryTitle: "[[Nuvvu, naa kallatho|You, through my eyes]]",
  foot: "[[Jagrattha ga undu. Soup taagu. Navvutu undu.|Take care. Drink your soup. Keep smiling.]] 🍲",
  lockedMsg: "[[Oopika. Ee thalupu inka terava ledu.|Patience. This door hasn't opened yet.]]",
};

/* ---------- THE 7 DAYS ---------- */
const DAYS = [
  {
    day: 19, game: "notebook", icon: "📓",
    title: "Santa's Notebook",
    te: "[[Nenu gamaninchina vishayalu|Things I noticed]]",
    letter: `
      <p>You said, <em>"23 ki hoon, not one crush, not one relationship."</em> As if nobody ever looked properly.</p>
      <p>[[Gamaninchaaru. Nuvvu chudaledu anthe.|Someone did notice. You just didn't see it.]]</p>
      <p>[[Ee cards scratch cheyyi. Chinna vishayalu, kaani prathi okkati dachukunnanu.|Scratch these cards. They're small things, but I kept every one of them.]]</p>`,
    cards: [
      "[[Bindaas ga matladatav. Kaani lopala chaala soft.|You talk without any fear. But inside, you're really soft.]]",
      "Einstein hair. Einstein birthday (Pi Day!). Maths department. [[Idi coincidence kaadu, idi design.|This isn't coincidence. It's design.]]",
      "\"Pardon my Hindi.\" Honestly? [[Nee Hindi perfect Hindi kanna baagundi.|Your Hindi is better than perfect Hindi.]]",
      "[[Nuvvu bhayapadavu. Konchem ekkuva aalochistav anthe. Adi balaheenatha kaadu, adi care.|You're not afraid. You just think a little extra. That's not weakness. That's care.]]",
      "One message put you in shock for 2 minutes. [[Ante, ninnu evaru sarigga pogadaledu. Ippatinundi nenu chepta.|That means nobody praised you properly. From now on, I will.]]",
      "ChatGPT said <em>\"mehnat ka phal: Prerana.\"</em> [[Adi kooda oppukundi.|Even it agrees.]] 😄",
    ],
    after: `
      <p>[[Chinna chinna vishayalu gurthupettukovadam naa alavatu.|Remembering small things is a habit of mine.]]</p>
      <p>[[Kaani nee vishayam lo, adi chaala easy ga jarigindi.|But with you, it happened without any effort.]]</p>
      <p>Most people wait to be noticed by everyone. [[Okkaru sarigga chuste chaalu.|One person seeing you properly is enough.]]</p>`,
    clue: "Santa was on the same campus as you for two whole years and never once said hi.",
    question: "What's one thing about you that people never notice, but you wish they did?",
    teaser: "[[Repu: nuvvu eppudu odipovu ani annav kada. Chuddam.|Tomorrow: you said you never lose, right? Let's see.]]",
  },
  {
    day: 20, game: "baazigar", icon: "⭐",
    title: "Baazigar",
    te: "[[Nuvvu odipovu kada?|You never lose, right?]]",
    letter: `
      <p><em>"Main kabhi nahi haarti, sir."</em> You said that like a challenge.</p>
      <p>[[Sare. Ikkada Santa score undi. Daanni kottu.|Fine. Santa's score is right here. Beat it.]]</p>
      <p>Tap the stars before they disappear. You've got 20 seconds.</p>`,
    after: `
      <p>[[Mundu padinaa, malli lechav. Adhe nuvvu.|Even if you fell first, you got back up. That's you.]]</p>
      <p><em>"Haarkar jeetne wale ko Baazigar kehte hain."</em> You said it, and you just lived it.</p>
      <p>Life will throw harder rounds than this one. [[Prathi round lo, nenu nee side untanu.|In every round, I'll be on your side.]]</p>`,
    clue: "Santa lives in a city where the sea wakes up before everyone else.",
    question: "What's one fight you're quietly winning right now that nobody knows about?",
    teaser: "[[Repu: oka addam. Andulo nijamaina nuvvu.|Tomorrow: a mirror. And the real you inside it.]]",
  },
  {
    day: 21, game: "mirror", icon: "🪞",
    title: "Addam",
    te: "[[Addam abaddham cheppadu|The mirror doesn't lie]]",
    letter: `
      <p>People hand us labels, and we carry them around like they're ours.</p>
      <p>[[Ee addam meeda unna padalu, avi nuvvu kaadu.|The words on this mirror aren't you.]]</p>
      <p>[[Okkokkati tap cheyyi. Kinda nijam undi.|Tap each one. The truth is underneath.]]</p>`,
    labels: [
      ["Too much", "Full of life"],
      ["Overthinker", "Deep thinker who cares"],
      ["Lazy Saturdays", "Knows how to rest"],
      ["Moody", "Honest with her heart"],
      ["Not anyone's type", "Rare edition, her own type"],
      ["Chubby cheeks", "Cheeks made for laughing"],
    ],
    mirrorTruth: "[[Nuvvu unnattu gaane chaalu.|You're enough, exactly as you are.]]",
    after: `
      <p>Planning to be a baddie by March? Go for it, as long as it's for <em>you</em>. [[Evari kosamo maaradaniki kaadu.|Not to change for anyone else.]]</p>
      <p>Being comfortable in your own skin and happy at the same time is something most people spend years looking for. You already have it.</p>
      <p>[[Comfortable ga, santoshamga unna nuvvu. Adhe asalaina glow.|You, comfortable and happy. That's the real glow.]] ✨</p>`,
    clue: "Santa wakes up at 4 AM just to watch the sun rise over the sea.",
    question: "What's one thing you love about yourself but never say out loud?",
    teaser: "[[Repu: nee aalochanalu naaku ivvu.|Tomorrow: hand your thoughts to me.]]",
  },
  {
    day: 22, game: "lanterns", icon: "🏮",
    title: "Lagaam",
    te: "[[Aalochanalu naaku ivvu|Give me the reins]]",
    letter: `
      <p>You said, <em>"Thoda overthink kar leti hoon, par darti nahi hoon."</em> I believe you.</p>
      <p>[[Kaani bharam okkarave mosukovaali ani ledu.|But nobody said you have to carry the weight alone.]]</p>
      <p>Write down whatever keeps running in your head. Each thought becomes a lantern. Then let it go, slowly.</p>`,
    suggestions: [
      "What if people misunderstand me?",
      "What if I lose people I care about?",
      "Am I enough?",
      "What if the right person never comes?",
    ],
    after: `
      <p>[[Lagaam ivvamani adiganu. Nuvvu icchav. Thank you.|I asked for the reins. You handed them over. Thank you.]]</p>
      <p>About that fear of losing friends over a misunderstanding, here's my side of it:</p>
      <p>[[Nuvvu ghost ayina, nenu kopam padanu. Wait chestanu.|Even if you go ghost, I won't be angry. I'll wait.]]</p>
      <p>Tantrik ban ke dhoond lunga, remember? 👻</p>`,
    clue: "Santa's home is right on the Telangana border. That's why Telugu feels a little like home.",
    question: "Which thought, if it disappeared tomorrow, would make you feel the lightest?",
    teaser: "[[Repu: oka Sanivaram. Nuvve plan cheyyi.|Tomorrow: one Saturday. You plan it.]]",
  },
  {
    day: 23, game: "saturday", icon: "🎟️",
    title: "Oka Sanivaram",
    te: "[[Pune lo oka Sanivaram|One Saturday in Pune]]",
    letter: `
      <p>You said everyone around you has their own plans. So Saturdays mean sleep, series and good food. Nothing wrong with that.</p>
      <p>[[Kaani okka Saturday, nee kosame, evaraina plan cheste?|But what if someone planned one Saturday just for you?]]</p>
      <p>Pick what you'd love. I'm taking notes. 📝</p>`,
    plan: [
      { slot: "Morning", opts: ["🌅 Sunrise walk", "😴 Sleep till 12, no judgement", "☕ Slow chai somewhere quiet"] },
      { slot: "Food", opts: ["🥟 Raj kachori hunt", "🍲 Hot soup (for that cough)", "🍜 Street food crawl"] },
      { slot: "Afternoon", opts: ["📚 Bookstore wandering", "🎬 A movie, Telugu with subtitles", "🚲 Explore the city, phone in pocket"] },
      { slot: "Evening", opts: ["🌇 Hilltop sunset", "🎄 Christmas lights walk", "🗣️ Tea and talk till late"] },
    ],
    after: `
      <p>[[Ee ticket ki expiry ledu.|This ticket has no expiry date.]]</p>
      <p>Screenshot it and keep it. One day someone will show up in Pune and say, <em>"Ticket please."</em> 🎟️</p>
      <p>[[Ontari Saturdays ki chinna break.|A small break from lonely Saturdays.]]</p>`,
    clue: "Santa understands Telugu from movies… but still couldn't decode \"manchi baludu\".",
    question: "If someone planned a whole Saturday just for you, which single moment would make you smile the most?",
    teaser: "[[Repu: konni vishayalu time teesukuntayi. Kaani sariga fit avutayi.|Tomorrow: some things take time. But they fit perfectly.]]",
  },
  {
    day: 24, game: "puzzle", icon: "🧩",
    title: "Samayam",
    te: "[[Samayam, vidhi|Time and destiny]]",
    letter: `
      <p>You said, <em>"Time and destiny bina bulaye bhi aa jaate hain."</em></p>
      <p>[[Nenu kooda nammutanu. Kaani konchem help chesthe tappu ledu.|I believe it too. But a little help never hurts.]]</p>
      <p>Put the pieces back together. Tap one tile, then another, to swap them.</p>`,
    timeline: [
      "Two years: same campus, different paths.",
      "One convocation: a few minutes, one real conversation.",
      "Three weeks: wondering whether to text.",
      "One message: two minutes of shock 😄",
      "And now: you, reading this on Christmas Eve.",
    ],
    after: `
      <p>[[Rendu samvatsaralu ekkada unnav ani adigav.|You asked where I was for two years.]]</p>
      <p>[[Ekkadiki vellaledu. Konchem late ga vachanu, anthe.|I wasn't anywhere else. I just came a little late.]]</p>
      <p><em>Der se aaye, par durust aaye.</em></p>`,
    clue: "Santa is the one who texts first. Every single time. (The game began on 14 Dec.)",
    question: "Do you really believe the right people come at the right time?",
    teaser: "[[Repu Christmas. Repu nenu evaro telustundi.|Tomorrow is Christmas. Tomorrow you'll know who I am.]]",
  },
  {
    day: 25, game: "reveal", icon: "🎁",
    title: "Nenu",
    te: "[[Ninnu gurthupettukunnavaadu|The one who remembered you]]",
    letter: `
      <p>[[Ee roju thalupu venakaala, nenu unnanu.|Behind today's door, it's me.]]</p>
      <p>Tap the gift.</p>`,
    reveal: `
      <p>Prerana,</p>
      <p>Convocation lasted a few minutes. Somehow those minutes stayed with me. I'm not good at formalities, as you know by now. I just say what I feel.</p>
      <p>[[Evariki gurthu levu anukunnav. Nenu gurthupettukunnanu.|You thought nobody remembered you. I did.]]</p>
      <p>[[Nuvvu odipovu.|You don't lose.]] [[Nuvvu unnattu gaane chaalu.|You're enough as you are.]] [[Nuvvu ontari kaadu.|You're not alone.]]</p>
      <p>And you were right about one thing: <em>"Pehle milte toh mazaa aata."</em> We can't get those two years back. [[Kaani munduku unna samvatsaralu manave.|But the years ahead are still ours.]]</p>`,
    answersIntro: "[[Ee vaaram nuvvu raasina answers. Avi nee phone lone unnayi, nenu chadavalenu.|The answers you wrote this week. They stay on your phone. I can't read them.]]<br><br>[[Avi naaku message lo kaadu, edurugaa cheppu.|Tell me these face to face, not over a message.]]",
    emptyPhoto: "[[Mana first photo. Inka teeyaledu.|Our first photo. Not taken yet.]]",
    emptyPhotoSub: "Pune? Your call. 📸",
    pactTitle: "[[Sneham Oppandam|The Friendship Pact]]",
    pact: [
      "Ghost mode is allowed. No hard feelings. Just \"busy hoon\" is enough.",
      "Misunderstanding? Ask directly first. No overthinking alone.",
      "Santa texts first. Always. (The bet is still on though 😉)",
      "Telugu classes on weekends. Fee: one raj kachori.",
      "The Saturday ticket stays valid. No expiry.",
      "[[Ee sneham lo formalities levu.|There are no formalities in this friendship.]]",
    ],
    sealed: "[[Deal pakka. Merry Christmas, Prerana.|Deal sealed. Merry Christmas, Prerana.]] 🤜🤛",
    closing: "[[Santoshamga undu. Nenu unnanu.|Stay happy. I'm here.]]",
  },
];
