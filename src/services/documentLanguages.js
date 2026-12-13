// Only OCR needs language models. Native text goes straight to the export.
export const ocrLanguages = {
  "afr": "Afrikaans",
  "sqi": "Albanian",
  "amh": "Amharic",
  "ara": "Arabic · العربية",
  "asm": "Assamese",
  "aze": "Azerbaijani",
  "aze_cyrl": "Azerbaijani - Cyrillic",
  "eus": "Basque",
  "bel": "Belarusian",
  "ben": "Bengali · বাংলা",
  "bos": "Bosnian",
  "bul": "Bulgarian",
  "mya": "Burmese",
  "cat": "Catalan; Valencian",
  "ceb": "Cebuano",
  "khm": "Central Khmer",
  "chr": "Cherokee",
  "chi_sim": "Chinese · 简体中文",
  "chi_tra": "Chinese · 繁體中文",
  "hrv": "Croatian",
  "ces": "Czech",
  "dan": "Danish",
  "nld": "Dutch; Flemish",
  "dzo": "Dzongkha",
  "eng": "English",
  "enm": "English, Middle (1100-1500)",
  "epo": "Esperanto",
  "est": "Estonian",
  "fin": "Finnish",
  "fra": "French · Français",
  "frm": "French, Middle (ca. 1400-1600)",
  "glg": "Galician",
  "kat": "Georgian",
  "kat_old": "Georgian - Old",
  "deu": "German · Deutsch",
  "frk": "German Fraktur",
  "ell": "Greek",
  "grc": "Greek, Ancient (-1453)",
  "guj": "Gujarati",
  "hat": "Haitian; Haitian Creole",
  "heb": "Hebrew · עברית",
  "hin": "Hindi · हिन्दी",
  "hun": "Hungarian",
  "isl": "Icelandic",
  "ind": "Indonesian",
  "iku": "Inuktitut",
  "gle": "Irish",
  "ita": "Italian",
  "ita_old": "Italian - Old",
  "jpn": "Japanese · 日本語",
  "jav": "Javanese",
  "kan": "Kannada",
  "kaz": "Kazakh",
  "kir": "Kirghiz; Kyrgyz",
  "kor": "Korean · 한국어",
  "kur": "Kurdish",
  "lao": "Lao",
  "lat": "Latin",
  "lav": "Latvian",
  "lit": "Lithuanian",
  "mkd": "Macedonian",
  "msa": "Malay",
  "mal": "Malayalam",
  "mlt": "Maltese",
  "mar": "Marathi",
  "nep": "Nepali",
  "nor": "Norwegian",
  "ori": "Oriya",
  "pus": "Pashto · پښتو",
  "fas": "Persian · فارسی",
  "pol": "Polish",
  "por": "Portuguese",
  "pan": "Punjabi · ਪੰਜਾਬੀ",
  "ron": "Romanian; Moldavian; Moldovan",
  "rus": "Russian · Русский",
  "san": "Sanskrit",
  "srp": "Serbian",
  "srp_latn": "Serbian - Latin",
  "sin": "Sinhala; Sinhalese",
  "slk": "Slovak",
  "slv": "Slovenian",
  "spa": "Spanish · Español",
  "spa_old": "Spanish; Castilian - Old",
  "swa": "Swahili",
  "swe": "Swedish",
  "syr": "Syriac",
  "tgl": "Tagalog",
  "tgk": "Tajik",
  "tam": "Tamil",
  "tel": "Telugu",
  "tha": "Thai",
  "bod": "Tibetan",
  "tir": "Tigrinya",
  "tur": "Turkish",
  "uig": "Uighur; Uyghur",
  "ukr": "Ukrainian",
  "urd": "Urdu · اردو",
  "uzb": "Uzbek",
  "uzb_cyrl": "Uzbek - Cyrillic",
  "vie": "Vietnamese",
  "cym": "Welsh",
  "yid": "Yiddish"
};

export const localModels = ['urd', 'ara', 'hin', 'eng', 'rus'];

export function needsRecognition(text) {
  return !text.trim() || text.includes('\u0000') || text.includes('\ufffd');
}

export function isRtlLine(line) {
  const letter = line.match(/\p{Letter}/u)?.[0];
  return !!letter && /[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufeff\u{10800}-\u{10fff}\u{1e800}-\u{1eeff}]/u.test(letter);
}

export async function createOcrWorker(selected) {
  const codes = [...new Set(selected)].filter(code => Object.hasOwn(ocrLanguages, code));
  if (!codes.length) throw new Error('Select the language of the scanned pages and try again.');
  const { createWorker } = await import('tesseract.js');
  const base = new URL('/ocr/', window.location.origin).href;
  const options = { workerPath: base + 'worker.min.js', corePath: base, workerBlobURL: false };
  if (codes.every(code => localModels.includes(code))) options.langPath = base;
  try {
    return await createWorker(codes, 1, options);
  } catch {
    throw new Error('Could not load the selected OCR languages. Check your connection and try again.');
  }
}
