import { CharacterId } from "./player";
import { ProfileId } from "./storage";

export type AppLanguage = "he" | "en";

export interface LocalizedStrings {
  pageTitle: string;
  initialBanner: string;
  charBarLabel: string;
  stageBarLabel: string;
  profileBarLabel: string;
  helpBtn: string;
  langBtn: string;
  fsEnter: string;
  fsExit: string;
  voiceOn: string;
  voiceOff: string;
  muteOn: string;
  muteOff: string;
  voiceActiveSpeak: string;
  langSwitchedSpeak: string;
  charNames: Record<CharacterId, string>;
  charSelected: (name: string) => string;
  charSelectedSpeak: (name: string) => string;
  stageNames: string[];
  stageShort: string[];
  stageSwitchSpeak: (title: string) => string;
  profileNames: Record<ProfileId, string>;
  profileGreeting: (emoji: string, name: string) => string;
  profileGreetingSpeak: (name: string) => string;
  restartSpeak: string;
  springBounce: string;
  springSpeak: string;
  bumperBounce: string;
  bumperSpeak: string;
  monsterPopped: string;
  monsterSideBump: string;
  monsterNearAlert: string;
  windAlert: string;
  idleAdviceSpeak: string;
  welcomeSpeak: string;
  gateOpened: string;
  gateLocked: string;
  starCollected: (count: number) => string;
  starCollectedSpeak: (count: number, total: number) => string;
  goalReachedBanner: (stars: string) => string;
  goalReachedSpeak: string;
  safeRespawn: string;
  helperRespawn: string;
  neighborGreetings: {
    bunny: string;
    frog: string;
    owl: string;
    bear: string;
  };
  helpTitle: string;
  helpClose: string;
  helpMoveTitle: string;
  helpMoveLeft: string;
  helpMoveRight: string;
  helpJump: string;
  helpJumpKey: string;
  helpRestart: string;
  helpCharsTitle: string;
  helpStagesRow: string;
  helpProfileRow: string;
  helpControlsTitle: string;
  helpFsRow: string;
  helpHelpRow: string;
  helpMuteRow: string;
  helpVoiceRow: string;
  helpLangRow: string;
  helpTip: string;
}

