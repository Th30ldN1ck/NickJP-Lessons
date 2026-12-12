// Grammar points, one per lesson day, written for this app.
// Japanese is written word by word, separated by spaces, with furigana as {漢字|かな}.
// The build turns that into ruby HTML, plain text for speech and word-spaced romaji
// (a lone は/へ token is read as a particle: wa/e). ＿ marks the quiz blank.
// The first quiz option is the answer; the app shuffles them.
// Speakers: sakura, ken, sensei, clerk, mom, doctor, yuki, boss, passer.

export default [
  // ───────────── N5 · Beginner ─────────────
  {
    id: 'n5-01', level: 'n5', pattern: '～は～です', meaning: 'X is Y',
    structure: 'Topic は Noun です',
    notes: [
      'は marks the topic: what the sentence is about. As a particle it is written with the kana は (ha) but always pronounced wa.',
      'です makes the sentence polite, like "is / am / are". The negative is じゃありません (or the more formal ではありません).',
    ],
    examples: [
      ['{私|わたし} は {学生|がくせい} です。', 'I am a student.'],
      ['ケン さん は アメリカ{人|じん} です。', 'Ken is American.'],
      ['{田中|たなか} さん は {先生|せんせい} じゃ ありません。', 'Ms. Tanaka is not a teacher.'],
    ],
    dialogue: { scene: 'First day of class', lines: [
      ['sakura', 'はじめまして。{私|わたし} は さくら です。', "Nice to meet you. I'm Sakura."],
      ['ken', 'はじめまして。ケン です。{学生|がくせい} です。', "Nice to meet you. I'm Ken. I'm a student."],
      ['sakura', 'どうぞ よろしく。', 'Pleased to meet you.'],
      ['ken', 'こちら こそ、よろしく おねがいします。', 'Likewise, nice to meet you.'],
    ] },
    quiz: { q: '{私|わたし} ＿ {学生|がくせい} です。', en: 'I am a student.', options: ['は', 'を', 'に', 'で'] },
  },
  {
    id: 'n5-02', level: 'n5', pattern: '～か', meaning: 'Turns a sentence into a question',
    structure: 'Sentence + か',
    notes: [
      'Add か to the end of a polite sentence to make it a question. The word order stays the same. Written Japanese usually ends a question with 。, not a question mark.',
      'Answer with はい (yes) or いいえ (no).',
    ],
    examples: [
      ['ケン さん は {学生|がくせい} です か。', 'Are you a student, Ken?'],
      ['はい、そう です。', "Yes, that's right."],
      ['これ は {何|なん} です か。', 'What is this?'],
    ],
    dialogue: { scene: 'In the classroom', lines: [
      ['ken', 'すみません、{田中|たなか} {先生|せんせい} です か。', 'Excuse me, are you Professor Tanaka?'],
      ['sensei', 'はい、そう です。', 'Yes, I am.'],
      ['ken', '{日本語|にほんご} の クラス は ここ です か。', 'Is the Japanese class here?'],
      ['sensei', 'はい、ここ です。どうぞ。', "Yes, it's here. Come in."],
    ] },
    quiz: { q: 'あなた は {学生|がくせい} です ＿。', en: 'Are you a student?', options: ['か', 'は', 'の', 'も'] },
  },
  {
    id: 'n5-03', level: 'n5', pattern: '～の～', meaning: "'s, of: connects two nouns",
    structure: 'Noun の Noun',
    notes: [
      'の links two nouns, and the first describes the second: 私の本 is "my book", 日本の車 is "a Japanese car".',
      "You can chain them: 私の友だちの本 = my friend's book.",
    ],
    examples: [
      ['これ は {私|わたし} の {本|ほん} です。', 'This is my book.'],
      ['{田中|たなか} さん は {日本語|にほんご} の {先生|せんせい} です。', 'Ms. Tanaka is a Japanese teacher.'],
      ['それ は だれ の かさ です か。', 'Whose umbrella is that?'],
    ],
    dialogue: { scene: 'Lost and found', lines: [
      ['sensei', 'この かさ は だれ の です か。', 'Whose umbrella is this?'],
      ['ken', 'あ、{私|わたし} の です。', "Oh, it's mine."],
      ['sensei', 'この {本|ほん} も ケン さん の です か。', 'Is this book yours too, Ken?'],
      ['ken', 'いいえ、それ は さくら さん の {本|ほん} です。', "No, that's Sakura's book."],
    ] },
    quiz: { q: 'これ は {私|わたし} ＿ {車|くるま} です。', en: 'This is my car.', options: ['の', 'は', 'を', 'が'] },
  },
  {
    id: 'n5-04', level: 'n5', pattern: 'これ・それ・あれ・どれ', meaning: 'this / that / that over there / which',
    structure: 'これ (near me) · それ (near you) · あれ (far from both) · どれ (which?)',
    notes: [
      'Japanese splits "this / that" by distance: こ- is near the speaker, そ- near the listener, あ- far from both, and ど- asks "which".',
      'Before a noun, use この・その・あの・どの: この本 = this book. The same pattern gives ここ・そこ・あそこ・どこ for places.',
    ],
    examples: [
      ['これ は {何|なん} です か。', 'What is this?'],
      ['あれ は {私|わたし} の {学校|がっこう} です。', 'That (over there) is my school.'],
      ['トイレ は どこ です か。', 'Where is the restroom?'],
    ],
    dialogue: { scene: 'At a shop', lines: [
      ['ken', 'すみません、それ は {何|なん} です か。', 'Excuse me, what is that?'],
      ['clerk', 'これ です か。お{茶|ちゃ} です。', "This? It's tea."],
      ['ken', 'あの お{菓子|かし} は いくら です か。', 'How much are those sweets over there?'],
      ['clerk', 'あれ は {三百円|さんびゃくえん} です。', 'Those are 300 yen.'],
    ] },
    quiz: { q: '＿ は {何|なん} です か。', en: 'What is that over there?', options: ['あれ', 'これ', 'それ', 'どれ'] },
  },
  {
    id: 'n5-05', level: 'n5', pattern: '～も', meaning: 'also, too',
    structure: 'Noun も …',
    notes: [
      'も replaces は (or が / を) to mean "also" or "too".',
      "In negative sentences it means \"either\": 私も行きません = I'm not going either.",
    ],
    examples: [
      ['{私|わたし} も {学生|がくせい} です。', "I'm a student too."],
      ['ケン さん も コーヒー が {好|す}き です。', 'Ken likes coffee too.'],
      ['{私|わたし} も {行|い}きません。', "I'm not going either."],
    ],
    dialogue: { scene: 'At the cafeteria', lines: [
      ['sakura', '{私|わたし} は カレー です。', "I'll have curry."],
      ['ken', '{私|わたし} も カレー です。', 'Curry for me too.'],
      ['sakura', 'サラダ も {食|た}べます か。', 'Will you have salad too?'],
      ['ken', 'いいえ、サラダ は いい です。', "No, I'm fine without salad."],
    ] },
    quiz: { q: 'さくら さん は {学生|がくせい} です。{私|わたし} ＿ {学生|がくせい} です。', en: "Sakura is a student. I'm a student too.", options: ['も', 'は', 'の', 'か'] },
  },
  {
    id: 'n5-06', level: 'n5', pattern: '～ます', meaning: 'Polite verbs: present and future',
    structure: 'Verb stem + ます',
    notes: [
      'In polite speech, verbs end in ます. It covers habits and the future: 食べます = I eat / I will eat.',
      'Dictionary forms change before ます: 食べる → 食べます, 飲む → 飲みます, 行く → 行きます, する → します, 来る → 来ます.',
    ],
    examples: [
      ['{毎朝|まいあさ} コーヒー を {飲|の}みます。', 'I drink coffee every morning.'],
      ['{明日|あした} {東京|とうきょう} に {行|い}きます。', "I'll go to Tokyo tomorrow."],
      ['{私|わたし} は {十一時|じゅういちじ} に {寝|ね}ます。', 'I go to bed at eleven.'],
    ],
    dialogue: { scene: 'Morning routine', lines: [
      ['sakura', 'ケン さん は {何時|なんじ} に {起|お}きます か。', 'What time do you get up, Ken?'],
      ['ken', '{七時|しちじ} に {起|お}きます。', 'I get up at seven.'],
      ['sakura', '{朝|あさ}ごはん を {食|た}べます か。', 'Do you eat breakfast?'],
      ['ken', 'はい、パン を {食|た}べます。', 'Yes, I eat bread.'],
    ] },
    quiz: { q: '{毎日|まいにち} {日本語|にほんご} を {勉強|べんきょう} ＿。', en: 'I study Japanese every day.', options: ['します', 'するます', 'しります', 'すます'] },
  },
  {
    id: 'n5-07', level: 'n5', pattern: '～ません・～ました', meaning: 'Polite negative and past',
    structure: "stem + ません (don't) · ました (did) · ませんでした (didn't)",
    notes: [
      'Swap ます for ません to make it negative, ました for the past, and ませんでした for the past negative.',
      'For example, 見ます (see) → 見ません → 見ました → 見ませんでした.',
    ],
    examples: [
      ['{私|わたし} は お{酒|さけ} を {飲|の}みません。', "I don't drink alcohol."],
      ['{昨日|きのう} {映画|えいが} を {見|み}ました。', 'I watched a movie yesterday.'],
      ['{今朝|けさ} {何|なに} も {食|た}べませんでした。', "I didn't eat anything this morning."],
    ],
    dialogue: { scene: 'Monday morning', lines: [
      ['sakura', '{週末|しゅうまつ} {何|なに} を しました か。', 'What did you do at the weekend?'],
      ['ken', '{友|とも}だち と {映画|えいが} を {見|み}ました。', 'I saw a movie with a friend.'],
      ['sakura', 'いい です ね。{私|わたし} は どこ も {行|い}きませんでした。', "Nice. I didn't go anywhere."],
      ['ken', 'そう です か。{家|うち} で {休|やす}みました か。', 'Really? Did you rest at home?'],
    ] },
    quiz: { q: '{昨日|きのう} {学校|がっこう} に {行|い}き ＿。', en: "I didn't go to school yesterday.", options: ['ませんでした', 'ました', 'ません', 'ます'] },
  },
  {
    id: 'n5-08', level: 'n5', pattern: '～を', meaning: 'Marks the object of an action',
    structure: 'Noun を Verb',
    notes: [
      'を (pronounced o) marks the thing an action is done to: what you eat, read, buy or watch.',
      'The verb always comes last: "I bread eat" → パンを食べます.',
    ],
    examples: [
      ['{水|みず} を {飲|の}みます。', 'I drink water.'],
      ['{新聞|しんぶん} を {読|よ}みます。', 'I read the newspaper.'],
      ['{何|なに} を {買|か}いました か。', 'What did you buy?'],
    ],
    dialogue: { scene: 'After shopping', lines: [
      ['mom', '{何|なに} を {買|か}いました か。', 'What did you buy?'],
      ['sakura', 'りんご と {牛乳|ぎゅうにゅう} を {買|か}いました。', 'I bought apples and milk.'],
      ['mom', 'パン も {買|か}いました か。', 'Did you buy bread too?'],
      ['sakura', 'あ、{忘|わす}れました！', 'Oh, I forgot!'],
    ] },
    quiz: { q: '{毎晩|まいばん} テレビ ＿ {見|み}ます。', en: 'I watch TV every night.', options: ['を', 'に', 'が', 'へ'] },
  },
  {
    id: 'n5-09', level: 'n5', pattern: '～へ・～に（行きます）', meaning: 'to (a place), with verbs of movement',
    structure: 'Place へ / に 行きます・来ます・帰ります',
    notes: [
      'With 行く (go), 来る (come) and 帰る (go home), mark the destination with へ (pronounced e) or に. Both are fine.',
      'へ stresses the direction, に the arrival point. In everyday speech に is more common.',
    ],
    examples: [
      ['{明日|あした} {京都|きょうと} へ {行|い}きます。', "I'm going to Kyoto tomorrow."],
      ['{何時|なんじ} に {家|うち} に {帰|かえ}ります か。', 'What time are you going home?'],
      ['ケン さん は {去年|きょねん} {日本|にほん} に {来|き}ました。', 'Ken came to Japan last year.'],
    ],
    dialogue: { scene: 'Friday afternoon', lines: [
      ['sakura', '{週末|しゅうまつ} どこ へ {行|い}きます か。', 'Where are you going this weekend?'],
      ['ken', '{大阪|おおさか} へ {行|い}きます。', "I'm going to Osaka."],
      ['sakura', '{何|なに} で {行|い}きます か。', 'How are you getting there?'],
      ['ken', '{新幹線|しんかんせん} で {行|い}きます。', 'By shinkansen.'],
    ] },
    quiz: { q: '{来年|らいねん} {日本|にほん} ＿ {行|い}きます。', en: "I'll go to Japan next year.", options: ['へ', 'を', 'で', 'が'] },
  },
  {
    id: 'n5-10', level: 'n5', pattern: '～で', meaning: 'at / in (where it happens) · by / with (means)',
    structure: 'Place で Verb · Tool / transport で Verb',
    notes: [
      'で marks where an action takes place: 図書館で勉強します = I study at the library.',
      'It also marks the means: バスで (by bus), はしで (with chopsticks), 日本語で (in Japanese).',
    ],
    examples: [
      ['{図書館|としょかん} で {勉強|べんきょう} します。', 'I study at the library.'],
      ['バス で {学校|がっこう} に {行|い}きます。', 'I go to school by bus.'],
      ['{日本語|にほんご} で {話|はな}しましょう。', "Let's speak in Japanese."],
    ],
    dialogue: { scene: 'Lunch break', lines: [
      ['ken', 'どこ で {昼|ひる}ごはん を {食|た}べます か。', 'Where shall we eat lunch?'],
      ['sakura', '{公園|こうえん} で {食|た}べましょう。', "Let's eat in the park."],
      ['ken', 'いい です ね。{自転車|じてんしゃ} で {行|い}きます か。', 'Sounds good. Shall we go by bike?'],
      ['sakura', 'はい、{自転車|じてんしゃ} で {行|い}きましょう。', "Yes, let's go by bike."],
    ] },
    quiz: { q: 'はし ＿ {食|た}べます。', en: 'I eat with chopsticks.', options: ['で', 'を', 'に', 'へ'] },
  },
  {
    id: 'n5-11', level: 'n5', pattern: '～に（時間）', meaning: 'at / on (a specific time)',
    structure: 'Time に Verb',
    notes: [
      'Use に with specific times and dates: 7時に, 月曜日に, 5月3日に.',
      'Relative time words like 今日, 明日, 毎日 and 来週 take no に.',
    ],
    examples: [
      ['{七時|しちじ} に {起|お}きます。', 'I get up at seven.'],
      ['{日曜日|にちようび} に {買|か}い{物|もの} を します。', 'I go shopping on Sunday.'],
      ['{明日|あした} テスト が あります。', "There's a test tomorrow."],
    ],
    dialogue: { scene: 'Making plans', lines: [
      ['sakura', '{土曜日|どようび} に {会|あ}いません か。', 'Do you want to meet on Saturday?'],
      ['ken', 'いい です よ。{何時|なんじ} に {会|あ}います か。', 'Sure. What time shall we meet?'],
      ['sakura', '{十時|じゅうじ} に {駅|えき} で どう です か。', 'How about ten at the station?'],
      ['ken', 'わかりました。{十時|じゅうじ} に {行|い}きます。', "Got it. I'll be there at ten."],
    ] },
    quiz: { q: '{毎朝|まいあさ} {六時|ろくじ} ＿ {起|お}きます。', en: 'I get up at six every morning.', options: ['に', 'で', 'を', 'へ'] },
  },
  {
    id: 'n5-12', level: 'n5', pattern: 'あります・います', meaning: 'there is / to have, for things and for living beings',
    structure: 'Place に Thing が あります · Place に Person / animal が います',
    notes: [
      'Both mean "there is". あります is for objects and plants, います for people and animals.',
      "The place takes に and the thing takes が: 机の上に本があります = There's a book on the desk. あります also means \"to have\": 時間があります = I have time.",
    ],
    examples: [
      ['{机|つくえ} の {上|うえ} に {本|ほん} が あります。', "There's a book on the desk."],
      ['{公園|こうえん} に {犬|いぬ} が います。', "There's a dog in the park."],
      ['{今日|きょう} は {時間|じかん} が ありません。', "I don't have time today."],
    ],
    dialogue: { scene: 'A new apartment', lines: [
      ['sakura', 'アパート の {近|ちか}く に コンビニ が あります か。', 'Is there a convenience store near your apartment?'],
      ['ken', 'はい、{駅|えき} の {前|まえ} に あります。', "Yes, there's one in front of the station."],
      ['sakura', 'ペット は います か。', 'Do you have any pets?'],
      ['ken', '{猫|ねこ} が {一匹|いっぴき} います。', 'I have one cat.'],
    ] },
    quiz: { q: '{庭|にわ} に {猫|ねこ} が ＿。', en: "There's a cat in the garden.", options: ['います', 'あります', 'です', 'します'] },
  },
  {
    id: 'n5-13', level: 'n5', pattern: 'い-adjectives', meaning: 'Adjectives that end in い',
    structure: 'Noun は Adjective-い です · Adjective-い + Noun',
    notes: [
      'Most adjectives ending in い go straight before a noun, 高い山 (a tall mountain), or at the end with です: 山は高いです.',
      'Negative: drop い and add くないです, so 高い → 高くないです. The one irregular is いい (good) → よくないです.',
    ],
    examples: [
      ['この ラーメン は おいしい です。', 'This ramen is delicious.'],
      ['{今日|きょう} は {寒|さむ}くない です。', "It's not cold today."],
      ['{新|あたら}しい {車|くるま} を {買|か}いました。', 'I bought a new car.'],
    ],
    dialogue: { scene: 'At a ramen shop', lines: [
      ['ken', 'この ラーメン、とても おいしい です ね。', 'This ramen is really delicious.'],
      ['sakura', 'そう です ね。でも ちょっと {辛|から}い です。', "Yes. But it's a bit spicy."],
      ['ken', '{私|わたし} は {辛|から}くない です よ。', "It's not spicy to me."],
      ['sakura', 'ケン さん は {辛|から}い もの が {好|す}き です ね。', 'You like spicy food, Ken.'],
    ] },
    quiz: { q: '{今日|きょう} は あまり {暑|あつ} ＿ です。', en: "It's not very hot today.", options: ['くない', 'いない', 'じゃない', 'くて'] },
  },
  {
    id: 'n5-14', level: 'n5', pattern: 'な-adjectives', meaning: 'Adjectives that take な before a noun',
    structure: 'Noun は Adjective です · Adjective な + Noun',
    notes: [
      "な-adjectives behave like nouns, きれいです (it's pretty), but need な before a noun: きれいな花 (a pretty flower).",
      'Negative: じゃありません (or じゃないです). Watch out: きれい and きらい end in い but are な-adjectives.',
    ],
    examples: [
      ['この {町|まち} は {静|しず}か です。', 'This town is quiet.'],
      ['{有名|ゆうめい} な レストラン に {行|い}きました。', 'I went to a famous restaurant.'],
      ['{私|わたし} は {野菜|やさい} が {好|す}き じゃ ありません。', "I don't like vegetables."],
    ],
    dialogue: { scene: 'Hometowns', lines: [
      ['sakura', 'ケン さん の {町|まち} は どんな {町|まち} です か。', 'What kind of town is your hometown?'],
      ['ken', '{静|しず}か な {町|まち} です。', "It's a quiet town."],
      ['sakura', 'きれい な {町|まち} です か。', 'Is it a pretty town?'],
      ['ken', 'はい、{海|うみ} が とても きれい です。', 'Yes, the sea is very beautiful.'],
    ] },
    quiz: { q: 'ここ は {有名|ゆうめい} ＿ お{寺|てら} です。', en: 'This is a famous temple.', options: ['な', 'の', 'い', 'に'] },
  },
  {
    id: 'n5-15', level: 'n5', pattern: '～かったです・～でした', meaning: "was / wasn't: adjectives in the past",
    structure: 'い-adj: ～かったです · な-adj: ～でした',
    notes: [
      'い-adjectives: drop い and add かったです, so 楽しい → 楽しかったです. The past negative is くなかったです.',
      'な-adjectives (and nouns) use でした: 静かでした. The past negative is じゃありませんでした. いい → よかったです.',
    ],
    examples: [
      ['{旅行|りょこう} は {楽|たの}しかった です。', 'The trip was fun.'],
      ['テスト は {難|むずか}しくなかった です。', "The test wasn't difficult."],
      ['{昨日|きのう} は ひま でした。', 'I was free yesterday.'],
    ],
    dialogue: { scene: 'Back from a trip', lines: [
      ['sakura', '{北海道|ほっかいどう} は どう でした か。', 'How was Hokkaido?'],
      ['ken', 'とても {楽|たの}しかった です。', 'It was a lot of fun.'],
      ['sakura', '{寒|さむ}かった です か。', 'Was it cold?'],
      ['ken', 'はい、でも {雪|ゆき} が きれい でした。', 'Yes, but the snow was beautiful.'],
    ] },
    quiz: { q: '{昨日|きのう} の パーティー は {楽|たの}し ＿。', en: "Yesterday's party was fun.", options: ['かったです', 'いでした', 'くないです', 'でした'] },
  },
  {
    id: 'n5-16', level: 'n5', pattern: '～ませんか・～ましょう', meaning: "Won't you…? / Let's…",
    structure: "stem + ませんか (invitation) · stem + ましょう (let's)",
    notes: [
      '～ませんか is a polite invitation, literally "won\'t you…?": 一緒に行きませんか.',
      '～ましょう means "let\'s…" and is often the reply to an invitation. ～ましょうか offers help: "Shall I…?"',
    ],
    examples: [
      ['{一緒|いっしょ} に {昼|ひる}ごはん を {食|た}べません か。', 'Would you like to have lunch together?'],
      ['ええ、{食|た}べましょう。', "Sure, let's eat."],
      ['{窓|まど} を {開|あ}けましょう か。', 'Shall I open the window?'],
    ],
    dialogue: { scene: 'After class', lines: [
      ['ken', '{今晩|こんばん}、{一緒|いっしょ} に {映画|えいが} を {見|み}ません か。', 'Would you like to see a movie together tonight?'],
      ['sakura', 'いい です ね。{何時|なんじ} に {会|あ}いましょう か。', 'Sounds good. What time shall we meet?'],
      ['ken', '{六時|ろくじ} は どう です か。', 'How about six?'],
      ['sakura', 'じゃあ、{六時|ろくじ} に {駅|えき} で {会|あ}いましょう。', "Then let's meet at the station at six."],
    ] },
    quiz: { q: '{一緒|いっしょ} に テニス を し ＿。', en: "Won't you play tennis with me?", options: ['ませんか', 'ましたか', 'ません', 'ました'] },
  },
  {
    id: 'n5-17', level: 'n5', pattern: '～たい', meaning: 'want to (do)',
    structure: 'Verb stem + たい です',
    notes: [
      "Add たい to the verb stem to say what you want to do: 食べたいです = I want to eat. It conjugates like an い-adjective: 食べたくないです (I don't want to).",
      'Use it about yourself or to ask someone directly. For a third person, Japanese prefers ～たがっています.',
    ],
    examples: [
      ['{日本|にほん} へ {行|い}きたい です。', 'I want to go to Japan.'],
      ['{今日|きょう} は {何|なに} も したくない です。', "I don't want to do anything today."],
      ['{何|なに} を {食|た}べたい です か。', 'What do you want to eat?'],
    ],
    dialogue: { scene: 'Winter break', lines: [
      ['sakura', '{冬休|ふゆやす}み に {何|なに} を したい です か。', 'What do you want to do over winter break?'],
      ['ken', 'スキー を したい です。', 'I want to go skiing.'],
      ['sakura', 'いい です ね。{私|わたし} は {温泉|おんせん} に {行|い}きたい です。', 'Nice. I want to go to a hot spring.'],
      ['ken', 'じゃあ、{一緒|いっしょ} に {長野|ながの} へ {行|い}きません か。', "Then why don't we go to Nagano together?"],
    ] },
    quiz: { q: '{新|あたら}しい {靴|くつ} が {買|か}い ＿ です。', en: 'I want to buy new shoes.', options: ['たい', 'ます', 'たく', 'ない'] },
  },
  {
    id: 'n5-18', level: 'n5', pattern: '～てください', meaning: 'Please (do)',
    structure: 'Verb て-form + ください',
    notes: [
      'The て-form links verbs to many patterns. ～てください makes a polite request.',
      'Making it: る-verbs drop る and add て (食べる → 食べて). う-verbs: う・つ・る → って, む・ぶ・ぬ → んで, く → いて, ぐ → いで, す → して. Exceptions: 行く → 行って, する → して, 来る → 来て.',
    ],
    examples: [
      ['ここ に {名前|なまえ} を {書|か}いて ください。', 'Please write your name here.'],
      ['ちょっと {待|ま}って ください。', 'Please wait a moment.'],
      ['もう {一度|いちど} {言|い}って ください。', 'Please say it once more.'],
    ],
    dialogue: { scene: 'In class', lines: [
      ['sensei', '{教科書|きょうかしょ} の {十|じゅう}ページ を {開|あ}けて ください。', 'Please open your textbook to page 10.'],
      ['ken', '{先生|せんせい}、すみません。もう {一度|いちど} {言|い}って ください。', 'Excuse me, sensei. Please say that again.'],
      ['sensei', '{十|じゅう}ページ です。ゆっくり {読|よ}んで ください。', 'Page ten. Please read it slowly.'],
      ['ken', 'はい、わかりました。', 'Yes, understood.'],
    ] },
    quiz: { q: 'すみません、ちょっと {待|ま} ＿。', en: 'Excuse me, please wait a moment.', options: ['って ください', 'ちて ください', 'んで ください', 'いて ください'] },
  },
  {
    id: 'n5-19', level: 'n5', pattern: '～ています', meaning: 'is doing (in progress) / an ongoing state',
    structure: 'Verb て-form + います',
    notes: [
      "て + います describes an action in progress: 今、本を読んでいます = I'm reading a book now.",
      'It also describes a resulting state or a habit: 結婚しています (is married), 東京に住んでいます (lives in Tokyo).',
    ],
    examples: [
      ['{今|いま}、{雨|あめ} が {降|ふ}って います。', "It's raining now."],
      ['{兄|あに} は {銀行|ぎんこう} で {働|はたら}いて います。', 'My older brother works at a bank.'],
      ['{私|わたし} は {大阪|おおさか} に {住|す}んで います。', 'I live in Osaka.'],
    ],
    dialogue: { scene: 'On the phone', lines: [
      ['sakura', 'もしもし、ケン さん。{今|いま} {何|なに} を して います か。', 'Hello, Ken? What are you doing right now?'],
      ['ken', '{宿題|しゅくだい} を して います。', "I'm doing my homework."],
      ['sakura', 'そう です か。{外|そと} は {雪|ゆき} が {降|ふ}って います よ。', "I see. It's snowing outside, you know."],
      ['ken', 'え、{本当|ほんとう} です か！', 'What, really?'],
    ] },
    quiz: { q: '{弟|おとうと} は {今|いま} テレビ を {見|み}て ＿。', en: 'My younger brother is watching TV now.', options: ['います', 'あります', 'です', 'ます'] },
  },
  {
    id: 'n5-20', level: 'n5', pattern: '～てもいいです', meaning: "may, it's okay to (do)",
    structure: 'Verb て-form + も いいです',
    notes: [
      '～てもいいです gives permission: "you may…". As a question, ～てもいいですか asks for it: "May I…?"',
      "Common replies: はい、どうぞ (yes, go ahead) or すみません、ちょっと… (sorry, that's a bit…), a soft no.",
    ],
    examples: [
      ['ここ で {写真|しゃしん} を {撮|と}って も いい です か。', 'May I take a photo here?'],
      ['{鉛筆|えんぴつ} で {書|か}いて も いい です。', 'You may write in pencil.'],
      ['{窓|まど} を {開|あ}けて も いい です か。', 'May I open the window?'],
    ],
    dialogue: { scene: "At a friend's house", lines: [
      ['ken', 'トイレ を {借|か}りて も いい です か。', 'May I use your bathroom?'],
      ['sakura', 'はい、どうぞ。あそこ です。', "Sure, go ahead. It's over there."],
      ['ken', 'あの、この ケーキ を {食|た}べて も いい です か。', 'Um, may I eat this cake?'],
      ['sakura', 'あ、それ は {母|はは} の です…。', "Oh, that's my mom's…"],
    ] },
    quiz: { q: 'ここ に {座|すわ}って ＿ いい です か。', en: 'May I sit here?', options: ['も', 'は', 'を', 'が'] },
  },
  {
    id: 'n5-21', level: 'n5', pattern: '～てはいけません', meaning: 'must not (do)',
    structure: 'Verb て-form + は いけません',
    notes: [
      "～てはいけません forbids something: \"you must not…\". It's strong, so you'll see it in rules and on signs.",
      "In casual speech ては often shortens to ちゃ: 食べちゃだめ (don't eat that).",
    ],
    examples: [
      ['ここ で たばこ を {吸|す}って は いけません。', 'You must not smoke here.'],
      ['{美術館|びじゅつかん} で {写真|しゃしん} を {撮|と}って は いけません。', 'You must not take photos in the museum.'],
      ['{授業中|じゅぎょうちゅう} に {寝|ね}て は いけません。', 'You must not sleep during class.'],
    ],
    dialogue: { scene: 'At the pool', lines: [
      ['ken', 'すみません、ここ で {泳|およ}いで も いい です か。', 'Excuse me, may I swim here?'],
      ['clerk', 'はい。でも {走|はし}って は いけません。', "Yes. But you mustn't run."],
      ['ken', 'わかりました。{食|た}べ{物|もの} は？', 'Got it. What about food?'],
      ['clerk', 'プール で {食|た}べて は いけません。', 'You must not eat at the pool.'],
    ] },
    quiz: { q: 'ここ に {車|くるま} を {止|と}めて は ＿。', en: 'You must not park your car here.', options: ['いけません', 'いいです', 'いません', 'ありません'] },
  },
  {
    id: 'n5-22', level: 'n5', pattern: '～ないでください', meaning: "Please don't (do)",
    structure: 'Verb ない-form + で ください',
    notes: [
      'The ない-form is the plain negative. る-verbs: 食べる → 食べない. う-verbs change the last u-sound to an a-sound + ない: 書く → 書かない, 飲む → 飲まない (う → わ: 言う → 言わない). する → しない, 来る → 来ない.',
      "Add でください for a polite \"please don't\": 忘れないでください.",
    ],
    examples: [
      ['{宿題|しゅくだい} を {忘|わす}れないで ください。', "Please don't forget your homework."],
      ['ここ に {入|はい}らないで ください。', "Please don't come in here."],
      ['{心配|しんぱい} しないで ください。', "Please don't worry."],
    ],
    dialogue: { scene: 'At the clinic', lines: [
      ['doctor', '{三日|みっか} {薬|くすり} を {飲|の}んで ください。', 'Please take the medicine for three days.'],
      ['ken', 'はい。お{風呂|ふろ} に {入|はい}って も いい です か。', 'Okay. May I take a bath?'],
      ['doctor', '{今日|きょう} は {入|はい}らないで ください。', "Please don't take one today."],
      ['ken', 'わかりました。ありがとう ございました。', 'Understood. Thank you very much.'],
    ] },
    quiz: { q: '{授業中|じゅぎょうちゅう} は {話|はな}さ ＿ ください。', en: "Please don't talk during class.", options: ['ないで', 'なくて', 'ないの', 'なくで'] },
  },
  {
    id: 'n5-23', level: 'n5', pattern: '～から', meaning: 'because, so',
    structure: 'Reason + から、Result',
    notes: [
      "から after a reason means \"because\". The reason comes first: 寒いですから、窓を閉めます = It's cold, so I'll close the window.",
      'To answer "why?" (どうして), end the sentence with から: 時間がありませんから.',
    ],
    examples: [
      ['{今日|きょう} は {雨|あめ} です から、{家|うち} に います。', "It's raining today, so I'm staying home."],
      ['{明日|あした} テスト が あります から、{勉強|べんきょう} します。', "I have a test tomorrow, so I'll study."],
      ['お{腹|なか} が いっぱい です から、もう {食|た}べません。', "I'm full, so I won't eat any more."],
    ],
    dialogue: { scene: 'Declining an invitation', lines: [
      ['sakura', '{今晩|こんばん} カラオケ に {行|い}きません か。', 'Want to go to karaoke tonight?'],
      ['ken', 'すみません、{明日|あした} {早|はや}い です から…。', 'Sorry, I have an early start tomorrow, so…'],
      ['sakura', 'そう です か。じゃあ、また {今度|こんど}。', 'I see. Next time, then.'],
      ['ken', 'はい、{金曜日|きんようび} は ひま です から、{行|い}きましょう。', "Sure, I'm free on Friday, so let's go then."],
    ] },
    quiz: { q: '{疲|つか}れました ＿、{早|はや}く {寝|ね}ます。', en: "I'm tired, so I'll go to bed early.", options: ['から', 'が', 'も', 'を'] },
  },
  {
    id: 'n5-24', level: 'n5', pattern: '～が、～', meaning: 'but, although',
    structure: 'Sentence 1 + が、Sentence 2',
    notes: [
      'が at the end of a clause means "but": 日本語は難しいですが、おもしろいです.',
      'It also softly opens a request: すみませんが… (excuse me, but…). In casual speech けど does the same job.',
    ],
    examples: [
      ['{日本語|にほんご} は {難|むずか}しい です が、おもしろい です。', 'Japanese is hard, but interesting.'],
      ['この {店|みせ} は {高|たか}い です が、おいしい です。', "This place is expensive, but it's good."],
      ['すみません が、{駅|えき} は どこ です か。', 'Excuse me, but where is the station?'],
    ],
    dialogue: { scene: 'A part-time job', lines: [
      ['sakura', 'ケン さん の アルバイト は どう です か。', "How's your part-time job, Ken?"],
      ['ken', '{忙|いそが}しい です が、{楽|たの}しい です。', "It's busy, but fun."],
      ['sakura', '{給料|きゅうりょう} は いい です か。', 'Is the pay good?'],
      ['ken', 'うーん、{安|やす}い です が、{店長|てんちょう} が やさしい です。', 'Hmm, it’s low, but the manager is kind.'],
    ] },
    quiz: { q: 'この {部屋|へや} は {狭|せま}い です ＿、{明|あか}るい です。', en: 'This room is small, but bright.', options: ['が', 'から', 'で', 'を'] },
  },
  {
    id: 'n5-25', level: 'n5', pattern: '～より・～のほうが', meaning: 'more than: comparing two things',
    structure: 'A は B より Adj · A と B と どちらが…? · A の ほうが Adj',
    notes: [
      'A は B より 高いです = A is more expensive than B. より means "than".',
      'To ask which of two, use どちらが: 犬と猫とどちらが好きですか. Answer with のほうが: 猫のほうが好きです.',
    ],
    examples: [
      ['{東京|とうきょう} は {大阪|おおさか} より {大|おお}きい です。', 'Tokyo is bigger than Osaka.'],
      ['{肉|にく} と {魚|さかな} と どちら が {好|す}き です か。', 'Which do you like better, meat or fish?'],
      ['{魚|さかな} の ほう が {好|す}き です。', 'I like fish better.'],
    ],
    dialogue: { scene: 'Choosing a drink', lines: [
      ['clerk', 'コーヒー と {紅茶|こうちゃ} と どちら が いい です か。', 'Which would you like, coffee or tea?'],
      ['ken', 'コーヒー の ほう が いい です。', 'Coffee, please.'],
      ['sakura', 'ここ の {紅茶|こうちゃ} は コーヒー より おいしい です よ。', 'The tea here is better than the coffee, you know.'],
      ['ken', 'じゃあ、{紅茶|こうちゃ} に します。', "In that case, I'll have tea."],
    ] },
    quiz: { q: '{電車|でんしゃ} は バス ＿ {速|はや}い です。', en: 'The train is faster than the bus.', options: ['より', 'ほう', 'から', 'まで'] },
  },
  {
    id: 'n5-26', level: 'n5', pattern: '～の{中|なか}で～が{一番|いちばん}', meaning: 'the most: superlatives',
    structure: 'Group の 中 で X が 一番 Adj',
    notes: [
      '一番 (ichiban, "number one") before an adjective makes it "the most": 一番高い = the most expensive.',
      'Name the group with の中で: 果物の中で何が一番好きですか = Of all fruits, which do you like best?',
    ],
    examples: [
      ['{家族|かぞく} の {中|なか} で {父|ちち} が {一番|いちばん} {背|せ} が {高|たか}い です。', 'My father is the tallest in my family.'],
      ['{一年|いちねん} で いつ が {一番|いちばん} {好|す}き です か。', 'What time of year do you like best?'],
      ['{日本|にほん} で {一番|いちばん} {高|たか}い {山|やま} は {富士山|ふじさん} です。', 'The tallest mountain in Japan is Mt. Fuji.'],
    ],
    dialogue: { scene: 'Favourite foods', lines: [
      ['ken', '{日本|にほん} の {食|た}べ{物|もの} の {中|なか} で {何|なに} が {一番|いちばん} {好|す}き です か。', 'Of all Japanese foods, what do you like best?'],
      ['sakura', 'すし が {一番|いちばん} {好|す}き です。ケン さん は？', 'I like sushi best. And you, Ken?'],
      ['ken', '{私|わたし} は ラーメン が {一番|いちばん} です。', 'Ramen is number one for me.'],
      ['sakura', '{毎日|まいにち} {食|た}べて います ね。', 'You eat it every day, after all.'],
    ] },
    quiz: { q: 'スポーツ の {中|なか} で サッカー が ＿ {好|す}き です。', en: 'Of all sports, I like soccer the most.', options: ['{一番|いちばん}', 'より', 'ほう', 'とても'] },
  },
  {
    id: 'n5-27', level: 'n5', pattern: '～に{行|い}きます', meaning: 'go (somewhere) to do something',
    structure: 'Verb stem / Noun + に 行きます・来ます・帰ります',
    notes: [
      "Put the verb stem (the ます form minus ます) before に行きます to say why you're going: 映画を見に行きます = I'm going to see a movie.",
      'With activity nouns you can use the noun itself: 買い物に行きます (go shopping), 旅行に行きます (go on a trip).',
    ],
    examples: [
      ['{友|とも}だち に {会|あ}い に {行|い}きます。', "I'm going to meet a friend."],
      ['{図書館|としょかん} へ {本|ほん} を {借|か}り に {行|い}きました。', 'I went to the library to borrow a book.'],
      ['{昼|ひる}ごはん を {食|た}べ に {帰|かえ}ります。', "I'm going home to eat lunch."],
    ],
    dialogue: { scene: 'Saturday plans', lines: [
      ['sakura', '{土曜日|どようび}、{何|なに} を します か。', 'What are you doing on Saturday?'],
      ['ken', '{渋谷|しぶや} へ {服|ふく} を {買|か}い に {行|い}きます。', "I'm going to Shibuya to buy clothes."],
      ['sakura', '{私|わたし} も {渋谷|しぶや} へ {映画|えいが} を {見|み} に {行|い}きます。', "I'm going to Shibuya to see a movie too."],
      ['ken', 'じゃあ、{一緒|いっしょ} に {行|い}きましょう。', "Then let's go together."],
    ] },
    quiz: { q: '{海|うみ} へ {泳|およ}ぎ ＿ {行|い}きます。', en: "I'm going to the beach to swim.", options: ['に', 'で', 'を', 'へ'] },
  },
  {
    id: 'n5-28', level: 'n5', pattern: '～{前|まえ}に・～{後|あと}で', meaning: 'before / after (doing)',
    structure: 'Dictionary form + 前に · た-form + 後で · Noun の 前に / 後で',
    notes: [
      'Dictionary form + 前に = before doing: 寝る前に (before going to bed).',
      'た-form (the plain past, made like the て-form but with た) + 後で = after doing: 食べた後で (after eating). With nouns use の: 授業の後で.',
    ],
    examples: [
      ['{寝|ね}る {前|まえ} に {歯|は} を みがきます。', 'I brush my teeth before going to bed.'],
      ['{仕事|しごと} の {後|あと} で ジム に {行|い}きます。', 'I go to the gym after work.'],
      ['ごはん を {食|た}べた {後|あと} で、{散歩|さんぽ} します。', 'After eating, I take a walk.'],
    ],
    dialogue: { scene: 'Before the trip', lines: [
      ['mom', '{出|で}かける {前|まえ} に、{窓|まど} を {閉|し}めて ください。', 'Before you go out, please close the windows.'],
      ['sakura', 'はい。それから、{駅|えき} で ケン さん に {会|あ}います。', "Okay. Then I'm meeting Ken at the station."],
      ['mom', '{旅行|りょこう} の {後|あと} で、{写真|しゃしん} を {見|み}せて ね。', 'Show me the photos after the trip.'],
      ['sakura', 'うん、{帰|かえ}った {後|あと} で {見|み}せる ね。', "Sure, I'll show you when I'm back."],
    ] },
    quiz: { q: '{食|た}べる ＿ に、{手|て} を {洗|あら}います。', en: 'I wash my hands before eating.', options: ['{前|まえ}', '{後|あと}', '{時|とき}', '{中|なか}'] },
  },
  {
    id: 'n5-29', level: 'n5', pattern: '～とき', meaning: 'when, at the time of',
    structure: 'Plain form · い-adj · な-adj + な · Noun + の + とき',
    notes: [
      "とき (時) joins a clause to say when something happens: 暇なとき (when I'm free), 子どものとき (when I was a child).",
      'Plain present before とき = before or during; plain past = after it happened: 日本に行くとき (on the way to Japan) vs 日本に行ったとき (when I was in Japan).',
    ],
    examples: [
      ['{子|こ}ども の とき、{犬|いぬ} が いました。', 'When I was a child, I had a dog.'],
      ['ひま な とき、{何|なに} を します か。', "What do you do when you're free?"],
      ['{日本|にほん} に {行|い}った とき、{富士山|ふじさん} に {登|のぼ}りました。', 'When I went to Japan, I climbed Mt. Fuji.'],
    ],
    dialogue: { scene: 'Childhood', lines: [
      ['sakura', 'ケン さん は {子|こ}ども の とき、どんな {子|こ} でした か。', 'What kind of kid were you, Ken?'],
      ['ken', 'よく {外|そと} で {遊|あそ}びました。さくら さん は？', 'I played outside a lot. And you, Sakura?'],
      ['sakura', '{私|わたし} は {本|ほん} が {好|す}き でした。ひま な とき は いつも {読|よ}んで いました。', 'I loved books. Whenever I was free, I was reading.'],
      ['ken', '{今|いま} も よく {読|よ}みます ね。', 'You still read a lot now.'],
    ] },
    quiz: { q: '{寂|さび}しい ＿、{友|とも}だち に {電話|でんわ} します。', en: "When I'm lonely, I call a friend.", options: ['とき', 'まえ', 'あと', 'より'] },
  },
  {
    id: 'n5-30', level: 'n5', pattern: '～たり～たりします', meaning: 'do things like A and B',
    structure: 'た-form + り、た-form + り します',
    notes: [
      'Lists a couple of example actions out of many: "I do things like A and B". Take the plain past (た-form) and add り: 見たり, 読んだり.',
      'The list always ends with する: 週末は掃除したり、洗濯したりします.',
    ],
    examples: [
      ['{週末|しゅうまつ} は {本|ほん} を {読|よ}んだり、{映画|えいが} を {見|み}たり します。', 'At weekends I read books, watch movies and so on.'],
      ['{京都|きょうと} で お{寺|てら} を {見|み}たり、{買|か}い{物|もの} を したり しました。', 'In Kyoto I saw temples, went shopping and so on.'],
      ['{日曜日|にちようび} は {掃除|そうじ} したり、{洗濯|せんたく} したり します。', 'On Sundays I clean, do the laundry and so on.'],
    ],
    dialogue: { scene: 'Summer vacation', lines: [
      ['sensei', '{夏休|なつやす}み に {何|なに} を しました か。', 'What did you do over the summer vacation?'],
      ['ken', '{海|うみ} で {泳|およ}いだり、{花火|はなび} を {見|み}たり しました。', 'I swam in the sea, watched fireworks and so on.'],
      ['sensei', 'いい です ね。さくら さん は？', 'Lovely. And you, Sakura?'],
      ['sakura', '{私|わたし} は アルバイト を したり、{勉強|べんきょう} したり しました。', 'I worked part-time, studied and so on.'],
    ] },
    quiz: { q: '{休|やす}み の {日|ひ} は {音楽|おんがく} を {聞|き}いたり、{料理|りょうり} を ＿ します。', en: 'On days off I listen to music, cook and so on.', options: ['したり', 'して', 'する', 'したら'] },
  },

  // ───────────── N4 · Intermediate ─────────────
  {
    id: 'n4-01', level: 'n4', pattern: '{普通形|ふつうけい}', meaning: 'Casual speech: plain forms',
    structure: '食べる · 食べない · 食べた · 食べなかった',
    notes: [
      "With friends and family, Japanese drops です / ます and uses plain forms: 行く (go), 行かない (don't go), 行った (went), 行かなかった (didn't go).",
      'For nouns and な-adjectives, です becomes だ (often dropped): 学生だ, 静かだった. Plain forms are also what goes inside longer sentences.',
    ],
    examples: [
      ['{明日|あした} {学校|がっこう} に {行|い}く？', 'Are you going to school tomorrow?'],
      ['ううん、{行|い}かない。', "No, I'm not."],
      ['{昨日|きのう} の テスト、{難|むずか}しかった ね。', "Yesterday's test was hard, wasn't it."],
    ],
    dialogue: { scene: 'Calling a friend', lines: [
      ['yuki', '{今|いま} {何|なに} してる？', 'What are you up to?'],
      ['sakura', '{家|いえ} で ゲーム してる。ゆき は？', 'Playing games at home. You?'],
      ['yuki', 'ひま だ から、{電話|でんわ} した。{明日|あした}、{会|あ}わない？', "I was bored, so I called. Want to meet tomorrow?"],
      ['sakura', 'いい よ！{駅|えき} で {会|あ}おう。', "Sure! Let's meet at the station."],
    ] },
    quiz: { q: '{昨日|きのう}、{映画|えいが} を {見|み} ＿。', en: '(casual) I watched a movie yesterday.', options: ['た', 'ました', 'る', 'ない'] },
  },
  {
    id: 'n4-02', level: 'n4', pattern: '～たことがある', meaning: 'have done (experience)',
    structure: 'た-form + こと が あります',
    notes: [
      'Talks about life experience: 富士山に登ったことがあります = I have climbed Mt. Fuji (at some point).',
      "Negative: ～たことがありません = have never done. Don't use it for something you did yesterday; that's just the past tense.",
    ],
    examples: [
      ['すし を {食|た}べた こと が あります か。', 'Have you ever eaten sushi?'],
      ['{私|わたし} は {一度|いちど} も {飛行機|ひこうき} に {乗|の}った こと が ありません。', 'I have never been on a plane.'],
      ['この {映画|えいが} は {前|まえ} に {見|み}た こと が あります。', "I've seen this movie before."],
    ],
    dialogue: { scene: 'Trying natto', lines: [
      ['sakura', 'ケン さん は {納豆|なっとう} を {食|た}べた こと が あります か。', 'Ken, have you ever eaten natto?'],
      ['ken', 'はい、{一度|いちど} だけ あります。', 'Yes, just once.'],
      ['sakura', 'どう でした か。', 'How was it?'],
      ['ken', 'ちょっと… もう {一度|いちど} {食|た}べたい とは {思|おも}いません。', "Hmm… I don't feel like having it again."],
    ] },
    quiz: { q: '{私|わたし} は {沖縄|おきなわ} へ {行|い}った ＿ が あります。', en: 'I have been to Okinawa.', options: ['こと', 'もの', 'とき', 'ところ'] },
  },
  {
    id: 'n4-03', level: 'n4', pattern: '～つもりです', meaning: 'intend to, plan to',
    structure: 'Dictionary form / ない-form + つもり です',
    notes: [
      'Expresses a firm plan or intention: 来年留学するつもりです = I intend to study abroad next year.',
      "To say you don't intend to, use the ない-form: もう行かないつもりです.",
    ],
    examples: [
      ['{夏休|なつやす}み に {国|くに} へ {帰|かえ}る つもり です。', 'I plan to go back to my country over the summer break.'],
      ['{今年|ことし} は お{酒|さけ} を {飲|の}まない つもり です。', "I don't intend to drink this year."],
      ['{卒業|そつぎょう} の {後|あと}、{何|なに} を する つもり です か。', 'What do you plan to do after graduating?'],
    ],
    dialogue: { scene: "New Year's resolutions", lines: [
      ['sakura', '{今年|ことし} の {目標|もくひょう} は {何|なん} です か。', "What's your goal for this year?"],
      ['ken', '{日本語|にほんご} の {試験|しけん} を {受|う}ける つもり です。', 'I plan to take the Japanese exam.'],
      ['sakura', 'すごい！{私|わたし} は {毎朝|まいあさ} {走|はし}る つもり です。', 'Amazing! I plan to run every morning.'],
      ['ken', '{明日|あした} の {朝|あさ} から です か。', 'Starting tomorrow morning?'],
    ] },
    quiz: { q: '{来年|らいねん}、{車|くるま} を {買|か}う ＿ です。', en: 'I intend to buy a car next year.', options: ['つもり', 'こと', 'ため', 'ほう'] },
  },
  {
    id: 'n4-04', level: 'n4', pattern: '～よう・～おう（と{思|おも}う）', meaning: "let's (casual) · I'm thinking of doing",
    structure: 'る-verb → ～よう · う-verb → o-sound + う · + と思っています',
    notes: [
      'The volitional form is a casual "let\'s": 食べよう, 行こう, しよう, 来よう.',
      "Add と思っています to say what you're thinking of doing: 引っ越そうと思っています = I'm thinking of moving.",
    ],
    examples: [
      ['{疲|つか}れた から、ちょっと {休|やす}もう。', "I'm tired, so let's take a short break."],
      ['{来月|らいげつ}、{引|ひ}っ{越|こ}そう と {思|おも}って います。', "I'm thinking of moving next month."],
      ['{週末|しゅうまつ} は {海|うみ} に {行|い}こう と {思|おも}います。', "I think I'll go to the beach this weekend."],
    ],
    dialogue: { scene: 'Dinner plans', lines: [
      ['ken', 'おなか すいた ね。{何|なに} か {食|た}べよう。', "I'm hungry. Let's eat something."],
      ['sakura', 'うん。ラーメン に しよう か。', 'Yeah. Shall we have ramen?'],
      ['ken', 'いい ね。あ、でも {今月|こんげつ} は {節約|せつやく} しよう と {思|おも}って いる。', "Sounds good. Oh, but I'm trying to save money this month."],
      ['sakura', 'じゃあ、{家|いえ} で {作|つく}ろう。', "Then let's cook at home."],
    ] },
    quiz: { q: '{明日|あした} から {早|はや}く {起|お}き ＿ と {思|おも}って います。', en: "I'm thinking of getting up early from tomorrow.", options: ['よう', 'ろう', 'たい', 'ます'] },
  },
  {
    id: 'n4-05', level: 'n4', pattern: '{可能形|かのうけい}', meaning: 'can (do): the potential form',
    structure: 'る-verb → ～られる · う-verb → e-sound + る · する → できる · 来る → 来られる',
    notes: [
      'The potential form says what someone can do: 食べられる (can eat), 書ける (can write), 泳げる (can swim).',
      'The object often switches from を to が: 漢字が読めます = I can read kanji. Casually, 見れる for 見られる is common but not standard.',
    ],
    examples: [
      ['{私|わたし} は {漢字|かんじ} が {少|すこ}し {読|よ}めます。', 'I can read a little kanji.'],
      ['{辛|から}い もの が {食|た}べられません。', "I can't eat spicy food."],
      ['ここ から {富士山|ふじさん} が {見|み}られます。', 'You can see Mt. Fuji from here.'],
    ],
    dialogue: { scene: 'Swim club', lines: [
      ['sakura', 'ケン さん は {泳|およ}げます か。', 'Can you swim, Ken?'],
      ['ken', 'はい、{少|すこ}し {泳|およ}げます。', 'Yes, a little.'],
      ['sakura', '{明日|あした} の {朝|あさ}、{六時|ろくじ} に プール に {来|こ}られます か。', 'Can you come to the pool at six tomorrow morning?'],
      ['ken', '{六時|ろくじ} です か…。{起|お}きられる か な。', "Six?… I wonder if I can get up."],
    ] },
    quiz: { q: '{私|わたし} は ピアノ が {弾|ひ} ＿。', en: 'I can play the piano.', options: ['けます', 'きます', 'かれます', 'けれます'] },
  },
  {
    id: 'n4-06', level: 'n4', pattern: '～ことができる', meaning: 'can, be able to (more formal)',
    structure: 'Dictionary form + こと が できます · Noun + が できます',
    notes: [
      'Another way to say "can", a little more formal than the potential form: 日本語を話すことができます.',
      'With nouns, just できます: テニスができます (I can play tennis), 予約ができます (reservations are possible).',
    ],
    examples: [
      ['この カード で {買|か}い{物|もの} を する こと が できます。', 'You can shop with this card.'],
      ['{図書館|としょかん} では {本|ほん} を {二週間|にしゅうかん} {借|か}りる こと が できます。', 'At the library you can borrow books for two weeks.'],
      ['{弟|おとうと} は {料理|りょうり} が できません。', "My younger brother can't cook."],
    ],
    dialogue: { scene: 'At the hotel desk', lines: [
      ['ken', 'すみません、ここ で {荷物|にもつ} を {預|あず}ける こと が できます か。', 'Excuse me, can I leave my luggage here?'],
      ['clerk', 'はい、{夕方|ゆうがた} まで {預|あず}ける こと が できます。', 'Yes, you can leave it until the evening.'],
      ['ken', 'Wi-Fi も {使|つか}えます か。', 'Can I use the Wi-Fi too?'],
      ['clerk', 'はい、ロビー で {使|つか}う こと が できます。', 'Yes, you can use it in the lobby.'],
    ] },
    quiz: { q: 'ここ で {写真|しゃしん} を {撮|と}る こと が ＿ か。', en: 'Can I take photos here?', options: ['できます', 'あります', 'なります', 'します'] },
  },
  {
    id: 'n4-07', level: 'n4', pattern: '～なければなりません', meaning: 'must, have to',
    structure: 'ない-form (drop い) + ければ なりません',
    notes: [
      'Obligation: 行かなければなりません = I have to go. Take the ない-form, drop い and add ければなりません.',
      'Casual versions: 行かなきゃ, 行かないと. ～なければいけません means the same.',
    ],
    examples: [
      ['{明日|あした} は {早|はや}く {起|お}きなければ なりません。', 'I have to get up early tomorrow.'],
      ['{薬|くすり} を {毎日|まいにち} {飲|の}まなければ なりません。', 'I have to take medicine every day.'],
      ['もう {帰|かえ}らなきゃ。', "I've got to go home now."],
    ],
    dialogue: { scene: 'Leaving the party', lines: [
      ['ken', 'すみません、もう {帰|かえ}らなければ なりません。', 'Sorry, I have to go home now.'],
      ['sakura', 'え、もう？ まだ {九時|くじ} です よ。', "What, already? It's only nine."],
      ['ken', '{明日|あした}、レポート を {出|だ}さなければ ならない ん です。', 'I have to hand in a report tomorrow.'],
      ['sakura', 'そう です か。がんばって ください。', 'I see. Good luck.'],
    ] },
    quiz: { q: '{明日|あした} まで に {宿題|しゅくだい} を {出|だ}さ ＿ なりません。', en: 'I have to hand in the homework by tomorrow.', options: ['なければ', 'なくて', 'ないで', 'なくても'] },
  },
  {
    id: 'n4-08', level: 'n4', pattern: '～なくてもいい', meaning: "don't have to",
    structure: 'ない-form (drop い) + くて も いいです',
    notes: [
      "The opposite of \"must\": 行かなくてもいいです = you don't have to go.",
      'Often the answer to ～なければなりませんか (Do I have to…?).',
    ],
    examples: [
      ['{明日|あした} は {来|こ}なくて も いい です。', "You don't have to come tomorrow."],
      ['{靴|くつ} を {脱|ぬ}がなくて も いい です か。', 'Is it okay to keep my shoes on?'],
      ['{全部|ぜんぶ} {食|た}べなくて も いい です よ。', "You don't have to eat it all."],
    ],
    dialogue: { scene: 'At the office', lines: [
      ['ken', 'この {書類|しょるい} は {今日|きょう} {出|だ}さなければ なりません か。', 'Do I have to submit this document today?'],
      ['boss', 'いや、{今日|きょう} は {出|だ}さなくて も いい よ。', "No, you don't have to submit it today."],
      ['ken', 'じゃあ、{明日|あした} で いい です か。', 'So tomorrow is fine?'],
      ['boss', 'うん、{金曜日|きんようび} まで に {出|だ}して。', 'Yes, just hand it in by Friday.'],
    ] },
    quiz: { q: '{急|いそ}が ＿ も いい です よ。', en: "You don't have to hurry.", options: ['なくて', 'ないで', 'なければ', 'なく'] },
  },
  {
    id: 'n4-09', level: 'n4', pattern: '～たほうがいい', meaning: "you'd better, should",
    structure: 'た-form + ほう が いいです · ない-form + ほう が いいです',
    notes: [
      "Gives advice: 早く寝たほうがいいです = You'd better go to bed early. It uses the past た-form even for advice about the future.",
      "Negative advice uses the ない-form: 無理しないほうがいいです = You'd better not overdo it.",
    ],
    examples: [
      ['{熱|ねつ} が あります ね。{病院|びょういん} へ {行|い}った ほう が いい です よ。', "You have a fever. You'd better go to the hospital."],
      ['{夜|よる} {遅|おそ}く コーヒー を {飲|の}まない ほう が いい です。', "You'd better not drink coffee late at night."],
      ['{傘|かさ} を {持|も}って {行|い}った ほう が いい です よ。', 'You should take an umbrella.'],
    ],
    dialogue: { scene: 'Catching a cold', lines: [
      ['sakura', 'ケン さん、{顔|かお} が {赤|あか}い です よ。', 'Ken, your face is red.'],
      ['ken', 'ちょっと {頭|あたま} が {痛|いた}い ん です。', 'My head hurts a bit.'],
      ['sakura', '{今日|きょう} は {早|はや}く {帰|かえ}った ほう が いい です よ。', "You'd better go home early today."],
      ['ken', 'そう します。{無理|むり} しない ほう が いい です ね。', "I'll do that. Better not to push it."],
    ] },
    quiz: { q: '{寒|さむ}い から、コート を {着|き}た ＿ が いい です。', en: "It's cold, so you'd better wear a coat.", options: ['ほう', 'こと', 'もの', 'より'] },
  },
  {
    id: 'n4-10', level: 'n4', pattern: '～すぎる', meaning: 'too much, over-',
    structure: 'Verb stem / Adjective (drop い・な) + すぎる',
    notes: [
      'すぎる means doing or being something to excess: 食べすぎる (overeat), 高すぎる (too expensive), 静かすぎる (too quiet).',
      'It conjugates as a る-verb: 飲みすぎました (I drank too much).',
    ],
    examples: [
      ['{昨日|きのう} は {飲|の}みすぎました。', 'I drank too much yesterday.'],
      ['この {靴|くつ} は {高|たか}すぎます。', 'These shoes are too expensive.'],
      ['この {問題|もんだい} は {簡単|かんたん}すぎて つまらない。', 'This problem is so easy it’s boring.'],
    ],
    dialogue: { scene: 'Buying a jacket', lines: [
      ['clerk', 'こちら の ジャケット は いかが です か。', 'How about this jacket?'],
      ['ken', 'うーん、ちょっと {大|おお}きすぎます ね。', "Hmm, it's a bit too big."],
      ['clerk', 'では、こちら の S サイズ は？', 'Then how about this one in a small?'],
      ['ken', 'サイズ は いい です が、{値段|ねだん} が {高|たか}すぎます…。', 'The size is fine, but the price is too high…'],
    ] },
    quiz: { q: 'ケーキ を {食|た}べ ＿ て、おなか が {痛|いた}い です。', en: 'I ate too much cake and my stomach hurts.', options: ['すぎ', 'すぎる', 'たり', 'ながら'] },
  },
  {
    id: 'n4-11', level: 'n4', pattern: '～やすい・～にくい', meaning: 'easy to / hard to (do)',
    structure: 'Verb stem + やすい / にくい',
    notes: [
      'Verb stem + やすい = easy to do; + にくい = hard to do. Both conjugate as い-adjectives.',
      'この本は読みやすい (this book is easy to read). この薬は飲みにくい (this medicine is hard to swallow).',
    ],
    examples: [
      ['この ペン は {書|か}きやすい です。', 'This pen is easy to write with.'],
      ['{先生|せんせい} の {説明|せつめい} は わかりやすい です。', "The teacher's explanations are easy to understand."],
      ['この {靴|くつ} は {歩|ある}きにくい です。', 'These shoes are hard to walk in.'],
    ],
    dialogue: { scene: 'A new phone', lines: [
      ['sakura', '{新|あたら}しい スマホ、どう？', "How's your new phone?"],
      ['ken', '{画面|がめん} が {大|おお}きくて、{見|み}やすい よ。', "The screen's big, so it's easy to see."],
      ['sakura', 'いい ね。でも ちょっと {持|も}ちにくくない？', "Nice. But isn't it a bit hard to hold?"],
      ['ken', 'うん、{片手|かたて} では {使|つか}いにくい ね。', "Yeah, it's hard to use one-handed."],
    ] },
    quiz: { q: 'この {字|じ} は {小|ちい}さくて {読|よ}み ＿ です。', en: 'These letters are small and hard to read.', options: ['にくい', 'やすい', 'すぎ', 'たい'] },
  },
  {
    id: 'n4-12', level: 'n4', pattern: '～ながら', meaning: 'while (doing two things at once)',
    structure: 'Verb stem + ながら、main action',
    notes: [
      'Joins two actions done by the same person at the same time: 音楽を聞きながら勉強します = I study while listening to music.',
      'The main action comes last; the ながら action is the background.',
    ],
    examples: [
      ['{音楽|おんがく} を {聞|き}きながら {走|はし}ります。', 'I run while listening to music.'],
      ['{歩|ある}きながら スマホ を {見|み}ないで ください。', "Please don't look at your phone while walking."],
      ['アルバイト を しながら {大学|だいがく} に {通|かよ}って います。', 'I go to university while working part-time.'],
    ],
    dialogue: { scene: 'Study habits', lines: [
      ['sakura', 'ケン さん は どう やって {勉強|べんきょう} して います か。', 'How do you study, Ken?'],
      ['ken', 'アニメ を {見|み}ながら {日本語|にほんご} を {覚|おぼ}えて います。', 'I pick up Japanese while watching anime.'],
      ['sakura', '{楽|たの}しそう です ね。{私|わたし} は {料理|りょうり} を しながら ラジオ を {聞|き}きます。', 'That sounds fun. I listen to the radio while I cook.'],
      ['ken', 'いい {方法|ほうほう} です ね。', "That's a good method."],
    ] },
    quiz: { q: 'コーヒー を {飲|の}み ＿ {新聞|しんぶん} を {読|よ}みます。', en: 'I read the newspaper while drinking coffee.', options: ['ながら', 'たり', 'てから', 'まえに'] },
  },
  {
    id: 'n4-13', level: 'n4', pattern: '～と', meaning: 'when / if (always, as a natural result)',
    structure: 'Dictionary form + と、result',
    notes: [
      'と links a condition with a result that always or naturally follows: 春になると、桜が咲きます = When spring comes, the cherry blossoms bloom.',
      "Common in directions and with machines: 右に曲がると、駅があります. The result can't be a request or a wish.",
    ],
    examples: [
      ['この ボタン を {押|お}す と、お{茶|ちゃ} が {出|で}ます。', 'When you press this button, tea comes out.'],
      ['まっすぐ {行|い}く と、{右|みぎ} に {銀行|ぎんこう} が あります。', "Go straight and there's a bank on the right."],
      ['{冬|ふゆ} に なる と、{寒|さむ}く なります。', 'When winter comes, it gets cold.'],
    ],
    dialogue: { scene: 'Asking the way', lines: [
      ['ken', 'すみません、{郵便局|ゆうびんきょく} は どこ です か。', 'Excuse me, where is the post office?'],
      ['passer', 'この {道|みち} を まっすぐ {行|い}く と、{信号|しんごう} が あります。', "Go straight down this road and you'll come to a traffic light."],
      ['passer', '{信号|しんごう} を {左|ひだり} に {曲|ま}がる と、{右|みぎ} に あります よ。', "Turn left at the light and it's on your right."],
      ['ken', 'ありがとう ございます。', 'Thank you very much.'],
    ] },
    quiz: { q: '{春|はる} に なる ＿、{桜|さくら} が {咲|さ}きます。', en: 'When spring comes, the cherry blossoms bloom.', options: ['と', 'を', 'で', 'が'] },
  },
  {
    id: 'n4-14', level: 'n4', pattern: '～たら', meaning: 'if / when (once something happens)',
    structure: 'た-form + ら',
    notes: [
      "The most flexible conditional: 雨が降ったら、行きません = If it rains, I won't go. It also means \"when / after\": 家に着いたら、電話します = When I get home, I'll call.",
      'Unlike と, the result can be a request, a plan or a wish.',
    ],
    examples: [
      ['{雨|あめ} が {降|ふ}ったら、{試合|しあい} は ありません。', "If it rains, there's no match."],
      ['{駅|えき} に {着|つ}いたら、{電話|でんわ} して ください。', 'Please call me when you get to the station.'],
      ['{宝|たから}くじ が {当|あ}たったら、{何|なに} を したい です か。', 'If you won the lottery, what would you want to do?'],
    ],
    dialogue: { scene: 'A hiking plan', lines: [
      ['sakura', '{明日|あした}、{晴|は}れたら {山|やま} に {登|のぼ}りません か。', 'If it’s sunny tomorrow, want to go up the mountain?'],
      ['ken', 'いい です ね。でも {雨|あめ} だったら？', 'Sounds good. But what if it rains?'],
      ['sakura', '{雨|あめ} だったら、{美術館|びじゅつかん} に {行|い}きましょう。', "If it rains, let's go to the art museum."],
      ['ken', 'わかりました。{起|お}きたら メッセージ を {送|おく}ります。', "Okay. I'll message you when I'm up."],
    ] },
    quiz: { q: '{仕事|しごと} が {終|お}わっ ＿、{飲|の}み に {行|い}きましょう。', en: "When work's over, let's go for a drink.", options: ['たら', 'と', 'ば', 'なら'] },
  },
  {
    id: 'n4-15', level: 'n4', pattern: '～ば', meaning: 'if (the condition for a result)',
    structure: 'う-verb: e-sound + ば · る-verb: ～れば · い-adj: ～ければ',
    notes: [
      "ば focuses on the condition needed for the result: 安ければ買います = If it's cheap, I'll buy it.",
      'Forms: 行く → 行けば, 食べる → 食べれば, する → すれば, 来る → 来れば, 高い → 高ければ. ～ばよかった means "I should have…".',
    ],
    examples: [
      ['{時間|じかん} が あれば、{手伝|てつだ}います。', "If I have time, I'll help."],
      ['もっと {練習|れんしゅう} すれば、{上手|じょうず} に なります よ。', "If you practise more, you'll get good."],
      ['もっと {早|はや}く {来|く}れば よかった。', 'I should have come earlier.'],
    ],
    dialogue: { scene: 'Exam results', lines: [
      ['ken', 'テスト、だめ でした…。', 'The test went badly…'],
      ['sakura', 'もっと {勉強|べんきょう} すれば よかった です ね。', 'You should have studied more.'],
      ['ken', 'はい。{次|つぎ} は {毎日|まいにち} {勉強|べんきょう} すれば、だいじょうぶ だ と {思|おも}います。', "Yes. I think I'll be fine next time if I study every day."],
      ['sakura', 'わからない ところ が あれば、{聞|き}いて ください ね。', "If there's anything you don't get, just ask me."],
    ] },
    quiz: { q: '{安|やす} ＿ {買|か}います。', en: "If it's cheap, I'll buy it.", options: ['ければ', 'いれば', 'くれば', 'けば'] },
  },
  {
    id: 'n4-16', level: 'n4', pattern: '～なら', meaning: "if it's (about)…, if that's the case",
    structure: 'Noun / Plain form + なら',
    notes: [
      "なら picks up a topic, or something just said, and gives advice about it: 京都に行くなら、秋がいいですよ = If you're going to Kyoto, autumn is best.",
      'Very common with nouns: 寿司なら、あの店がおいしいです = If it\'s sushi you want, that place is good.',
    ],
    examples: [
      ['{日本|にほん} へ {行|い}く なら、{春|はる} が いい です よ。', "If you're going to Japan, spring is nice."],
      ['ラーメン なら、{駅前|えきまえ} の {店|みせ} が おいしい です。', "If it's ramen, the place by the station is good."],
      ['{忙|いそが}しい なら、{明日|あした} でも いい です よ。', "If you're busy, tomorrow is fine too."],
    ],
    dialogue: { scene: 'Restaurant tips', lines: [
      ['ken', '{週末|しゅうまつ}、{両親|りょうしん} が {日本|にほん} に {来|き}ます。', 'My parents are coming to Japan this weekend.'],
      ['sakura', 'そう です か！{和食|わしょく} なら、{浅草|あさくさ} の {天|てん}ぷら{屋|や} が おすすめ です。', "Really! If it's Japanese food, I recommend a tempura place in Asakusa."],
      ['ken', '{浅草|あさくさ} に {行|い}く なら、{何|なに} を {見|み}たら いい です か。', 'If we go to Asakusa, what should we see?'],
      ['sakura', '{浅草寺|せんそうじ} です ね。{夜|よる} なら ライトアップ も きれい です よ。', 'Sensō-ji. At night the lights are beautiful too.'],
    ] },
    quiz: { q: '{電車|でんしゃ} で {行|い}く ＿、{新宿|しんじゅく} で {乗|の}り{換|か}えて ください。', en: "If you're going by train, change at Shinjuku.", options: ['なら', 'と', 'ので', 'のに'] },
  },
  {
    id: 'n4-17', level: 'n4', pattern: '～そう（{様態|ようたい}）', meaning: 'looks, seems (from what you see)',
    structure: 'Verb stem / Adjective (drop い・な) + そうです',
    notes: [
      'Your impression from how something looks: おいしそう (looks tasty), 雨が降りそう (looks like rain), 元気そう (seems well).',
      'Irregular: いい → よさそう, ない → なさそう. Before a noun, use な: おいしそうなケーキ.',
    ],
    examples: [
      ['この ケーキ、おいしそう です ね。', 'This cake looks delicious.'],
      ['{空|そら} が {暗|くら}い。{雨|あめ} が {降|ふ}りそう です。', 'The sky is dark. It looks like rain.'],
      ['{田中|たなか} さん は {今日|きょう} {忙|いそが}しそう です。', 'Ms. Tanaka looks busy today.'],
    ],
    dialogue: { scene: 'Visiting a sick friend', lines: [
      ['sakura', 'ケン さん、{元気|げんき}そう です ね。', 'Ken, you look well.'],
      ['ken', 'はい、もう だいじょうぶ です。', "Yes, I'm fine now."],
      ['sakura', 'これ、お{見舞|みま}い です。', 'This is a get-well present.'],
      ['ken', 'わあ、おいしそう な りんご！ありがとう ございます。', 'Wow, those apples look delicious! Thank you.'],
    ] },
    quiz: { q: 'この カレー は {辛|から} ＿ です ね。', en: 'This curry looks spicy.', options: ['そう', 'い', 'らしい', 'よう'] },
  },
  {
    id: 'n4-18', level: 'n4', pattern: '～そうです（{伝聞|でんぶん}）', meaning: 'I heard that…',
    structure: 'Plain form + そうです',
    notes: [
      "Plain form + そうです reports something you heard or read: 明日は雨が降るそうです = I hear it'll rain tomorrow.",
      "Don't mix it up with the \"looks like\" そう: 降りそう (looks like rain) vs 降るそうです (I hear it'll rain). Name the source with によると: 天気予報によると…",
    ],
    examples: [
      ['{天気予報|てんきよほう} に よる と、{明日|あした} は {雪|ゆき} だ そう です。', "According to the forecast, it'll snow tomorrow."],
      ['{田中|たなか} さん は {来月|らいげつ} {結婚|けっこん} する そう です。', 'I hear Ms. Tanaka is getting married next month.'],
      ['あの {店|みせ} の ケーキ は とても おいしい そう です。', "I hear that shop's cakes are really good."],
    ],
    dialogue: { scene: 'Office news', lines: [
      ['ken', '{聞|き}きました か。{部長|ぶちょう} が {来月|らいげつ} {大阪|おおさか} に {行|い}く そう です よ。', 'Did you hear? The manager is apparently going to Osaka next month.'],
      ['sakura', 'え、{本当|ほんとう} です か。{出張|しゅっちょう} です か。', 'Really? On a business trip?'],
      ['ken', 'いいえ、{転勤|てんきん} だ そう です。', "No, apparently it's a transfer."],
      ['sakura', 'さびしく なります ね。', "We'll miss them."],
    ] },
    quiz: { q: '{明日|あした} は {雨|あめ} が ＿ そう です。', en: "I've heard it will rain tomorrow.", options: ['{降|ふ}る', '{降|ふ}り', '{降|ふ}って', '{降|ふ}った'] },
  },
  {
    id: 'n4-19', level: 'n4', pattern: '～ようです・～みたい', meaning: 'it seems, apparently (from evidence)',
    structure: 'Plain form + ようです · Noun + の ようです · (casual) + みたい',
    notes: [
      "ようです is a judgement from evidence: 誰もいないようです = It seems nobody's here. みたい is its casual form.",
      "It also means \"like\" in comparisons: 夢のようです = It's like a dream; 子どもみたい = like a child.",
    ],
    examples: [
      ['{電気|でんき} が {消|き}えて います。{留守|るす} の よう です。', "The lights are off. It seems they're out."],
      ['{田中|たなか} さん は {風邪|かぜ} を ひいた よう です。', 'It seems Ms. Tanaka has caught a cold.'],
      ['この {町|まち} は {絵|え} みたい に きれい だ ね。', 'This town is as pretty as a picture.'],
    ],
    dialogue: { scene: 'Noise next door', lines: [
      ['sakura', '{隣|となり} の {部屋|へや}、にぎやか です ね。', "It's lively in the next room."],
      ['ken', 'パーティー を して いる よう です ね。', "It seems they're having a party."],
      ['sakura', '{誕生日|たんじょうび} みたい。{歌|うた} が {聞|き}こえる。', 'Looks like a birthday. I can hear singing.'],
      ['ken', '{楽|たの}しそう です ね。', 'Sounds fun.'],
    ] },
    quiz: { q: '{夢|ゆめ} ＿ よう です。', en: "It's like a dream.", options: ['の', 'な', 'が', 'に'] },
  },
  {
    id: 'n4-20', level: 'n4', pattern: '～かもしれません', meaning: 'might, maybe',
    structure: 'Plain form (な-adj / noun without だ) + かもしれません',
    notes: [
      'Expresses a possibility, around 50% or less: 明日は雨かもしれません = It might rain tomorrow.',
      'Casual forms: かもしれない, or just かも.',
    ],
    examples: [
      ['{午後|ごご} から {雨|あめ} が {降|ふ}る かもしれません。', 'It might rain from the afternoon.'],
      ['{田中|たなか} さん は もう {帰|かえ}った かもしれません。', 'Ms. Tanaka may have already gone home.'],
      ['その {話|はなし}、{本当|ほんとう} かも。', 'That story might be true.'],
    ],
    dialogue: { scene: 'Waiting for a friend', lines: [
      ['sakura', 'ゆき さん、{遅|おそ}い です ね。', "Yuki's late, isn't it?"],
      ['ken', '{道|みち} が {混|こ}んで いる かもしれません。', 'The roads might be busy.'],
      ['sakura', '{時間|じかん} を {間違|まちが}えた かもしれません ね。', 'Or they might have got the time wrong.'],
      ['ken', 'ちょっと {電話|でんわ} して みましょう。', "Let's try calling."],
    ] },
    quiz: { q: '{明日|あした} は {雪|ゆき} ＿。', en: 'It might snow tomorrow.', options: ['かもしれません', 'そうです', 'でしょうか', 'ようです'] },
  },
  {
    id: 'n4-21', level: 'n4', pattern: '～てしまう', meaning: 'end up doing / do completely (often with regret)',
    structure: 'て-form + しまう (casual: ～ちゃう)',
    notes: [
      'Two uses: finishing something completely (全部食べてしまいました = I ate it all up), and something regrettable happening (財布を忘れてしまいました = I went and forgot my wallet).',
      'Casually, てしまう → ちゃう and でしまう → じゃう: 忘れちゃった, 飲んじゃった.',
    ],
    examples: [
      ['{電車|でんしゃ} に {傘|かさ} を {忘|わす}れて しまいました。', 'I left my umbrella on the train.'],
      ['{宿題|しゅくだい} は もう {全部|ぜんぶ} やって しまいました。', "I've already finished all my homework."],
      ['あ、{寝坊|ねぼう} しちゃった！', 'Oh no, I overslept!'],
    ],
    dialogue: { scene: 'A bad morning', lines: [
      ['ken', 'すみません、{遅|おく}れて しまいました。', "Sorry, I'm late."],
      ['sensei', 'どう しました か。', 'What happened?'],
      ['ken', '{電車|でんしゃ} を {乗|の}り{間違|まちが}えて しまって…。', 'I got on the wrong train…'],
      ['sensei', 'それ は {大変|たいへん} でした ね。{次|つぎ} は {気|き} を つけて ください。', 'That must have been a pain. Please be careful next time.'],
    ] },
    quiz: { q: '{大切|たいせつ} な {皿|さら} を {割|わ}って ＿。', en: 'I (accidentally) broke a precious plate.', options: ['しまいました', 'おきました', 'みました', 'いました'] },
  },
  {
    id: 'n4-22', level: 'n4', pattern: '～ておく', meaning: 'do in advance / leave as is',
    structure: 'て-form + おく (casual: ～とく)',
    notes: [
      "Doing something to prepare: 旅行の前にホテルを予約しておきます = I'll book the hotel ahead of the trip.",
      'Also leaving something in a state: 窓を開けておいてください = Please leave the window open. Casually, ておく → とく: 買っとく.',
    ],
    examples: [
      ['パーティー の {前|まえ} に、{飲|の}み{物|もの} を {買|か}って おきます。', "I'll buy drinks before the party."],
      ['{使|つか}った {後|あと} は、そこ に {置|お}いて おいて ください。', 'After using it, please leave it there.'],
      ['{明日|あした} まで に {読|よ}んで おきます。', "I'll have it read by tomorrow."],
    ],
    dialogue: { scene: 'Before a meeting', lines: [
      ['boss', '{明日|あした} の {会議|かいぎ} の {資料|しりょう}、コピー して おいて くれる？', "Could you copy the papers for tomorrow's meeting ahead of time?"],
      ['ken', 'はい。{何部|なんぶ} コピー して おきましょう か。', 'Sure. How many copies shall I make?'],
      ['boss', '{十部|じゅうぶ} お{願|ねが}い。それから、{会議室|かいぎしつ} も {予約|よやく} して おいて。', 'Ten, please. And book the meeting room too.'],
      ['ken', 'わかりました。{今日中|きょうじゅう} に やって おきます。', "Understood. I'll have it done today."],
    ] },
    quiz: { q: '{旅行|りょこう} の {前|まえ} に、ホテル を {予約|よやく} して ＿。', en: "I'll book a hotel in advance, before the trip.", options: ['おきます', 'しまいます', 'みます', 'あります'] },
  },
  {
    id: 'n4-23', level: 'n4', pattern: '～てみる', meaning: "try doing (to see what it's like)",
    structure: 'て-form + みる',
    notes: [
      "Doing something to find out what it's like: 着てみてもいいですか = May I try it on?",
      'Often used for suggestions: 一度行ってみてください = Do try going there once.',
    ],
    examples: [
      ['この {服|ふく}、{着|き}て みて も いい です か。', 'May I try this on?'],
      ['{新|あたら}しい カフェ に {行|い}って みました。', 'I tried the new café.'],
      ['わからなかったら、{先生|せんせい} に {聞|き}いて みて ください。', "If you don't understand, try asking the teacher."],
    ],
    dialogue: { scene: 'At the sushi bar', lines: [
      ['sakura', 'ケン さん、うに を {食|た}べて みません か。', 'Ken, want to try sea urchin?'],
      ['ken', '{食|た}べた こと が ありません。どんな {味|あじ} です か。', "I've never had it. What does it taste like?"],
      ['sakura', '{説明|せつめい} する の は {難|むずか}しい です。{食|た}べて みて ください。', "It's hard to explain. Just try it."],
      ['ken', '…あ、{思|おも}った より おいしい！', "…Oh, it's better than I expected!"],
    ] },
    quiz: { q: 'おいしい か どう か、{食|た}べて ＿ ください。', en: "Try it and see if it's tasty.", options: ['みて', 'おいて', 'しまって', 'いて'] },
  },
  {
    id: 'n4-24', level: 'n4', pattern: 'あげる・くれる・もらう', meaning: 'give / give (to me) / receive',
    structure: 'A は B に X を あげる · A は 私 に X を くれる · 私 は A に X を もらう',
    notes: [
      'あげる: I (or someone) give to someone else. くれる: someone gives to me or my group. もらう: I receive from someone.',
      'Direction matters: something given to you is 友だちが私にくれました, never あげました.',
    ],
    examples: [
      ['{私|わたし} は {妹|いもうと} に {本|ほん} を あげました。', 'I gave my younger sister a book.'],
      ['{友|とも}だち が {私|わたし} に {花|はな} を くれました。', 'My friend gave me flowers.'],
      ['{私|わたし} は {父|ちち} に {時計|とけい} を もらいました。', 'I got a watch from my father.'],
    ],
    dialogue: { scene: 'Birthday presents', lines: [
      ['sakura', 'その かばん、すてき です ね。', 'That bag is lovely.'],
      ['ken', 'ありがとう。{誕生日|たんじょうび} に {兄|あに} が くれました。', 'Thanks. My older brother gave it to me for my birthday.'],
      ['sakura', 'いい です ね。{私|わたし} は {去年|きょねん}、{母|はは} に {時計|とけい} を もらいました。', 'Nice. Last year I got a watch from my mom.'],
      ['ken', '{今年|ことし} は {私|わたし} が さくら さん に {何|なに} か あげます よ。', "This year I'll give you something, Sakura."],
    ] },
    quiz: { q: '{田中|たなか} さん が {私|わたし} に お{土産|みやげ} を ＿。', en: 'Ms. Tanaka gave me a souvenir.', options: ['くれました', 'あげました', 'もらいました', 'やりました'] },
  },
  {
    id: 'n4-25', level: 'n4', pattern: '～てくれる・～てもらう', meaning: 'do (something) for me · have someone do',
    structure: 'て-form + くれる · Person に て-form + もらう',
    notes: [
      'Add くれる / もらう to a て-form when someone does you a favour: 友だちが手伝ってくれました = My friend (kindly) helped me.',
      '～てもらう focuses on you receiving the favour: 友だちに手伝ってもらいました. To ask politely: ～てくれませんか / ～てもらえませんか.',
    ],
    examples: [
      ['{友|とも}だち が {駅|えき} まで {送|おく}って くれました。', 'My friend kindly took me to the station.'],
      ['{先生|せんせい} に {作文|さくぶん} を {直|なお}して もらいました。', 'I had my teacher correct my essay.'],
      ['ちょっと {手伝|てつだ}って もらえません か。', 'Could you help me for a moment?'],
    ],
    dialogue: { scene: 'Moving day', lines: [
      ['ken', 'さくら さん、{引|ひ}っ{越|こ}し を {手伝|てつだ}って くれません か。', 'Sakura, could you help me move?'],
      ['sakura', 'いい です よ。いつ です か。', 'Sure. When?'],
      ['ken', '{日曜日|にちようび} です。{車|くるま} は {兄|あに} に {貸|か}して もらいます。', "Sunday. My brother's lending me his car."],
      ['sakura', 'じゃあ、お{昼|ひる} を おごって くれたら {行|い}きます。', "Then I'll come if you buy me lunch."],
    ] },
    quiz: { q: '{母|はは} が {毎朝|まいあさ} お{弁当|べんとう} を {作|つく}って ＿。', en: 'My mother makes me a packed lunch every morning.', options: ['くれます', 'あげます', 'もらいます', 'おきます'] },
  },
  {
    id: 'n4-26', level: 'n4', pattern: '{受身|うけみ}', meaning: 'be (done to): the passive',
    structure: 'る-verb → ～られる · う-verb → a-sound + れる · する → される · 来る → 来られる',
    notes: [
      'The passive puts the person affected first: 先生にほめられました = I was praised by the teacher. The doer takes に.',
      'Japanese often uses it for unpleasant things that happen to you: 雨に降られました = I got caught in the rain; 足を踏まれました = someone stepped on my foot.',
    ],
    examples: [
      ['{先生|せんせい} に {名前|なまえ} を {呼|よ}ばれました。', 'The teacher called my name.'],
      ['{電車|でんしゃ} の {中|なか} で {足|あし} を {踏|ふ}まれました。', 'Someone stepped on my foot on the train.'],
      ['この お{寺|てら} は {八百年前|はっぴゃくねんまえ} に {建|た}てられました。', 'This temple was built 800 years ago.'],
    ],
    dialogue: { scene: 'A rough day', lines: [
      ['sakura', 'どう した ん です か。{元気|げんき} が ありません ね。', "What's wrong? You seem down."],
      ['ken', '{今朝|けさ}、{部長|ぶちょう} に {怒|おこ}られました。', 'I got told off by the manager this morning.'],
      ['sakura', 'え、どうして？', 'What, why?'],
      ['ken', '{会議|かいぎ} に {遅|おく}れて、{帰|かえ}り は {雨|あめ} に {降|ふ}られて…。', 'I was late for a meeting, then got caught in the rain on the way home…'],
    ] },
    quiz: { q: '{子|こ}ども の とき、よく {母|はは} に {叱|しか} ＿。', en: 'I was often scolded by my mother as a child.', options: ['られました', 'せました', 'りました', 'させました'] },
  },
  {
    id: 'n4-27', level: 'n4', pattern: '{使役|しえき}', meaning: 'make / let (someone do): the causative',
    structure: 'る-verb → ～させる · う-verb → a-sound + せる · する → させる · 来る → 来させる',
    notes: [
      'The causative means making or letting someone do something: 子どもに野菜を食べさせます = I make my child eat vegetables.',
      'With ～てください it politely asks permission: 私に説明させてください = Please let me explain.',
    ],
    examples: [
      ['{母|はは} は {弟|おとうと} に {部屋|へや} を {掃除|そうじ} させました。', 'Mom made my younger brother clean his room.'],
      ['{先生|せんせい} は {学生|がくせい} に {本|ほん} を {読|よ}ませました。', 'The teacher had the students read the book.'],
      ['{少|すこ}し {考|かんが}えさせて ください。', 'Please let me think about it a little.'],
    ],
    dialogue: { scene: 'A job interview', lines: [
      ['boss', 'では、{自己紹介|じこしょうかい} を お{願|ねが}い します。', 'Now, please introduce yourself.'],
      ['ken', 'はい。{簡単|かんたん} に {自己紹介|じこしょうかい} させて ください。', 'Yes. Please let me briefly introduce myself.'],
      ['boss', '{前|まえ} の {会社|かいしゃ} では {何|なに} を して いました か。', 'What did you do at your previous company?'],
      ['ken', '{新人|しんじん} に パソコン を {教|おし}えたり、{企画|きかく} を {担当|たんとう} させて もらったり しました。', 'I taught new staff to use computers and was given projects to run.'],
    ] },
    quiz: { q: '{父|ちち} は {私|わたし} に {車|くるま} を {運転|うんてん} ＿ くれました。', en: 'My father let me drive the car.', options: ['させて', 'されて', 'して', 'させられて'] },
  },
  {
    id: 'n4-28', level: 'n4', pattern: '～のに', meaning: 'even though, despite (with frustration)',
    structure: 'Plain form (な-adj / noun + な) + のに',
    notes: [
      'のに contrasts what happened with what you expected, often with surprise or frustration: 約束したのに、来なかった = They promised, yet they didn\'t come.',
      'At the end of a sentence it shows regret: もっと早く言ってくれればよかったのに (if only you had told me sooner…).',
    ],
    examples: [
      ['たくさん {勉強|べんきょう} した のに、{試験|しけん} に {落|お}ちました。', 'Even though I studied a lot, I failed the exam.'],
      ['{日曜日|にちようび} な のに、{会社|かいしゃ} へ {行|い}かなければ なりません。', "Even though it's Sunday, I have to go to work."],
      ['{薬|くすり} を {飲|の}んだ のに、まだ {熱|ねつ} が {下|さ}がらない。', "I took the medicine, but my fever still hasn't gone down."],
    ],
    dialogue: { scene: 'Stood up', lines: [
      ['sakura', 'ゆき さん、{三時|さんじ} に {来|く}る と {言|い}った のに、まだ {来|こ}ない ん です。', "Yuki said they'd come at three, but they still haven't shown up."],
      ['ken', '{電話|でんわ} して みました か。', 'Did you try calling?'],
      ['sakura', '{何度|なんど} も {電話|でんわ} した のに、{出|で}ない ん です よ。', "I've called again and again, but there's no answer."],
      ['ken', '{心配|しんぱい} です ね。もう {少|すこ}し {待|ま}って みましょう。', "That's worrying. Let's wait a bit longer."],
    ] },
    quiz: { q: '{窓|まど} を {閉|し}めた ＿、{部屋|へや} が {寒|さむ}い。', en: 'Even though I closed the window, the room is cold.', options: ['のに', 'ので', 'から', 'ために'] },
  },
  {
    id: 'n4-29', level: 'n4', pattern: '～ために', meaning: 'in order to, for the sake of',
    structure: 'Dictionary form / Noun + の + ために',
    notes: [
      "Purpose: 家を買うために、貯金しています = I'm saving in order to buy a house. Both parts usually share the same subject, and the goal is something you do on purpose.",
      'With nouns: 健康のために (for my health), 家族のために (for my family).',
    ],
    examples: [
      ['{留学|りゅうがく} する ために、アルバイト を して います。', "I'm working part-time so I can study abroad."],
      ['{健康|けんこう} の ために、{毎日|まいにち} {歩|ある}いて います。', 'I walk every day for my health.'],
      ['{家族|かぞく} の ために、{料理|りょうり} を {作|つく}ります。', 'I cook for my family.'],
    ],
    dialogue: { scene: 'Why Japanese?', lines: [
      ['sakura', 'ケン さん は どうして {日本語|にほんご} を {勉強|べんきょう} して います か。', 'Ken, why are you studying Japanese?'],
      ['ken', '{日本|にほん} の {会社|かいしゃ} で {働|はたら}く ために {勉強|べんきょう} して います。', "I'm studying so I can work at a Japanese company."],
      ['sakura', 'そう です か。その ために {何|なに} か して います か。', 'I see. Are you doing anything else toward that?'],
      ['ken', '{毎日|まいにち}、ニュース を {聞|き}いて います。{将来|しょうらい} の ため です から。', "I listen to the news every day. It's for my future."],
    ] },
    quiz: { q: '{車|くるま} を {買|か}う ＿、お{金|かね} を {貯|た}めて います。', en: "I'm saving money in order to buy a car.", options: ['ために', 'ように', 'のに', 'ので'] },
  },
  {
    id: 'n4-30', level: 'n4', pattern: '～ように', meaning: 'so that (for states and abilities)',
    structure: 'Dictionary form / ない-form / Potential + ように',
    notes: [
      'ように is for goals that aren\'t direct actions, like abilities or states: 聞こえるように大きい声で話します = I speak loudly so that people can hear.',
      "～ようになる means \"come to (be able to)\": 漢字が読めるようになりました = I've become able to read kanji. ～ようにする means \"make a point of\".",
    ],
    examples: [
      ['{忘|わす}れない ように、メモ を します。', "I take notes so I don't forget."],
      ['{日本語|にほんご} が {話|はな}せる ように なりました。', "I've become able to speak Japanese."],
      ['{毎日|まいにち} {野菜|やさい} を {食|た}べる ように して います。', 'I make a point of eating vegetables every day.'],
    ],
    dialogue: { scene: 'One year later', lines: [
      ['sensei', 'ケン さん、{日本語|にほんご} が {上手|じょうず} に なりました ね。', 'Ken, your Japanese has really improved.'],
      ['ken', 'ありがとう ございます。{新聞|しんぶん} も {少|すこ}し {読|よ}める ように なりました。', "Thank you. I've become able to read a little of the newspaper too."],
      ['sensei', 'すごい です ね。{毎日|まいにち} {練習|れんしゅう} して います か。', 'Impressive. Do you practise every day?'],
      ['ken', 'はい、{一日|いちにち} {三十分|さんじゅっぷん} は {勉強|べんきょう} する ように して います。', 'Yes, I make a point of studying at least thirty minutes a day.'],
    ] },
    quiz: { q: '{風邪|かぜ} を ひかない ＿、{手|て} を {洗|あら}います。', en: "I wash my hands so I don't catch a cold.", options: ['ように', 'ために', 'のに', 'から'] },
  },
];
