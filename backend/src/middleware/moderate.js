const HIGH_RISK_PATTERNS = [
  /\bsuicid/i,
  /\bkill\s*(my|him|her|them)?self/i,
  /\bself[- ]?harm/i,
  /\bend\s*(it|my\s*life|everything)/i,
  /\bwant\s*to\s*die/i,
  /\bdon'?t\s*want\s*to\s*(be\s*here|live|exist)/i,
  /\boverdose/i,
];

const SPAM_PATTERNS = [
  /\b(buy|sell|discount|offer|click here|subscribe)\b/i,
  /https?:\/\/\S+/i,
  /(\.com|\.net|\.org|\.co\.uk)\b/i,
];

export function analyseContent(text) {
  const flags = {
    highRisk: false,
    spam: false,
    patterns: [],
  };

  for (const pattern of HIGH_RISK_PATTERNS) {
    if (pattern.test(text)) {
      flags.highRisk = true;
      flags.patterns.push(pattern.source);
    }
  }

  for (const pattern of SPAM_PATTERNS) {
    if (pattern.test(text)) {
      flags.spam = true;
      flags.patterns.push(pattern.source);
    }
  }

  return flags;
}
