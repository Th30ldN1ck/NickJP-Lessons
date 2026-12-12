// Kana → Hepburn-style romaji (long vowels spelled out: とうきょう → toukyou, コーヒー → koohii).
const BASE = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
  や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro',
  わ: 'wa', ゐ: 'i', ゑ: 'e', を: 'o', ん: 'n',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ゔ: 'vu', ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o', ゎ: 'wa',
};
const SMALL_Y = { ゃ: 'a', ゅ: 'u', ょ: 'o' };
const SMALL_V = { ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o' };

export const toHiragana = s =>
  s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));

export function toRomaji(input) {
  const s = toHiragana(input);
  const out = [];
  for (let i = 0; i < s.length; i++) {
    const c = s[i], next = s[i + 1];
    if (c === 'っ') { out.push('\u0000'); continue; }          // doubled later
    if (c === 'ー') { const v = (out.join('').match(/[aeiou](?=[^aeiou]*$)/) || ['-'])[0]; out.push(v); continue; }
    let r = BASE[c];
    if (r === undefined) { out.push(c); continue; }
    if (next in SMALL_Y && r.endsWith('i') && r.length > 1) {
      const stem = r.slice(0, -1);
      r = /(sh|ch|j)$/.test(stem) ? stem + SMALL_Y[next] : stem + 'y' + SMALL_Y[next];
      i++;
    } else if (next in SMALL_V && c !== 'っ') {
      const stem = r === 'u' ? 'w' : r.replace(/[aeiou]$/, '');
      if (stem) { r = stem + SMALL_V[next]; i++; }
    }
    out.push(r);
  }
  // っ doubles the next consonant (っち → tchi); ん before a vowel or y gets an apostrophe
  let res = '';
  for (let i = 0; i < out.length; i++) {
    const part = out[i], next = out[i + 1] || '';
    if (part === '\u0000') { res += next.startsWith('ch') ? 't' : /^[a-z]/.test(next) ? next[0] : ''; continue; }
    if (part === 'n' && /^[aeiouy]/.test(next)) { res += "n'"; continue; }
    res += part;
  }
  return res;
}
