// Mainichi – a new Japanese lesson every day.
// The lesson is picked from the date: lesson N = N-1 days after the learner's first visit (`start`).
// Each lesson (~15 min) = a warm-up of recent words, 10 JLPT words (data/vocab-*.json), one grammar point
// with a dialogue (data/grammar.json), practice (matching, listening, sentence building) and a quiz.
// Lessons come five to a chapter; the Lessons tab opens any of them.
// The interface and the translations come in English or Thai (`settings.lang`, `?lang=th`).
// All progress lives in localStorage under `mainichi.*`.

const TRACKS = {
  beginner: { jlpt: 'N5', vocab: ['n5'], grammar: 'n5' },
  intermediate: { jlpt: 'N4–N3', vocab: ['n4', 'n3'], grammar: 'n4' },
};
const PER_LESSON = 10;
const CHAPTER = 5;   // lessons per chapter
const SPEAKERS = {
  sakura: { jp: 'さくら', en: 'Sakura', th: 'ซากุระ', color: '#c97b8b', pitch: 1.15 },
  ken: { jp: 'ケン', en: 'Ken', th: 'เคน', color: '#5b7fa6', pitch: 0.85 },
  sensei: { jp: '先生', en: 'Teacher', th: 'ครู', color: '#6c8a4f', pitch: 0.95 },
  clerk: { jp: '店員', en: 'Clerk', th: 'พนักงาน', color: '#b0844a', pitch: 1.05 },
  mom: { jp: '母', en: 'Mom', th: 'แม่', color: '#9a6a8c', pitch: 1.1 },
  doctor: { jp: '医者', en: 'Doctor', th: 'หมอ', color: '#4f8a8a', pitch: 0.9 },
  yuki: { jp: 'ゆき', en: 'Yuki', th: 'ยูกิ', color: '#8a7fc4', pitch: 1.2 },
  boss: { jp: '部長', en: 'Manager', th: 'ผู้จัดการ', color: '#6e6a64', pitch: 0.8 },
  passer: { jp: '通行人', en: 'Passer-by', th: 'คนเดินผ่าน', color: '#9a8f7a', pitch: 1 },
};
const WD_JA = ['日曜日', '月曜日', '火曜日', '水曜日', '木曜日', '金曜日', '土曜日'];
const POS_TH = {
  'u-verb': 'กริยากลุ่ม 1 (う)', 'ru-verb': 'กริยากลุ่ม 2 (る)', 'irregular verb': 'กริยาพิเศษ', 'i-adjective': 'คุณศัพท์ い',
  'na-adjective': 'คุณศัพท์ な', 'noun · suru verb': 'คำนาม · กริยา する', noun: 'คำนาม', pronoun: 'สรรพนาม', counter: 'ลักษณนาม',
  number: 'ตัวเลข', adverb: 'กริยาวิเศษณ์', 'pre-noun adjective': 'คำขยายนาม', expression: 'สำนวน', interjection: 'คำอุทาน',
  conjunction: 'คำเชื่อม', particle: 'คำช่วย', suffix: 'คำต่อท้าย', prefix: 'คำนำหน้า', other: 'อื่นๆ',
};

