export type Word = {
  id: number
  english: string
  hebrew: string
  sentence: { english: string; hebrew: string }
}

export type ChallengeType = "SELECT" | "ASSIST" | "SPELL" | "SENTENCE"

export type Challenge = {
  id: number
  wordId: number
  type: ChallengeType
  question: string
  correctAnswer: string
  options?: string[]
}

export type SubLesson = {
  id: number
  words: Word[]
}

export type LessonGroup = {
  letter: string
  subLessons: SubLesson[]
}

function sentence(e: string, h: string, en: string, he: string) {
  return { english: en, hebrew: he }
}

const SENTENCES: Record<string, { english: string; hebrew: string }> = {
  // A
  "a lot": sentence("a lot", "הרבה", "I have a lot of friends.", "יש לי הרבה חברים."),
  air: sentence("air", "אוויר", "The air is fresh.", "האוויר צח."),
  airplane: sentence("airplane", "מטוס", "The airplane is fast.", "המטוס מהיר."),
  always: sentence("always", "תמיד", "I always do my homework.", "אני תמיד עושה שיעורי בית."),
  ant: sentence("ant", "נמלה", "I see a small ant.", "אני רואה נמלה קטנה."),
  // B
  ball: sentence("ball", "כדור", "I play with a ball.", "אני משחק עם כדור."),
  bank: sentence("bank", "בנק", "Mom goes to the bank.", "אמא הולכת לבנק."),
  basket: sentence("basket", "סל", "The basket is full.", "הסל מלא."),
  bear: sentence("bear", "דב", "The bear is big.", "הדב גדול."),
  bee: sentence("bee", "דבורה", "A bee can fly.", "דבורה יכולה לעוף."),
  behind: sentence("behind", "מאחורי", "The cat is behind the door.", "החתול מאחורי הדלת."),
  bell: sentence("bell", "פעמון", "The bell rings.", "הפעמון מצלצל."),
  bicycle: sentence("bicycle", "אופניים", "I ride a bicycle.", "אני רוכב על אופניים."),
  bite: sentence("bite", "לנשוך", "Do not bite your nails.", "אל תנשוך את הציפורניים."),
  blood: sentence("blood", "דם", "Blood is red.", "דם הוא אדום."),
  boots: sentence("boots", "מגפיים", "I wear boots in winter.", "אני נועל מגפיים בחורף."),
  bridge: sentence("bridge", "גשר", "We cross the bridge.", "אנחנו חוצים את הגשר."),
  broccoli: sentence("broccoli", "ברוקולי", "Broccoli is good for you.", "ברוקולי בריא."),
  broken: sentence("broken", "שבור", "The toy is broken.", "הצעצוע שבור."),
  bus: sentence("bus", "אוטובוס", "I go to school by bus.", "אני הולך לבית ספר באוטובוס."),
  busy: sentence("busy", "עסוק", "Mom is very busy.", "אמא מאוד עסוקה."),
  button: sentence("button", "כפתור", "I button my shirt.", "אני לוחץ על כפתור."),
  // C
  camel: sentence("camel", "גמל", "The camel has a hump.", "לגמל יש דבשת."),
  camera: sentence("camera", "מצלמה", "I take pictures with a camera.", "אני מצלם עם מצלמה."),
  car: sentence("car", "מכונית", "The car is red.", "המכונית אדומה."),
  carpet: sentence("carpet", "שטיח", "The carpet is soft.", "השטיח רך."),
  celery: sentence("celery", "סלרי", "Celery is crunchy.", "סלרי פריך."),
  cheap: sentence("cheap", "זול", "This toy is cheap.", "הצעצוע הזה זול."),
  chicken: sentence("chicken", "תרנגול", "The chicken eats corn.", "התרנגול אוכל תירס."),
  cloud: sentence("cloud", "ענן", "The cloud is white.", "הענן לבן."),
  coins: sentence("coins", "מטבעות", "I have three coins.", "יש לי שלושה מטבעות."),
  computer: sentence("computer", "מחשב", "I use a computer.", "אני משתמש במחשב."),
  corn: sentence("corn", "תירס", "I like to eat corn.", "אני אוהב לאכול תירס."),
  curtain: sentence("curtain", "וילון", "The curtain is blue.", "הוילון כחול."),
  // D
  dance: sentence("dance", "ריקוד", "I like to dance.", "אני אוהב לרקוד."),
  dancer: sentence("dancer", "רקדן", "She is a good dancer.", "היא רקדנית טובה."),
  dark: sentence("dark", "חשוך, כהה", "The room is dark.", "החדר חשוך."),
  daughter: sentence("daughter", "בת", "My daughter is nice.", "הבת שלי נחמדה."),
  deer: sentence("deer", "צבי", "The deer runs fast.", "הצבי רץ מהר."),
  desk: sentence("desk", "שולחן כתיבה", "My desk is clean.", "שולחן הכתיבה שלי נקי."),
  doctor: sentence("doctor", "רופא", "The doctor helps people.", "הרופא עוזר לאנשים."),
  drawer: sentence("drawer", "מגירה", "Open the drawer.", "תפתח את המגירה."),
  duck: sentence("duck", "ברווז", "The duck swims in the pond.", "הברווז שוחה בבריכה."),
  // E
  earth: sentence("earth", "אדמה, כדור הארץ", "The earth is round.", "כדור הארץ עגול."),
  eighteen: sentence("eighteen", "שמונה עשרה", "My sister is eighteen.", "אחותי בת שמונה עשרה."),
  eleven: sentence("eleven", "אחד עשרה", "I am eleven years old.", "אני בן אחת עשרה."),
  empty: sentence("empty", "ריק", "The box is empty.", "הקופסה ריקה."),
  end: sentence("end", "סוף", "This is the end.", "זה הסוף."),
  evening: sentence("evening", "ערב", "Good evening!", "ערב טוב!"),
  every: sentence("every", "כל", "I walk every day.", "אני הולך כל יום."),
  expensive: sentence("expensive", "יקר", "This watch is expensive.", "השעון הזה יקר."),
  // F
  farmer: sentence("farmer", "איכר", "The farmer works hard.", "האיכר עובד קשה."),
  fast: sentence("fast", "מהר", "The car goes fast.", "המכונית נוסעת מהר."),
  fat: sentence("fat", "שמן", "The cat is fat.", "החתול שמן."),
  field: sentence("field", "שדה", "The horses are in the field.", "הסוסים בשדה."),
  fifteen: sentence("fifteen", "חמש עשרה", "I have fifteen books.", "יש לי חמישה עשר ספרים."),
  fire: sentence("fire", "אש", "Fire is hot.", "אש חמה."),
  flag: sentence("flag", "דגל", "The flag is on the roof.", "הדגל על הגג."),
  football: sentence("football", "כדור רגל", "I play football.", "אני משחק כדור רגל."),
  fourteen: sentence("fourteen", "ארבע עשרה", "There are fourteen apples.", "יש ארבעה עשר תפוחים."),
  fork: sentence("fork", "מזלג", "I eat with a fork.", "אני אוכל עם מזלג."),
  free: sentence("free", "חינם, חופשי", "This game is free.", "המשחק הזה חינם."),
  // G
  glass: sentence("glass", "כוס זכוכית", "I drink from a glass.", "אני שותה מכוס."),
  glove: sentence("glove", "כפפה", "I wear a glove.", "אני לובש כפפה."),
  goat: sentence("goat", "עז", "The goat eats grass.", "העז אוכלת דשא."),
  gold: sentence("gold", "זהב", "The ring is gold.", "הטבעת מזהב."),
  grandchild: sentence("grandchild", "נכד/ה", "My grandchild is cute.", "הנכד שלי חמוד."),
  grandfather: sentence("grandfather", "סבא", "My grandfather is kind.", "סבא שלי אדיב."),
  grandmother: sentence("grandmother", "סבתא", "My grandmother bakes cookies.", "סבתא שלי אופה עוגיות."),
  grey: sentence("grey", "אפור", "The elephant is grey.", "הפיל אפור."),
  "grocery store": sentence("grocery store", "חנות מכולת", "We go to the grocery store.", "אנחנו הולכים לחנות המכולת."),
  // H
  hair: sentence("hair", "שיער", "Her hair is long.", "השיער שלה ארוך."),
  hammer: sentence("hammer", "פטיש", "Use a hammer for nails.", "תשתמש בפטיש למסמרים."),
  hand: sentence("hand", "יד", "I wash my hands.", "אני שוטף ידיים."),
  hard: sentence("hard", "קשה", "This test is hard.", "המבחן הזה קשה."),
  hear: sentence("hear", "לשמוע", "I can hear the music.", "אני יכול לשמוע את המוזיקה."),
  heart: sentence("heart", "לב", "My heart beats fast.", "הלב שלי פועם מהר."),
  high: sentence("high", "גבוה", "The mountain is high.", "ההר גבוה."),
  homework: sentence("homework", "שיעורי בית", "I do my homework.", "אני עושה שיעורי בית."),
  hour: sentence("hour", "שעה", "An hour has sixty minutes.", "בשעה יש שישים דקות."),
  hungry: sentence("hungry", "רעב", "I am hungry.", "אני רעב."),
  // I
  "ice cream": sentence("ice cream", "גלידה", "I like ice cream.", "אני אוהב גלידה."),
  important: sentence("important", "חשוב", "This is important.", "זה חשוב."),
  interesting: sentence("interesting", "מעניין", "The book is interesting.", "הספר מעניין."),
  // J
  jacket: sentence("jacket", "ז'קט", "I wear a jacket.", "אני לובש ז'קט."),
  // K
  kettle: sentence("kettle", "קומקום", "The kettle is hot.", "הקומקום חם."),
  key: sentence("key", "מפתח", "I have the key.", "יש לי את המפתח."),
  kiss: sentence("kiss", "לנשק", "Mom gives me a kiss.", "אמא נותנת לי נשיקה."),
  knee: sentence("knee", "ברך", "I hurt my knee.", "כואבת לי הברך."),
  knife: sentence("knife", "סכין", "Be careful with the knife.", "תיזהר עם הסכין."),
  // L
  lamb: sentence("lamb", "טלה", "The lamb is white.", "הטלה לבן."),
  lamp: sentence("lamp", "מנורה", "Turn on the lamp.", "תדליק את המנורה."),
  leaf: sentence("leaf", "עלה", "The leaf is green.", "העלה ירוק."),
  left: sentence("left", "שמאל", "Turn left.", "פנה שמאלה."),
  letter: sentence("letter", "מכתב", "I write a letter.", "אני כותב מכתב."),
  library: sentence("library", "ספרייה", "I read at the library.", "אני קורא בספרייה."),
  light: sentence("light", "אור / קל", "Turn on the light.", "תדליק את האור."),
  line: sentence("line", "קו, שורה", "Draw a line.", "צייר קו."),
  lion: sentence("lion", "אריה", "The lion is strong.", "האריה חזק."),
  lips: sentence("lips", "שפתיים", "My lips are dry.", "השפתיים שלי יבשות."),
  live: sentence("live", "לחיות", "I live in a town.", "אני גר בעיירה."),
  lock: sentence("lock", "מנעול", "Lock the door.", "נעל את הדלת."),
  look: sentence("look", "להסתכל", "Look at the bird.", "תסתכל על הציפור."),
  // M
  many: sentence("many", "הרבה", "I have many toys.", "יש לי הרבה צעצועים."),
  middle: sentence("middle", "אמצע", "I sit in the middle.", "אני יושב באמצע."),
  minute: sentence("minute", "דקה", "Wait one minute.", "חכה דקה אחת."),
  money: sentence("money", "כסף", "I have money.", "יש לי כסף."),
  monkey: sentence("monkey", "קוף", "The monkey is funny.", "הקוף מצחיק."),
  mountain: sentence("mountain", "הר", "The mountain is high.", "ההר גבוה."),
  mouth: sentence("mouth", "פה", "Open your mouth.", "תפתח את הפה."),
  movie: sentence("movie", "סרט", "I watch a movie.", "אני צופה בסרט."),
  music: sentence("music", "מוזיקה", "I love music.", "אני אוהב מוזיקה."),
  // N
  nail: sentence("nail", "מסמר", "Hammer the nail.", "תפטיש את המסמר."),
  narrow: sentence("narrow", "צר", "The road is narrow.", "הכביש צר."),
  near: sentence("near", "קרוב", "The school is near.", "בית הספר קרוב."),
  neighborhood: sentence("neighborhood", "שכונה", "I play in the neighborhood.", "אני משחק בשכונה."),
  new: sentence("new", "חדש", "I have a new bag.", "יש לי תיק חדש."),
  nineteen: sentence("nineteen", "תשע עשרה", "My cousin is nineteen.", "בן דודי בן תשע עשרה."),
  nose: sentence("nose", "אף", "My nose is small.", "האף שלי קטן."),
  number: sentence("number", "מספר", "What is your number?", "מה המספר שלך?"),
  nurse: sentence("nurse", "אחות", "The nurse is nice.", "האחות נחמדה."),
  // O
  only: sentence("only", "רק", "I have only one.", "יש לי רק אחד."),
  other: sentence("other", "אחר", "I want the other one.", "אני רוצה את האחר."),
  oven: sentence("oven", "תנור אפייה", "Mom uses the oven.", "אמא משתמשת בתנור."),
  // P
  page: sentence("page", "עמוד", "Turn the page.", "תהפוך את העמוד."),
  parents: sentence("parents", "הורים", "My parents are nice.", "ההורים שלי נחמדים."),
  pink: sentence("pink", "ורוד", "My room is pink.", "החדר שלי ורוד."),
  plane: sentence("plane", "מטוס", "The plane flies high.", "המטוס עף גבוה."),
  plate: sentence("plate", "צלחת", "The plate is clean.", "הצלחת נקייה."),
  play: sentence("play", "לשחק", "I play with my friends.", "אני משחק עם החברים."),
  pocket: sentence("pocket", "כיס", "I have a coin in my pocket.", "יש לי מטבע בכיס."),
  police: sentence("police", "משטרה", "The police help us.", "המשטרה עוזרת לנו."),
  policeman: sentence("policeman", "שוטר", "The policeman is brave.", "השוטר אמיץ."),
  poor: sentence("poor", "עני", "The poor man needs help.", "האיש העני צריך עזרה."),
  postman: sentence("postman", "דור", "The postman brings letters.", "הדור מביא מכתבים."),
  pot: sentence("pot", "סיר", "The pot is on the stove.", "הסיר על הכיריים."),
  potato: sentence("potato", "תפוח אדמה", "I eat a potato.", "אני אוכל תפוח אדמה."),
  present: sentence("present", "מתנה", "I got a present.", "קיבלתי מתנה."),
  pull: sentence("pull", "למשוך", "Pull the door.", "תמשוך את הדלת."),
  puppy: sentence("puppy", "כלבלב", "The puppy is cute.", "הכלבלב חמוד."),
  // Q
  question: sentence("question", "שאלה", "I have a question.", "יש לי שאלה."),
  quickly: sentence("quickly", "מהר", "Run quickly!", "רוץ מהר!"),
  // R
  rabbit: sentence("rabbit", "ארנב", "The rabbit is fast.", "הארנב מהיר."),
  rainy: sentence("rainy", "גשום", "It is rainy today.", "היום גשום."),
  read: sentence("read", "לקרוא", "I like to read.", "אני אוהב לקרוא."),
  refrigerator: sentence("refrigerator", "מקרר", "Open the refrigerator.", "תפתח את המקרר."),
  rice: sentence("rice", "אורז", "I eat rice with chicken.", "אני אוכל אורז עם עוף."),
  rich: sentence("rich", "עשיר", "He is a rich man.", "הוא איש עשיר."),
  ride: sentence("ride", "לנסוע, לרכב", "I ride my bike.", "אני רוכב על האופניים."),
  right: sentence("right", "ימין, צודק, נכון", "Turn right.", "פנה ימינה."),
  ring: sentence("ring", "טבעת", "The ring is shiny.", "הטבעת מבריקה."),
  river: sentence("river", "נהר", "The river is long.", "הנהר ארוך."),
  road: sentence("road", "כביש", "The road is wide.", "הכביש רחב."),
  roll: sentence("roll", "לגלגל", "Roll the ball.", "תגלגל את הכדור."),
  roof: sentence("roof", "גג", "The cat is on the roof.", "החתול על הגג."),
  round: sentence("round", "עגול", "The ball is round.", "הכדור עגול."),
  rug: sentence("rug", "שטיח", "The rug is on the floor.", "השטיח על הרצפה."),
  // S
  same: sentence("same", "אותו הדבר", "We have the same bag.", "יש לנו אותו תיק."),
  sand: sentence("sand", "חול", "I play in the sand.", "אני משחק בחול."),
  scissors: sentence("scissors", "מספריים", "Cut with scissors.", "תחתוך עם מספריים."),
  second: sentence("second", "שני", "I am second in line.", "אני שני בתור."),
  seventeen: sentence("seventeen", "שבע עשרה", "I am seventeen years old.", "אני בן שבע עשרה."),
  sick: sentence("sick", "חולה", "I am sick today.", "אני חולה היום."),
  sing: sentence("sing", "שירה", "I like to sing.", "אני אוהב לשיר."),
  singer: sentence("singer", "זמר", "She is a singer.", "היא זמרת."),
  sixteen: sentence("sixteen", "שש עשרה", "I am sixteen years old.", "אני בן שש עשרה."),
  sheep: sentence("sheep", "כיבשה", "The sheep is white.", "הכיבשה לבנה."),
  short: sentence("short", "נמוך", "The boy is short.", "הילד נמוך."),
  skirt: sentence("skirt", "חצאית", "She wears a skirt.", "היא לובשת חצאית."),
  slowly: sentence("slowly", "לאט", "Walk slowly.", "תלך לאט."),
  smile: sentence("smile", "לחייך", "Smile at me.", "תחייך אלי."),
  snake: sentence("snake", "נחש", "The snake is long.", "הנחש ארוך."),
  snow: sentence("snow", "שלג", "The snow is white.", "השלג לבן."),
  soap: sentence("soap", "סבון", "Wash with soap.", "תשטוף עם סבון."),
  sock: sentence("sock", "גרב", "I wear a sock.", "אני לובש גרב."),
  sofa: sentence("sofa", "ספה", "I sit on the sofa.", "אני יושב על הספה."),
  soft: sentence("soft", "רך", "The pillow is soft.", "הכרית רכה."),
  something: sentence("something", "משהו", "I have something for you.", "יש לי משהו בשבילך."),
  sometimes: sentence("sometimes", "לפעמים", "Sometimes I read books.", "לפעמים אני קורא ספרים."),
  son: sentence("son", "בן", "My son is tall.", "הבן שלי גבוה."),
  soup: sentence("soup", "מרק", "I eat soup.", "אני אוכל מרק."),
  speak: sentence("speak", "לדבר", "I speak English.", "אני מדבר אנגלית."),
  spoon: sentence("spoon", "כף", "I eat with a spoon.", "אני אוכל עם כף."),
  star: sentence("star", "כוכב", "I see a star.", "אני רואה כוכב."),
  stop: sentence("stop", "עצור", "Stop at the red light.", "עצור באור אדום."),
  story: sentence("story", "סיפור", "I read a story.", "אני קורא סיפור."),
  student: sentence("student", "סטודנט", "I am a student.", "אני סטודנט."),
  sugar: sentence("sugar", "סוכר", "Sugar is sweet.", "סוכר מתוק."),
  summer: sentence("summer", "קיץ", "Summer is hot.", "הקיץ חם."),
  sunny: sentence("sunny", "שטוף שמש", "It is sunny today.", "היום שטוף שמש."),
  sweater: sentence("sweater", "סוודר", "I wear a sweater.", "אני לובש סוודר."),
  sweet: sentence("sweet", "מתוק", "The candy is sweet.", "הסוכרייה מתוקה."),
  swim: sentence("swim", "לשחות", "I can swim.", "אני יכול לשחות."),
  // T
  tail: sentence("tail", "זנב", "The dog wags its tail.", "הכלב מכשכש בזנב."),
  take: sentence("take", "לקחת", "Take a pencil.", "תיקח עיפרון."),
  taxi: sentence("taxi", "מונית", "We take a taxi.", "אנחנו לוקחים מונית."),
  that: sentence("that", "ההוא", "That is my house.", "ההוא הבית שלי."),
  thin: sentence("thin", "רזה", "The girl is thin.", "הילדה רזה."),
  thirsty: sentence("thirsty", "צמא", "I am thirsty.", "אני צמא."),
  thirteen: sentence("thirteen", "שלוש עשרה", "I am thirteen years old.", "אני בן שלוש עשרה."),
  through: sentence("through", "דרך", "Walk through the door.", "תלך דרך הדלת."),
  tiger: sentence("tiger", "נמר", "The tiger is orange.", "הנמר כתום."),
  time: sentence("time", "זמן", "What time is it?", "מה השעה?"),
  tired: sentence("tired", "עייף", "I am tired.", "אני עייף."),
  together: sentence("together", "יחד", "We play together.", "אנחנו משחקים יחד."),
  tomato: sentence("tomato", "עגבנייה", "The tomato is red.", "העגבנייה אדומה."),
  tomorrow: sentence("tomorrow", "מחר", "See you tomorrow.", "נתראה מחר."),
  tooth: sentence("tooth", "שן", "I brush my tooth.", "אני מצחצח שן."),
  top: sentence("top", "פסגה, ראש", "The top of the mountain.", "פסגת ההר."),
  town: sentence("town", "עיירה", "I live in a town.", "אני גר בעיירה."),
  toy: sentence("toy", "צעצוע", "This is my toy.", "זה הצעצוע שלי."),
  train: sentence("train", "רכבת", "The train is fast.", "הרכבת מהירה."),
  trip: sentence("trip", "טיול", "We go on a trip.", "אנחנו יוצאים לטיול."),
  twelve: sentence("twelve", "שתיים עשרה", "I am twelve years old.", "אני בן שתיים עשרה."),
  twenty: sentence("twenty", "עשרים", "I have twenty books.", "יש לי עשרים ספרים."),
  // U
  umbrella: sentence("umbrella", "מטרייה", "I use an umbrella.", "אני משתמש במטרייה."),
  // V
  vase: sentence("vase", "אגרטל", "The vase is beautiful.", "האגרטל יפה."),
  // W
  wait: sentence("wait", "לחכות", "Wait for me.", "תחכה לי."),
  warm: sentence("warm", "חמים", "The soup is warm.", "המרק חמים."),
  wash: sentence("wash", "לרחוץ", "Wash your hands.", "תרחץ ידיים."),
  watch: sentence("watch", "להביט, שעון יד", "I watch TV.", "אני צופה בטלוויזיה."),
  weather: sentence("weather", "מזג אוויר", "The weather is nice.", "מזג האוויר נעים."),
  weekend: sentence("weekend", "סוף שבוע", "I play on the weekend.", "אני משחק בסוף השבוע."),
  wheel: sentence("wheel", "גלגל", "The car has a wheel.", "למכונית יש גלגל."),
  white: sentence("white", "לבן", "The snow is white.", "השלג לבן."),
  wide: sentence("wide", "רחב", "The road is wide.", "הכביש רחב."),
  wind: sentence("wind", "רוח", "The wind is strong.", "הרוח חזקה."),
  winter: sentence("winter", "חורף", "Winter is cold.", "החורף קר."),
  with: sentence("with", "עם", "I go with my mom.", "אני הולך עם אמא."),
  wood: sentence("wood", "עץ", "The table is made of wood.", "השולחן עשוי עץ."),
  write: sentence("write", "לכתוב", "I write in my notebook.", "אני כותב במחברת."),
  // Y
  yellow: sentence("yellow", "צהוב", "The sun is yellow.", "השמש צהובה."),
  young: sentence("young", "צעיר", "My dog is young.", "הכלב שלי צעיר."),
  // Z
  zoo: sentence("zoo", "גן חיות", "I go to the zoo.", "אני הולך לגן החיות."),
  frog: sentence("frog", "צפרדע", "The frog is green.", "הצפרדע ירוקה."),
  front: sentence("front", "לפני", "Stand in front of me.", "תעמוד לפני."),
  full: sentence("full", "מלא", "The glass is full.", "הכוס מלאה."),
}