export const STRINGS: Record<AppLanguage, LocalizedStrings> = {
  he: {
    pageTitle: "קופצני העננים - Cloud Hopper",
    initialBanner: "קופצים אל הכוכבים!",
    charBarLabel: "בחירת דמויות:",
    stageBarLabel: "בחירת שלבים:",
    profileBarLabel: "פרופיל",
    helpBtn: "❓ עזרה",
    langBtn: "🌐 English",
    fsEnter: "⛶ מסך מלא",
    fsExit: "🗗 יציאה ממסך מלא",
    voiceOn: "🔊 קול פעיל",
    voiceOff: "🗣️ דיבור כבוי",
    muteOn: "🔊 הפעל צליל",
    muteOff: "🔇 השתקה",
    voiceActiveSpeak: "קול בעברית פעיל",
    langSwitchedSpeak: "עברנו לעברית",
    charNames: {
      "coral-hop": "קופצני",
      "sunny-cloud": "ענן שמש",
      "mint-sprout": "נבט מנטה",
      "star-berry": "תות כוכב",
    },
    charSelected: (name) => `נבחרה דמות: ${name}`,
    charSelectedSpeak: (name) => `נבחרה הדמות ${name}`,
    stageNames: [
      "שלב 1: עננים קופצניים",
      "שלב 2: פסגת הכוכבים",
      "שלב 3: ממלכת הקשת",
      "שלב 4: עמק הרוחות",
      "שלב 5: גשר השקיעה",
      "שלב 6: ארמון העננים",
    ],
    stageShort: ["שלב 1", "שלב 2", "שלב 3", "שלב 4", "שלב 5", "שלב 6"],
    stageSwitchSpeak: (title) => `עוברים אל ${title}`,
    profileNames: {
      lion: "אריה",
      butterfly: "פרפר",
      dolphin: "דולפין",
      star: "כוכב",
    },
    profileGreeting: (emoji, name) => `שלום ${emoji} ${name}!`,
    profileGreetingSpeak: (name) => `שלום ${name}`,
    restartSpeak: "מתחילים מההתחלה! קופצים אל הכוכבים",
    springBounce: "קפיצה גבוהה על מקפצה!",
    springSpeak: "וואו! קפיצה גבוהה על המקפצה!",
    bumperBounce: "בוינג! קופצים מעל הכדור!",
    bumperSpeak: "בוינג! קפצו גבוה מעל המכשול!",
    monsterPopped: "בום! המפלצת התפוצצה!",
    monsterSideBump: "אופס! קפצו על המפלצת מלמעלה!",
    monsterNearAlert: "זהירות! מפלצת פרוותית קדימה — קפצו לה על הראש!",
    windAlert: "משב רוח! החזיקו חזק וקפצו קדימה!",
    idleAdviceSpeak: "טיפ! לחצו על רווח כדי לקפוץ לכוכב הבא, או על H לעזרה!",
    welcomeSpeak: "ברוכים הבאים לקופצני העננים! זוזו עם החצים וקפצו עם הרווח אל הכוכבים!",
    gateOpened: "יש! שער הקשת נפתח!",
    gateLocked: "קפצו על הכפתור הצהוב לפתיחת השער!",
    starCollected: (count) => `כל הכבוד! כוכב ${count}`,
    starCollectedSpeak: (count, total) => `כל הכבוד! אספת ${count} מתוך ${total} כוכבים`,
    goalReachedBanner: (stars) => `יש! ${stars} הגענו ליעד!`,
    goalReachedSpeak: "יש! הגענו ליעד! כל הכבוד!",
    safeRespawn: "הופ! חוזרים לענן הבטוח",
    helperRespawn: "בוא ננסה יחד! חוזרים לענן הבטוח",
    neighborGreetings: {
      bunny: "שלום חבר!",
      frog: "קפיצה נהדרת!",
      owl: "איזה יופי!",
      bear: "כמעט הגעת!",
    },
    helpTitle: "🌟 מדריך מקשים וכפתורים — קופצני העננים",
    helpClose: "סגור",
    helpMoveTitle: "🏃 תנועה וקפיצה (מקלדת בלבד!)",
    helpMoveLeft: "זזים שמאלה",
    helpMoveRight: "זזים ימינה",
    helpJump: "קופצים גבוה",
    helpJumpKey: "רווח / ⬆ / W",
    helpRestart: "התחלה מחדש",
    helpCharsTitle: "🧸 בחירת דמות ושלב",
    helpStagesRow: "שלבים 1–6",
    helpProfileRow: "החלפת פרופיל שחקן",
    helpControlsTitle: "🎛️ מסך, קול, שפה ועזרה",
    helpFsRow: "מסך מלא",
    helpHelpRow: "פתיחה/סגירה של עזרה",
    helpMuteRow: "השתקת כל הצלילים",
    helpVoiceRow: "הפעלה/כיבוי דיבור",
    helpLangRow: "החלפת שפה (עברית / אנגלית)",
    helpTip: "💡 אין צורך בעכבר! אפשר לשחק ולשלוט בהכל רק עם המקלדת (כפתורי המגע הם בונוס למסך מגע).",
  },
  en: {
    pageTitle: "Cloud Hopper - קופצני העננים",
    initialBanner: "Hop to the Stars!",
    charBarLabel: "Characters:",
    stageBarLabel: "Stages:",
    profileBarLabel: "Profile",
    helpBtn: "❓ Help",
    langBtn: "🌐 עברית",
    fsEnter: "⛶ Fullscreen",
    fsExit: "🗗 Exit Fullscreen",
    voiceOn: "🔊 Voice On",
    voiceOff: "🗣️ Voice Off",
    muteOn: "🔊 Unmute",
    muteOff: "🔇 Mute",
    voiceActiveSpeak: "English voice active",
    langSwitchedSpeak: "Switched to English",
    charNames: {
      "coral-hop": "Coral Bunny",
      "sunny-cloud": "Sunny Cloud",
      "mint-sprout": "Mint Dino",
      "star-berry": "Star Bear",
    },
    charSelected: (name) => `Character: ${name}`,
    charSelectedSpeak: (name) => `Selected ${name}`,
    stageNames: [
      "Stage 1: Bouncy Clouds",
      "Stage 2: Star Summit",
      "Stage 3: Rainbow Kingdom",
      "Stage 4: Wind Valley",
      "Stage 5: Sunset Bridges",
      "Stage 6: Cloud Palace",
    ],
    stageShort: ["Stage 1", "Stage 2", "Stage 3", "Stage 4", "Stage 5", "Stage 6"],
    stageSwitchSpeak: (title) => `Moving to ${title}`,
    profileNames: {
      lion: "Lion",
      butterfly: "Butterfly",
      dolphin: "Dolphin",
      star: "Star",
    },
    profileGreeting: (emoji, name) => `Hello ${emoji} ${name}!`,
    profileGreetingSpeak: (name) => `Hello ${name}`,
    restartSpeak: "Starting fresh! Hop to the stars",
    springBounce: "Super spring bounce!",
    springSpeak: "Whoa! Super high spring bounce!",
    bumperBounce: "Boing! Jump over the ball!",
    bumperSpeak: "Boing! Jump high over the obstacle!",
    monsterPopped: "Boom! Monster exploded!",
    monsterSideBump: "Oops! Jump on top of the monster!",
    monsterNearAlert: "Watch out! Fluffy monster ahead — jump on its head!",
    windAlert: "Wind gust! Hold steady and jump forward!",
    idleAdviceSpeak: "Tip! Press Space to jump to the next star, or H for help!",
    welcomeSpeak: "Welcome to Cloud Hopper! Move with the arrows and press Space to jump to the stars!",
    gateOpened: "Yay! Rainbow gate opened!",
    gateLocked: "Hop on the gold switch to open the gate!",
    starCollected: (count) => `Great job! Star ${count}`,
    starCollectedSpeak: (count, total) => `Great job! You collected ${count} of ${total} stars`,
    goalReachedBanner: (stars) => `Yay! ${stars} Goal reached!`,
    goalReachedSpeak: "Yay! You reached the goal! Great job!",
    safeRespawn: "Whoops! Back to the safe cloud",
    helperRespawn: "Let's try together! Back to the safe cloud",
    neighborGreetings: {
      bunny: "Hello friend!",
      frog: "Great jump!",
      owl: "Awesome!",
      bear: "Almost there!",
    },
    helpTitle: "🌟 Keyboard & Controls Guide — Cloud Hopper",
    helpClose: "Close",
    helpMoveTitle: "🏃 Move & Jump (Keyboard Only!)",
    helpMoveLeft: "Move Left",
    helpMoveRight: "Move Right",
    helpJump: "Jump High",
    helpJumpKey: "Space / ⬆ / W",
    helpRestart: "Restart Stage",
    helpCharsTitle: "🧸 Characters, Stages & Profiles",
    helpStagesRow: "Stages 1–6",
    helpProfileRow: "Switch Player Profile",
    helpControlsTitle: "🎛️ Screen, Sound, Language & Help",
    helpFsRow: "Fullscreen",
    helpHelpRow: "Toggle Help",
    helpMuteRow: "Mute All Sounds",
    helpVoiceRow: "Toggle Voice",
    helpLangRow: "Switch Language (HE / EN)",
    helpTip: "💡 No mouse needed! Everything can be played and controlled with the keyboard alone (touch buttons are optional).",
  },
};