// ---------- interface text ----------
const STR = {
  en: {
    today: 'Today', lessons: 'Lessons', saved: 'Saved', settings: 'Settings',
    beginner: 'Beginner', intermediate: 'Intermediate',
    lesson: n => `Lesson ${n}`, reviewRound: n => `review round ${n}`,
    streak: n => n ? `<b>${n}</b> day streak` : 'Start a streak today', streakTitle: 'Days in a row with a finished lesson',
    lessonsDone: n => `<b>${n}</b> ${n === 1 ? 'lesson' : 'lessons'} done`, toReview: n => `<b>${n}</b> to review`,
    completed: 'Completed', completedOn: d => `Completed on ${d}`, quizScore: (s, t) => `quiz ${s}/${t}`,
    furigana: 'Furigana', romaji: 'Romaji', translation: 'English', translationTip: 'Turn off to test yourself: tap a blurred line to reveal it',
    vocabulary: 'Vocabulary', grammar: 'Grammar', grammarReview: 'Grammar · review', dialogue: 'Dialogue', check: 'Check yourself',
    form: 'Form', also: 'also', playAll: 'Play all', stop: 'Stop', listen: 'Listen', save: 'Save for review', savedLbl: 'Saved',
    qMeaning: 'What does this mean?', qReading: 'How is this read?', qWord: m => `Which word means “${m}”?`, qBlank: 'Fill in the blank',
    correct: 'Correct', notQuite: 'Not quite', hint: 'Hint', withHints: n => `${n} with hints`,
    hintPos: p => `It’s a ${p}.`, hintUsage: 'Seen in a sentence:', hintStarts: k => `It starts with ${k}…`, hintRead: (p, k) => `It’s a ${p}, read ${k}…`,
    hintGrammar: (p, m) => `Today’s grammar: ${p} = ${m}`, hintCut: 'One wrong answer is crossed out.',
    perfect: 'Perfect. お見事！', nice: 'Nicely done.', good: 'Good effort. Save the tricky ones for review.', tough: 'A tough one. Read through the lesson again and retry.',
    tryAgain: 'Try again', doneToday: 'That’s today done. A new lesson arrives tomorrow.', doneLesson: 'This lesson is complete.',
    reviewN: n => `Review ${n} saved ${n === 1 ? 'card' : 'cards'}`, browsePast: 'Browse past lessons',
    finishNoQuiz: 'Read through everything? You can finish without the quiz.', markComplete: 'Mark lesson complete',
    lessonComplete: (n, s) => s ? `Lesson ${n} complete · ${s}-day streak` : `Lesson ${n} complete`,
    startsOn: d => `Your lessons start on ${d}.`,
    histSub: (n, b) => `${n} ${n === 1 ? 'lesson' : 'lessons'} completed · best streak ${b} ${b === 1 ? 'day' : 'days'}`,
    lastWeeks: 'Last five weeks', streakShort: n => `${n}-day streak`, notDone: 'Not done', earlier: 'Show earlier days',
    savedSub: 'Words and phrases you starred, reviewed with spaced repetition.',
    dueFor: n => `${n === 1 ? 'card' : 'cards'} due for review`, caughtUp: 'All caught up. Nothing due today.', startReview: 'Start review',
    fAll: n => `All ${n}`, fDue: n => `Due ${n}`, fWords: 'Words', fPhrases: 'Phrases', nothing: 'Nothing here.',
    savedEmpty: 'Tap the star on any word, example or dialogue line to save it here for review.',
    dueNow: 'Due now', tomorrow: 'Tomorrow', inT: t => `In ${t}`,
    ivl: d => d <= 0 ? 'now' : d === 1 ? '1 day' : d < 30 ? `${d} days` : d < 365 ? `${Math.round(d / 30)} mo` : `${(d / 365).toFixed(1)} yr`,
    noneDue: 'No cards due. Come back tomorrow, or save more words from today’s lesson.', todaysLesson: 'Today’s lesson',
    reviewed: n => `Reviewed ${n} ${n === 1 ? 'card' : 'cards'}. Nicely done.`, backSaved: 'Back to saved',
    again: 'Again', hard: 'Hard', goodG: 'Good', easy: 'Easy', againNow: 'again now', show: 'Show answer', keys: 'Keys 1–4 to grade', space: 'Space to reveal',
    removed: 'Removed from saved', savedToast: 'Saved for review', remove: 'Remove',
    setSub: 'Make the daily lesson fit you.', sLessons: 'Lessons', sLevel: 'Level',
    sLevelInfo: 'Beginner: JLPT N5 words and grammar. Intermediate: N4–N3 words with N4 grammar.',
    sTodayIs: n => `Today is lesson ${n}`, sStarted: d => `Lessons started ${d}. Jump ahead if you already know the early lessons.`, set: 'Set',
    sLanguage: 'Language', sLanguageInfo: 'Explanations, meanings and the app itself',
    sDisplay: 'Display', sTheme: 'Theme', system: 'System', light: 'Light', dark: 'Dark',
    sFurigana: 'Readings above kanji', sRomaji: 'Latin-letter readings under Japanese', sTranslation: 'Turn off to test yourself; tap a blurred line to reveal it',
    sAudio: 'Audio', sVoice: 'Voice', sVoiceOk: 'Japanese voices installed on this device', sVoiceNone: 'No Japanese voice found. Add one in your system’s speech settings.',
    auto: 'Automatic', sSpeed: 'Speed', sTest: 'Test', noAudio: 'Audio unavailable', noAudioInfo: 'This browser has no speech synthesis.',
    sData: 'Your data', sBackup: 'Backup', sBackupInfo: 'Progress is stored in this browser only. Export it to move to another device.',
    exportB: 'Export', importB: 'Import', sReset: 'Start over', sResetInfo: 'Clears progress, history and saved words.', resetB: 'Reset everything',
    resetConfirm: 'Reset all progress, history and saved words? This can’t be undone.', resetDone: 'Everything reset',
    sAbout: 'About', switchedLevel: l => `Switched to ${l}. Today’s lesson updated`, jumped: n => `Today is now lesson ${n}`,
    restored: 'Backup restored', importFail: m => `Couldn’t import: ${m}`, noAudioToast: 'Audio isn’t supported in this browser',
    noVoiceToast: 'No Japanese voice installed. Audio may sound off', loadFail: 'The lesson data couldn’t be loaded. Run the app through a local server (see README) and reload.',
    enOnly: 'English only',
    welcome: 'Welcome', welcomeSub: 'One Japanese lesson a day, about 15 minutes: ten words, a grammar point, a dialogue, practice games and a quiz.',
    pickLang: 'Learn in', pickLevel: 'Your level', beginnerInfo: 'New to Japanese (JLPT N5)', intermediateInfo: 'Know the basics (N4–N3)',
    begin: 'Start lesson 1',
    kana: 'Kana', kanaSub: 'Train hiragana and katakana in 60-second rounds. The ones you miss come up more often.',
    kScript: 'Script', both: 'Both', kSets: 'Characters', kBasic: 'Basic', kDaku: '゛゜ Voiced', kCombos: 'ゃゅょ Combos',
    kMode: 'Mode', mPick: 'See → pick', mType: 'See → type', mListen: 'Hear → pick', kStart: 'Start a 60-second round', kBest: n => `Best ${n}`,
    kChart: 'Chart', kChartTip: 'Tap a character to hear it. Green ones you know well, red ones need practice.',
    kScore: 'Score', kCombo: n => `${n} in a row`, kTypeHint: 'Type the romaji and press Enter', kTypePh: 'romaji', kSkip: 'Skip', kTapHear: 'Tap to hear again',
    kTime: 'Time!', kAcc: a => `${a}% correct`, kNewBest: 'New best!', kMissed: 'Practise these', kAgain: 'Play again', kChange: 'Change settings',
    kNone: 'Pick at least one set of characters', kPractice: 'Kana practice', kQuit: 'Stop',
    chapter: n => `Chapter ${n}`, mins: n => `about ${n} min`, warmup: 'Warm-up', warmupTip: 'Words from your last lessons. Tap a card to check yourself.',
    practice: 'Practice', pMatch: 'Match the pairs', pMatchDone: n => n ? `All matched · ${n} ${n === 1 ? 'slip' : 'slips'}` : 'All matched, no slips!',
    pListen: 'Listen and pick the word', pBuild: 'Build the sentence', pBuildTip: 'Tap the words in order', pRetry: 'Try again', pAnswer: 'Answer', pAgain: 'Play again',
    reviewLbl: 'Review', nextLesson: n => `Lesson ${n} →`, continueAt: n => `Continue: lesson ${n}`, todayLesson: n => `Today’s lesson: ${n}`,
    lessonsSub: (d, n, b) => `${d} of ${n} lessons done · best streak ${b} ${b === 1 ? 'day' : 'days'}`,
    sKanji: 'Show kanji', sKanjiInfo: 'Off: lessons are written only in hiragana and katakana. Turn on when you start learning kanji (with furigana).',
  },
  th: {
    today: 'วันนี้', lessons: 'บทเรียน', saved: 'บันทึกไว้', settings: 'ตั้งค่า',
    beginner: 'ระดับต้น', intermediate: 'ระดับกลาง',
    lesson: n => `บทที่ ${n}`, reviewRound: n => `ทบทวนรอบที่ ${n}`,
    streak: n => n ? `เรียนต่อเนื่อง <b>${n}</b> วัน` : 'เริ่มนับวันเรียนต่อเนื่องวันนี้เลย', streakTitle: 'จำนวนวันติดต่อกันที่เรียนจบบทเรียน',
    lessonsDone: n => `เรียนจบแล้ว <b>${n}</b> บท`, toReview: n => `รอทบทวน <b>${n}</b>`,
    completed: 'เรียนจบแล้ว', completedOn: d => `เรียนจบเมื่อ ${d}`, quizScore: (s, t) => `แบบทดสอบ ${s}/${t}`,
    furigana: 'ฟุริงานะ', romaji: 'โรมาจิ', translation: 'คำแปล', translationTip: 'ปิดเพื่อทดสอบตัวเอง แตะบรรทัดที่เบลอเพื่อดูคำแปล',
    vocabulary: 'คำศัพท์', grammar: 'ไวยากรณ์', grammarReview: 'ไวยากรณ์ · ทบทวน', dialogue: 'บทสนทนา', check: 'ทดสอบตัวเอง',
    form: 'รูปประโยค', also: 'อีกความหมาย', playAll: 'เล่นทั้งหมด', stop: 'หยุด', listen: 'ฟัง', save: 'บันทึกไว้ทบทวน', savedLbl: 'บันทึกแล้ว',
    qMeaning: 'คำนี้แปลว่าอะไร', qReading: 'คำนี้อ่านว่าอะไร', qWord: m => `คำไหนแปลว่า “${m}”`, qBlank: 'เติมคำในช่องว่าง',
    correct: 'ถูกต้อง', notQuite: 'ยังไม่ถูก', hint: 'คำใบ้', withHints: n => `ใช้คำใบ้ ${n} ข้อ`,
    hintPos: p => `เป็น${p}`, hintUsage: 'ตัวอย่างการใช้:', hintStarts: k => `ขึ้นต้นด้วย ${k}…`, hintRead: (p, k) => `เป็น${p} อ่านขึ้นต้นด้วย ${k}…`,
    hintGrammar: (p, m) => `ไวยากรณ์วันนี้: ${p} = ${m}`, hintCut: 'ตัดคำตอบที่ผิดออกให้ 1 ข้อแล้ว',
    perfect: 'เต็ม! お見事！', nice: 'เก่งมาก', good: 'ดีแล้ว บันทึกคำที่ยังไม่แม่นไว้ทบทวนนะ', tough: 'ยากหน่อย ลองอ่านบทเรียนอีกรอบแล้วทำใหม่นะ',
    tryAgain: 'ลองอีกครั้ง', doneToday: 'วันนี้เรียนครบแล้ว พรุ่งนี้จะมีบทเรียนใหม่', doneLesson: 'บทเรียนนี้เรียนจบแล้ว',
    reviewN: n => `ทบทวนคำที่บันทึกไว้ ${n} รายการ`, browsePast: 'ดูบทเรียนที่ผ่านมา',
    finishNoQuiz: 'อ่านครบแล้วใช่ไหม จะจบบทเรียนโดยไม่ทำแบบทดสอบก็ได้', markComplete: 'เรียนจบบทนี้',
    lessonComplete: (n, s) => s ? `เรียนจบบทที่ ${n} · ต่อเนื่อง ${s} วัน` : `เรียนจบบทที่ ${n}`,
    startsOn: d => `บทเรียนของคุณเริ่มวันที่ ${d}`,
    histSub: (n, b) => `เรียนจบแล้ว ${n} บท · ต่อเนื่องสูงสุด ${b} วัน`,
    lastWeeks: 'ห้าสัปดาห์ล่าสุด', streakShort: n => `ต่อเนื่อง ${n} วัน`, notDone: 'ยังไม่ได้เรียน', earlier: 'ดูวันก่อนหน้า',
    savedSub: 'คำและประโยคที่คุณติดดาวไว้ ทบทวนด้วยระบบทวนซ้ำเป็นระยะ',
    dueFor: () => 'รายการที่ถึงเวลาทบทวน', caughtUp: 'ทบทวนครบแล้ว วันนี้ไม่มีรายการค้าง', startReview: 'เริ่มทบทวน',
    fAll: n => `ทั้งหมด ${n}`, fDue: n => `ถึงกำหนด ${n}`, fWords: 'คำศัพท์', fPhrases: 'ประโยค', nothing: 'ไม่มีรายการ',
    savedEmpty: 'แตะดาวที่คำศัพท์ ตัวอย่าง หรือบทสนทนา เพื่อบันทึกไว้ทบทวนที่นี่',
    dueNow: 'ถึงกำหนดแล้ว', tomorrow: 'พรุ่งนี้', inT: t => `อีก ${t}`,
    ivl: d => d <= 0 ? 'ตอนนี้' : d < 30 ? `${d} วัน` : d < 365 ? `${Math.round(d / 30)} เดือน` : `${(d / 365).toFixed(1)} ปี`,
    noneDue: 'ยังไม่มีรายการให้ทบทวน กลับมาพรุ่งนี้ หรือบันทึกคำจากบทเรียนวันนี้เพิ่ม', todaysLesson: 'บทเรียนวันนี้',
    reviewed: n => `ทบทวนแล้ว ${n} รายการ เก่งมาก`, backSaved: 'กลับไปหน้าบันทึก',
    again: 'ลืม', hard: 'ยาก', goodG: 'จำได้', easy: 'ง่าย', againNow: 'อีกครั้งตอนนี้', show: 'ดูคำตอบ', keys: 'กด 1–4 เพื่อให้คะแนน', space: 'กด Space เพื่อดูคำตอบ',
    removed: 'ลบออกแล้ว', savedToast: 'บันทึกไว้ทบทวนแล้ว', remove: 'ลบ',
    setSub: 'ปรับบทเรียนประจำวันให้เหมาะกับคุณ', sLessons: 'บทเรียน', sLevel: 'ระดับ',
    sLevelInfo: 'ระดับต้น: คำศัพท์และไวยากรณ์ JLPT N5 · ระดับกลาง: คำศัพท์ N4–N3 กับไวยากรณ์ N4',
    sTodayIs: n => `วันนี้เป็นบทที่ ${n}`, sStarted: d => `เริ่มเรียนเมื่อ ${d} ถ้ารู้บทแรกๆ แล้วข้ามไปบทถัดไปได้`, set: 'ตั้งค่า',
    sLanguage: 'ภาษา · Language', sLanguageInfo: 'ภาษาของคำอธิบาย คำแปล และตัวแอป',
    sDisplay: 'การแสดงผล', sTheme: 'ธีม', system: 'ตามระบบ', light: 'สว่าง', dark: 'มืด',
    sFurigana: 'คำอ่านเหนือตัวคันจิ', sRomaji: 'คำอ่านเป็นตัวอักษรโรมันใต้ภาษาญี่ปุ่น', sTranslation: 'ปิดเพื่อทดสอบตัวเอง แตะบรรทัดที่เบลอเพื่อดูคำแปล',
    sAudio: 'เสียง', sVoice: 'เสียงพูด', sVoiceOk: 'เสียงภาษาญี่ปุ่นที่มีในเครื่องนี้', sVoiceNone: 'ไม่พบเสียงภาษาญี่ปุ่น เพิ่มได้ในการตั้งค่าเสียงพูดของเครื่อง',
    auto: 'อัตโนมัติ', sSpeed: 'ความเร็ว', sTest: 'ทดลองฟัง', noAudio: 'ไม่มีเสียง', noAudioInfo: 'เบราว์เซอร์นี้ไม่รองรับการอ่านออกเสียง',
    sData: 'ข้อมูลของคุณ', sBackup: 'สำรองข้อมูล', sBackupInfo: 'ความคืบหน้าเก็บไว้ในเบราว์เซอร์นี้เท่านั้น ส่งออกไว้เพื่อย้ายไปเครื่องอื่น',
    exportB: 'ส่งออก', importB: 'นำเข้า', sReset: 'เริ่มใหม่', sResetInfo: 'ลบความคืบหน้า ประวัติ และคำที่บันทึกไว้ทั้งหมด', resetB: 'ล้างข้อมูลทั้งหมด',
    resetConfirm: 'ล้างความคืบหน้า ประวัติ และคำที่บันทึกไว้ทั้งหมดใช่ไหม ย้อนกลับไม่ได้นะ', resetDone: 'ล้างข้อมูลแล้ว',
    sAbout: 'เกี่ยวกับแอป', switchedLevel: l => `เปลี่ยนเป็น${l}แล้ว บทเรียนวันนี้อัปเดตแล้ว`, jumped: n => `วันนี้เป็นบทที่ ${n} แล้ว`,
    restored: 'กู้คืนข้อมูลแล้ว', importFail: m => `นำเข้าไม่สำเร็จ: ${m}`, noAudioToast: 'เบราว์เซอร์นี้ไม่รองรับเสียง',
    noVoiceToast: 'เครื่องนี้ไม่มีเสียงภาษาญี่ปุ่น เสียงอาจเพี้ยน', loadFail: 'โหลดบทเรียนไม่ได้ ลองเปิดผ่านเซิร์ฟเวอร์ (ดู README) แล้วโหลดใหม่',
    enOnly: 'มีแต่คำแปลภาษาอังกฤษ',
    welcome: 'ยินดีต้อนรับ', welcomeSub: 'บทเรียนภาษาญี่ปุ่นวันละบท ประมาณ 15 นาที: คำศัพท์ 10 คำ ไวยากรณ์ บทสนทนา เกมฝึก และแบบทดสอบ',
    pickLang: 'เรียนเป็นภาษา', pickLevel: 'ระดับของคุณ', beginnerInfo: 'เพิ่งเริ่มเรียนภาษาญี่ปุ่น (JLPT N5)', intermediateInfo: 'รู้พื้นฐานแล้ว (N4–N3)',
    begin: 'เริ่มบทที่ 1',
    kana: 'คานะ', kanaSub: 'ฝึกฮิรางานะและคาตาคานะ รอบละ 60 วินาที ตัวที่ตอบผิดจะขึ้นบ่อยขึ้น',
    kScript: 'ชุดตัวอักษร', both: 'ทั้งสองแบบ', kSets: 'ตัวอักษร', kBasic: 'พื้นฐาน', kDaku: '゛゜ เสียงขุ่น', kCombos: 'ゃゅょ เสียงควบ',
    kMode: 'โหมด', mPick: 'ดู → เลือก', mType: 'ดู → พิมพ์', mListen: 'ฟัง → เลือก', kStart: 'เริ่มรอบ 60 วินาที', kBest: n => `สถิติ ${n}`,
    kChart: 'ตารางตัวอักษร', kChartTip: 'แตะตัวอักษรเพื่อฟังเสียง สีเขียวคือจำได้แม่น สีแดงคือควรฝึกเพิ่ม',
    kScore: 'คะแนน', kCombo: n => `ถูกติดกัน ${n}`, kTypeHint: 'พิมพ์โรมาจิแล้วกด Enter', kTypePh: 'โรมาจิ', kSkip: 'ข้าม', kTapHear: 'แตะเพื่อฟังอีกครั้ง',
    kTime: 'หมดเวลา!', kAcc: a => `ถูก ${a}%`, kNewBest: 'สถิติใหม่!', kMissed: 'ตัวที่ควรฝึกเพิ่ม', kAgain: 'เล่นอีกครั้ง', kChange: 'เปลี่ยนการตั้งค่า',
    kNone: 'เลือกตัวอักษรอย่างน้อยหนึ่งชุด', kPractice: 'ฝึกคานะ', kQuit: 'หยุด',
    chapter: n => `หน่วยที่ ${n}`, mins: n => `ประมาณ ${n} นาที`, warmup: 'ทบทวนก่อนเรียน', warmupTip: 'คำศัพท์จากบทก่อนๆ แตะการ์ดเพื่อเช็กความหมาย',
    practice: 'ฝึกฝน', pMatch: 'จับคู่คำกับความหมาย', pMatchDone: n => n ? `จับคู่ครบแล้ว · ผิด ${n} ครั้ง` : 'จับคู่ครบแล้ว ไม่ผิดเลย!',
    pListen: 'ฟังแล้วเลือกคำ', pBuild: 'เรียงประโยค', pBuildTip: 'แตะคำเรียงตามลำดับ', pRetry: 'ลองใหม่', pAnswer: 'เฉลย', pAgain: 'เล่นอีกครั้ง',
    reviewLbl: 'ทบทวน', nextLesson: n => `บทที่ ${n} →`, continueAt: n => `เรียนต่อ: บทที่ ${n}`, todayLesson: n => `บทเรียนวันนี้: บทที่ ${n}`,
    lessonsSub: (d, n, b) => `เรียนจบ ${d} จาก ${n} บท · ต่อเนื่องสูงสุด ${b} วัน`,
    sKanji: 'แสดงคันจิ', sKanjiInfo: 'ปิด: บทเรียนเขียนด้วยฮิรางานะและคาตาคานะเท่านั้น เปิดเมื่อเริ่มเรียนคันจิ (มีฟุริงานะกำกับ)',
  },
};
const tr = (k, ...a) => { const v = STR[settings.lang]?.[k] ?? STR.en[k]; return typeof v === 'function' ? v(...a) : v; };
const isTh = () => settings.lang === 'th';