export const words: Word[] = [
  { id: 1, english: "soft", hebrew: "רך", sentence: SENTENCES["soft"]! },
  { id: 2, english: "something", hebrew: "משהו", sentence: SENTENCES["something"]! },
  { id: 3, english: "sometimes", hebrew: "לפעמים", sentence: SENTENCES["sometimes"]! },
  { id: 4, english: "son", hebrew: "בן", sentence: SENTENCES["son"]! },
  { id: 5, english: "soup", hebrew: "מרק", sentence: SENTENCES["soup"]! },
  { id: 6, english: "speak", hebrew: "לדבר", sentence: SENTENCES["speak"]! },
  { id: 7, english: "spoon", hebrew: "כף", sentence: SENTENCES["spoon"]! },
  { id: 8, english: "star", hebrew: "כוכב", sentence: SENTENCES["star"]! },
  { id: 9, english: "stop", hebrew: "עצור", sentence: SENTENCES["stop"]! },
  { id: 10, english: "story", hebrew: "סיפור", sentence: SENTENCES["story"]! },
  { id: 11, english: "student", hebrew: "סטודנט", sentence: SENTENCES["student"]! },
  { id: 12, english: "sugar", hebrew: "סוכר", sentence: SENTENCES["sugar"]! },
  { id: 13, english: "summer", hebrew: "קיץ", sentence: SENTENCES["summer"]! },
  { id: 14, english: "sunny", hebrew: "שטוף שמש", sentence: SENTENCES["sunny"]! },
  { id: 15, english: "sweater", hebrew: "סוודר", sentence: SENTENCES["sweater"]! },
  { id: 16, english: "sweet", hebrew: "מתוק", sentence: SENTENCES["sweet"]! },
  { id: 17, english: "swim", hebrew: "לשחות", sentence: SENTENCES["swim"]! },
  { id: 18, english: "tail", hebrew: "זנב", sentence: SENTENCES["tail"]! },
  { id: 19, english: "take", hebrew: "לקחת", sentence: SENTENCES["take"]! },
  { id: 20, english: "taxi", hebrew: "מונית", sentence: SENTENCES["taxi"]! },
  { id: 21, english: "that", hebrew: "ההוא", sentence: SENTENCES["that"]! },
  { id: 22, english: "thin", hebrew: "רזה", sentence: SENTENCES["thin"]! },
  { id: 23, english: "thirsty", hebrew: "צמא", sentence: SENTENCES["thirsty"]! },
  { id: 24, english: "thirteen", hebrew: "שלוש עשרה", sentence: SENTENCES["thirteen"]! },
  { id: 25, english: "through", hebrew: "דרך", sentence: SENTENCES["through"]! },
  { id: 26, english: "tiger", hebrew: "נמר", sentence: SENTENCES["tiger"]! },
  { id: 27, english: "time", hebrew: "זמן", sentence: SENTENCES["time"]! },
  { id: 28, english: "tired", hebrew: "עייף", sentence: SENTENCES["tired"]! },
  { id: 29, english: "together", hebrew: "יחד", sentence: SENTENCES["together"]! },
  { id: 30, english: "tomato", hebrew: "עגבנייה", sentence: SENTENCES["tomato"]! },
  { id: 31, english: "tomorrow", hebrew: "מחר", sentence: SENTENCES["tomorrow"]! },
  { id: 32, english: "tooth", hebrew: "שן", sentence: SENTENCES["tooth"]! },
  { id: 33, english: "top", hebrew: "פסגה, ראש", sentence: SENTENCES["top"]! },
  { id: 34, english: "town", hebrew: "עיירה", sentence: SENTENCES["town"]! },
  { id: 35, english: "toy", hebrew: "צעצוע", sentence: SENTENCES["toy"]! },
  { id: 36, english: "train", hebrew: "רכבת", sentence: SENTENCES["train"]! },
  { id: 37, english: "trip", hebrew: "טיול", sentence: SENTENCES["trip"]! },
  { id: 38, english: "twelve", hebrew: "שתיים עשרה", sentence: SENTENCES["twelve"]! },
  { id: 39, english: "twenty", hebrew: "עשרים", sentence: SENTENCES["twenty"]! },
  { id: 40, english: "umbrella", hebrew: "מטרייה", sentence: SENTENCES["umbrella"]! },
  { id: 41, english: "vase", hebrew: "אגרטל", sentence: SENTENCES["vase"]! },
  { id: 42, english: "wait", hebrew: "לחכות", sentence: SENTENCES["wait"]! },
  { id: 43, english: "warm", hebrew: "חמים", sentence: SENTENCES["warm"]! },
  { id: 44, english: "wash", hebrew: "לרחוץ", sentence: SENTENCES["wash"]! },
  { id: 45, english: "watch", hebrew: "להביט, שעון יד", sentence: SENTENCES["watch"]! },
  { id: 46, english: "weather", hebrew: "מזג אוויר", sentence: SENTENCES["weather"]! },
  { id: 47, english: "weekend", hebrew: "סוף שבוע", sentence: SENTENCES["weekend"]! },
  { id: 48, english: "wheel", hebrew: "גלגל", sentence: SENTENCES["wheel"]! },
  { id: 49, english: "white", hebrew: "לבן", sentence: SENTENCES["white"]! },
  { id: 50, english: "wide", hebrew: "רחב", sentence: SENTENCES["wide"]! },
  { id: 51, english: "wind", hebrew: "רוח", sentence: SENTENCES["wind"]! },
  { id: 52, english: "winter", hebrew: "חורף", sentence: SENTENCES["winter"]! },
  { id: 53, english: "with", hebrew: "עם", sentence: SENTENCES["with"]! },
  { id: 54, english: "wood", hebrew: "עץ", sentence: SENTENCES["wood"]! },
  { id: 55, english: "write", hebrew: "לכתוב", sentence: SENTENCES["write"]! },
  { id: 56, english: "yellow", hebrew: "צהוב", sentence: SENTENCES["yellow"]! },
  { id: 57, english: "young", hebrew: "צעיר", sentence: SENTENCES["young"]! },
  { id: 58, english: "zoo", hebrew: "גן חיות", sentence: SENTENCES["zoo"]! },
  { id: 59, english: "nineteen", hebrew: "תשע עשרה", sentence: SENTENCES["nineteen"]! },
  { id: 60, english: "nurse", hebrew: "אחות", sentence: SENTENCES["nurse"]! },
  { id: 61, english: "nose", hebrew: "אף", sentence: SENTENCES["nose"]! },
  { id: 62, english: "number", hebrew: "מספר", sentence: SENTENCES["number"]! },
  { id: 63, english: "only", hebrew: "רק", sentence: SENTENCES["only"]! },
  { id: 64, english: "other", hebrew: "אחר", sentence: SENTENCES["other"]! },
  { id: 65, english: "oven", hebrew: "תנור אפייה", sentence: SENTENCES["oven"]! },
  { id: 66, english: "page", hebrew: "עמוד", sentence: SENTENCES["page"]! },
  { id: 67, english: "parents", hebrew: "הורים", sentence: SENTENCES["parents"]! },
  { id: 68, english: "pink", hebrew: "ורוד", sentence: SENTENCES["pink"]! },
  { id: 69, english: "plane", hebrew: "מטוס", sentence: SENTENCES["plane"]! },
  { id: 70, english: "plate", hebrew: "צלחת", sentence: SENTENCES["plate"]! },
  { id: 71, english: "play", hebrew: "לשחק", sentence: SENTENCES["play"]! },
  { id: 72, english: "pocket", hebrew: "כיס", sentence: SENTENCES["pocket"]! },
  { id: 73, english: "police", hebrew: "משטרה", sentence: SENTENCES["police"]! },
  { id: 74, english: "policeman", hebrew: "שוטר", sentence: SENTENCES["policeman"]! },
  { id: 75, english: "poor", hebrew: "עני", sentence: SENTENCES["poor"]! },
  { id: 76, english: "postman", hebrew: "דור", sentence: SENTENCES["postman"]! },
  { id: 77, english: "pot", hebrew: "סיר", sentence: SENTENCES["pot"]! },
  { id: 78, english: "potato", hebrew: "תפוח אדמה", sentence: SENTENCES["potato"]! },
  { id: 79, english: "present", hebrew: "מתנה", sentence: SENTENCES["present"]! },
  { id: 80, english: "pull", hebrew: "למשוך", sentence: SENTENCES["pull"]! },
  { id: 81, english: "puppy", hebrew: "כלבלב", sentence: SENTENCES["puppy"]! },
  { id: 82, english: "question", hebrew: "שאלה", sentence: SENTENCES["question"]! },
  { id: 83, english: "quickly", hebrew: "מהר", sentence: SENTENCES["quickly"]! },
  { id: 84, english: "rabbit", hebrew: "ארנב", sentence: SENTENCES["rabbit"]! },
  { id: 85, english: "rainy", hebrew: "גשום", sentence: SENTENCES["rainy"]! },
  { id: 86, english: "read", hebrew: "לקרוא", sentence: SENTENCES["read"]! },
  { id: 87, english: "refrigerator", hebrew: "מקרר", sentence: SENTENCES["refrigerator"]! },
  { id: 88, english: "rice", hebrew: "אורז", sentence: SENTENCES["rice"]! },
  { id: 89, english: "rich", hebrew: "עשיר", sentence: SENTENCES["rich"]! },
  { id: 90, english: "ride", hebrew: "לנסוע, לרכב", sentence: SENTENCES["ride"]! },
  { id: 91, english: "right", hebrew: "ימין, צודק, נכון", sentence: SENTENCES["right"]! },
  { id: 92, english: "ring", hebrew: "טבעת", sentence: SENTENCES["ring"]! },
  { id: 93, english: "river", hebrew: "נהר", sentence: SENTENCES["river"]! },
  { id: 94, english: "road", hebrew: "כביש", sentence: SENTENCES["road"]! },
  { id: 95, english: "roll", hebrew: "לגלגל", sentence: SENTENCES["roll"]! },
  { id: 96, english: "roof", hebrew: "גג", sentence: SENTENCES["roof"]! },
  { id: 97, english: "round", hebrew: "עגול", sentence: SENTENCES["round"]! },
  { id: 98, english: "rug", hebrew: "שטיח", sentence: SENTENCES["rug"]! },
  { id: 99, english: "same", hebrew: "אותו הדבר", sentence: SENTENCES["same"]! },
  { id: 100, english: "sand", hebrew: "חול", sentence: SENTENCES["sand"]! },
  { id: 101, english: "scissors", hebrew: "מספריים", sentence: SENTENCES["scissors"]! },
  { id: 102, english: "second", hebrew: "שני", sentence: SENTENCES["second"]! },
  { id: 103, english: "seventeen", hebrew: "שבע עשרה", sentence: SENTENCES["seventeen"]! },
  { id: 104, english: "sick", hebrew: "חולה", sentence: SENTENCES["sick"]! },
  { id: 105, english: "sing", hebrew: "שירה", sentence: SENTENCES["sing"]! },
  { id: 106, english: "singer", hebrew: "זמר", sentence: SENTENCES["singer"]! },
  { id: 107, english: "sixteen", hebrew: "שש עשרה", sentence: SENTENCES["sixteen"]! },
  { id: 108, english: "sheep", hebrew: "כיבשה", sentence: SENTENCES["sheep"]! },
  { id: 109, english: "short", hebrew: "נמוך", sentence: SENTENCES["short"]! },
  { id: 110, english: "skirt", hebrew: "חצאית", sentence: SENTENCES["skirt"]! },
  { id: 111, english: "slowly", hebrew: "לאט", sentence: SENTENCES["slowly"]! },
  { id: 112, english: "smile", hebrew: "לחייך", sentence: SENTENCES["smile"]! },
  { id: 113, english: "snake", hebrew: "נחש", sentence: SENTENCES["snake"]! },
  { id: 114, english: "snow", hebrew: "שלג", sentence: SENTENCES["snow"]! },
  { id: 115, english: "soap", hebrew: "סבון", sentence: SENTENCES["soap"]! },
  { id: 116, english: "sock", hebrew: "גרב", sentence: SENTENCES["sock"]! },
  { id: 117, english: "sofa", hebrew: "ספה", sentence: SENTENCES["sofa"]! },
  { id: 118, english: "frog", hebrew: "צפרדע", sentence: SENTENCES["frog"]! },
  { id: 119, english: "front", hebrew: "לפני", sentence: SENTENCES["front"]! },
  { id: 120, english: "full", hebrew: "מלא", sentence: SENTENCES["full"]! },
  { id: 121, english: "glass", hebrew: "כוס זכוכית, זכוכית", sentence: SENTENCES["glass"]! },
  { id: 122, english: "glove", hebrew: "כפפה", sentence: SENTENCES["glove"]! },
  { id: 123, english: "goat", hebrew: "עז", sentence: SENTENCES["goat"]! },
  { id: 124, english: "gold", hebrew: "זהב", sentence: SENTENCES["gold"]! },
  { id: 125, english: "grandchild", hebrew: "נכד/ה", sentence: SENTENCES["grandchild"]! },
  { id: 126, english: "grandfather", hebrew: "סבא", sentence: SENTENCES["grandfather"]! },
  { id: 127, english: "grandmother", hebrew: "סבתא", sentence: SENTENCES["grandmother"]! },
  { id: 128, english: "grey", hebrew: "אפור", sentence: SENTENCES["grey"]! },
  { id: 129, english: "grocery store", hebrew: "חנות מכולת", sentence: SENTENCES["grocery store"]! },
  { id: 130, english: "hair", hebrew: "שיער", sentence: SENTENCES["hair"]! },
  { id: 131, english: "hammer", hebrew: "פטיש", sentence: SENTENCES["hammer"]! },
  { id: 132, english: "hand", hebrew: "יד", sentence: SENTENCES["hand"]! },
  { id: 133, english: "hard", hebrew: "קשה", sentence: SENTENCES["hard"]! },
  { id: 134, english: "hear", hebrew: "לשמוע", sentence: SENTENCES["hear"]! },
  { id: 135, english: "heart", hebrew: "לב", sentence: SENTENCES["heart"]! },
  { id: 136, english: "high", hebrew: "גבוה", sentence: SENTENCES["high"]! },
  { id: 137, english: "homework", hebrew: "שיעורי בית", sentence: SENTENCES["homework"]! },
  { id: 138, english: "hour", hebrew: "שעה", sentence: SENTENCES["hour"]! },
  { id: 139, english: "hungry", hebrew: "רעב", sentence: SENTENCES["hungry"]! },
  { id: 140, english: "ice cream", hebrew: "גלידה", sentence: SENTENCES["ice cream"]! },
  { id: 141, english: "important", hebrew: "חשוב", sentence: SENTENCES["important"]! },
  { id: 142, english: "interesting", hebrew: "מעניין", sentence: SENTENCES["interesting"]! },
  { id: 143, english: "jacket", hebrew: "ז'קט", sentence: SENTENCES["jacket"]! },
  { id: 144, english: "kettle", hebrew: "קומקום", sentence: SENTENCES["kettle"]! },
  { id: 145, english: "key", hebrew: "מפתח", sentence: SENTENCES["key"]! },
  { id: 146, english: "kiss", hebrew: "לנשק", sentence: SENTENCES["kiss"]! },
  { id: 147, english: "knee", hebrew: "ברך", sentence: SENTENCES["knee"]! },
  { id: 148, english: "knife", hebrew: "סכין", sentence: SENTENCES["knife"]! },
  { id: 149, english: "lamb", hebrew: "טלה", sentence: SENTENCES["lamb"]! },
  { id: 150, english: "lamp", hebrew: "מנורה", sentence: SENTENCES["lamp"]! },
  { id: 151, english: "leaf", hebrew: "עלה", sentence: SENTENCES["leaf"]! },
  { id: 152, english: "left", hebrew: "שמאל", sentence: SENTENCES["left"]! },
  { id: 153, english: "letter", hebrew: "מכתב", sentence: SENTENCES["letter"]! },
  { id: 154, english: "library", hebrew: "ספרייה", sentence: SENTENCES["library"]! },
  { id: 155, english: "light", hebrew: "אור / קל", sentence: SENTENCES["light"]! },
  { id: 156, english: "line", hebrew: "קו, שורה", sentence: SENTENCES["line"]! },
  { id: 157, english: "lion", hebrew: "אריה", sentence: SENTENCES["lion"]! },
  { id: 158, english: "lips", hebrew: "שפתיים", sentence: SENTENCES["lips"]! },
  { id: 159, english: "live", hebrew: "לחיות", sentence: SENTENCES["live"]! },
  { id: 160, english: "lock", hebrew: "מנעול", sentence: SENTENCES["lock"]! },
  { id: 161, english: "look", hebrew: "להסתכל", sentence: SENTENCES["look"]! },
  { id: 162, english: "many", hebrew: "הרבה", sentence: SENTENCES["many"]! },
  { id: 163, english: "middle", hebrew: "אמצע", sentence: SENTENCES["middle"]! },
  { id: 164, english: "minute", hebrew: "דקה", sentence: SENTENCES["minute"]! },
  { id: 165, english: "money", hebrew: "כסף", sentence: SENTENCES["money"]! },
  { id: 166, english: "monkey", hebrew: "קוף", sentence: SENTENCES["monkey"]! },
  { id: 167, english: "mountain", hebrew: "הר", sentence: SENTENCES["mountain"]! },
  { id: 168, english: "mouth", hebrew: "פה", sentence: SENTENCES["mouth"]! },
  { id: 169, english: "movie", hebrew: "סרט", sentence: SENTENCES["movie"]! },
  { id: 170, english: "music", hebrew: "מוסיקה", sentence: SENTENCES["music"]! },
  { id: 171, english: "nail", hebrew: "מסמר", sentence: SENTENCES["nail"]! },
  { id: 172, english: "narrow", hebrew: "צר", sentence: SENTENCES["narrow"]! },
  { id: 173, english: "near", hebrew: "קרוב", sentence: SENTENCES["near"]! },
  { id: 174, english: "neighborhood", hebrew: "שכונה", sentence: SENTENCES["neighborhood"]! },
  { id: 175, english: "new", hebrew: "חדש", sentence: SENTENCES["new"]! },
  { id: 176, english: "a lot", hebrew: "הרבה", sentence: SENTENCES["a lot"]! },
  { id: 177, english: "air", hebrew: "אוויר", sentence: SENTENCES["air"]! },
  { id: 178, english: "airplane", hebrew: "מטוס", sentence: SENTENCES["airplane"]! },
  { id: 179, english: "always", hebrew: "תמיד", sentence: SENTENCES["always"]! },
  { id: 180, english: "ant", hebrew: "נמלה", sentence: SENTENCES["ant"]! },
  { id: 181, english: "ball", hebrew: "כדור", sentence: SENTENCES["ball"]! },
  { id: 182, english: "bank", hebrew: "בנק", sentence: SENTENCES["bank"]! },
  { id: 183, english: "basket", hebrew: "סל", sentence: SENTENCES["basket"]! },
  { id: 184, english: "bear", hebrew: "דב", sentence: SENTENCES["bear"]! },
  { id: 185, english: "bee", hebrew: "דבורה", sentence: SENTENCES["bee"]! },
  { id: 186, english: "behind", hebrew: "מאחורי", sentence: SENTENCES["behind"]! },
  { id: 187, english: "bell", hebrew: "פעמון", sentence: SENTENCES["bell"]! },
  { id: 188, english: "bicycle", hebrew: "אופניים", sentence: SENTENCES["bicycle"]! },
  { id: 189, english: "bite", hebrew: "לנשוך", sentence: SENTENCES["bite"]! },
  { id: 190, english: "blood", hebrew: "דם", sentence: SENTENCES["blood"]! },
  { id: 191, english: "boots", hebrew: "מגפיים", sentence: SENTENCES["boots"]! },
  { id: 192, english: "bridge", hebrew: "גשר", sentence: SENTENCES["bridge"]! },
  { id: 193, english: "broccoli", hebrew: "ברוקולי", sentence: SENTENCES["broccoli"]! },
  { id: 194, english: "broken", hebrew: "שבור", sentence: SENTENCES["broken"]! },
  { id: 195, english: "bus", hebrew: "אוטובוס", sentence: SENTENCES["bus"]! },
  { id: 196, english: "busy", hebrew: "עסוק", sentence: SENTENCES["busy"]! },
  { id: 197, english: "button", hebrew: "כפתור", sentence: SENTENCES["button"]! },
  { id: 198, english: "camel", hebrew: "גמל", sentence: SENTENCES["camel"]! },
  { id: 199, english: "camera", hebrew: "מצלמה", sentence: SENTENCES["camera"]! },
  { id: 200, english: "car", hebrew: "מכונית", sentence: SENTENCES["car"]! },
  { id: 201, english: "carpet", hebrew: "שטיח", sentence: SENTENCES["carpet"]! },
  { id: 202, english: "celery", hebrew: "סלרי", sentence: SENTENCES["celery"]! },
  { id: 203, english: "cheap", hebrew: "זול", sentence: SENTENCES["cheap"]! },
  { id: 204, english: "chicken", hebrew: "תרנגול", sentence: SENTENCES["chicken"]! },
  { id: 205, english: "cloud", hebrew: "ענן", sentence: SENTENCES["cloud"]! },
  { id: 206, english: "coins", hebrew: "מטבעות", sentence: SENTENCES["coins"]! },
  { id: 207, english: "computer", hebrew: "מחשב", sentence: SENTENCES["computer"]! },
  { id: 208, english: "corn", hebrew: "תירס", sentence: SENTENCES["corn"]! },
  { id: 209, english: "curtain", hebrew: "וילון", sentence: SENTENCES["curtain"]! },
  { id: 210, english: "dance", hebrew: "ריקוד", sentence: SENTENCES["dance"]! },
  { id: 211, english: "dancer", hebrew: "רקדן", sentence: SENTENCES["dancer"]! },
  { id: 212, english: "dark", hebrew: "חשוך, כהה", sentence: SENTENCES["dark"]! },
  { id: 213, english: "daughter", hebrew: "בת", sentence: SENTENCES["daughter"]! },
  { id: 214, english: "deer", hebrew: "צבי", sentence: SENTENCES["deer"]! },
  { id: 215, english: "desk", hebrew: "שולחן כתיבה", sentence: SENTENCES["desk"]! },
  { id: 216, english: "doctor", hebrew: "רופא", sentence: SENTENCES["doctor"]! },
  { id: 217, english: "drawer", hebrew: "מגירה", sentence: SENTENCES["drawer"]! },
  { id: 218, english: "duck", hebrew: "ברווז", sentence: SENTENCES["duck"]! },
  { id: 219, english: "earth", hebrew: "אדמה, כדור הארץ", sentence: SENTENCES["earth"]! },
  { id: 220, english: "eighteen", hebrew: "שמונה עשרה", sentence: SENTENCES["eighteen"]! },
  { id: 221, english: "eleven", hebrew: "אחד עשרה", sentence: SENTENCES["eleven"]! },
  { id: 222, english: "empty", hebrew: "ריק", sentence: SENTENCES["empty"]! },
  { id: 223, english: "end", hebrew: "סוף", sentence: SENTENCES["end"]! },
  { id: 224, english: "evening", hebrew: "ערב", sentence: SENTENCES["evening"]! },
  { id: 225, english: "every", hebrew: "כל", sentence: SENTENCES["every"]! },
  { id: 226, english: "expensive", hebrew: "יקר", sentence: SENTENCES["expensive"]! },
  { id: 227, english: "farmer", hebrew: "איכר", sentence: SENTENCES["farmer"]! },
  { id: 228, english: "fast", hebrew: "מהר", sentence: SENTENCES["fast"]! },
  { id: 229, english: "fat", hebrew: "שמן", sentence: SENTENCES["fat"]! },
  { id: 230, english: "field", hebrew: "שדה", sentence: SENTENCES["field"]! },
  { id: 231, english: "fifteen", hebrew: "חמש עשרה", sentence: SENTENCES["fifteen"]! },
  { id: 232, english: "fire", hebrew: "אש", sentence: SENTENCES["fire"]! },
  { id: 233, english: "flag", hebrew: "דגל", sentence: SENTENCES["flag"]! },
  { id: 234, english: "football", hebrew: "כדור רגל", sentence: SENTENCES["football"]! },
  { id: 235, english: "fourteen", hebrew: "ארבע עשרה", sentence: SENTENCES["fourteen"]! },
  { id: 236, english: "fork", hebrew: "מזלג", sentence: SENTENCES["fork"]! },
  { id: 237, english: "free", hebrew: "חינם, חופשי", sentence: SENTENCES["free"]! },
]

