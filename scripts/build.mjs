// Pulls the open data sets and writes the app's lesson data into data/.
//   node scripts/build.mjs           (downloads into .cache/ on first run)
//   node scripts/build.mjs --refresh (downloads the latest JMdict again)
//
// Sources
//   JLPT word lists  – Jonathan Waller, tanos.co.uk (CC BY), via github.com/Bluskyo/JLPT_Vocabulary
//   Dictionary       – JMdict, EDRDG (CC BY-SA 4.0), JSON from github.com/scriptin/jmdict-simplified
//   Example sentences – Tatoeba (CC BY 2.0 FR), attached to JMdict senses in the "examples" build
//   Thai meanings    – Jitendex (CC BY-SA 4.0) translated to Thai, github.com/muimuz/Yomitan-Thai-Dictionaries
//   Basic sentences  – TALPCo, TUFS Asian Language Parallel Corpus (CC BY 4.0): textbook-style Japanese with
//                      Thai and English, github.com/matbahasa/TALPCo; first choice for word examples
//   Thai sentences   – Tatoeba Japanese–Thai pairs (CC BY 2.0 FR), next choice when they exist
//   Grammar, dialogues, quizzes – written for this app, scripts/grammar.mjs (+ Thai in grammar.th.mjs)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { toRomaji, toHiragana } from './romaji.mjs';
import GRAMMAR from './grammar.mjs';
import GRAMMAR_TH from './grammar.th.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const CACHE = path.join(ROOT, '.cache');
const OUT = path.join(ROOT, 'data');
const REFRESH = process.argv.includes('--refresh');
fs.mkdirSync(CACHE, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });

const JLPT_URL = 'https://raw.githubusercontent.com/Bluskyo/JLPT_Vocabulary/main/data/vocab/results/JLPT_vocab_ALL.json';
const JMDICT_RELEASE = 'https://api.github.com/repos/scriptin/jmdict-simplified/releases/latest';
const THAI_DICT_URL = 'https://github.com/muimuz/Yomitan-Thai-Dictionaries/releases/latest/download/jitendex-thai.zip';
const TATOEBA = 'https://downloads.tatoeba.org/exports/per_language';
const TALPCO = 'https://raw.githubusercontent.com/matbahasa/TALPCo/master';