// ---------- storage ----------
const KEY = 'mainichi.';
const load = (k, d) => { try { const v = localStorage.getItem(KEY + k); return v == null ? d : JSON.parse(v); } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch {} };
const DEFAULTS = { lang: 'en', level: 'beginner', theme: 'system', romaji: true, furigana: true, english: true, rate: 0.9, voice: '', kanaScript: 'hira', kanaSets: ['basic'], kanaMode: 'pick', kanji: false };
let settings = { ...DEFAULTS, ...load('settings', {}) };
let start = load('start', null);   // date of lesson 1
let done = load('done', {});       // lesson date → { level, idx, at (day it was completed), score, total, hints }
let saved = load('saved', {});     // card id → card (with SRS fields)
// progress used to be keyed by date; it's now keyed by level:lesson
for (const [k, v] of Object.entries(done)) if (/^\d{4}-/.test(k)) { const { level = 'beginner', idx, ...rest } = v; done[`${level}:${idx}`] ||= rest; delete done[k]; save('done', done); }
let welcomed = load('welcomed', Object.keys(done).length > 0);
let booted = false;

// ?lang=th in a shared link picks Thai straight away
const urlLang = new URLSearchParams(location.search).get('lang');
if (urlLang in STR) { settings.lang = urlLang; save('settings', settings); }
else if (!welcomed && !load('settings', null) && /^th/i.test(navigator.language || '')) settings.lang = 'th';

// ---------- dates (local time) ----------
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => iso(new Date());
const ymd = s => s.split('-').map((x, i) => +x - (i === 1 ? 1 : 0));
const parse = s => new Date(...ymd(s));
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
const diffDays = (a, b) => Math.round((Date.UTC(...ymd(b)) - Date.UTC(...ymd(a))) / 864e5);
const fmtDate = (s, opts = { weekday: 'long', month: 'long', day: 'numeric' }) => new Intl.DateTimeFormat(isTh() ? 'th-TH' : 'en', opts).format(parse(s));
if (!start) { start = today(); save('start', start); }

// ---------- helpers ----------
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (s, el = document) => el.querySelector(s);
const app = $('#app');
const short = m => (m || '').split('; ')[0];

// Word and grammar text in the chosen language (Thai falls back to English where there is none)
const meanOf = w => (isTh() && w.t) || w.m;
const mean2Of = w => isTh() ? (w.t ? w.t2 : w.m2) : w.m2;
const posOf = w => isTh() ? POS_TH[w.p] || w.p : w.p;
const G = (g, k) => (isTh() && g.th?.[k]) || (k === 'scene' ? g.dialogue.scene : k === 'quiz' ? g.quiz.en : g[k]);
const exTr = (g, i) => (isTh() && g.th?.examples[i]) || g.examples[i].en;
const lineTr = (g, i) => (isTh() && g.th?.lines[i]) || g.dialogue.lines[i].en;
const cardMean = c => (isTh() && c.th) || c.en;
// Kana-only mode (settings.kanji off): words in their reading, sentences and notes in their all-kana versions
const kanaOnly = () => !settings.kanji;
const wordOf = w => kanaOnly() ? w.r || w.w : w.w;
const exOf = w => w.x && kanaOnly() && w.xk ? [w.xk[0], w.x[1], w.xk[1], w.x[3]] : w.x;
const jpOf = s => kanaOnly() ? s.kana : s.html;
const patternOf = g => kanaOnly() ? g.kana.pattern : g.pattern;
const structureOf = g => kanaOnly() ? (isTh() && g.th?.structureKana) || g.kana.structure : G(g, 'structure');
const notesOf = g => kanaOnly() ? (isTh() && g.th?.notesKana) || g.kana.notes : G(g, 'notes');
const cardHtml = c => (kanaOnly() && c.kh) || c.html;

function mulberry32(a) {
  return () => { a |= 0; a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const seeded = str => { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return mulberry32(h); };
const shuffle = (arr, rand) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const ICON = {
  play: '<svg viewBox="0 0 24 24"><path d="M4.5 9.5v5h3.2l4.3 3.8V5.7L7.7 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  flame: '<svg viewBox="0 0 24 24"><path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.5 2.6-5.5 3.6-8.8.3-1 1.6-1.2 2.2-.4 1 1.4 1.5 3 1.4 4.6 1-.6 1.6-1.6 1.8-2.7.2-.8 1.2-1 1.7-.4 1.4 1.8 2.3 4.2 2.3 6.6C18.5 18.4 15.9 21 12 21z"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/></svg>',
  cards: '<svg viewBox="0 0 24 24"><rect x="3.5" y="6.5" width="13" height="14" rx="2"/><path d="M7.5 3.5h11a2 2 0 0 1 2 2v12"/></svg>',
  back: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 6l-6 6 6 6"/></svg>',
  playAll: '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
  stop: '<svg viewBox="0 0 24 24"><rect x="6.5" y="6.5" width="11" height="11" rx="1.5"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/></svg>',
  bulb: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/></svg>',
};

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove('show'), 2200);
}

function applyDisplay() {
  const root = document.documentElement;
  if (settings.theme === 'system') delete root.dataset.theme; else root.dataset.theme = settings.theme;
  root.lang = settings.lang;
  document.body.classList.toggle('hide-romaji', !settings.romaji);
  document.body.classList.toggle('hide-furigana', !settings.furigana);
  document.body.classList.toggle('hide-en', !settings.english);
  document.querySelectorAll('[data-nav]').forEach(a => { a.querySelector('span').textContent = tr(a.dataset.nav); });
}
const setSetting = (k, v) => { settings[k] = v; save('settings', settings); applyDisplay(); };

// ---------- data ----------
const files = {};
const getJSON = url => files[url] ||= fetch(url).then(r => { if (!r.ok) throw new Error(`${r.status} ${url}`); return r.json(); });
const tracks = {};
function getTrack(level) {
  return tracks[level] ||= (async () => {
    const t = TRACKS[level];
    const [grammar, ...lists] = await Promise.all([getJSON('data/grammar.json'), ...t.vocab.map(v => getJSON(`data/vocab-${v}.json`))]);
    const words = lists.flatMap((l, i) => l.map(w => ({ ...w, lv: t.vocab[i] })));
    return { level, ...t, grammar: grammar.filter(g => g.level === t.grammar), words, nLessons: Math.ceil(words.length / PER_LESSON) };
  })();
}

// Lessons are numbered per level; after the last one the words start over as review rounds.
const doneKey = (level, idx) => `${level}:${idx}`;
const recOf = L => done[doneKey(L.T.level, L.idx)];
const todayIdx = () => diffDays(start, today());
const wordsAt = (T, idx) => { const vi = idx % T.nLessons; return T.words.slice(vi * PER_LESSON, vi * PER_LESSON + PER_LESSON); };

function lessonFor(T, idx) {
  if (idx < 0) return null;
  const L = {
    idx, number: idx + 1, T, words: wordsAt(T, idx), grammar: T.grammar[idx % T.grammar.length],
    chapter: Math.floor((idx % T.nLessons) / CHAPTER) + 1,
    vocabRound: Math.floor(idx / T.nLessons) + 1, grammarRound: Math.floor(idx / T.grammar.length) + 1,
  };
  L.review = reviewWords(T, idx);
  L.quiz = makeQuiz(T, L, `${T.level}|${idx}`);
  L.practice = makePractice(L, `p|${T.level}|${idx}`);
  // rough minutes: reading words, grammar, dialogue, practice, quiz
  L.minutes = Math.round((L.words.length * 25 + 180 + 100 + 240 + L.quiz.length * 12 + (L.review.length ? 60 : 0)) / 60);
  return L;
}

// Five words from the last few lessons, for the warm-up and two quiz questions
function reviewWords(T, idx) {
  if (!idx) return [];
  const pool = [];
  for (let i = Math.max(0, idx - 5); i < idx; i++) pool.push(...wordsAt(T, i));
  return shuffle(pool, seeded(`r|${T.level}|${idx}`)).slice(0, 5);
}

// Same questions every time a given lesson is opened: the shuffle is seeded by level + lesson.
// Each question carries a hint: a clue line, and one wrong option (`cut`) that the hint crosses out.
function makeQuiz(T, L, seed) {
  const rand = seeded(seed);
  const g = L.grammar;
  const draw = (ok, n) => {
    const out = [], seen = new Set();
    for (let tries = 0; out.length < n && tries < 400; tries++) {
      const w = T.words[Math.floor(rand() * T.words.length)];
      const k = ok(w);
      if (k && !seen.has(k)) { seen.add(k); out.push(w); }
    }
    return out;
  };
  const withCut = q => { const wrong = q.options.map((o, j) => o.ok ? -1 : j).filter(j => j >= 0); q.cut = wrong[Math.floor(rand() * wrong.length)]; return q; };
  const firstKana = w => [...(w.r || w.w)][0];
  const question = (w, i, review) => {
    let type = review ? 'meaning' : ['meaning', 'reading', 'word'][(i + Math.floor(rand() * 3)) % 3];
    if (type === 'reading' && !w.r) type = 'meaning';
    if (type === 'meaning') {
      const m = short(meanOf(w));
      const others = draw(o => short(meanOf(o)) !== m && short(meanOf(o)), 3);
      const x = exOf(w);
      return withCut({
        type, review, prompt: tr('qMeaning'), big: esc(wordOf(w)),
        hint: esc(tr('hintPos', posOf(w))) + (x ? ` ${esc(tr('hintUsage'))} <span lang="ja">${esc(x[0])}</span>` : ''),
        options: shuffle([{ html: esc(m), ok: true }, ...others.map(o => ({ html: esc(short(meanOf(o))) }))], rand),
      });
    }
    if (type === 'reading' && kanaOnly()) {
      // no kanji to read: ask for the romaji of the kana word instead
      const others = draw(o => o.ro !== w.ro && Math.abs(o.ro.length - w.ro.length) <= 3 && o.ro, 3);
      return withCut({
        type, prompt: tr('qReading'), big: esc(wordOf(w)), hint: esc(tr('hintStarts', w.ro.slice(0, 2))),
        options: shuffle([{ html: esc(w.ro), ok: true }, ...others.map(o => ({ html: esc(o.ro) }))], rand),
      });
    }
    if (type === 'reading') {
      const others = draw(o => o.r && o.r !== w.r && Math.abs(o.r.length - w.r.length) <= 2 && o.r, 3);
      return withCut({
        type, prompt: tr('qReading'), big: esc(w.w), jp: true, hint: esc(tr('hintStarts', `${firstKana(w)} (${w.ro.slice(0, 2)})`)),
        options: shuffle([{ html: esc(w.r), ok: true }, ...others.map(o => ({ html: esc(o.r) }))], rand),
      });
    }
    const m = short(meanOf(w));
    const others = draw(o => wordOf(o) !== wordOf(w) && short(meanOf(o)) !== m && wordOf(o), 3);
    return withCut({
      type, prompt: tr('qWord', esc(m)), jp: true, hint: esc(tr('hintRead', posOf(w), firstKana(w))),
      options: shuffle([{ html: esc(wordOf(w)), ok: true }, ...others.map(o => ({ html: esc(wordOf(o)) }))], rand),
    });
  };
  const qs = L.words.map((w, i) => question(w, i, false));
  qs.push(withCut({
    type: 'grammar', prompt: tr('qBlank'), sentence: kanaOnly() ? g.quiz.qKana : g.quiz.q, en: G(g, 'quiz'), jp: true,
    hint: `${esc(tr('hintGrammar', '§', G(g, 'meaning'))).replace('§', `<span lang="ja">${patternOf(g)}</span>`)}`,
    options: shuffle((kanaOnly() ? g.quiz.optionsKana : g.quiz.options).map((html, j) => ({ html, ok: j === g.quiz.answer })), rand),
  }));
  L.review.slice(0, 2).forEach((w, i) => qs.push(question(w, i, true)));
  return qs;
}

