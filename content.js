// ここだけ書き換えればOK。
// ルール: "  " の中の文字だけ変える。 " と , は消さない。★が付いた所は未入力。
window.CONTENT = {
  // 一番上の大きな挨拶
  greeting: "Kia ora!",
  // 呼んでほしい名前
  nickname: "★Nickname",
  // ひとこと自己紹介（英語）
  intro: "I'm a junior software engineer from Japan.",
  // Instagramのユーザー名（@は書かない）
  instagram: "★username",
  // 出身地と、おすすめ（英語）
  hometown: "★Your hometown",
  recommend: "★A place or food you recommend.",
  // 好きなもの: title=名前 / ask=相手への一言 / photo=写真の場所
  likes: [
    { title: "Sushi & sukiyaki",  ask: "Have you tried sukiyaki?",   photo: "images/sushi.jpg" },
    { title: "Coding & AI",       ask: "Ask me what I'm building.",  photo: "images/coding.jpg" },
    { title: "Doraemon",          ask: "Which gadget would you pick?", photo: "images/doraemon.jpg" },
    { title: "Swimming & skiing", ask: "Where do you ski in NZ?",    photo: "images/ski.jpg" }
  ],
  // 簡単な日本語: [読み方, 日本語, 意味]
  words: [
    ["Konnichiwa", "こんにちは", "Hello"],
    ["Yoroshiku", "よろしく", "Nice to meet you"],
    ["Itadakimasu", "いただきます", "Said before eating"],
    ["Sugoi", "すごい", "Wow, amazing"]
  ],
  // おみくじ: [運勢, 一言]
  fortunes: [
    ["大吉 Great luck", "Talk to me about sushi!"],
    ["中吉 Good luck", "A fun chat is coming."],
    ["小吉 Small luck", "Treat yourself to a snack."],
    ["吉 Luck", "Try saying 'Sugoi!' today."],
    ["末吉 Luck later", "Be patient. It's on the way."]
  ],
  // 今日の漢字（日替わり）: [漢字, 読み, 意味]
  kanji: [
    ["水", "mizu", "water"], ["雪", "yuki", "snow"], ["友", "tomo", "friend"],
    ["寿", "kotobuki", "long life and celebration (also the 'su' in sushi)"],
    ["縁", "en", "a connection between people"], ["夢", "yume", "dream"], ["楽", "raku", "ease and comfort"]
  ]
};
