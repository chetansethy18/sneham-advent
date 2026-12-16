/* =========================================================
   ALL TEXT + PHOTOS LIVE HERE. Edit freely.
   Telugu line, English on tap:   [[telugu text|english text]]
   Her exact message (bubble):    {{her message}}
   Santa's reply (bubble):        {{me:reply}}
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
  santa: "photos/santa.jpg",               // Dec 25 reveal (optional: add your own photo with this name)
  mirror: "photos/minime.jpg",             // Dec 21: appears inside the mirror
  techgenius: "photos/techgenius.jpg",     // Dec 19 after-note
  wall: "photos/wall.jpg",                 // Dec 20 after-note
  // Each photo stays locked until its day's door is completed (unlock = day number)
  gallery: [
    { src: "photos/techgenius.jpg", unlock: 19, cap: "Future CEO. [[Idi already decide ayipoyindi.|That's already decided.]]" },
    { src: "photos/wall.jpg", unlock: 20, cap: "[[Odipovadam ane maate ledu.|Losing isn't even an option.]]" },
    { src: "photos/minime.jpg", unlock: 21, cap: "Little Me… Big Drama! [[Main character. Anthe.|Main character. That's it.]]" },
    { src: "photos/convocation.jpg", unlock: 24, cap: "DIAT. [[Degree chetilo, navvu mukham meeda.|Degree in hand, smile on face.]]" },
    { src: "photos/stickers.jpg", unlock: 25, cap: "[[Nee badges. Anni nijame.|Your badges. Every one is true.]] 🏅" },
    { src: "photos/star.jpg", unlock: 101, label: "Jan 1", cap: "The Star. [[Ee samvatsaram nee di.|This year is yours.]] 🌟" },
  ],};

/* ---------- HOME PAGE ---------- */
const HOME = {
  // typed out like a message on the opening screen (#1)
  heroQuote: "I didn’t know ki jo uss din baath kiya tha usse thum yaad bhi rakhoge mujhe",
  heroLine: "[[Gurthu pettukunnanu. Prathi maata.|I did remember. Every word.]]",
  intro: `
    <p>[[Nijam cheppalante, ee website oka chinna thank you.|Honestly, this website is a small thank you.]]</p>
    <p>That first message? You replied:</p>
    {{Hi toh boltha yaar}}
    {{Darr gayi ki kisse mssg aagaya}}
    <p>[[Bhayapadaku. Ee saari, nenu ninnu bhayapettanu, aalochimpajestanu anthe.|Don't worry. This time I won't scare you, I'll just make you think.]] 😄</p>
    <p>And then you asked the question I haven't stopped thinking about:</p>
    {{Par 2 saal kaha gaye the yaar thum pehle milthe toh mazaa aajaatha}}
    <p>[[Aa prashnaki samadhanam okka maatalo cheppalenu. Anduke edu thalupulu.|I can't answer that question in one line. That's why there are seven doors.]]</p>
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
      <p>One line of yours stayed with me longer than the rest:</p>
      {{23 ki hoon not one crush not one relationship}}
      <p>You wrote it like it was proof that nobody ever looked properly.</p>
      <p>[[Gamaninchaaru. Nuvvu chudaledu anthe.|Someone did notice. You just didn't see it.]]</p>
      <p>[[Ee cards scratch cheyyi. Prathi card lo nee maate, daaniki naa samadhanam.|Scratch these cards. Each one holds your own words, and my answer to them.]]</p>`,
    cards: [
      `{{Mere Baal Einstein ki thara dikhthe hain}}{{me:Einstein's hair was never neat either. [[Gnanam ekkuva unnappudu, juttu maata vinadu.|When there's too much brilliance inside, the hair stops listening.]]}}`,
      `{{Pardon my Hindi typing Abhi aadath nahi lagi Hindi main type karna}}{{me:[[Kshamincha valasindi emi ledu.|There's nothing to forgive.]] Your "thak" and "hotha" made me smile more than perfect Hindi ever could.}}`,
      `{{Toh main shock main thi 2 min}}{{me:Two minutes of shock over one honest message means nobody told you nice things often enough. [[Ippatinundi nenu chepta.|From now on, I will.]]}}`,
      `{{Bindaas baath karthi hoon par insaan hoon}}{{me:[[Bindaas ga matladatav, kaani lopala chaala soft.|You talk without fear, but inside you're really soft.]] Both are true. Both are you.}}`,
      `{{Main kisise nahi darthi thoda overthink karlethi hoon}}{{me:[[Adi balaheenatha kaadu, adi care.|That's not weakness. That's care.]] People who overthink are usually the ones who care the most.}}`,
      `{{Mehnath ka phal kya patha Kaisa hotha hain}}{{me:ChatGPT already answered that one: <em>mehnat ka phal = Prerana</em>. [[Nenu kooda oppukuntanu.|I agree with it.]] 😄}}`,
    ],
    after: `
      <p>[[Chinna chinna vishayalu gurthupettukovadam naa alavatu.|Remembering small things is a habit of mine.]]</p>
      <p>[[Kaani nee vishayam lo, adi chaala easy ga jarigindi.|But with you, it happened without any effort.]]</p>
      <p>You don't need the whole world to notice you. [[Okkaru sarigga chuste chaalu.|One person seeing you properly is enough.]]</p>
      <figure class="inline-photo"><img src="photos/techgenius.jpg" alt="Little Tech Genius" loading="lazy"><figcaption>Little Tech Genius 👑</figcaption></figure>
      <p>One more thing I noticed: that little genius already has a checklist. Build Cool AI ✓ Learn More ✓ Travel the World ✓ Be Happy ✓</p>
      <p>[[Modati moodu nee pani. Aa chivari checkbox eppudu tick lo undela chudatam, naa pani.|The first three are your job. Keeping that last checkbox ticked forever is mine.]]</p>`,
    clue: "Santa was on the same campus as you for two whole years and never once said hi.",
    question: "What's one thing about you that people never notice, but you wish they did?",
    teaser: "[[Repu: nuvvu adugu, nenu cheptha. Telugu lo.|Tomorrow: you ask, I answer. In Telugu.]]",
  },
  {
    day: 20, game: "qa", icon: "🎡",
    title: "Sawaal Jawaab",
    te: "[[Nuvvu adugu, nenu cheptha|You ask, I answer]]",
    letter: `
      <p>Remember our Telugu rapid fire? You gave marks like a strict teacher:</p>
      {{Correct answer 50 points}}
      <p>Today the chair flips. [[Nuvvu adugu, nenu cheptha. Anni Telugu lone.|You ask, I answer. All in Telugu.]]</p>
      <p>Spin the wheel. Five questions. Santa can't skip a single one.</p>
      {{Aur main kabhi nahi haarthi sir}}
      <p>[[Chuddam, ee roju evaru siggu padataro.|Let's see who blushes first today.]] 😄</p>`,
    startQuote: "Dekhthe hain kaun haar maanega",
    qa: [
      { q: "[[Nannu first time chusinappudu em anukunnav?|What did you think when you first saw me?]]",
        a: "[[\"Ee ammayi navvu chala dangerous\" anukunna.|I thought, \"this girl's smile is dangerous.\"]] 😄" },
      { q: "[[Naalo neeku em nachindi?|What do you like about me?]]",
        a: "[[Nee bindaas maatalu. Inka nee buggalu, kaani adi secret.|Your fearless talk. And your cheeks, but that's a secret.]] 🤫" },
      { q: "[[Nenu ghost aithe em chestav?|What will you do if I go ghost?]]",
        a: "[[Tantrik ga maari nee venakale vasta. Raj kachori tho.|I'll turn tantrik and come after you. With raj kachori.]] 👻" },
      { q: "[[Nuvvu nannu miss avuthunnava?|Are you missing me?]]",
        a: "[[Ledu ani cheppali anukunna. Kaani nenu abaddham cheppanu kada.|I wanted to say no. But I don't lie, remember?]] 😌" },
      { q: "[[Mana friendship lo boss evaru?|Who's the boss in our friendship?]]",
        a: "[[Nuvve. Nenu just Santa ni.|You. I'm just Santa.]] 👑" },
    ],
    after: `
      <p>Five questions, zero skips. And you? You'd already told me how you play:</p>
      {{Haarne se darr nahi lagtha sahab}}
      {{Haarkar jithne vaale ko baazigar kehthe hain}}
      <p>You said it, and then you lived it. [[Mundu padinaa, malli lechav. Adhe nuvvu.|Even if you fell first, you got back up. That's you.]]</p>
      <p>Life will throw harder rounds than this one. [[Prathi round lo, nenu nee side untanu.|In every round, I'll be on your side.]]</p>
      <figure class="inline-photo wide"><img src="photos/wall.jpg" alt="If you knew you could not fail, what would you want to do?" loading="lazy"></figure>
      <p>You've already proved you don't lose. So this wall's question is really for you.</p>
      <p>[[Jawabu tondaraga ivvaku. Roju antha aalochinchu.|Don't answer quickly. Think about it all day.]]</p>`,
    clue: "Santa lives in a city where the sea wakes up before everyone else.",
    question: "If you knew you could not fail, what would you want to do?",
    teaser: "[[Repu: oka addam. Andulo nijamaina nuvvu.|Tomorrow: a mirror. And the real you inside it.]]",
  },
  {
    day: 21, game: "mirror", icon: "🪞",
    title: "Addam",
    te: "[[Addam abaddham cheppadu|The mirror doesn't lie]]",
    letter: `
      <p>People hand us labels, and we carry them around like they're ours. You carry them with a smile, but you carry them.</p>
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
      <p>About those cheeks, you already settled it yourself:</p>
      {{Mera by default gaal hain}}
      {{Jab se paida hui}}
      {{me:Default settings are the best ones. [[Vaatini maarchaku.|Don't change them.]] 🧸}}
      <p>And the other promise you made:</p>
      {{Next march thak baddie ban jaungi dekh nah}}
      <p>Go for it, as long as it's for <em>you</em>. [[Evari kosamo maaradaniki kaadu.|Not to change for anyone else.]]</p>
      <p>Being comfortable in your own skin and happy at the same time is something most people spend years looking for. You already have it, today, before March.</p>
      <p>[[Comfortable ga, santoshamga unna nuvvu. Adhe asalaina glow.|You, comfortable and happy. That's the real glow.]] ✨</p>`,
    clue: "Santa wakes up at 4 AM just to watch the sun rise over the sea.",
    question: "What's one thing you love about yourself but never say out loud?",
    teaser: "[[Repu: nee aalochanalu naaku ivvu.|Tomorrow: hand your thoughts to me.]]",
  },
  {
    day: 22, game: "pop", icon: "🫧",
    title: "Lagaam",
    te: "[[Aalochanalu naaku ivvu|Give me the reins]]",
    letter: `
      {{Main nah kisise nahi darthi thoda overthink karlethi hoon par darthi nahi hoon}}
      {{So chill}}
      <p>I believe you. [[Kaani bharam okkarave mosukovaali ani ledu.|But nobody said you have to carry the weight alone.]]</p>
      <p>Those thoughts are floating up again. Pop them before they fill your head. Stuck? Hit <b>🪢 Lagaam</b> and hand them to me, they'll slow down.</p>`,
    bubbles: [
      ["Seen karke reply kyu nahi kiya?", "Busy tha, bas 🙂"],
      ["Maine kuch galat bola kya?", "Bilkul nahi"],
      ["Woh naraz hai kya?", "Nahi. Pucho, seedha 😊"],
      ["And misunderstandings ke wje se mujhe dosthon ko nahi Khoni hain", "Nahi khoyegi. Promise 🤜"],
      ["Bohoth kuch chal raha hain", "Ek ek karke. Saath mein"],
      ["Main kaafi hoon kya?", "Zyada se zyada ✨"],
      ["Agar koi nahi aaya toh?", "Aa gaya na. Dost ban ke"],
      ["Overthinking again…", "Lagaam mere paas hai 🪢"],
    ],
    after: `
      <p>[[Lagaam ivvamani adiganu. Nuvvu icchav. Thank you.|I asked for the reins. You handed them over. Thank you.]]</p>
      <p>You also told me this, almost like an apology in advance:</p>
      {{Agar by mistake like jaan boochke nahi by mistake ghost hogaya toh please don’t feel bad}}
      {{me:[[Nuvvu ghost ayina, nenu kopam padanu. Wait chestanu.|Even if you go ghost, I won't be angry. I'll wait.]] Tantrik ban ke dhoond lunga, remember? 👻}}
      <p>A friendship that breaks over one late reply was never a friendship. [[Idi alaa kaadu.|This one isn't like that.]]</p>`,
    clue: "Santa's home is right on the Telangana border. That's why Telugu feels a little like home.",
    question: "Which thought, if it disappeared tomorrow, would make you feel the lightest?",
    teaser: "[[Repu: oka Sanivaram. Nuvve plan cheyyi.|Tomorrow: one Saturday. You plan it.]]",
  },
  {
    day: 23, game: "saturday", icon: "🎟️",
    title: "Oka Sanivaram",
    te: "[[Pune lo oka Sanivaram|One Saturday in Pune]]",
    letter: `
      <p>This is how you described your weekends:</p>
      {{Ya toh Saturday poora din sothi hoon ya kuch series dekh lethi hoon masth khaana order karke}}
      {{Gaadi hotha toh nikal jaathi}}
      <p>Nothing wrong with rest. [[Kaani okka Saturday, nee kosame, evaraina plan cheste? Gaadi avasaram ledu.|But what if someone planned one Saturday just for you? No vehicle needed.]]</p>
      <p>Pick what you'd love. I'm taking notes. 📝</p>`,
    plan: [
      { slot: "Morning", opts: ["🌅 Sunrise walk", "😴 Sleep till 12, no judgement", "☕ Slow chai somewhere quiet"] },
      { slot: "Food", opts: ["🥟 Raj kachori hunt", "🍲 Hot soup (for that cough)", "🍜 Street food crawl"] },
      { slot: "Afternoon", opts: ["📚 Bookstore wandering", "🎬 A movie, Telugu with subtitles", "🚲 Explore the city, phone in pocket"] },
      { slot: "Evening", opts: ["🌇 Hilltop sunset", "🎄 Christmas lights walk", "🗣️ Tea and talk till late"] },
    ],
    ticketValid: "Mera kya hain weekend pe free hee hoon",   // printed on the ticket
    ticketPunch: "Thu hee aaja pune",                       // the ticket's punch line
    after: `
      <p>You said it first, remember?</p>
      {{Thu hee aaja pune}}
      {{me:[[Ticket ready. Nenu vasthunna.|Ticket's ready. I'm coming.]] 🎟️}}
      <p>[[Ee ticket ki expiry ledu.|This ticket has no expiry date.]] Screenshot it and keep it. One day someone will show up in Pune and say, <em>"Ticket please."</em></p>
      <p>[[Ontari Saturdays ki chinna break.|A small break from lonely Saturdays.]]</p>`,
    clue: "Santa understands Telugu from movies… but still couldn't decode \"manchi baludu\" back then.",
    question: "If someone planned a whole Saturday just for you, which single moment would make you smile the most?",
    teaser: "[[Repu: konni vishayalu time teesukuntayi. Kaani sariga fit avutayi.|Tomorrow: some things take time. But they fit perfectly.]]",
  },
  {
    day: 24, game: "puzzle", icon: "🧩",
    title: "Samayam",
    te: "[[Samayam, vidhi|Time and destiny]]",
    letter: `
      <p>You said something I keep coming back to:</p>
      {{Time and destiny hain nah bina bulaye bhi aa jathe hain}}
      <p>[[Nenu kooda nammutanu. Kaani konchem help chesthe tappu ledu.|I believe it too. But a little help never hurts.]]</p>
      <p>Put the pieces back together. Tap one tile, then another, to swap them.</p>`,
    puzzleQuote: "Time lagega par woh bhi ho jayega",
    timeline: [
      "Two years: same campus, different paths.",
      "One convocation: a few minutes, one real conversation.",
      "{{Par ye mssg theen hafthe ke baad bheja}}",
      "One message: two minutes of shock 😄",
      "And now: you, reading this on Christmas Eve.",
    ],
    after: `
      <p>[[Rendu samvatsaralu ekkada unnav ani adigav.|You asked where I was for two years.]]</p>
      <p>[[Ekkadiki vellaledu. Konchem late ga vachanu, anthe.|I wasn't anywhere else. I just came a little late.]] <em>Der se aaye, par durust aaye.</em></p>
      <p>And this was your challenge on the very first day:</p>
      {{Dekhthe hain aaj ke baad tu mssg karega ki nahi}}
      {{me:Kiya. Karta rahunga. [[Prathi saari modati message naade.|The first message will always be mine.]]}}`,
    clue: "Santa is the one who texts first. Every single time.",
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
    nameQuote: "Chetan manchi baludu",   // shown under the name
    reveal: `
      <p>Prerana,</p>
      <p>Convocation lasted a few minutes. Somehow those minutes stayed with me. I'm not good at formalities, as you know by now. I just say what I feel.</p>
      <p>[[Evariki gurthu levu anukunnav. Nenu gurthupettukunnanu.|You thought nobody remembered you. I did.]]</p>
      <p>[[Nuvvu odipovu.|You don't lose.]] [[Nuvvu unnattu gaane chaalu.|You're enough as you are.]] [[Nuvvu ontari kaadu.|You're not alone.]]</p>
      <p>You were right about one thing: <em>"pehle milte toh mazaa aata."</em> We can't get those two years back. [[Kaani munduku unna samvatsaralu manave.|But the years ahead are still ours.]]</p>
      <p>You once told me:</p>
      {{Bade ache baath kar lethe ho tum}}
      {{me:[[Maatalu sulabham. Kalisi nadavadam asalu pani.|Talking is easy. Walking along together is the real thing.]]}}`,
    badgesTitle: "🏅 [[Nee badges|Your badges]]",
    badgesPhoto: "photos/stickers.jpg",
    badgesCaption: `
      <p>[[Prathi badge nuvvu sampadinchinde.|Every badge here, you earned yourself.]]</p>
      <p>Graduate ✓ Dream Big, Build Bigger ✓ AI ✓ Forever Student ✓ Explore More ✓ Learn, Grow, Achieve ✓ Kind Heart ✓</p>
      <p>And the one in the corner, hands folded? [[Adi nenu. Ee site nuvvu open chesinappudu naa mukham.|That's me. My face when you opened this site.]] 🙏😄</p>`,
    answersIntro: `
      {{Mujhe kisike baare main janana hain toh main usse se hee poochthi hoon}}
      <p>Then here's the deal. These are the answers you wrote this week. The ones you kept for yourself stay on your phone, and I can't read those. The ones you sent, I've read slowly, more than once.</p>
      <p>[[Avi naaku message lo kaadu, edurugaa cheppu.|Tell me these face to face, not over a message.]]</p>`,
    emptyPhoto: "[[Mana first photo. Inka teeyaledu.|Our first photo. Not taken yet.]]",
    emptyQuote: "But sometimes meeting is important",
    emptyPhotoSub: "Your words. Pune? Your call. 📸",
    pactTitle: "[[Sneham Oppandam|The Friendship Pact]]",
    pact: [
      "Ghost mode is allowed. No hard feelings. Just \"busy hoon\" is enough.",
      "Misunderstanding? Ask directly first. No overthinking alone.",
      "Santa texts first. Always.",
      "Telugu classes on weekends. Fee: one raj kachori.",
      "The Saturday ticket stays valid. No expiry.",
      "[[Ee sneham lo formalities levu.|There are no formalities in this friendship.]]",
    ],
    pactQuote: "Har kisike bass ki baath nahi hain mujhe jhelna",
    pactButton: "Jhel lunga 🤜",
    pactReply: "Jhel lo",
    sealed: "[[Deal pakka. Merry Christmas, Prerana.|Deal sealed. Merry Christmas, Prerana.]] 🤜🤛",
    closing: "[[Santoshamga undu. Nenu unnanu.|Stay happy. I'm here.]]",
  },
];