// Practice: match words to meanings (two boards of five), hear a word and pick it,
// and build three sentences from the grammar examples and dialogue out of word tiles.
function makePractice(L, seed) {
  const rand = seeded(seed);
  const g = L.grammar;
  const sents = [
    ...g.examples.map((s, i) => ({ s, tr: () => exTr(g, i) })),
    ...g.dialogue.lines.map((s, i) => ({ s, tr: () => lineTr(g, i), who: s.who })),
  ].filter(x => x.s.tiles?.length >= 3 && x.s.tiles.length <= 8);
  const scramble = n => { let o; do o = shuffle([...Array(n).keys()], rand); while (n > 1 && o.every((v, i) => v === i)); return o; };
  return {
    pairs: [L.words.slice(0, 5), L.words.slice(5, 10)].filter(b => b.length > 1).map(b => ({ left: b, right: shuffle(b, rand) })),
    listen: shuffle(L.words, rand).slice(0, 3).map(w => ({ w, options: shuffle([w, ...shuffle(L.words.filter(o => wordOf(o) !== wordOf(w)), rand).slice(0, 3)], rand) })),
    build: shuffle(sents, rand).slice(0, 3).map(x => ({ ...x, order: scramble(x.s.tiles.length) })),
  };
}

// ---------- progress ----------
const activity = () => new Set(Object.values(done).map(d => d.at));
function streak() {
  const days = activity();
  let d = today(), n = 0;
  if (!days.has(d)) d = addDays(d, -1);
  while (days.has(d)) { n++; d = addDays(d, -1); }
  return n;
}
function bestStreak() {
  let best = 0, run = 0, prev = null;
  for (const d of [...activity()].sort()) { run = prev && diffDays(prev, d) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = d; }
  return best;
}
function complete(L, result = {}) {
  const key = doneKey(L.T.level, L.idx), prev = done[key] || {}, first = !done[key];
  const better = result.score != null && (prev.score == null || result.score > prev.score || (result.score === prev.score && result.hints < prev.hints));
  done[key] = { at: prev.at || today(), score: prev.score ?? null, total: prev.total ?? null, hints: prev.hints ?? 0, ...(better ? result : {}) };
  save('done', done);
  if (first) toast(tr('lessonComplete', L.number, streak()));
}

// ---------- saved words & spaced repetition (SM-2, simplified) ----------
const dueCards = () => Object.values(saved).filter(c => c.due <= today()).sort((a, b) => a.due.localeCompare(b.due) || a.added.localeCompare(b.added));
function schedule(card, grade) { // 0 again · 1 hard · 2 good · 3 easy
  const c = { ...card };
  if (grade === 0) { c.reps = 0; c.lapses = (c.lapses || 0) + 1; c.ease = Math.max(1.3, c.ease - 0.2); c.ivl = 0; c.due = today(); return c; }
  if (c.reps === 0) c.ivl = [0, 1, 1, 4][grade];
  else if (c.reps === 1) c.ivl = [0, 2, 3, 6][grade];
  else c.ivl = Math.max(c.ivl + 1, Math.round(c.ivl * [0, 1.2, c.ease, c.ease * 1.3][grade]));
  c.ease = Math.max(1.3, c.ease + [0, -0.15, 0, 0.15][grade]);
  c.reps++;
  c.due = addDays(today(), c.ivl);
  return c;
}
const dueLabel = c => { const d = diffDays(today(), c.due); return d <= 0 ? tr('dueNow') : d === 1 ? tr('tomorrow') : tr('inT', tr('ivl', d)); };

const cardsOnPage = new Map();   // card payloads for the save buttons currently rendered
function saveBtn(card) {
  cardsOnPage.set(card.id, card);
  const on = !!saved[card.id];
  return `<button class="icon-btn${on ? ' on' : ''}" data-save="${esc(card.id)}" aria-pressed="${on}" aria-label="${esc(tr('save'))}" title="${esc(tr(on ? 'savedLbl' : 'save'))}">${ICON.star}</button>`;
}
function toggleSave(id, btn) {
  if (saved[id]) { delete saved[id]; toast(tr('removed')); }
  else {
    const c = cardsOnPage.get(id);
    if (!c) return;
    saved[id] = { ...c, added: today(), due: today(), ivl: 0, ease: 2.5, reps: 0, lapses: 0 };
    toast(tr('savedToast'));
  }
  save('saved', saved);
  if (btn) { const on = !!saved[id]; btn.classList.toggle('on', on); btn.setAttribute('aria-pressed', on); btn.title = tr(on ? 'savedLbl' : 'save'); }
  updateBadge();
}
function updateBadge() {
  const n = dueCards().length, b = $('#due-badge');
  b.hidden = !n;
  b.textContent = n > 99 ? '99+' : n;
}

// ---------- audio (Web Speech API) ----------
const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
let jaVoices = [];
function loadVoices() {
  if (!synth) return;
  jaVoices = synth.getVoices().filter(v => /^ja(-|_|$)/i.test(v.lang));
  if (booted && route().name === 'settings') render();
}
if (synth) { loadVoices(); synth.addEventListener?.('voiceschanged', loadVoices); }
const pickVoice = () => jaVoices.find(v => v.voiceURI === settings.voice) || jaVoices.find(v => /Kyoko|Otoya|Google/.test(v.name)) || jaVoices[0];
let speakingBtn = null, playQueue = null;
function say(text, { who, btn, onend } = {}) {
  if (!synth) { toast(tr('noAudioToast')); return; }
  stopAudio(false);
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ja-JP';
  const v = pickVoice();
  if (v) u.voice = v;
  u.rate = settings.rate;
  u.pitch = SPEAKERS[who]?.pitch ?? 1;
  if (btn) { speakingBtn = btn; btn.classList.add('speaking'); }
  u.onend = u.onerror = () => { speakingBtn?.classList.remove('speaking'); speakingBtn = null; onend?.(); };
  synth.speak(u);
  if (!jaVoices.length && !say.warned) { say.warned = true; toast(tr('noVoiceToast')); }
}
function stopAudio(clearQueue = true) {
  if (clearQueue && playQueue) { playQueue.stop(); playQueue = null; }
  synth?.cancel();
  speakingBtn?.classList.remove('speaking');
  speakingBtn = null;
}
const sayBtn = (text, who = '') => `<button class="icon-btn" data-say="${esc(text)}" data-who="${who}" aria-label="${esc(tr('listen'))}" title="${esc(tr('listen'))}">${ICON.play}</button>`;

function playDialogue(btn) {
  if (playQueue) { stopAudio(); return; }
  const lines = [...document.querySelectorAll('.line')];
  let i = 0, stopped = false;
  const end = () => { lines.forEach(l => l.classList.remove('playing')); btn.innerHTML = `${ICON.playAll} ${tr('playAll')}`; playQueue = null; };
  playQueue = { stop() { stopped = true; end(); } };
  btn.innerHTML = `${ICON.stop} ${tr('stop')}`;
  const next = () => {
    if (stopped) return;
    lines.forEach(l => l.classList.remove('playing'));
    if (i >= lines.length) { end(); return; }
    const l = lines[i++];
    l.classList.add('playing');
    const q = playQueue;
    say(l.dataset.text, { who: l.dataset.who, onend: () => setTimeout(() => { if (playQueue === q) next(); }, 350) });
    playQueue = q;
  };
  next();
}

