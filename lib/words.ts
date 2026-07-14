export type Word = {
  id: number
  english: string
  hebrew: string
}

export type ChallengeType = "SELECT" | "ASSIST" | "SPELL"

export type Challenge = {
  id: number
  wordId: number
  type: ChallengeType
  question: string
  correctAnswer: string
  options?: string[]
}

export const words: Word[] = [
  { id: 1, english: "soft", hebrew: "רך" },
  { id: 2, english: "something", hebrew: "משהו" },
  { id: 3, english: "sometimes", hebrew: "לפעמים" },
  { id: 4, english: "son", hebrew: "בן" },
  { id: 5, english: "soup", hebrew: "מרק" },
  { id: 6, english: "speak", hebrew: "לדבר" },
  { id: 7, english: "spoon", hebrew: "כף" },
  { id: 8, english: "star", hebrew: "כוכב" },
  { id: 9, english: "stop", hebrew: "עצור" },
  { id: 10, english: "story", hebrew: "סיפור" },
  { id: 11, english: "student", hebrew: "סטודנט" },
  { id: 12, english: "sugar", hebrew: "סוכר" },
  { id: 13, english: "summer", hebrew: "קיץ" },
  { id: 14, english: "sunny", hebrew: "שטוף שמש" },
  { id: 15, english: "sweater", hebrew: "סוודר" },
  { id: 16, english: "sweet", hebrew: "מתוק" },
  { id: 17, english: "swim", hebrew: "לשחות" },
  { id: 18, english: "tail", hebrew: "זנב" },
  { id: 19, english: "take", hebrew: "לקחת" },
  { id: 20, english: "taxi", hebrew: "מונית" },
  { id: 21, english: "that", hebrew: "ההוא" },
  { id: 22, english: "thin", hebrew: "רזה" },
  { id: 23, english: "thirsty", hebrew: "צמא" },
  { id: 24, english: "thirteen", hebrew: "שלוש עשרה" },
  { id: 25, english: "through", hebrew: "דרך" },
  { id: 26, english: "tiger", hebrew: "נמר" },
  { id: 27, english: "time", hebrew: "זמן" },
  { id: 28, english: "tired", hebrew: "עייף" },
  { id: 29, english: "together", hebrew: "יחד" },
  { id: 30, english: "tomato", hebrew: "עגבנייה" },
  { id: 31, english: "tomorrow", hebrew: "מחר" },
  { id: 32, english: "tooth", hebrew: "שן" },
  { id: 33, english: "top", hebrew: "פסגה, ראש" },
  { id: 34, english: "town", hebrew: "עיירה" },
  { id: 35, english: "toy", hebrew: "צעצוע" },
  { id: 36, english: "train", hebrew: "רכבת" },
  { id: 37, english: "trip", hebrew: "טיול" },
  { id: 38, english: "twelve", hebrew: "שתיים עשרה" },
  { id: 39, english: "twenty", hebrew: "עשרים" },
  { id: 40, english: "umbrella", hebrew: "מטרייה" },
  { id: 41, english: "vase", hebrew: "אגרטל" },
  { id: 42, english: "wait", hebrew: "לחכות" },
  { id: 43, english: "warm", hebrew: "חמים" },
  { id: 44, english: "wash", hebrew: "לרחוץ" },
  { id: 45, english: "watch", hebrew: "להביט, שעון יד" },
  { id: 46, english: "weather", hebrew: "מזג אוויר" },
  { id: 47, english: "weekend", hebrew: "סוף שבוע" },
  { id: 48, english: "wheel", hebrew: "גלגל" },
  { id: 49, english: "white", hebrew: "לבן" },
  { id: 50, english: "wide", hebrew: "רחב" },
  { id: 51, english: "wind", hebrew: "רוח" },
  { id: 52, english: "winter", hebrew: "חורף" },
  { id: 53, english: "with", hebrew: "עם" },
  { id: 54, english: "wood", hebrew: "עץ" },
  { id: 55, english: "write", hebrew: "לכתוב" },
  { id: 56, english: "yellow", hebrew: "צהוב" },
  { id: 57, english: "young", hebrew: "צעיר" },
  { id: 58, english: "zoo", hebrew: "גן חיות" },
  { id: 59, english: "nineteen", hebrew: "תשע עשרה" },
  { id: 60, english: "nurse", hebrew: "אחות" },
  { id: 61, english: "nose", hebrew: "אף" },
  { id: 62, english: "number", hebrew: "מספר" },
  { id: 63, english: "only", hebrew: "רק" },
  { id: 64, english: "other", hebrew: "אחר" },
  { id: 65, english: "oven", hebrew: "תנור אפייה" },
  { id: 66, english: "page", hebrew: "עמוד" },
  { id: 67, english: "parents", hebrew: "הורים" },
  { id: 68, english: "pink", hebrew: "ורוד" },
  { id: 69, english: "plane", hebrew: "מטוס" },
  { id: 70, english: "plate", hebrew: "צלחת" },
  { id: 71, english: "play", hebrew: "לשחק" },
  { id: 72, english: "pocket", hebrew: "כיס" },
  { id: 73, english: "police", hebrew: "משטרה" },
  { id: 74, english: "policeman", hebrew: "שוטר" },
  { id: 75, english: "poor", hebrew: "עני" },
  { id: 76, english: "postman", hebrew: "דור" },
  { id: 77, english: "pot", hebrew: "סיר" },
  { id: 78, english: "potato", hebrew: "תפוח אדמה" },
  { id: 79, english: "present", hebrew: "מתנה" },
  { id: 80, english: "pull", hebrew: "למשוך" },
  { id: 81, english: "puppy", hebrew: "כלבלב" },
  { id: 82, english: "question", hebrew: "שאלה" },
  { id: 83, english: "quickly", hebrew: "מהר" },
  { id: 84, english: "rabbit", hebrew: "ארנב" },
  { id: 85, english: "rainy", hebrew: "גשום" },
  { id: 86, english: "read", hebrew: "לקרוא" },
  { id: 87, english: "refrigerator", hebrew: "מקרר" },
  { id: 88, english: "rice", hebrew: "אורז" },
  { id: 89, english: "rich", hebrew: "עשיר" },
  { id: 90, english: "ride", hebrew: "לנסוע, לרכב" },
  { id: 91, english: "right", hebrew: "ימין, צודק, נכון" },
  { id: 92, english: "ring", hebrew: "טבעת" },
  { id: 93, english: "river", hebrew: "נהר" },
  { id: 94, english: "road", hebrew: "כביש" },
  { id: 95, english: "roll", hebrew: "לגלגל" },
  { id: 96, english: "roof", hebrew: "גג" },
  { id: 97, english: "round", hebrew: "עגול" },
  { id: 98, english: "rug", hebrew: "שטיח" },
  { id: 99, english: "same", hebrew: "אותו הדבר" },
  { id: 100, english: "sand", hebrew: "חול" },
  { id: 101, english: "scissors", hebrew: "מספריים" },
  { id: 102, english: "second", hebrew: "שני" },
  { id: 103, english: "seventeen", hebrew: "שבע עשרה" },
  { id: 104, english: "sick", hebrew: "חולה" },
  { id: 105, english: "sing", hebrew: "שירה" },
  { id: 106, english: "singer", hebrew: "זמר" },
  { id: 107, english: "sixteen", hebrew: "שש עשרה" },
  { id: 108, english: "sheep", hebrew: "כיבשה" },
  { id: 109, english: "short", hebrew: "נמוך" },
  { id: 110, english: "skirt", hebrew: "חצאית" },
  { id: 111, english: "slowly", hebrew: "לאט" },
  { id: 112, english: "smile", hebrew: "לחייך" },
  { id: 113, english: "snake", hebrew: "נחש" },
  { id: 114, english: "snow", hebrew: "שלג" },
  { id: 115, english: "soap", hebrew: "סבון" },
  { id: 116, english: "sock", hebrew: "גרב" },
  { id: 117, english: "sofa", hebrew: "ספה" },
  { id: 118, english: "frog", hebrew: "צפרדע" },
  { id: 119, english: "front", hebrew: "לפני" },
  { id: 120, english: "full", hebrew: "מלא" },
  { id: 121, english: "glass", hebrew: "כוס זכוכית, זכוכית" },
  { id: 122, english: "glove", hebrew: "כפפה" },
  { id: 123, english: "goat", hebrew: "עז" },
  { id: 124, english: "gold", hebrew: "זהב" },
  { id: 125, english: "grandchild", hebrew: "נכד/ה" },
  { id: 126, english: "grandfather", hebrew: "סבא" },
  { id: 127, english: "grandmother", hebrew: "סבתא" },
  { id: 128, english: "grey", hebrew: "אפור" },
  { id: 129, english: "grocery store", hebrew: "חנות מכולת" },
  { id: 130, english: "hair", hebrew: "שיער" },
  { id: 131, english: "hammer", hebrew: "פטיש" },
  { id: 132, english: "hand", hebrew: "יד" },
  { id: 133, english: "hard", hebrew: "קשה" },
  { id: 134, english: "hear", hebrew: "לשמוע" },
  { id: 135, english: "heart", hebrew: "לב" },
  { id: 136, english: "high", hebrew: "גבוה" },
  { id: 137, english: "homework", hebrew: "שיעורי בית" },
  { id: 138, english: "hour", hebrew: "שעה" },
  { id: 139, english: "hungry", hebrew: "רעב" },
  { id: 140, english: "ice cream", hebrew: "גלידה" },
  { id: 141, english: "important", hebrew: "חשוב" },
  { id: 142, english: "interesting", hebrew: "מעניין" },
  { id: 143, english: "jacket", hebrew: "ז'קט" },
  { id: 144, english: "kettle", hebrew: "קומקום" },
  { id: 145, english: "key", hebrew: "מפתח" },
  { id: 146, english: "kiss", hebrew: "לנשק" },
  { id: 147, english: "knee", hebrew: "ברך" },
  { id: 148, english: "knife", hebrew: "סכין" },
  { id: 149, english: "lamb", hebrew: "טלה" },
  { id: 150, english: "lamp", hebrew: "מנורה" },
  { id: 151, english: "leaf", hebrew: "עלה" },
  { id: 152, english: "left", hebrew: "שמאל" },
  { id: 153, english: "letter", hebrew: "מכתב" },
  { id: 154, english: "library", hebrew: "ספרייה" },
  { id: 155, english: "light", hebrew: "אור / קל" },
  { id: 156, english: "line", hebrew: "קו, שורה" },
  { id: 157, english: "lion", hebrew: "אריה" },
  { id: 158, english: "lips", hebrew: "שפתיים" },
  { id: 159, english: "live", hebrew: "לחיות" },
  { id: 160, english: "lock", hebrew: "מנעול" },
  { id: 161, english: "look", hebrew: "להסתכל" },
  { id: 162, english: "many", hebrew: "הרבה" },
  { id: 163, english: "middle", hebrew: "אמצע" },
  { id: 164, english: "minute", hebrew: "דקה" },
  { id: 165, english: "money", hebrew: "כסף" },
  { id: 166, english: "monkey", hebrew: "קוף" },
  { id: 167, english: "mountain", hebrew: "הר" },
  { id: 168, english: "mouth", hebrew: "פה" },
  { id: 169, english: "movie", hebrew: "סרט" },
  { id: 170, english: "music", hebrew: "מוסיקה" },
  { id: 171, english: "nail", hebrew: "מסמר" },
  { id: 172, english: "narrow", hebrew: "צר" },
  { id: 173, english: "near", hebrew: "קרוב" },
  { id: 174, english: "neighborhood", hebrew: "שכונה" },
  { id: 175, english: "new", hebrew: "חדש" },
  { id: 176, english: "a lot", hebrew: "הרבה" },
  { id: 177, english: "air", hebrew: "אוויר" },
  { id: 178, english: "airplane", hebrew: "מטוס" },
  { id: 179, english: "always", hebrew: "תמיד" },
  { id: 180, english: "ant", hebrew: "נמלה" },
  { id: 181, english: "ball", hebrew: "כדור" },
  { id: 182, english: "bank", hebrew: "בנק" },
  { id: 183, english: "basket", hebrew: "סל" },
  { id: 184, english: "bear", hebrew: "דב" },
  { id: 185, english: "bee", hebrew: "דבורה" },
  { id: 186, english: "behind", hebrew: "מאחורי" },
  { id: 187, english: "bell", hebrew: "פעמון" },
  { id: 188, english: "bicycle", hebrew: "אופניים" },
  { id: 189, english: "bite", hebrew: "לנשוך" },
  { id: 190, english: "blood", hebrew: "דם" },
  { id: 191, english: "boots", hebrew: "מגפיים" },
  { id: 192, english: "bridge", hebrew: "גשר" },
  { id: 193, english: "broccoli", hebrew: "ברוקולי" },
  { id: 194, english: "broken", hebrew: "שבור" },
  { id: 195, english: "bus", hebrew: "אוטובוס" },
  { id: 196, english: "busy", hebrew: "עסוק" },
  { id: 197, english: "button", hebrew: "כפתור" },
  { id: 198, english: "camel", hebrew: "גמל" },
  { id: 199, english: "camera", hebrew: "מצלמה" },
  { id: 200, english: "car", hebrew: "מכונית" },
  { id: 201, english: "carpet", hebrew: "שטיח" },
  { id: 202, english: "celery", hebrew: "סלרי" },
  { id: 203, english: "cheap", hebrew: "זול" },
  { id: 204, english: "chicken", hebrew: "תרנגול" },
  { id: 205, english: "cloud", hebrew: "ענן" },
  { id: 206, english: "coins", hebrew: "מטבעות" },
  { id: 207, english: "computer", hebrew: "מחשב" },
  { id: 208, english: "corn", hebrew: "תירס" },
  { id: 209, english: "curtain", hebrew: "וילון" },
  { id: 210, english: "dance", hebrew: "ריקוד" },
  { id: 211, english: "dancer", hebrew: "רקדן" },
  { id: 212, english: "dark", hebrew: "חשוך, כהה" },
  { id: 213, english: "daughter", hebrew: "בת" },
  { id: 214, english: "deer", hebrew: "צבי" },
  { id: 215, english: "desk", hebrew: "שולחן כתיבה" },
  { id: 216, english: "doctor", hebrew: "רופא" },
  { id: 217, english: "drawer", hebrew: "מגירה" },
  { id: 218, english: "duck", hebrew: "ברוז" },
  { id: 219, english: "earth", hebrew: "אדמה, כדור הארץ" },
  { id: 220, english: "eighteen", hebrew: "שמונה עשרה" },
  { id: 221, english: "eleven", hebrew: "אחד עשרה" },
  { id: 222, english: "empty", hebrew: "ריק" },
  { id: 223, english: "end", hebrew: "סוף" },
  { id: 224, english: "every", hebrew: "כל" },
  { id: 225, english: "evening", hebrew: "ערב" },
  { id: 226, english: "expensive", hebrew: "יקר" },
  { id: 227, english: "farmer", hebrew: "איכר" },
  { id: 228, english: "fast", hebrew: "מהר" },
  { id: 229, english: "fat", hebrew: "שמן" },
  { id: 230, english: "field", hebrew: "שדה" },
  { id: 231, english: "fifteen", hebrew: "חמש עשרה" },
  { id: 232, english: "fire", hebrew: "אש" },
  { id: 233, english: "flag", hebrew: "דגל" },
  { id: 234, english: "football", hebrew: "כדור רגל" },
  { id: 235, english: "fourteen", hebrew: "ארבע עשרה" },
  { id: 236, english: "fork", hebrew: "מזלג" },
  { id: 237, english: "free", hebrew: "חינם, חופשי" },
]