/* ---------- BONUS DOOR: opens on New Year's Day ---------- */
const BONUS = {
  day: 101, date: [2027, 0, 1],           // 1 Jan 2027 (month is 0-based: 0 = January)
  label: "1", mon: "Jan", game: "star", icon: "🌟",
  title: "The Star",
  te: "[[Kotha samvatsaram, kotha card|New year, new card]]",
  dateLabel: "January 1 · Happy New Year 🎆",
  lockedNote: "[[Kotha samvatsaram roju terustundi.|Opens on New Year's Day.]]",
  photo: "photos/star.jpg",
  letter: `
    <p>Happy New Year, Prerana. 🎆 [[Kotha samvatsaram, kotha pages.|A new year, fresh pages.]]</p>
    <p>Back in December, you made a promise:</p>
    {{Next march thak baddie ban jaungi dekh nah}}
    <p>March is just around the corner now. [[Ee samvatsaram modati roju, nee kosam oka card teesanu.|On the first day of this year, I drew a card for you.]] Tap it.</p>`,
  after: `
    {{me:Baddie ho ya na ho, March mein tum star hi rahogi. Yeh card proof hai. ⭐}}
    <p>XVII, The Star: hope, healing, and dreams coming true at the right time. The best card to start a year with.</p>
    <p>A star doesn't shine because it changed for someone. [[Adi alaane puttindi, merise kosam.|It was born that way, to shine.]]</p>
    <p>Look at the books beside her: Dream Big, Learn Always, Build, Be Happy. Your checklist from December, still there. [[Ee samvatsaram anni tick avvali.|This year, may every one of them get ticked.]]</p>
    <p>And that winding road up to the castle? [[Daari podavuga undochu. Kaani nuvvu ontariga nadavavu.|The road may be long. But you won't walk it alone.]]</p>
    <p>[[Nuthana samvatsara shubhakankshalu, Prerana.|Happy New Year, Prerana.]] 🌟</p>`,
  question: "This year, if you knew you could not fail, what's the first thing you'd start?",
};