// ---------- routing ----------
function route() {
  const h = location.hash.replace(/^#\/?/, '');
  const [name, arg] = h.split('/');
  if (name === 'lesson' && /^\d+$/.test(arg || '')) return { name: 'lesson', n: Math.max(1, +arg) };
  if (name === 'day' && /^\d{4}-\d{2}-\d{2}$/.test(arg || '')) return { name: 'day', date: arg };  // old links
  if (name === 'history' || name === 'lessons') return { name: 'lessons' };
  if (['saved', 'review', 'settings', 'kana'].includes(name)) return { name };
  return { name: 'today' };
}
let lastRoute = '';
async function render() {
  const r = route();
  if (r.name === 'day') { location.replace(`#/lesson/${diffDays(start, r.date) + 1}`); return; }
  const key = location.hash;
  const navName = r.name === 'lesson' ? 'lessons' : r.name === 'review' ? 'saved' : r.name;
  document.querySelectorAll('[data-nav]').forEach(a => { a.classList.toggle('on', a.dataset.nav === navName); a.toggleAttribute('aria-current', a.dataset.nav === navName); });
  if (key !== lastRoute) { stopAudio(); stopKana(); window.scrollTo(0, 0); }
  cardsOnPage.clear();
  try {
    if (!welcomed && r.name === 'today') welcomePage();
    else if (r.name === 'today') await lessonPage(todayIdx(), true);
    else if (r.name === 'lesson') await lessonPage(r.n - 1, r.n - 1 === todayIdx());
    else if (r.name === 'lessons') await lessonsPage();
    else if (r.name === 'saved') savedPage();
    else if (r.name === 'review') reviewPage();
    else if (r.name === 'settings') settingsPage();
    else if (r.name === 'kana') kanaPage();
  } catch (e) {
    console.error(e);
    app.innerHTML = `<div class="empty"><span class="serif">ごめんなさい</span>${esc(tr('loadFail'))}</div>`;
  }
  if (key !== lastRoute) app.focus({ preventScroll: true });
  lastRoute = key;
  updateBadge();
}

// ---------- first visit ----------
function welcomePage() {
  const opt = (k, v, title, sub, lang) => `<button class="pick${settings[k] === v ? ' on' : ''}" data-welcome="${k}" data-val="${v}" aria-pressed="${settings[k] === v}"${lang ? ` lang="${lang}"` : ''}><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</button>`;
  app.innerHTML = `<section class="welcome">
    <span class="seal big" aria-hidden="true">毎</span>
    <h1><span lang="ja">ようこそ</span> ${esc(tr('welcome'))}</h1>
    <p>${esc(tr('welcomeSub'))}</p>
    <h2>${esc(tr('pickLang'))}</h2>
    <div class="picks">${opt('lang', 'th', 'ภาษาไทย', 'Thai', 'th')}${opt('lang', 'en', 'English', 'อังกฤษ', 'en')}</div>
    <h2>${esc(tr('pickLevel'))}</h2>
    <div class="picks">${opt('level', 'beginner', esc(tr('beginner')), esc(tr('beginnerInfo')))}${opt('level', 'intermediate', esc(tr('intermediate')), esc(tr('intermediateInfo')))}</div>
    <button class="btn primary big" data-begin>${esc(tr('begin'))}</button>
  </section>`;
}

// ---------- lesson page ----------
let current = null;               // { L } for the lesson on screen
const answers = {};               // quiz answers this session, by lesson key
const hintsUsed = {};             // quiz hints opened this session, by lesson key
const prac = {};                  // practice progress this session, by lesson key
const lkey = L => `${L.T.level}|${L.idx}|${settings.lang}|${settings.kanji}`;  // options differ per language, so answers do too
const trLine = (text, fallback) => `<p class="en hideable">${esc(text)}${fallback && isTh() ? ` <span class="lang-tag" title="${esc(tr('enOnly'))}">EN</span>` : ''}</p>`;
const secHead = (id, jp, label, extra = '') => `<div class="sec-head"><h2 id="${id}" lang="ja">${jp}</h2><span>${label}</span>${extra}</div>`;

async function lessonPage(idx, isToday = false) {
  const T = await getTrack(settings.level);
  const L = lessonFor(T, idx);
  if (!L) {
    app.innerHTML = `<a class="back" href="#/lessons">${ICON.back} ${tr('lessons')}</a><div class="empty"><span class="serif">まだ</span>${esc(tr('startsOn', fmtDate(start)))}</div>`;
    return;
  }
  current = { L };
  const g = L.grammar;
  const n = dueCards().length;
  const rec = recOf(L);
  const round = L.vocabRound > 1 ? ` · ${tr('reviewRound', L.vocabRound)}` : '';
  const sub = `${tr('chapter', L.chapter)} · ${tr(settings.level)} (${T.jlpt})${round} · ${tr('mins', L.minutes)}`;
  let head;
  if (isToday) {
    const [, m, d] = ymd(today());
    head = `<div class="hero-date"><span class="serif" lang="ja">${m + 1}月${d}日</span><span class="wd" lang="ja">${WD_JA[parse(today()).getDay()]}</span></div>
      <p class="hero-sub">${tr('today')} · ${esc(fmtDate(today()))} · <b>${tr('lesson', L.number)}</b> · ${sub}</p>
      <div class="stats">
        <span class="stat flame" title="${esc(tr('streakTitle'))}">${ICON.flame}<span>${tr('streak', streak())}</span></span>
        <span class="stat">${ICON.book}<span>${tr('lessonsDone', Object.keys(done).length)}</span></span>
        ${n ? `<a class="stat" href="#/review">${ICON.cards}<span>${tr('toReview', n)}</span></a>` : ''}
        ${settings.level === 'beginner' ? `<a class="stat" href="#/kana"><b class="kana-ic" lang="ja">あ</b><span>${tr('kPractice')}</span></a>` : ''}
      </div>`;
  } else {
    head = `<div class="hero-date"><span class="serif">${tr('lesson', L.number)}</span></div><p class="hero-sub">${sub}</p>`;
  }

  app.innerHTML = `
    ${isToday ? '' : `<a class="back" href="#/lessons">${ICON.back} ${tr('lessons')}</a>`}
    <section class="hero">${head}${rec ? doneBanner(rec) : ''}</section>

    <div class="toggles" role="group">
      ${kanaOnly() ? '' : `<button class="chip" data-toggle="furigana" aria-pressed="${settings.furigana}">${tr('furigana')}</button>`}
      <button class="chip" data-toggle="romaji" aria-pressed="${settings.romaji}">${tr('romaji')}</button>
      <button class="chip" data-toggle="english" aria-pressed="${settings.english}" title="${esc(tr('translationTip'))}">${tr('translation')}</button>
    </div>

    ${L.review.length ? `<section class="sec" aria-labelledby="h-warm">
      ${secHead('h-warm', '復習', tr('warmup'))}
      <p class="muted sec-tip">${tr('warmupTip')}</p>
      <div class="warm">${L.review.map(w => `<button class="card wcard" data-flip="${esc(w.w)}"><b lang="ja">${esc(wordOf(w))}</b><span class="ro">${esc(w.ro)}</span><span class="wmean">${esc(short(meanOf(w)))}</span></button>`).join('')}</div>
    </section>` : ''}

    <section class="sec" aria-labelledby="h-vocab">
      ${secHead('h-vocab', '言葉', `${tr('vocabulary')} · ${L.words.length}`)}
      <div class="vocab">${L.words.map(vocabCard).join('')}</div>
    </section>

    <section class="sec" aria-labelledby="h-gram">
      ${secHead('h-gram', '文法', tr(L.grammarRound > 1 ? 'grammarReview' : 'grammar'))}
      <article class="card gram">
        <p class="gram-pattern" lang="ja">${patternOf(g)}</p>
        <p class="gram-mean">${esc(G(g, 'meaning'))}</p>
        <div class="structure" data-label="${esc(tr('form'))}">${structureOf(g)}</div>
        <div class="notes">${notesOf(g).map(p => `<p>${esc(p)}</p>`).join('')}</div>
        <ol class="examples">${g.examples.map((e, i) => `
          <li class="ex"><span class="n">${i + 1}</span>
            <div><p class="jpx" lang="ja">${jpOf(e)}</p><p class="ro">${esc(e.ro)}</p>${trLine(exTr(g, i))}</div>
            <div class="acts">${sayBtn(e.text)}${saveBtn({ id: `g:${g.id}:e${i}`, kind: 'phrase', html: e.html, kh: e.kana, say: e.text, kana: '', ro: e.ro, en: e.en, th: g.th?.examples[i] })}</div>
          </li>`).join('')}
        </ol>
      </article>
    </section>

    <section class="sec" aria-labelledby="h-dlg">
      ${secHead('h-dlg', '会話', tr('dialogue'), synth ? `<button class="btn ghost act" data-play-dialogue>${ICON.playAll} ${tr('playAll')}</button>` : '')}
      <article class="card dlg">
        <p class="dlg-scene">${esc(G(g, 'scene'))}</p>
        ${g.dialogue.lines.map((l, i) => {
          const s = SPEAKERS[l.who] || { jp: l.who, en: l.who, th: l.who, color: '#888' };
          return `<div class="line" data-text="${esc(l.text)}" data-who="${l.who}">
            <div class="who"><span class="avatar" style="background:${s.color}" lang="ja">${esc(s.jp[0])}</span><small>${esc(s[settings.lang] || s.en)}</small></div>
            <div><p class="jpx" lang="ja">${jpOf(l)}</p><p class="ro">${esc(l.ro)}</p>${trLine(lineTr(g, i))}</div>
            <div class="acts">${sayBtn(l.text, l.who)}${saveBtn({ id: `g:${g.id}:d${i}`, kind: 'phrase', html: l.html, kh: l.kana, say: l.text, kana: '', ro: l.ro, en: l.en, th: g.th?.lines[i] })}</div>
          </div>`;
        }).join('')}
      </article>
    </section>

    <section class="sec" aria-labelledby="h-prac">
      ${secHead('h-prac', '練習', tr('practice'))}
      <div id="practice" class="quiz"></div>
    </section>

    <section class="sec" aria-labelledby="h-quiz">
      ${secHead('h-quiz', '確認', `${tr('check')} · ${L.quiz.length}`)}
      <div id="quiz"></div>
    </section>
    <div id="finish"></div>`;
  renderPractice();
  renderQuiz();
}

function doneBanner(rec) {
  const when = rec.at !== today() ? tr('completedOn', fmtDate(rec.at, { month: 'short', day: 'numeric' })) : tr('completed');
  const score = rec.score != null ? ` · ${tr('quizScore', rec.score, rec.total)}${rec.hints ? ` (${tr('withHints', rec.hints)})` : ''}` : '';
  return `<div class="done-banner">${ICON.check} ${esc(when + score)}</div>`;
}

function vocabCard(w) {
  const card = { id: `v:${w.lv}:${w.i}:${w.w}`, kind: 'word', html: esc(w.w), kh: esc(w.r || w.w), say: w.w, kana: w.r, ro: w.ro, en: w.m, th: w.t };
  const ex = w.x ? (() => {
    const [jp, en, hl, th] = exOf(w);
    const e = esc(jp), h = esc(hl);
    const marked = h && e.includes(h) ? e.replace(h, `<mark>${h}</mark>`) : e;
    return `<div class="vex"><div><p class="jpx" lang="ja">${marked}</p>${trLine(isTh() && th ? th : en, !th)}</div>${sayBtn(w.x[0])}</div>`;
  })() : '';
  const m2 = mean2Of(w);
  return `<article class="card vcard">
    <div class="vtop"><span class="tag">${esc(posOf(w))}</span>${sayBtn(w.w)}${saveBtn(card)}</div>
    <div class="vword" lang="ja">${esc(wordOf(w))}</div>
    <div class="vread">${w.r && !kanaOnly() ? `<span lang="ja">${esc(w.r)}</span>` : ''}<span class="ro">${esc(w.ro)}</span></div>
    <p class="vmean en hideable">${esc(meanOf(w))}${m2 ? `<small>${esc(tr('also'))}: ${esc(m2)}</small>` : ''}</p>
    ${ex}
  </article>`;
}

// ---------- practice ----------
const pracState = L => prac[lkey(L)] ||= { board: 0, matchedL: new Set(), matchedR: new Set(), sel: null, slips: 0, listen: [], build: L.practice.build.map(() => ({ picked: [], result: null })) };

function renderPractice() {
  if (!current || !$('#practice')) return;
  const { L } = current, P = L.practice, S = pracState(L);
  const tileHtml = t => kanaOnly() ? t.k : t.h;
  let html = '';

  // matching
  if (P.pairs.length) {
    const finished = S.board >= P.pairs.length;
    const b = P.pairs[Math.min(S.board, P.pairs.length - 1)];
    const cell = (side, w, i) => {
      const matched = (side === 'L' ? S.matchedL : S.matchedR).has(i);
      const sel = S.sel?.side === side && S.sel.i === i;
      return `<button class="mcell${matched ? ' right' : ''}${sel ? ' sel' : ''}" data-m="${side}:${i}"${matched ? ' disabled' : ''}${side === 'L' ? ' lang="ja"' : ''}>${esc(side === 'L' ? wordOf(w) : short(meanOf(w)))}</button>`;
    };
    html += `<div class="card q prac-match">
      <div class="q-head"><span>${tr('pMatch')}</span><span>${finished ? `<span class="ok">${ICON.check.replace('<svg', '<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4"')}</span>` : `${S.board + 1}/${P.pairs.length}`}</span></div>
      ${finished ? `<p class="prac-done">${esc(tr('pMatchDone', S.slips))}</p><button class="btn" data-mreset>${tr('pAgain')}</button>`
        : `<div class="match"><div class="mcol">${b.left.map((w, i) => cell('L', w, i)).join('')}</div><div class="mcol">${b.right.map((w, i) => cell('R', w, i)).join('')}</div></div>`}
    </div>`;
  }

  // listening
  if (synth && P.listen.length) {
    html += `<div class="card q"><div class="q-head"><span>${tr('pListen')}</span><span>${S.listen.filter(x => x != null).length}/${P.listen.length}</span></div>
      ${P.listen.map((it, i) => {
        const pick = S.listen[i];
        return `<div class="lrow"><button class="icon-btn lplay" data-say="${esc(it.w.w)}" aria-label="${esc(tr('listen'))}">${ICON.play}</button>
          <div class="lopts">${it.options.map((o, j) => {
            const cls = pick == null ? '' : o === it.w ? ' right' : j === pick ? ' wrong' : ' dim';
            return `<button class="opt jpo${cls}" data-lpick="${i}:${j}"${pick != null ? ' disabled' : ''} lang="ja">${esc(wordOf(o))}</button>`;
          }).join('')}</div></div>`;
      }).join('')}</div>`;
  }

  // sentence building
  P.build.forEach((b, j) => {
    const st = S.build[j], tiles = b.s.tiles;
    const pool = b.order.filter(t => !st.picked.includes(t));
    html += `<div class="card q build${st.result ? ` ${st.result}` : ''}">
      <div class="q-head"><span>${tr('pBuild')} · ${j + 1}/${P.build.length}</span>${st.result === 'right' ? `<span class="ok">${tr('correct')}</span>` : st.result === 'wrong' ? `<span class="no">${tr('notQuite')}</span>` : ''}</div>
      <p class="q-prompt">${esc(b.tr())}</p>
      <div class="bline" lang="ja">${st.picked.map((t, k) => `<button class="tile" data-bt="${j}:${k}"${st.result ? ' disabled' : ''}>${tileHtml(tiles[t])}</button>`).join('') || `<span class="muted btip">${tr('pBuildTip')}</span>`}</div>
      ${st.result ? `${st.result === 'wrong' ? `<p class="banswer"><span>${tr('pAnswer')}:</span> <span lang="ja">${jpOf(b.s)}</span></p>` : ''}
          <p class="bacts">${sayBtn(b.s.text, b.who || '')}${st.result === 'wrong' ? `<button class="btn" data-breset="${j}">${tr('pRetry')}</button>` : ''}</p>`
        : `<div class="bpool" lang="ja">${pool.map(t => `<button class="tile" data-bp="${j}:${t}">${tileHtml(tiles[t])}</button>`).join('')}</div>`}
    </div>`;
  });
  $('#practice').innerHTML = html;
}

function matchTap(side, i) {
  const { L } = current, S = pracState(L), b = L.practice.pairs[S.board];
  if (!S.sel || S.sel.side === side) { S.sel = { side, i }; return renderPractice(); }
  const li = side === 'L' ? i : S.sel.i, ri = side === 'R' ? i : S.sel.i;
  S.sel = null;
  if (short(meanOf(b.left[li])) === short(meanOf(b.right[ri]))) {
    S.matchedL.add(li); S.matchedR.add(ri);
    say(b.left[li].w);
    if (S.matchedL.size === b.left.length) setTimeout(() => { S.board++; S.matchedL = new Set(); S.matchedR = new Set(); renderPractice(); }, 500);
    return renderPractice();
  }
  S.slips++;
  renderPractice();
  [`[data-m="L:${li}"]`, `[data-m="R:${ri}"]`].forEach(s => $(s)?.classList.add('wrong'));
}
function buildTap(j, tile, remove) {
  const { L } = current, S = pracState(L), st = S.build[j], b = L.practice.build[j];
  if (st.result) return;
  if (remove) st.picked.splice(tile, 1); else st.picked.push(tile);
  if (st.picked.length === b.s.tiles.length) {
    const got = st.picked.map(t => b.s.tiles[t].k).join(''), want = b.s.tiles.map(t => t.k).join('');
    st.result = got === want ? 'right' : 'wrong';
    if (st.result === 'right') say(b.s.text, { who: b.who });
  }
  renderPractice();
}

function renderQuiz() {
  if (!current) return;
  const { L } = current;
  const picks = answers[lkey(L)] ||= [];
  const hints = hintsUsed[lkey(L)] ||= [];
  const total = L.quiz.length;
  const answered = picks.filter(p => p != null).length;
  const score = L.quiz.reduce((s, q, i) => s + (picks[i] != null && q.options[picks[i]].ok ? 1 : 0), 0);
  const nHints = hints.filter(Boolean).length;
  const rec = recOf(L);

  $('#quiz').innerHTML = `<div class="quiz">
    ${L.quiz.map((q, i) => questionHtml(q, i, picks[i], hints[i])).join('')}
    ${answered === total ? `<div class="card score">
      <span class="serif">${score} / ${total}</span>
      ${nHints ? `<small class="muted">${esc(tr('withHints', nHints))}</small>` : ''}
      <p>${tr(score === total ? 'perfect' : score >= total - 1 ? 'nice' : score >= total / 2 ? 'good' : 'tough')}</p>
      <button class="btn" data-retake>${tr('tryAgain')}</button>
    </div>` : ''}
  </div>`;

  const due = dueCards().length;
  const next = `<a class="btn${rec ? ' primary' : ''}" href="#/lesson/${L.number + 1}">${tr('nextLesson', L.number + 1)}</a>`;
  $('#finish').innerHTML = rec
    ? `<div class="card finish"><span class="serif" lang="ja">おつかれさま</span><p>${tr(L.idx === todayIdx() ? 'doneToday' : 'doneLesson')}</p>
        <p class="finish-btns">${next}${due ? `<a class="btn" href="#/review">${tr('reviewN', due)}</a>` : ''}</p></div>`
    : `<div class="card finish"><p>${tr('finishNoQuiz')}</p><button class="btn primary" data-complete>${ICON.check.replace('<svg', '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"')} ${tr('markComplete')}</button></div>`;
}

function questionHtml(q, i, pick, hinted) {
  const answered = pick != null;
  const opts = q.options.map((o, j) => {
    const cut = hinted && !answered && j === q.cut;
    let cls = 'opt' + (q.jp ? ' jpo' : '') + (cut ? ' cut' : '');
    if (answered) cls += o.ok ? ' right' : j === pick ? ' wrong' : ' dim';
    return `<button class="${cls}" data-opt="${i}:${j}"${answered || cut ? ' disabled' : ''}${q.jp ? ' lang="ja"' : ''}>${o.html}</button>`;
  }).join('');
  let body;
  if (q.type === 'grammar') {
    const fill = answered ? `<span class="blank filled">${q.options.find(o => o.ok).html}</span>` : '<span class="blank">　</span>';
    body = `<p class="q-prompt">${q.prompt}</p><p class="q-sent" lang="ja">${q.sentence.replace('＿', fill)}</p><p class="en hideable q-tr">${esc(q.en)}</p>`;
  } else {
    body = `<p class="q-prompt">${q.prompt}</p>${q.big ? `<p class="q-big" lang="ja">${q.big}</p>` : ''}`;
  }
  const status = answered
    ? (q.options[pick].ok ? `<span class="ok">${tr('correct')}</span>` : `<span class="no">${tr('notQuite')}</span>`)
    : hinted ? '' : `<button class="hint-btn" data-hint="${i}">${ICON.bulb} ${tr('hint')}</button>`;
  const hintBox = hinted && !answered ? `<div class="hint" role="note">${ICON.bulb}<div>${q.hint}<small>${esc(tr('hintCut'))}</small></div></div>` : '';
  const kind = q.type === 'grammar' ? tr('grammar') : q.review ? tr('reviewLbl') : tr('vocabulary');
  return `<div class="card q"><div class="q-head"><span>${i + 1} · ${kind}</span>${status}</div>${body}${hintBox}<div class="opts">${opts}</div></div>`;
}

function answer(i, j) {
  const { L } = current;
  const picks = answers[lkey(L)] ||= [];
  if (picks[i] != null) return;
  picks[i] = j;
  const all = L.quiz.every((_, k) => picks[k] != null);
  if (all) {
    const score = L.quiz.reduce((s, q, k) => s + (q.options[picks[k]].ok ? 1 : 0), 0);
    complete(L, { score, total: L.quiz.length, hints: (hintsUsed[lkey(L)] || []).filter(Boolean).length });
  }
  renderQuiz();
  if (all) refreshBanner(L);
}
function showHint(i) {
  const hints = hintsUsed[lkey(current.L)] ||= [];
  hints[i] = true;
  renderQuiz();
}
function refreshBanner(L) {
  const hero = $('.hero');
  if (!hero) return;
  hero.querySelector('.done-banner')?.remove();
  hero.insertAdjacentHTML('beforeend', doneBanner(recOf(L)));
  const s = hero.querySelector('.stat.flame span'); if (s) s.innerHTML = tr('streak', streak());
  const b = hero.querySelectorAll('.stat > span')[1]; if (b) b.innerHTML = tr('lessonsDone', Object.keys(done).length);
}

// ---------- lessons & chapters ----------
// Every lesson of the level, five to a chapter (หน่วย); any lesson can be opened.
async function lessonsPage() {
  const T = await getTrack(settings.level);
  const t = today(), ti = todayIdx(), tiRound = ti % T.nLessons;
  const isDone = i => !!done[doneKey(T.level, i)];
  const doneHere = [...Array(T.nLessons).keys()].filter(isDone).length;
  const next = [...Array(T.nLessons).keys()].find(i => !isDone(i));

  // last five weeks, Sunday first
  const startCal = addDays(t, -(28 + parse(t).getDay()));
  const days = activity();
  const cal = Array.from({ length: 35 }, (_, i) => addDays(startCal, i)).map(d =>
    `<span class="${d > t ? 'out' : ''}${days.has(d) ? ' done' : ''}${d === t ? ' today' : ''}" title="${esc(fmtDate(d, { month: 'short', day: 'numeric' }))}"></span>`).join('');

  const chapters = Math.ceil(T.nLessons / CHAPTER);
  const row = i => {
    const L = { words: wordsAt(T, i), grammar: T.grammar[i % T.grammar.length] };
    const rec = done[doneKey(T.level, i)];
    const status = rec ? `<span class="hstat ok">${rec.score != null ? `${rec.score}/${rec.total}` : ''}${ICON.check}</span>`
      : i === tiRound ? `<span class="hstat today-tag">${tr('today')}</span>` : '';
    return `<li><a href="#/lesson/${i + 1}"${i === tiRound ? ' class="is-today"' : ''}>
      <span class="hd"><b>${i + 1}</b></span>
      <div class="hmain"><div class="t"><span lang="ja">${patternOf(L.grammar)}</span> <span class="muted">${esc(G(L.grammar, 'meaning'))}</span></div><div class="w" lang="ja">${L.words.map(w => esc(wordOf(w))).join('・')}</div></div>
      ${status}</a></li>`;
  };
  const chapter = c => {
    const ids = [...Array(CHAPTER).keys()].map(k => c * CHAPTER + k).filter(i => i < T.nLessons);
    const nDone = ids.filter(isDone).length;
    const patterns = [...new Set(ids.map(i => patternOf(T.grammar[i % T.grammar.length])))];
    const open = ids.includes(tiRound) || (next != null && ids.includes(next));
    return `<details class="chap card"${open ? ' open' : ''}>
      <summary><span class="cnum">${tr('chapter', c + 1)}</span><span class="cprog${nDone === ids.length ? ' full' : ''}">${nDone}/${ids.length}</span>
        <span class="ctitle" lang="ja">${patterns.join(' · ')}</span><i class="cbar"><b style="width:${nDone / ids.length * 100}%"></b></i></summary>
      <ul class="hist">${ids.map(row).join('')}</ul>
    </details>`;
  };

  app.innerHTML = `<section class="page-head"><h1 lang="ja">目次</h1><p>${esc(tr('lessonsSub', doneHere, T.nLessons, bestStreak()))}</p></section>
    <div class="card cal"><div class="cal-head"><span>${tr('lastWeeks')}</span><span>${tr('streakShort', streak())}</span></div><div class="cal-grid">${cal}</div></div>
    <div class="jump-row">
      <a class="btn primary" href="#/">${tr('todayLesson', ti + 1)}</a>
      ${next != null && next !== tiRound ? `<a class="btn" href="#/lesson/${next + 1}">${tr('continueAt', next + 1)}</a>` : ''}
    </div>
    <div class="chapters">${[...Array(chapters).keys()].map(chapter).join('')}</div>`;
}

// ---------- saved ----------
let savedFilter = 'all';
function savedPage() {
  const all = Object.values(saved).sort((a, b) => b.added.localeCompare(a.added));
  const due = dueCards();
  const list = all.filter(c => savedFilter === 'all' || (savedFilter === 'due' ? c.due <= today() : c.kind === savedFilter));
  app.innerHTML = `<section class="page-head"><h1 lang="ja">保存</h1><p>${tr('savedSub')}</p></section>
    ${all.length ? `<div class="card review-cta"><div><span class="serif">${due.length}</span><p>${due.length ? tr('dueFor', due.length) : tr('caughtUp')}</p></div>
      ${due.length ? `<a class="btn primary" href="#/review">${tr('startReview')}</a>` : ''}</div>
    <div class="filters" role="group">${[['all', tr('fAll', all.length)], ['due', tr('fDue', due.length)], ['word', tr('fWords')], ['phrase', tr('fPhrases')]].map(([k, l]) => `<button data-filter="${k}" class="${savedFilter === k ? 'on' : ''}">${l}</button>`).join('')}</div>
    <ul class="saved">${list.map(c => `<li>
      <div class="sj"><b class="${c.kind}" lang="ja">${cardHtml(c)}</b><div>${c.kana && !kanaOnly() ? `<span lang="ja">${esc(c.kana)}</span> · ` : ''}${esc(c.kind === 'word' ? short(cardMean(c)) : cardMean(c))} <span class="ro">${esc(c.ro)}</span></div></div>
      <span class="due${c.due <= today() ? ' now' : ''}">${dueLabel(c)}</span>
      ${sayBtn(c.say)}<button class="icon-btn" data-unsave="${esc(c.id)}" aria-label="${esc(tr('remove'))}" title="${esc(tr('remove'))}">${ICON.trash}</button>
    </li>`).join('') || `<li class="muted">${tr('nothing')}</li>`}</ul>`
    : `<div class="empty"><span class="serif">☆</span>${tr('savedEmpty')}</div>`}`;
}

// ---------- review ----------
let rv = null;
function reviewPage() {
  if (!rv || rv.finished) {
    const q = dueCards();
    rv = { queue: q.map(c => c.id), total: q.length, i: 0, shown: false, done: 0, finished: false };
  }
  if (!rv.total) { app.innerHTML = `<div class="rv"><div class="empty"><span class="serif">✓</span>${tr('noneDue')}<p><a class="btn" href="#/">${tr('todaysLesson')}</a></p></div></div>`; return; }
  if (rv.i >= rv.queue.length) {
    rv.finished = true;
    app.innerHTML = `<div class="rv"><div class="card flash"><span class="front" lang="ja">完了</span><p class="muted">${tr('reviewed', rv.done)}</p><p><a class="btn primary" href="#/saved">${tr('backSaved')}</a></p></div></div>`;
    updateBadge();
    return;
  }
  const c = saved[rv.queue[rv.i]];
  if (!c) { rv.i++; reviewPage(); return; }
  const pct = Math.round(rv.done / rv.total * 100);
  const grades = [['again', 'again'], ['hard', 'hard'], ['good', 'goodG'], ['easy', 'easy']].map(([k, l], g) =>
    `<button class="${k}" data-grade="${g}">${tr(l)}<small>${g === 0 ? tr('againNow') : tr('ivl', schedule(c, g).ivl)}</small></button>`).join('');
  app.innerHTML = `<div class="rv">
    <div class="rv-bar"><a class="back" style="margin:0" href="#/saved">${ICON.back}</a><span class="prog"><i style="width:${pct}%"></i></span><span>${rv.done} / ${rv.total}</span></div>
    <div class="card flash">
      <div class="front ${c.kind}" lang="ja">${cardHtml(c)}</div>
      ${rv.shown ? `<div class="answer">
        ${c.kana && !kanaOnly() ? `<div class="kana" lang="ja">${esc(c.kana)}</div>` : ''}
        <div class="ro">${esc(c.ro)}</div>
        <div class="mean">${esc(cardMean(c))}</div>
        <p>${sayBtn(c.say)}</p>
      </div>` : ''}
    </div>
    ${rv.shown ? `<div class="grades">${grades}</div>` : `<button class="btn primary rv-show" data-show>${tr('show')}</button>`}
    <p class="kbd">${tr(rv.shown ? 'keys' : 'space')}</p>
  </div>`;
  if (rv.shown) say(c.say);
}
function grade(g) {
  const id = rv.queue[rv.i];
  saved[id] = schedule(saved[id], g);
  save('saved', saved);
  if (g === 0) rv.queue.push(id); else rv.done++;
  rv.i++;
  rv.shown = false;
  reviewPage();
  updateBadge();
}

// ---------- kana game ----------
// 60-second rounds. Characters are drawn weighted by how often they were missed (`kanaStats`).
const KANA_SETS = {
  basic: [[...'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん'],
    'a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa wo n'],
  dakuten: [[...'がぎぐげござじずぜぞだでどばびぶべぼぱぴぷぺぽ'], 'ga gi gu ge go za ji zu ze zo da de do ba bi bu be bo pa pi pu pe po'],
  combo: [[...'きしちにひみりぎじびぴ'].flatMap(c => [...'ゃゅょ'].map(s => c + s)),
    'kya kyu kyo sha shu sho cha chu cho nya nyu nyo hya hyu hyo mya myu myo rya ryu ryo gya gyu gyo ja ju jo bya byu byo pya pyu pyo'],
};
// Chart layout, like a gojūon table: _ leaves a gap so the や and わ rows line up
const KANA_GRID = {
  basic: [...'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもや_ゆ_よらりるれろわ___をん____'],
  dakuten: [...'がぎぐげござじずぜぞだ__でどばびぶべぼぱぴぷぺぽ'],
  combo: KANA_SETS.combo[0],
};
const KANA_ALT = { shi: ['si'], chi: ['ti'], tsu: ['tu'], fu: ['hu'], ji: ['zi'], wo: ['o'], n: ['nn'], sha: ['sya'], shu: ['syu'], sho: ['syo'],
  cha: ['tya', 'cya'], chu: ['tyu', 'cyu'], cho: ['tyo', 'cyo'], ja: ['zya', 'jya'], ju: ['zyu', 'jyu'], jo: ['zyo', 'jyo'] };
const toKata = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
const KANA = Object.entries(KANA_SETS).flatMap(([set, [chars, ro]]) => {
  const rs = ro.split(' ');
  return chars.flatMap((k, i) => [{ k, r: rs[i], set, script: 'hira' }, { k: toKata(k), r: rs[i], set, script: 'kata' }]);
});
const ROMAJI_OF = Object.fromEntries(KANA.map(x => [x.k, x.r]));
let kanaStats = load('kana', {});    // kana → { s: seen, c: correct }
let kanaBest = load('kanaBest', {}); // mode|script|sets → best score
let kg = null;                       // the round being played

const kanaPool = () => KANA.filter(x => (settings.kanaScript === 'both' || x.script === settings.kanaScript) && settings.kanaSets.includes(x.set));
const kanaKey = () => `${settings.kanaMode}|${settings.kanaScript}|${[...settings.kanaSets].sort().join('+')}`;
const kanaWeight = x => { const st = kanaStats[x.k]; return !st ? 3 : 1 + 4 * (1 - st.c / st.s) + (st.s < 3 ? 1.5 : 0); };
function kanaLevel(k) {
  const st = kanaStats[k];
  if (!st) return '';
  const a = st.c / st.s;
  return st.s >= 3 && a >= 0.9 ? 'k-good' : a < 0.6 ? 'k-bad' : 'k-mid';
}
const kanaCell = k => k === '_' ? '<span class="kc gap"></span>'
  : `<button class="kc ${kanaLevel(k)}" data-kchar="${k}" lang="ja"><b>${k}</b><small>${ROMAJI_OF[k]}</small></button>`;

function stopKana() { if (kg) { clearInterval(kg.timer); clearTimeout(kg.wait); kg = null; } }

function kanaPage() {
  if (kg?.phase === 'play') return kanaPlay();
  if (kg?.phase === 'end') return kanaEnd();
  const seg = (k, opts) => `<div class="seg" role="radiogroup">${opts.map(([v, l]) => `<button role="radio" aria-checked="${settings[k] === v}" class="${settings[k] === v ? 'on' : ''}" data-kset="${k}" data-val="${v}">${l}</button>`).join('')}</div>`;
  const sets = [['basic', tr('kBasic')], ['dakuten', tr('kDaku')], ['combo', tr('kCombos')]].map(([v, l]) =>
    `<button class="chip" data-kgroup="${v}" aria-pressed="${settings.kanaSets.includes(v)}">${l}</button>`).join('');
  const modes = [['pick', tr('mPick')], ['type', tr('mType')], ...(synth ? [['listen', tr('mListen')]] : [])];
  const best = kanaBest[kanaKey()];
  const kata = settings.kanaScript === 'kata';
  const grid = (chars, cols) => `<div class="kgrid" style="--cols:${cols}">${chars.map(k => kanaCell(kata ? toKata(k) : k)).join('')}</div>`;
  app.innerHTML = `<section class="page-head"><h1 lang="ja">仮名</h1><p>${tr('kanaSub')}</p></section>
    <div class="set"><div class="card">
      <div class="row stack"><div class="lbl"><b>${tr('kScript')}</b></div>${seg('kanaScript', [['hira', 'ひらがな'], ['kata', 'カタカナ'], ['both', tr('both')]])}</div>
      <div class="row stack"><div class="lbl"><b>${tr('kSets')}</b></div><div class="row-btns">${sets}</div></div>
      <div class="row stack"><div class="lbl"><b>${tr('kMode')}</b></div>${seg('kanaMode', modes)}</div>
    </div></div>
    <div class="kstart"><button class="btn primary big" data-kstart>${tr('kStart')}</button>${best ? `<span class="muted">${tr('kBest', best)}</span>` : ''}</div>
    <section class="sec"><div class="sec-head"><h2 lang="ja">${kata ? 'カタカナ' : 'ひらがな'}</h2><span>${tr('kChart')}</span></div>
      <p class="muted kchart-tip">${tr('kChartTip')}</p>
      <div class="card kchart">${grid(KANA_GRID.basic, 5)}<hr>${grid(KANA_GRID.dakuten, 5)}<hr>${grid(KANA_GRID.combo, 3)}</div>
    </section>`;
}

function kanaStart() {
  const pool = kanaPool();
  if (!pool.length) { toast(tr('kNone')); return; }
  stopKana();
  kg = { phase: 'play', pool, score: 0, combo: 0, bestCombo: 0, right: 0, total: 0, missed: new Map(), ends: Date.now() + 60000, q: null, locked: false };
  kg.timer = setInterval(kanaTick, 100);
  window.scrollTo(0, 0);
  kanaNext();
}
function kanaTick() {
  if (!kg || kg.phase !== 'play') return;
  const left = Math.max(0, kg.ends - Date.now());
  const bar = $('.ktimer i'), num = $('.ktime');
  if (bar) bar.style.width = `${left / 600}%`;
  if (num) num.textContent = Math.ceil(left / 1000);
  if (!left && !kg.locked) kanaFinish();
}
function kanaNext() {
  if (kg.ends <= Date.now()) return kanaFinish();
  const pool = kg.pool.length > 1 ? kg.pool.filter(x => x.k !== kg.q?.item.k) : kg.pool;
  let r = Math.random() * pool.reduce((s, x) => s + kanaWeight(x), 0), item = pool[0];
  for (const x of pool) { r -= kanaWeight(x); if (r <= 0) { item = x; break; } }
  const others = shuffle(kg.pool.filter(x => x.r !== item.r), Math.random).filter((x, i, a) => a.findIndex(y => y.r === x.r) === i).slice(0, 3);
  kg.q = { item, options: shuffle([item, ...others], Math.random) };
  kg.locked = false;
  kanaPlay();
  if (settings.kanaMode === 'listen') say(item.k);
}
function kanaPlay() {
  const { item, options } = kg.q, mode = settings.kanaMode;
  const left = Math.max(0, kg.ends - Date.now());
  const prompt = mode === 'listen'
    ? `<button class="kbig listen" data-say="${item.k}" aria-label="${esc(tr('kTapHear'))}">${ICON.play}<small>${tr('kTapHear')}</small></button>`
    : `<div class="kbig" lang="ja">${item.k}</div>`;
  const answer = mode === 'type'
    ? `<form class="ktype" data-kform><input id="kin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="${esc(tr('kTypePh'))}" aria-label="${esc(tr('kTypeHint'))}"><button class="btn primary" type="submit">↵</button></form>
       <p class="muted ksmall">${tr('kTypeHint')} · <button class="linkish" data-kskip>${tr('kSkip')}</button></p>`
    : `<div class="opts kopts">${options.map((o, j) => `<button class="opt${mode === 'listen' ? ' jpo' : ''}" data-kopt="${j}"${mode === 'listen' ? ' lang="ja"' : ''}>${mode === 'listen' ? o.k : o.r}<kbd>${j + 1}</kbd></button>`).join('')}</div>`;
  // typing: update in place so the phone keyboard stays open between characters
  const input = $('#kin');
  if (mode === 'type' && input && $('.kplay')) {
    $('.kscore b').textContent = kg.score;
    const card = $('.kcard');
    card.className = `card kcard${kg.flash ? ` ${kg.flash}` : ''}`;
    card.innerHTML = `<span class="kcombo${kg.combo >= 5 ? ' hot' : ''}">${kg.combo >= 2 ? esc(tr('kCombo', kg.combo)) : ''}</span>${prompt}<div class="kfeedback">${kg.feedback || ''}</div>`;
    input.disabled = false;
    if (!kg.feedback) input.value = '';
    input.focus();
    kg.flash = ''; kg.feedback = '';
    return;
  }
  app.innerHTML = `<div class="kplay">
    <div class="khead"><button class="btn ghost" data-kquit>${ICON.back} ${tr('kQuit')}</button><span class="kscore">${tr('kScore')} <b>${kg.score}</b></span><span class="ktime">${Math.ceil(left / 1000)}</span></div>
    <div class="ktimer"><i style="width:${left / 600}%"></i></div>
    <div class="card kcard${kg.flash ? ` ${kg.flash}` : ''}">
      <span class="kcombo${kg.combo >= 5 ? ' hot' : ''}">${kg.combo >= 2 ? esc(tr('kCombo', kg.combo)) : ''}</span>
      ${prompt}
      <div class="kfeedback">${kg.feedback || ''}</div>
    </div>
    ${answer}
  </div>`;
  kg.flash = ''; kg.feedback = '';
  if (mode === 'type') $('#kin')?.focus();
}
// Score: 1 a correct answer, +1 for every 5 in a row (up to +4)
function kanaAnswer(ok, picked) {
  if (!kg || kg.locked) return;
  const { item } = kg.q;
  kg.locked = true;
  kg.total++;
  const st = kanaStats[item.k] ||= { s: 0, c: 0 };
  st.s++;
  if (ok) { st.c++; kg.right++; kg.combo++; kg.bestCombo = Math.max(kg.bestCombo, kg.combo); kg.score += 1 + Math.min(4, Math.floor(kg.combo / 5)); }
  else { kg.combo = 0; kg.missed.set(item.k, item.r); }
  save('kana', kanaStats);
  if (ok) { kg.flash = 'right'; kanaNext(); return; }
  // wrong: show and read out the right answer for a moment, then move on
  kg.flash = 'wrong';
  kg.feedback = `<span lang="ja">${item.k}</span> = <b>${item.r}</b>${picked ? ` <s>${esc(picked)}</s>` : ''}`;
  kanaPlay();
  document.querySelectorAll('[data-kopt]').forEach(b => { const o = kg.q.options[+b.dataset.kopt]; b.disabled = true; b.classList.add(o === item ? 'right' : 'dim'); });
  const input = $('#kin'); if (input) input.disabled = true;
  say(item.k);
  kg.wait = setTimeout(() => kg && kanaNext(), 1300);
}
function kanaFinish() {
  clearInterval(kg.timer); clearTimeout(kg.wait);
  const key = kanaKey();
  kg.newBest = kg.score > (kanaBest[key] || 0);
  if (kg.newBest) { kanaBest[key] = kg.score; save('kanaBest', kanaBest); }
  kg.phase = 'end';
  kanaEnd();
}
function kanaEnd() {
  const acc = kg.total ? Math.round(kg.right / kg.total * 100) : 0;
  app.innerHTML = `<div class="rv"><div class="card flash kend">
    <span class="front" lang="ja">${tr('kTime')}</span>
    <span class="serif kfinal">${kg.score}</span>
    <p class="muted">${tr('kAcc', acc)} · ${esc(tr('kCombo', kg.bestCombo))} · ${kg.newBest ? `<b class="knew">${tr('kNewBest')}</b>` : tr('kBest', kanaBest[kanaKey()] || 0)}</p>
    ${kg.missed.size ? `<h3>${tr('kMissed')}</h3><div class="kmissed">${[...kg.missed].map(([k]) => kanaCell(k)).join('')}</div>` : ''}
    <p class="kend-btns"><button class="btn primary" data-kstart>${tr('kAgain')}</button><button class="btn" data-kmenu>${tr('kChange')}</button></p>
  </div></div>`;
}
function kanaTyped(text) {
  const t = text.trim().toLowerCase();
  if (!t || !kg || kg.locked) return;
  const { r } = kg.q.item;
  kanaAnswer(t === r || (KANA_ALT[r] || []).includes(t), t);
}

// ---------- settings ----------
function settingsPage() {
  const seg = (k, opts) => `<div class="seg" role="radiogroup">${opts.map(([v, l]) => `<button role="radio" aria-checked="${settings[k] === v}" class="${settings[k] === v ? 'on' : ''}" data-set="${k}" data-val="${v}">${l}</button>`).join('')}</div>`;
  const sw = k => `<button class="switch" role="switch" aria-checked="${settings[k]}" data-switch="${k}"></button>`;
  const row = (title, info, ctl, stack) => `<div class="row${stack ? ' stack' : ''}"><div class="lbl"><b>${title}</b>${info ? `<small>${info}</small>` : ''}</div>${ctl}</div>`;
  const lessonNo = diffDays(start, today()) + 1;
  const testLine = 'こんにちは。毎日がんばりましょう。';
  app.innerHTML = `<section class="page-head"><h1 lang="ja">設定</h1><p>${tr('setSub')}</p></section>

  <div class="set"><h2>${tr('sLessons')}</h2><div class="card">
    ${row(tr('sLanguage'), tr('sLanguageInfo'), seg('lang', [['th', 'ภาษาไทย'], ['en', 'English']]), true)}
    ${row(tr('sLevel'), tr('sLevelInfo'), seg('level', [['beginner', tr('beginner')], ['intermediate', tr('intermediate')]]), true)}
    ${row(tr('sTodayIs', lessonNo), esc(tr('sStarted', fmtDate(start, { month: 'long', day: 'numeric', year: 'numeric' }))),
      `<div class="row-btns"><input type="number" id="jump" min="1" max="999" value="${lessonNo}" aria-label="${esc(tr('lesson', ''))}"><button class="btn" data-jump>${tr('set')}</button></div>`, true)}
  </div></div>

  <div class="set"><h2>${tr('sDisplay')}</h2><div class="card">
    ${row(tr('sTheme'), '', seg('theme', [['system', tr('system')], ['light', tr('light')], ['dark', tr('dark')]]), true)}
    ${row(tr('sKanji'), tr('sKanjiInfo'), sw('kanji'))}
    ${kanaOnly() ? '' : row(tr('furigana'), tr('sFurigana'), sw('furigana'))}
    ${row(tr('romaji'), tr('sRomaji'), sw('romaji'))}
    ${row(tr('translation'), tr('sTranslation'), sw('english'))}
  </div></div>

  <div class="set"><h2>${tr('sAudio')}</h2><div class="card">
    ${synth ? `${row(tr('sVoice'), tr(jaVoices.length ? 'sVoiceOk' : 'sVoiceNone'),
      `<select id="voice" aria-label="${esc(tr('sVoice'))}"><option value="">${tr('auto')}</option>${jaVoices.map(v => `<option value="${esc(v.voiceURI)}"${settings.voice === v.voiceURI ? ' selected' : ''}>${esc(v.name)}</option>`).join('')}</select>`, true)}
    <div class="row"><div class="lbl"><b>${tr('sSpeed')}</b><small id="rate-l">${settings.rate.toFixed(2)}×</small></div><input type="range" id="rate" min="0.5" max="1.2" step="0.05" value="${settings.rate}" aria-label="${esc(tr('sSpeed'))}"></div>
    <div class="row"><div class="lbl"><b>${tr('sTest')}</b><small lang="ja">${testLine}</small></div>${sayBtn(testLine)}</div>`
    : row(tr('noAudio'), tr('noAudioInfo'), '')}
  </div></div>

  <div class="set"><h2>${tr('sData')}</h2><div class="card">
    ${row(tr('sBackup'), tr('sBackupInfo'), `<div class="row-btns"><button class="btn" data-export>${tr('exportB')}</button><label class="btn">${tr('importB')}<input type="file" id="import" accept="application/json" hidden></label></div>`, true)}
    ${row(tr('sReset'), tr('sResetInfo'), `<button class="btn danger" data-reset>${tr('resetB')}</button>`, true)}
  </div></div>

  <div class="set"><h2>${tr('sAbout')}</h2><div class="card"><div class="about">
    <p><b>Mainichi</b> (毎日, “every day”) serves one lesson a day: five words, a grammar point, a dialogue and a short quiz.</p>
    <p>Word lists: JLPT vocabulary by Jonathan Waller, <a href="https://www.tanos.co.uk/jlpt/" target="_blank" rel="noopener">tanos.co.uk</a> (CC BY). Definitions: <a href="https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project" target="_blank" rel="noopener">JMdict</a>, © EDRDG (CC BY-SA 4.0), via <a href="https://github.com/scriptin/jmdict-simplified" target="_blank" rel="noopener">jmdict-simplified</a>. Thai meanings: <a href="https://jitendex.org" target="_blank" rel="noopener">Jitendex</a> in Thai from <a href="https://github.com/muimuz/Yomitan-Thai-Dictionaries" target="_blank" rel="noopener">Yomitan-Thai-Dictionaries</a> (CC BY-SA 4.0). Example sentences: <a href="https://github.com/matbahasa/TALPCo" target="_blank" rel="noopener">TALPCo</a>, Tokyo University of Foreign Studies (CC BY 4.0), and <a href="https://tatoeba.org" target="_blank" rel="noopener">Tatoeba</a> (CC BY 2.0 FR). Grammar notes and dialogues written for this app. Audio uses your device’s speech voices.</p>
  </div></div></div>`;
}

function exportData() {
  const blob = new Blob([JSON.stringify({ app: 'mainichi', version: 1, settings, start, done, saved }, null, 2)], { type: 'application/json' });
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `mainichi-backup-${today()}.json` });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
async function importData(file) {
  try {
    const d = JSON.parse(await file.text());
    if (d.app !== 'mainichi') throw new Error('not a Mainichi backup');
    settings = { ...DEFAULTS, ...d.settings }; start = d.start || today(); done = d.done || {}; saved = d.saved || {};
    save('settings', settings); save('start', start); save('done', done); save('saved', saved);
    welcomed = true; save('welcomed', true);
    applyDisplay(); toast(tr('restored')); render();
  } catch (e) { toast(tr('importFail', e.message)); }
}