export const LESSON_SIZE = 10

export function getLessonWords(lessonIndex: number): Word[] {
  const start = lessonIndex * LESSON_SIZE
  return words.slice(start, start + LESSON_SIZE)
}

export function getTotalLessons(): number {
  return Math.ceil(words.length / LESSON_SIZE)
}

function shuffle<T>(array: T[]): T[] {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

function getRandomWords(excludeId: number, count: number): Word[] {
  const pool = words.filter(w => w.id !== excludeId)
  return shuffle(pool).slice(0, count)
}

export function generateChallenges(lessonWords: Word[]): Challenge[] {
  const challenges: Challenge[] = []
  let challengeId = 1

  for (const word of lessonWords) {
    const wrongHebrew = getRandomWords(word.id, 3).map(w => w.hebrew)
    const wrongEnglish = getRandomWords(word.id, 3).map(w => w.english)

    const hebrewOptions = shuffle([word.hebrew, ...wrongHebrew])
    const englishOptions = shuffle([word.english, ...wrongEnglish])

    challenges.push({
      id: challengeId++,
      wordId: word.id,
      type: "SELECT",
      question: `מה התרגום לעברית של "${word.english}"?`,
      correctAnswer: word.hebrew,
      options: hebrewOptions,
    })

    challenges.push({
      id: challengeId++,
      wordId: word.id,
      type: "ASSIST",
      question: `מה התרגום לאנגלית של "${word.hebrew}"?`,
      correctAnswer: word.english,
      options: englishOptions,
    })

    if (word.english.length <= 6) {
      challenges.push({
        id: challengeId++,
        wordId: word.id,
        type: "SPELL",
        question: `איך כותבים "${word.hebrew}" באנגלית?`,
        correctAnswer: word.english.toLowerCase(),
      })
    }
  }

  return shuffle(challenges)
}