async function download(url, file) {
  const res = await fetch(url, { headers: { 'User-Agent': 'mainichi-build' } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
}

async function jlptList() {
  const file = path.join(CACHE, 'jlpt.json');
  if (!fs.existsSync(file)) { console.log('↓ JLPT word lists'); await download(JLPT_URL, file); }
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

async function jmdict() {
  let json = fs.readdirSync(CACHE).find(f => /^jmdict-examples-eng-.*\.json$/.test(f));
  if (!json || REFRESH) {
    const rel = await (await fetch(JMDICT_RELEASE, { headers: { 'User-Agent': 'mainichi-build' } })).json();
    const asset = rel.assets.find(a => /^jmdict-examples-eng-.*\.json\.zip$/.test(a.name));
    console.log(`↓ ${asset.name} (${(asset.size / 1e6).toFixed(1)} MB)`);
    const zip = path.join(CACHE, 'jmdict.zip');
    await download(asset.browser_download_url, zip);
    fs.readdirSync(CACHE).filter(f => /^jmdict-examples-eng-.*\.json$/.test(f)).forEach(f => fs.rmSync(path.join(CACHE, f)));
    execFileSync('unzip', ['-o', '-q', zip, '-d', CACHE]);
    fs.rmSync(zip);
    json = fs.readdirSync(CACHE).find(f => /^jmdict-examples-eng-.*\.json$/.test(f));
  }
  console.log(`· reading ${json}`);
  return JSON.parse(fs.readFileSync(path.join(CACHE, json), 'utf8'));
}

// JMdict id → Thai glosses, one array per sense. Glossary items read "english - thai".
async function thaiGlosses() {
  const dir = path.join(CACHE, 'jitendex-thai');
  if (!fs.existsSync(dir) || REFRESH) {
    console.log('↓ Thai Jitendex');
    const zip = path.join(CACHE, 'jitendex-thai.zip');
    await download(THAI_DICT_URL, zip);
    fs.rmSync(dir, { recursive: true, force: true });
    execFileSync('unzip', ['-o', '-q', zip, '-d', dir]);
    fs.rmSync(zip);
  }
  const THAI = /[\u0e00-\u0e7f]/;
  const senses = node => {
    const out = [];
    const walk = (n, cur) => {
      if (n == null || typeof n !== 'object') return;
      if (Array.isArray(n)) { n.forEach(x => walk(x, cur)); return; }
      if (n.data?.content === 'sense') { const s = []; out.push(s); walk(n.content, s); return; }
      if (n.data?.content === 'glossary' && cur) {
        const items = [].concat(n.content).map(li => typeof li === 'string' ? li : li?.content).filter(x => typeof x === 'string');
        for (const g of items) {
          const i = g.indexOf(' - ');
          const th = (i >= 0 ? g.slice(i + 3) : g).trim();
          if (THAI.test(th)) cur.push(th);
        }
        return;
      }
      if (n.data?.content === 'extra-info' || n.data?.content === 'forms' || n.data?.content === 'attribution') return;
      walk(n.content, cur);
    };
    walk(node, null);
    return out.filter(s => s.length);
  };
  const map = new Map();
  for (const f of fs.readdirSync(dir).filter(f => f.startsWith('term_bank_'))) {
    for (const e of JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))) {
      if (map.has(String(e[6]))) continue;
      const s = senses(e[5]);
      if (s.length) map.set(String(e[6]), s);
    }
  }
  return map;
}

// Tatoeba Japanese sentence id → Thai translation
async function thaiSentences() {
  const get = async name => {
    const file = path.join(CACHE, name);
    if (!fs.existsSync(file)) {
      const lang = name.startsWith('jpn') ? 'jpn' : 'tha';
      console.log(`↓ Tatoeba ${name}`);
      await download(`${TATOEBA}/${lang}/${name}.bz2`, file + '.bz2');
      execFileSync('bunzip2', ['-f', file + '.bz2']);
    }
    return fs.readFileSync(file, 'utf8').trim().split('\n').map(l => l.split('\t'));
  };
  const tha = new Map((await get('tha_sentences.tsv')).map(([id, , text]) => [id, text]));
  const map = new Map();
  for (const [jpn, th] of await get('jpn-tha_links.tsv')) if (tha.has(th) && !map.has(jpn)) map.set(jpn, tha.get(th));
  return map;
}

// TALPCo: [{ jp, th, en }], Japanese written with spaces between phrases (removed here)
async function talpco() {
  const read = async lang => {
    const file = path.join(CACHE, `talpco_${lang}.txt`);
    if (!fs.existsSync(file)) { console.log(`↓ TALPCo ${lang}`); await download(`${TALPCO}/${lang}/data_${lang}.txt`, file); }
    return new Map(fs.readFileSync(file, 'utf8').trim().split('\n').map(l => l.split('\t')).map(([id, t]) => [id, t?.trim()]));
  };
  const [jpn, tha, eng] = await Promise.all(['jpn', 'tha', 'eng'].map(read));
  return [...jpn].filter(([id]) => tha.get(id) && eng.get(id)).map(([id, jp]) => ({ jp: jp.replace(/\s+/g, ''), th: tha.get(id), en: eng.get(id) }));
}

// Finds a TALPCo sentence using the word: verbs and い-adjectives by their stem (食べ, 高) so conjugated
// forms count; the match must not sit inside a longer kanji compound (本 in 日本). Least-used, then shortest.
const KANJI = /[\u4e00-\u9fff々]/;
const HIRA = /[\u3040-\u309f]/;
function talpcoFor(w, pos, sentences, used) {
  const verb = /verb/.test(pos), adj = pos === 'i-adjective';
  const key = verb && !/^n/.test(pos) ? w.replace(/[うくぐすつぬぶむる]$/, '') : adj ? w.replace(/い$/, '') : w;
  const kanaOnly = !KANJI.test(key);
  if (!key || (kanaOnly && key.length < 2) || (kanaOnly && !verb && key.length < 3)) return null;
  let best = null;
  for (const s of sentences) {
    let i = s.jp.indexOf(key);
    while (i >= 0) {
      const before = s.jp[i - 1] || '', after = s.jp[i + key.length] || '';
      const ok = !KANJI.test(before) && !KANJI.test(after) && (!(verb || adj) || key === w || HIRA.test(after));
      if (ok) {
        const score = (used.get(s.jp) || 0) * 100 + s.jp.length;
        if (!best || score < best.score) best = { s, score };
        break;
      }
      i = s.jp.indexOf(key, i + 1);
    }
  }
  if (!best) return null;
  used.set(best.s.jp, (used.get(best.s.jp) || 0) + 1);
  return [best.s.jp, best.s.en, key, best.s.th];
}

// ---------- kana-only text ----------
// The app can hide kanji: every Japanese text also gets an all-kana version. Grammar sentences use their
// own furigana; other text (word examples, notes) goes through kuromoji, with the taught word swapped for
// its known reading first so it's never misread.
const READ_FIX = { 日本: 'にほん', 日本語: 'にほんご', 日本人: 'にほんじん' };
let tokenizer;
async function kanaTools() {
  const kuromoji = require('kuromoji');
  tokenizer = await new Promise((ok, fail) => kuromoji.builder({ dicPath: path.join(ROOT, 'node_modules/kuromoji/dict') }).build((e, t) => e ? fail(e) : ok(t)));
}
const HAS_KANJI = /[\u4e00-\u9fff々]/;
function kanaOf(text) {
  if (!HAS_KANJI.test(text)) return text;
  return tokenizer.tokenize(text).map(t => !HAS_KANJI.test(t.surface_form) ? t.surface_form
    : READ_FIX[t.surface_form] || toHiragana(t.reading && t.reading !== '*' ? t.reading : t.surface_form)).join('');
}

// ---------- vocabulary ----------
const KANA = /^[぀-ヿー]+$/;
const JAPANESE = /^[぀-ヿ一-龯ー々〆ヶ]+$/;

function posLabel(codes) {
  const has = c => codes.some(x => x === c || x.startsWith(c + '-') || (c === 'v5' && x.startsWith('v5')));
  if (has('v5')) return ['u-verb', 'verb'];
  if (codes.includes('v1')) return ['ru-verb', 'verb'];
  if (codes.some(x => x === 'vk' || x === 'vs-i' || x === 'vs-s' || x === 'vz')) return ['irregular verb', 'verb'];
  if (codes.includes('adj-i') || codes.includes('adj-ix')) return ['i-adjective', 'adj'];
  if (codes.includes('adj-na')) return ['na-adjective', 'adj'];
  if (codes.includes('n') && codes.includes('vs')) return ['noun · suru verb', 'noun'];
  if (codes.includes('n')) return ['noun', 'noun'];
  if (codes.includes('pn')) return ['pronoun', 'noun'];
  if (codes.includes('ctr')) return ['counter', 'noun'];
  if (codes.includes('num')) return ['number', 'noun'];
  if (codes.includes('adv')) return ['adverb', 'other'];
  if (codes.includes('adj-pn')) return ['pre-noun adjective', 'other'];
  if (codes.includes('exp')) return ['expression', 'other'];
  if (codes.includes('int')) return ['interjection', 'other'];
  if (codes.includes('conj')) return ['conjunction', 'other'];
  if (codes.includes('prt')) return ['particle', 'other'];
  if (codes.includes('suf')) return ['suffix', 'other'];
  if (codes.includes('pref')) return ['prefix', 'other'];
  return ['other', 'other'];
}

// A mid-length example; one with a Thai translation wins when there is one.
function pickExample(entry, thSent) {
  const all = entry.sense.flatMap(s => s.examples || []).map(e => ({
    jp: e.sentences.find(x => x.lang === 'jpn')?.text,
    en: e.sentences.find(x => x.lang === 'eng')?.text,
    hl: e.text,
    th: thSent.get(String(e.source?.value)) || '',
  })).filter(e => e.jp && e.en && e.jp.length >= 5 && e.jp.length <= 30);
  if (!all.length) return null;
  all.sort((a, b) => (b.th ? 1 : 0) - (a.th ? 1 : 0) || Math.abs(a.jp.length - 14) - Math.abs(b.jp.length - 14));
  const x = all[0];
  return x.th ? [x.jp, x.en, x.hl, x.th] : [x.jp, x.en, x.hl];
}

function thaiMeaning(senses) {
  if (!senses) return {};
  const first = senses[0].slice(0, 3);
  const second = senses[1]?.[0];
  return { t: first.join('; '), ...(second && !first.includes(second) ? { t2: second } : {}) };
}

function meaning(entry) {
  const first = entry.sense[0].gloss.map(g => g.text).slice(0, 3);
  const second = entry.sense[1]?.gloss[0]?.text;
  return { m: first.join('; '), m2: second && !first.includes(second) ? second : '' };
}

function mulberry32(a) {
  return () => { a |= 0; a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function shuffle(arr, rand) {
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  return arr;
}

// Interleave parts of speech so every 5-word lesson mixes nouns, verbs and adjectives.
function interleave(words, seed) {
  const rand = mulberry32(seed);
  const buckets = { noun: [], verb: [], adj: [], other: [] };
  shuffle(words, rand).forEach(w => buckets[w.b].push(w));
  const pattern = ['noun', 'verb', 'noun', 'adj', 'other'];
  const out = [];
  for (let k = 0; out.length < words.length; k++) {
    let b = buckets[pattern[k % pattern.length]];
    if (!b.length) b = Object.values(buckets).sort((x, y) => y.length - x.length)[0];
    out.push(b.shift());
  }
  return out;
}

function buildVocab(jlpt, dict, thGloss, thSent, basic) {
  const used = new Map();
  const byKanji = new Map(), byKana = new Map();
  for (const e of dict.words) {
    for (const k of e.kanji) (byKanji.get(k.text) || byKanji.set(k.text, []).get(k.text)).push(e);
    for (const k of e.kana) (byKana.get(k.text) || byKana.set(k.text, []).get(k.text)).push(e);
  }
  const score = (e, reading) =>
    (e.kana.some(k => k.text === reading) ? 4 : 0) +
    (e.kanji.some(k => k.common) || e.kana.some(k => k.common) ? 2 : 0) +
    (e.sense.some(s => s.examples?.length) ? 1 : 0);

  const levels = {};
  for (const lv of [5, 4, 3]) {
    const seen = new Set(), words = [];
    let missing = 0;
    for (const [key, entries] of Object.entries(jlpt)) {
      for (const { reading: raw, level } of entries) {
        if (level !== lv || !JAPANESE.test(key)) continue;
        const reading = toHiragana(raw.replace(/[^぀-ヿー]/g, ''));
        if (!reading) continue;
        const isKana = KANA.test(key);
        let cands = isKana
          ? (byKana.get(key) || []).filter(e => !e.kanji.length || e.sense.some(s => s.misc.includes('uk')) || e.kana[0].text === key)
          : (byKanji.get(key) || []);
        if (!cands.length) { missing++; continue; }
        const entry = cands.slice().sort((a, b) => score(b, isKana ? key : reading) - score(a, isKana ? key : reading))[0];
        const r = isKana ? '' : (entry.kana.find(k => k.text === reading)?.text || reading);
        // tanos sometimes spells okurigana the old way (終る); show the common dictionary form instead
        const asGiven = entry.kanji.find(k => k.text === key);
        const w = !isKana && asGiven && !asGiven.common && entry.kanji.find(k => k.common)?.text || key;
        const id = `${w}|${r}`;
        if (seen.has(id)) continue;
        seen.add(id);
        const [p, b] = posLabel(entry.sense[0].partOfSpeech);
        words.push({ i: entry.id, w, r, ro: toRomaji(r || key), ...meaning(entry), ...thaiMeaning(thGloss.get(entry.id)), p, b, x: talpcoFor(w, p, basic, used) || pickExample(entry, thSent) });
      }
    }
    for (const w of words) if (w.x && w.r) {
      // the taught word (or its stem) in kana: 食べ → たべ, 四日 → よっか
      const hl = w.x[2] || '', cut = w.w.length - hl.length;
      const hlKana = hl === w.w ? w.r : w.w.startsWith(hl) && cut > 0 ? w.r.slice(0, -cut) : kanaOf(hl);
      const jp = hl && w.x[0].includes(hl) ? w.x[0].split(hl).map(kanaOf).join(hlKana) : kanaOf(w.x[0]);
      w.xk = [jp, hlKana];
    } else if (w.x) w.xk = [kanaOf(w.x[0]), w.x[2]];
    const ordered = interleave(words, lv * 7919).map(({ b, ...w }) => (w.m2 || delete w.m2, w.x || delete w.x, w));
    levels[`n${lv}`] = ordered;
    console.log(`· N${lv}: ${ordered.length} words (${ordered.filter(w => w.x).length} with examples, ${ordered.filter(w => w.t).length} with Thai, ${ordered.filter(w => w.x?.[3]).length} Thai examples, ${missing} unmatched)`);
  }
  return levels;
}

// ---------- grammar ----------
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const RUBY = /\{([^|}]+)\|([^}]+)\}/g;
const PARTICLES = { は: 'wa', へ: 'e', では: 'dewa', には: 'niwa', とは: 'towa' };
const PUNCT = { '、': ',', '。': '.', '？': '?', '！': '!', '…': '...', '「': '"', '」': '"', '＿': '___', '・': ' ' };

// Ruby markup only, spaces kept: used for patterns, structures and quiz options. rubyKana: readings only.
const ruby = s => esc(s).replace(RUBY, '<ruby>$1<rt>$2</rt></ruby>');
const rubyKana = s => esc(s.replace(RUBY, '$2'));

// A sentence written as space-separated words with {漢字|かな} furigana:
// html (ruby, spaces removed), text (for speech), romaji (word-spaced, particle-aware).
function sentence(src) {
  const toks = src.trim().split(/\s+/);
  const html = toks.map(ruby).join('');
  const kana = esc(toks.map(t => t.replace(RUBY, '$2')).join(''));
  // word tiles for the "build the sentence" exercise (punctuation dropped)
  const tiles = toks.map(t => t.replace(/[、。？！…「」]/g, '')).filter(t => t && t !== '＿').map(t => ({ h: ruby(t), k: esc(t.replace(RUBY, '$2')) }));
  const text = toks.map(t => t.replace(RUBY, '$1')).join('');
  let ro = toks.map(t => {
    const kana = t.replace(RUBY, '$2');
    const bare = kana.replace(/[、。？！…「」]/g, '');
    return PARTICLES[bare] ? kana.replace(bare, PARTICLES[bare]) : toRomaji(kana);
  }).join(' ').replace(/ (san|kun|chan)\b/g, '-$1');
  ro = ro.replace(/[、。？！…「」＿・]/g, c => PUNCT[c])
    .replace(/\s+([,.?!])/g, '$1').replace(/([,.?!])(?=[^\s,.?!"])/g, '$1 ')
    .replace(/\s+/g, ' ').trim()
    .replace(/(^|[.?!]\s+)([a-z])/g, (m, a, b) => a + b.toUpperCase());
  return { html, kana, text, ro, tiles };
}

// Thai for each grammar point lives in grammar.th.mjs under the same id, line for line.
function thai(g) {
  const t = GRAMMAR_TH[g.id];
  if (!t) return undefined;
  const len = (a, b, what) => { if (a.length !== b.length) throw new Error(`${g.id}: Thai ${what} has ${b.length} items, expected ${a.length}`); };
  len(g.notes, t.notes, 'notes'); len(g.examples, t.examples, 'examples'); len(g.dialogue.lines, t.lines, 'lines');
  return { meaning: t.meaning, structure: ruby(t.structure ?? g.structure), structureKana: rubyKana(kanaOf(t.structure ?? g.structure)),
    notes: t.notes, notesKana: t.notes.map(kanaOf), examples: t.examples, scene: t.scene, lines: t.lines, quiz: t.quiz };
}

function buildGrammar() {
  const missing = GRAMMAR.filter(g => !GRAMMAR_TH[g.id]).map(g => g.id);
  if (missing.length) console.warn(`! no Thai for ${missing.join(', ')}`);
  return GRAMMAR.map(g => ({
    id: g.id, level: g.level,
    pattern: ruby(g.pattern), meaning: g.meaning, structure: ruby(g.structure), notes: g.notes,
    kana: { pattern: rubyKana(g.pattern), structure: rubyKana(kanaOf(g.structure)), notes: g.notes.map(kanaOf) },
    examples: g.examples.map(([jp, en]) => ({ ...sentence(jp), en })),
    dialogue: { scene: g.dialogue.scene, lines: g.dialogue.lines.map(([who, jp, en]) => ({ who, ...sentence(jp), en })) },
    quiz: { q: sentence(g.quiz.q).html, qKana: sentence(g.quiz.q).kana, en: g.quiz.en, options: g.quiz.options.map(ruby), optionsKana: g.quiz.options.map(rubyKana), answer: g.quiz.answer ?? 0 },
    th: thai(g),
  }));
}

// ---------- run ----------
await kanaTools();
const grammar = buildGrammar();
fs.writeFileSync(path.join(OUT, 'grammar.json'), JSON.stringify(grammar));
console.log(`· grammar: ${grammar.filter(g => g.level === 'n5').length} N5 + ${grammar.filter(g => g.level === 'n4').length} N4 points`);

const vocab = buildVocab(await jlptList(), await jmdict(), await thaiGlosses(), await thaiSentences(), await talpco());
for (const [lv, words] of Object.entries(vocab)) fs.writeFileSync(path.join(OUT, `vocab-${lv}.json`), JSON.stringify(words));
console.log('✓ data/ written');