// ---------- events ----------
document.addEventListener('click', e => {
  const t = e.target.closest('button, .en.hideable, label');
  if (!t) return;
  const d = t.dataset;
  if (d.say != null) { const again = speakingBtn === t; stopAudio(); if (!again) say(d.say, { who: d.who, btn: t }); return; }
  if (d.save != null) return toggleSave(d.save, t);
  if (d.unsave != null) { delete saved[d.unsave]; save('saved', saved); savedPage(); updateBadge(); return; }
  if (d.toggle) { setSetting(d.toggle, !settings[d.toggle]); t.setAttribute('aria-pressed', settings[d.toggle]); return; }
  if (t.matches('.en.hideable')) { if (!settings.english) t.classList.toggle('shown'); return; }
  if (d.opt) { const [i, j] = d.opt.split(':').map(Number); return answer(i, j); }
  if (d.hint) return showHint(+d.hint);
  if (d.complete != null) { complete(current.L); renderQuiz(); refreshBanner(current.L); return; }
  if (d.retake != null) { answers[lkey(current.L)] = []; hintsUsed[lkey(current.L)] = []; renderQuiz(); $('#h-quiz').scrollIntoView({ behavior: 'smooth' }); return; }
  if (d.playDialogue != null) return playDialogue(t);
  if (d.flip != null) { t.classList.toggle('open'); if (t.classList.contains('open')) say(d.flip); return; }
  if (d.m) { const [side, i] = d.m.split(':'); return matchTap(side, +i); }
  if (d.mreset != null) { const S = pracState(current.L); Object.assign(S, { board: 0, matchedL: new Set(), matchedR: new Set(), sel: null, slips: 0 }); return renderPractice(); }
  if (d.lpick) { const [i, j] = d.lpick.split(':').map(Number); pracState(current.L).listen[i] = j; return renderPractice(); }
  if (d.bp) { const [j, k] = d.bp.split(':').map(Number); return buildTap(j, k, false); }
  if (d.bt) { const [j, k] = d.bt.split(':').map(Number); return buildTap(j, k, true); }
  if (d.breset != null) { pracState(current.L).build[+d.breset] = { picked: [], result: null }; return renderPractice(); }
  if (d.filter) { savedFilter = d.filter; return savedPage(); }
  if (d.show != null) { rv.shown = true; return reviewPage(); }
  if (d.grade) return grade(+d.grade);
  if (d.welcome) { setSetting(d.welcome, d.val); return welcomePage(); }
  if (d.kchar) return say(d.kchar, { btn: t });
  if (d.kset) { setSetting(d.kset, d.val); return kanaPage(); }
  if (d.kgroup) {
    const sets = new Set(settings.kanaSets);
    sets.has(d.kgroup) ? sets.delete(d.kgroup) : sets.add(d.kgroup);
    setSetting('kanaSets', [...sets]);
    return kanaPage();
  }
  if (d.kstart != null) return kanaStart();
  if (d.kquit != null || d.kmenu != null) { stopKana(); return kanaPage(); }
  if (d.kopt != null) { const o = kg?.q.options[+d.kopt]; if (o) kanaAnswer(o === kg.q.item, settings.kanaMode === 'listen' ? o.k : o.r); return; }
  if (d.kskip != null) return kanaAnswer(false);
  if (d.begin != null) { welcomed = true; save('welcomed', true); start = today(); save('start', start); save('settings', settings); return render(); }
  if (d.set) {
    setSetting(d.set, d.val);
    if (d.set === 'level') toast(tr('switchedLevel', tr(d.val)));
    return settingsPage();
  }
  if (d.switch) { setSetting(d.switch, !settings[d.switch]); t.setAttribute('aria-checked', settings[d.switch]); if (d.switch === 'kanji') settingsPage(); return; }
  if (d.jump != null) {
    const n = Math.max(1, Math.min(999, parseInt($('#jump').value, 10) || 1));
    start = addDays(today(), -(n - 1)); save('start', start);
    toast(tr('jumped', n)); return settingsPage();
  }
  if (d.export != null) return exportData();
  if (d.reset != null) {
    if (!confirm(tr('resetConfirm'))) return;
    const lang = settings.lang;
    start = today(); done = {}; saved = {}; settings = { ...DEFAULTS, lang };
    ['start', 'done', 'saved', 'settings'].forEach(k => save(k, { start, done, saved, settings }[k]));
    applyDisplay(); toast(tr('resetDone')); location.hash = '#/'; render();
  }
});
document.addEventListener('change', e => {
  if (e.target.id === 'voice') setSetting('voice', e.target.value);
  if (e.target.id === 'import' && e.target.files[0]) importData(e.target.files[0]);
});
document.addEventListener('input', e => {
  if (e.target.id === 'rate') { setSetting('rate', +e.target.value); $('#rate-l').textContent = `${settings.rate.toFixed(2)}×`; }
});
document.addEventListener('submit', e => {
  if (!e.target.matches('[data-kform]')) return;
  e.preventDefault();
  kanaTyped($('#kin').value);
});
document.addEventListener('keydown', e => {
  if (kg?.phase === 'play' && settings.kanaMode !== 'type' && /^[1-4]$/.test(e.key)) { document.querySelector(`[data-kopt="${+e.key - 1}"]`)?.click(); return; }
  if (route().name !== 'review' || !rv || e.target.matches('input, select, textarea') || e.metaKey || e.ctrlKey) return;
  if (!rv.shown && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); rv.shown = true; reviewPage(); }
  else if (rv.shown && /^[1-4]$/.test(e.key)) grade(+e.key - 1);
});
window.addEventListener('hashchange', () => { if (route().name !== 'review') rv = null; render(); });
window.addEventListener('scroll', () => $('.top').classList.toggle('scrolled', scrollY > 4), { passive: true });
// A new day while the app sits open (or in a background tab) brings the new lesson
let shownDay = today();
document.addEventListener('visibilitychange', () => { if (!document.hidden && today() !== shownDay) { shownDay = today(); render(); } });

applyDisplay();
render();
booted = true;
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
