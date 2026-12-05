/**
 * ============================================================
 *  OUR LITTLE WORLD — data.js
 *  Edit ONLY this file to update all content on the site.
 *  Dates: "DD Month YYYY"   Times: "hh:mm AM/PM"
 * ============================================================
 */

window.SITE_DATA = {

  /* ----------------------------------------------------------
   * SITE CONFIG
   * ---------------------------------------------------------- */
  config: {
    herName:       "Fatima",
    herNameArabic: "\u0641\u0627\u0637\u0645\u06C1",
    siteTitle:     "Our Little World",

    // The date your relationship began (YYYY, MM-1, DD) — JS month is 0-indexed
    startDate: new Date(2025, 1, 21),

    // The date you plan to meet in person. Set to null to hide the countdown.
    meetDate: null,
    // meetDate: new Date(2025, 11, 25),

    // ── CALLIGRAPHY NAME IMAGE ──────────────────────────────
    // Path to the PNG of her name in Arabic calligraphy artwork.
    // Must be a transparent PNG (white or light artwork on transparent bg).
    // The site uses it as a CSS mask so you can recolor it freely.
    // If the file is missing the site falls back to text automatically.
    nameImage: "assets/fatima-calligraphy.png",

    // Color theme for the name artwork:
    //   "gold"  → warm gold (#f6c978) → blush pink (#ffd3dc) → white-pink (#fff1f4)
    //   "pink"  → deep pink (#ff6fa8) → blush (#ffd3dc) → white-pink (#fff1f4)
    nameStyle: "gold",

    // Path to background music. Leave "" to disable.
    musicSrc: "pics/song.mpeg",

    // Passcode lock. Leave "" to disable.
    // WARNING: NOT real security — just a soft diary gate.
    passcode: "",
  },

  /* ----------------------------------------------------------
   * HER NICKNAMES  (section: Her Names)
   * tag: "my fav" | "my loved one" | ""
   * ---------------------------------------------------------- */
  nicknames: [
    {
      name: "Bubu",
      tag:  "my fav",
      note: "Bubu \u2014 yeh naam sunke dil mein ek ajeeb si khushi hoti hai. Jab bhi yeh lafz zuban par aata hai, ek muskan apne aap chehra par aa jaati hai. Aap mere sabse khaas, sabse pyare 'Bubu' hain, aur hamesha rahein gi.",
    },
    {
      name: "Shehzadi",
      tag:  "my loved one",
      note: "Meri shehzadi \u2014 aap wakai meri duniya ki malika hain. Har baat mein ek shaan hai, ek ada hai jo sirf aap mein hai. Jab bhi aap ki yaad aati hai, dil ek mahal mein khud ko mehsoos karta hai.",
    },
    {
      name: "Moto",
      tag:  "",
      note: "Moto \u2014 yeh naam sunke khud ba khud muskurahat aa jaati hai. Aap ke is pyare se andaaz mein ek alag hi jaadu hai. Itna pyara naam, itni pyari insaan.",
    },
    {
      name: "Miss",
      tag:  "",
      note: "Miss \u2014 aap ko aik pal ke liye bhi miss karna bahut mushkil hota hai. Lekin is naam mein ek ajeeb sa meetha dard hai. Bas aap.",
    },
    {
      name: "Ma'am",
      tag:  "",
      note: "Ma'am \u2014 aap ki baat karna hi ek izzat ka ehsaas deta hai. Ek khaas andaaz, ek khaas anokhi shakhsiyat \u2014 bilkul aap jaisi.",
    },
    {
      name: "Guriya",
      tag:  "",
      note: "Guriya \u2014 aap ki masoomiyat, aap ka chehra, sab kuch ek pyari si guriya jaisa hai. Dil chahta hai bas pal bhar aap ko dekhta raha karun.",
    },
    {
      name: "Jaan",
      tag:  "",
      note: "Jaan \u2014 kyunke sach mein aap meri jaan hain. Is lafz mein poori duniya samaa jaati hai. Aap ke bina saans lena bhi adhoora lagta hai.",
    },
    {
      name: "Bablu",
      tag:  "",
      note: "Bablu \u2014 yeh ajeeb sa pyara naam jo sirf aap ke liye bana lagta hai. Jab main yeh naam leta hun, dil mein ek ghoonga sa warmth aata hai.",
    },
    {
      name: "Meri Piyari Churail",
      tag:  "",
      note: "Meri piyari churail \u2014 aap jitna bhi tang karain, jitna bhi satayein, phir bhi aap sab se pyari hain. Aap ki ye 'churail' wali ada bhi dil ko chhoo jaati hai. Hamesha.",
    },
  ],

  /* ----------------------------------------------------------
   * PHOTOS  (section: Memories)
   * Leave src "" to show CSS placeholder automatically.
   * ---------------------------------------------------------- */
  photos: [
    { src: "pics/firstdates.png",              caption: "Our first date \u2661",                         date: "", time: "" },
    { src: "pics/firttimeshesaidsir.png",      caption: "First time you called me 'Sir' \u2728",          date: "", time: "" },
    { src: "pics/firsttimeshesaidloveyou.png", caption: "First time you said 'I love you' \uD83D\uDC96", date: "", time: "" },
    { src: "pics/firstherloveyoutoo.png",      caption: "First time you said 'I love you too' \uD83D\uDC95", date: "", time: "" },
    { src: "pics/favmessagefromher.png",       caption: "My favourite message from you \uD83D\uDC8C",    date: "", time: "" },
    { src: "pics/hercutepromise.png",          caption: "Your cute little promise \uD83E\uDD1E\u2661",   date: "", time: "" },
    { src: "pics/firstvalentine.png",          caption: "Our first Valentine's Day \uD83C\uDF39",        date: "", time: "" },
    { src: "pics/herfirtbirthdaytogather.jpeg", caption: "Your first birthday together \uD83C\uDF82",    date: "", time: "" },
    { src: "pics/myfirstbirthday.png",         caption: "My first birthday with you \uD83C\uDF89",       date: "", time: "" },
  ],

  /* ----------------------------------------------------------
   * VIDEOS  (section: Videos)
   * youtube: YouTube video ID (optional, e.g. "dQw4w9WgXcQ")
   * Leave src and youtube "" for placeholder.
   * ---------------------------------------------------------- */
  videos: [
    { src: "pics/mynameinhermehndi.mp4", poster: "", youtube: "", title: "My name in your mehndi \u2661", date: "", time: "" },
    { src: "", poster: "", youtube: "", title: "Our first voice note",         date: "", time: "" },
    { src: "", poster: "", youtube: "", title: "The call I never forget",      date: "", time: "" },
    { src: "", poster: "", youtube: "", title: "You singing for me \uD83C\uDFB5", date: "", time: "" },
    { src: "", poster: "", youtube: "", title: "Late night laughs",            date: "", time: "" },
  ],

  /* ----------------------------------------------------------
   * NOTES  (section: Our Favourite Notes)
   * color: "pink" | "cream" | "lavender"
   * type: "note" | "checklist"
   * ---------------------------------------------------------- */
  notes: [
    {
      type:  "note",
      color: "pink",
      text:  "Tum se baat karna meri favourite therapy hai. Koi therapist nahi chahiye, bas tum.",
      date:  "10 April 2024",
      time:  "10:45 PM",
    },
    {
      type:  "note",
      color: "lavender",
      text:  "Jo khushi tum dete ho na, wo kisi cheez mein nahi milti. Bas aik tumhari 'hi' hi kaafi hai.",
      date:  "28 May 2024",
      time:  "08:20 PM",
    },
    {
      type:  "checklist",
      color: "cream",
      title: "Things I love about you \u2661",
      items: [
        "Your smile",
        "Your laugh \u2014 it heals me",
        "The way you talk",
        "Your stubbornness (yes, even that)",
        "How caring you secretly are",
        "Everything. Just everything.",
      ],
      date: "14 February 2025",
      time: "11:59 PM",
    },
    {
      type:  "note",
      color: "pink",
      text:  "Sone se pehle tumse baat na ho to neend bhi adhoori lagti hai. Tum meri routine ho, meri zaroorat ho.",
      date:  "07 July 2024",
      time:  "12:30 AM",
    },
    {
      type:  "note",
      color: "lavender",
      text:  "Duniya mein kaafi log hain, lekin tum ne sirf apni ek baat se hi sab se alag saabit kar diya. Tum khaas ho.",
      date:  "15 September 2024",
      time:  "09:00 PM",
    },
  ],

  /* ----------------------------------------------------------
   * MESSAGES  (section: For You)
   * ---------------------------------------------------------- */
  messages: [
    { text: "Fatima, jab bhi tum duur hoti ho, dil kehta hai \u2014 kash tum paas hoti. Lekin phir teri yaad aati hai, aur dil bhar jaata hai.",  date: "15 March 2024",    time: "11:30 PM" },
    { text: "Aaj tumhari awaaz sunke dil ko itna sukoon mila, jaise koi thaka hua musafir ghar pahunch gaya ho. Tum mera ghar ho.",               date: "01 June 2024",     time: "10:15 PM" },
    { text: "Tumse pyaar karna meri zindagi ki sabse khoobsurat bhool nahi, balke sabse sahi faisla hai. Hamesha.",                               date: "14 August 2024",   time: "09:45 PM" },
    { text: "Meri shehzadi, tum jab muskoraati ho na \u2014 poori duniya chhup jaati hai, bas tum nazar aati ho. Sirf tum.",                      date: "20 October 2024",  time: "08:00 PM" },
    { text: "Is duniya mein hazaron log hain, lekin tum ne jo jagah mere dil mein banayi hai, wahan koi aur nahi aa sakta. Kabhi nahi.",          date: "25 December 2024", time: "12:00 AM" },
    { text: "Bubu, yeh message parh ke muskurao \u2014 kyunke tumhari muskaan dekhna mera sabse bada khwaab hai. Love you always. \u2661",        date: "14 February 2025", time: "11:55 PM" },
  ],

  /* ----------------------------------------------------------
   * SPECIAL MOMENTS  (section: Our Special Moments)
   * photo: path to image, leave "" for no photo.
   * ---------------------------------------------------------- */
  moments: [
    {
      title: "First Rose For You \uD83C\uDF39",
      description: "Pehli baar aapko phool diya \u2014 aur dil se kaha ke aap meri zindagi ki sabse khoobsurat khushbu hain.",
      photo: "pics/firstrosetoher.jpg",
      date: "",
      time: "",
    },
    {
      title: "26 December \u2014 The Night We Planned Forever \u2661",
      description: "Woh raat jab aapne pyaar dikhaya aur humein partner accept kiya \u2014 humne apna future plan kiya aur hamesha saath rehne ka wada kiya.",
      photo: "pics/dec26.png",
      date: "26 December 2025",
      time: "",
    },
    {
      title: "1st Video Call & Late Night Calls \uD83D\uDCF9",
      description: "Pehli baar video call par aapko dekha (15:44\u201315:58) \u2014 aur phir woh late night video calls jahan waqt ka pata hi nahi chalta tha.",
      photo: "pics/latenightvideocalls (1).png",
      date: "10 January 2026",
      time: "03:44 PM",
    },
    {
      title: "Our 1st Longest Call \u2014 116 Minutes \uD83D\uDCDE",
      description: "116 minutes ki woh lambi baat \u2014 na khatam hone wali baatein, hansi, aur sirf aapki awaaz ka sukoon.",
      photo: "pics/firstlongestvoicecall.png",
      date: "16 January 2026",
      time: "",
    },
    {
      title: "Late Night Video Calls With Bubu \u2728",
      description: "Raat ke sannate mein sirf hum dono \u2014 screen ke us paar aapki muskurahat aur mera poora jahaan.",
      photo: "pics/latenightvideocalls (2).png",
      date: "",
      time: "",
    },
    {
      title: "That Unforgettable All-Nighter \uD83E\uDD2D\uD83D\uDC8B",
      description: "29 Aug ki raat hum soye nahi, poori raat baatein ki \u2014 lambe break ke baad best quality time. Aur pehli baar Bubu ne khud kiss karne ko kaha\u2026 30 Aug 3:20 AM ko pehli baar aapke lips par kiss kiya. \u2661",
      photo: "",
      date: "30 August 2026",
      time: "03:20 AM",
    },
  ],

  /* ----------------------------------------------------------
   * HISTORY TIMELINE  (section: Our Story)
   * ---------------------------------------------------------- */
  history: [
    { title: "1st Requested & Texted Her",          description: "Pehli baar request bheji aur aapko message kiya \u2014 shayad kismat ne hi yeh silsila shuru kiya tha.",                                                  date: "21 February 2025", time: "" },
    { title: "She Accepted the Request",            description: "Agle hi din aapne request accept ki \u2014 aur meri duniya mein ek nayi roshni aa gayi.",                                                                date: "22 February 2025", time: "" },
    { title: "1st Conversation",                    description: "Hamari pehli baat shuru hui \u2014 lafz kam pad gaye lekin dil ko laga jaise sadiyon se jaante hain.",                                                   date: "24 February 2025", time: "" },
    { title: "1st Time Saw Her \u2014 Eid ul Fitr", description: "Eid ul Fitr ke din pehli baar aapko dekha \u2014 meri Eid ussi pal mukammal ho gayi thi.",                                                              date: "30 March 2025",    time: "" },
    { title: "She Showed Love & Accepted Us",       description: "Woh khaas raat jab aapne pyaar ka izhaar kiya, humein partner accept kiya, aur humne future plan karke hamesha saath rehne ka wada kiya.",              date: "26 December 2025", time: "" },
    { title: "1st Time Video Call",                 description: "Pehli baar video call par aapko dekha (15:44\u201315:58) \u2014 woh 14 minute meri zindagi ke sabse haseen palon mein se the.",                          date: "10 January 2026",  time: "03:44 PM" },
    { title: "1st Longest Call (116 Minutes)",      description: "116 minutes lagatar baat hui \u2014 ghanton guzar gaye aur dil phir bhi nahi bhara.",                                                                   date: "16 January 2026",  time: "" },
    { title: "1st Eid ul Fitr",                     description: "Worst Eid ever \u2014 is-sy acha tha Eid hi hoti hi naa. Lekin mushkil waqt bhi saath guzara, aur pyaar aur gehra hua.",                               date: "21 March 2026",    time: "" },
    { title: "All-Night Chat & First Kiss \uD83D\uDC8B", description: "Saturday 29 Aug aur Sunday ki raat hum bilkul nahi soye \u2014 lambe break ke baad poori raat best time spend kiya. Pehli baar Bubu ne khud kiss karne ko kaha, aur 3:20 AM par pehli baar aapke lips par kiss kiya. \uD83E\uDD2D\u2661", date: "30 August 2026", time: "03:20 AM" },
    { title: "Our Dream Wedding \u2661",            description: "Hamare khwabon ki shadi \u2014 dil se hum hamesha ek hain, aur ek din haqeeqat mein bhi hamesha ke liye saath honge.",                                  date: "",                 time: "" },
  ],

  /* ----------------------------------------------------------
   * WEDDING GALLERY  (section: Our Wedding)
   * Leave src "" for placeholder.
   * ---------------------------------------------------------- */
  wedding: [
    { src: "pics/wedding (1).png", caption: "Qubool hai \u2014 our vows written in destiny \u2661",          date: "", time: "" },
    { src: "pics/wedding (2).png", caption: "Hand in hand, a promise for every lifetime \uD83D\uDC8D",    date: "", time: "" },
    { src: "pics/wedding (3).png", caption: "My Shehzadi, my forever partner \u2728",                       date: "", time: "" },
    { src: "pics/wedding (4).png", caption: "Together in every prayer, every dream \uD83C\uDF39",           date: "", time: "" },
    { src: "pics/wedding (5).png", caption: "Hamesha saath \u2014 our forever begins here \u2661",          date: "", time: "" },
  ],

};