function shuffle<T>(array: T[]): T[] {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

const SUB_LESSON_SIZE = 5

function groupByLetter(): Record<string, Word[]> {
  const groups: Record<string, Word[]> = {}

  for (const word of words) {
    const letter = word.english[0]!.toUpperCase()
    if (!groups[letter]) groups[letter] = []
    groups[letter]!.push(word)
  }

  return groups
}

function splitIntoChunks(arr: Word[], size: number): Word[][] {
  const chunks: Word[][] = []
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size))
  }
  return chunks
}

export function getLessonGroups(): LessonGroup[] {
  const byLetter = groupByLetter()
  const smallLetters: string[] = []
  const groups: LessonGroup[] = []

  for (const [letter, letterWords] of Object.entries(byLetter)) {
    if (letterWords.length >= 5) {
      const chunks = splitIntoChunks(letterWords, SUB_LESSON_SIZE)
      const subLessons: SubLesson[] = chunks.map((chunk, i) => ({
        id: groups.length * 100 + i,
        words: chunk,
      }))
      groups.push({ letter, subLessons })
    } else {
      smallLetters.push(letter)
    }
  }

  if (smallLetters.length > 0) {
    const combined: Word[] = []
    const letterLabels: string[] = []
    for (const l of smallLetters) {
      const ws = byLetter[l]!
      combined.push(...ws)
      letterLabels.push(l)
    }
    const chunks = splitIntoChunks(combined, SUB_LESSON_SIZE)
    const subLessons: SubLesson[] = chunks.map((chunk, i) => ({
      id: groups.length * 100 + i,
      words: chunk,
    }))
    groups.push({
      letter: letterLabels.join(""),
      subLessons,
    })
  }

  return groups
}

export function getAllSubLessons(): SubLesson[] {
  return getLessonGroups().flatMap(g => g.subLessons)
}

export function getSubLessonById(id: number): SubLesson | undefined {
  return getAllSubLessons().find(s => s.id === id)
}

export function getTotalSubLessons(): number {
  return getAllSubLessons().length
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

    const blankSentence = word.sentence.english.replace(
      new RegExp(`\\b${word.english.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i"),
      "______"
    )

    challenges.push({
      id: challengeId++,
      wordId: word.id,
      type: "SENTENCE",
      question: `השלם את המשפט:\n"${blankSentence}"\n\nתרגום: ${word.sentence.hebrew}`,
      correctAnswer: word.english.toLowerCase(),
    })
  }

  return shuffle(challenges)
}
