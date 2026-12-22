// Each entry has a short picker label, a heading, an explanation and a practical tip.
export const chapters = [
  [
    {
      id: "add",
      en: [
        "New word",
        "Save a word as you find it",
        "Tap + on Home or in a folder and choose New word. A word and its translation are enough to save a card.",
        "Add a photo, a pronunciation guide or up to three examples with translations. Try saving the sentence where you first saw the word.",
      ],
      de: [
        "Neues Wort",
        "Ein Wort direkt festhalten",
        "Tippe auf der Startseite oder in einem Ordner auf + und wähle „New word“. Für die Karte reichen das Wort und seine Übersetzung.",
        "Ergänze ein Foto, die Lautschrift oder bis zu drei Beispiele mit Übersetzung. Wie wäre es mit dem Satz, in dem du das Wort entdeckt hast?",
      ],
    },
    {
      id: "translate",
      en: [
        "Translation",
        "Translate as you add",
        "Choose Automatic translation from the + menu. Pick the languages, enter a word or phrase and check the suggestion before saving.",
        "Download the language models once with an internet connection. You can then translate on your device offline.",
      ],
      de: [
        "Übersetzung",
        "Gleich beim Eintragen übersetzen",
        "Wähle im Menü + die Option „Automatic translation“. Wähle die Sprachen, gib ein Wort oder eine Wendung ein und prüfe den Vorschlag vor dem Speichern.",
        "Lade die Sprachmodelle einmal mit Internetverbindung herunter. Danach kannst du auf deinem Gerät offline übersetzen.",
      ],
    },
    {
      id: "excel",
      en: [
        "Excel import",
        "Turn a word list into cards",
        "Choose an .xlsx or .xls file, select the worksheets you need and match the columns for words and translations. Check the preview before importing.",
        "Keep your lessons separate by creating one folder per worksheet. Excel files can be up to 10 MB.",
      ],
      de: [
        "Excel-Import",
        "Aus Wortlisten werden Karten",
        "Wähle eine .xlsx- oder .xls-Datei und die gewünschten Tabellenblätter. Ordne die Spalten für Wort und Übersetzung zu und prüfe die Vorschau vor dem Import.",
        "Lege für jedes Tabellenblatt einen eigenen Ordner an, um Lektionen zu trennen. Excel-Dateien dürfen bis zu 10 MB groß sein.",
      ],
    },
    {
      id: "photos",
      en: [
        "Add photos",
        "Give each word a picture",
        "Take a photo or pick one from your gallery. To illustrate a whole folder, select several images together and check which word each one belongs to.",
        "Name files after the words. Recallody suggests matches when the file name fits exactly one word.",
      ],
      de: [
        "Fotos",
        "Bilder zu Wörtern hinzufügen",
        "Nimm ein Foto auf oder wähle eins aus deiner Galerie. Für einen ganzen Ordner kannst du mehrere Bilder auf einmal auswählen und die Zuordnung prüfen.",
        "Benenne die Dateien nach den Wörtern. Passt der Dateiname genau zu einem einzigen Wort, schlägt Recallody die Zuordnung vor.",
      ],
    },
    {
      id: "folders",
      src: "/tour/folders.webp",
      en: [
        "Folders",
        "Practice one topic at a time",
        "Group cards into folders, such as travel phrases or a chapter from your course. Tap the cards icon beside a folder to choose how to study it.",
        "Saved words directly on Home? Open Words and tap Study words.",
      ],
      de: [
        "Ordner",
        "Ein Thema nach dem anderen",
        "Sortiere deine Karten nach Themen oder Kurskapiteln. Tippe auf das Kartensymbol neben einem Ordner und wähle eine Lernmethode.",
        "Du hast Wörter direkt auf der Startseite gespeichert? Öffne „Words“ und tippe auf „Study words“.",
      ],
    },
  ],
  [
    {
      id: "practice",
      en: [
        "Practice words",
        "Learn a word in context",
        "Read the front of the card, listen to the word and try to remember the meaning. Flip the card to check your answer against the translation and examples.",
        "Tap the speaker beside a sentence to hear how the word sounds in context.",
      ],
      de: [
        "Wörter üben",
        "Wörter im Satz lernen",
        "Lies die Vorderseite und höre dir das Wort an. Überlege, was es bedeutet. Dreh die Karte um und vergleiche deine Antwort mit der Übersetzung und den Beispielen.",
        "Tippe auf den Lautsprecher neben einem Satz, um das Wort im Zusammenhang zu hören.",
      ],
    },
    {
      id: "top",
      en: [
        "Top-Bottom",
        "Make room for full sentences",
        "The original text and examples sit above their translations. Read a longer phrase without flipping back and forth.",
        "Hide the translation, say the whole sentence in the other language, then reveal it to compare.",
      ],
      de: [
        "Oben und unten",
        "Platz für ganze Sätze",
        "Oben stehen Original und Beispiele, unten die Übersetzungen. So kannst du längere Sätze vergleichen, ohne die Karte ständig umzudrehen.",
        "Blende die Übersetzung aus, übersetze den ganzen Satz laut und blende sie zum Vergleich wieder ein.",
      ],
    },
    {
      id: "choice",
      en: [
        "Multiple choice",
        "Pick the right meaning",
        "Read the word and select its translation from up to four choices. The colors show which answer was correct.",
        "Start here with unfamiliar words. Once the choices feel easy, try Type words without a list of answers.",
      ],
      de: [
        "Multiple Choice",
        "Die richtige Bedeutung finden",
        "Lies das Wort und wähle aus bis zu vier Übersetzungen. Die Farben zeigen dir die richtige Antwort.",
        "Beginne hier mit neuen Wörtern. Wenn dir die Auswahl leichtfällt, versuche es mit „Type words“ ohne Antwortvorgaben.",
      ],
    },
    {
      id: "pairs",
      en: [
        "Pair words",
        "Match words in pairs",
        "Pick a word on the left and its translation on the right. Correct pairs disappear, leaving fewer options as you go.",
        "Each set has up to five pairs. Use a short round to revisit familiar vocabulary.",
      ],
      de: [
        "Paare bilden",
        "Was gehört zusammen?",
        "Tippe links auf ein Wort und rechts auf die passende Übersetzung. Richtige Paare verschwinden, bis die Runde geschafft ist.",
        "Pro Runde gibt es bis zu fünf Paare. So kannst du zwischendurch vertraute Wörter auffrischen.",
      ],
    },
    {
      id: "recall",
      en: [
        "Recall words",
        "Say the word back",
        "Listen to the word and repeat it aloud or type the same word. On supported devices, Recallody compares the recognized text with the original.",
        "Choose the language of the word. This checks what the device heard and doesn’t grade your accent.",
      ],
      de: [
        "Nachsprechen",
        "Hören und nachsprechen",
        "Hör dir das Wort an und sprich oder tippe es nach. Auf unterstützten Geräten vergleicht Recallody den erkannten Text mit dem Original.",
        "Wähle die Sprache des Wortes. Der Vergleich zeigt, was das Gerät verstanden hat. Dein Akzent wird nicht bewertet.",
      ],
    },
    {
      id: "type",
      en: [
        "Type words",
        "Write it from memory",
        "Read the translation and type the original word. For example, when you see “fox”, write “der Fuchs”.",
        "Try to include the article. If you get stuck, tap Hear word for a spoken clue.",
      ],
      de: [
        "Wörter tippen",
        "Aus dem Gedächtnis schreiben",
        "Lies die Übersetzung und tippe das ursprüngliche Wort ein. Steht dort „fox“, schreibst du zum Beispiel „der Fuchs“.",
        "Denk auch an den Artikel. Wenn du nicht weiterkommst, kannst du dir das Wort mit „Hear word“ anhören.",
      ],
    },
    {
      id: "listen",
      en: [
        "Listen & type",
        "Turn sound into spelling",
        "Listen to a word or phrase and type what you hear. Replay the audio as often as you need before checking your answer.",
        "Use Help to see the answer if a sound is hard to place. Then listen again while reading the word.",
      ],
      de: [
        "Hören und tippen",
        "Vom Hören zum Schreiben",
        "Höre dir ein Wort oder eine Wendung an und tippe ein, was du hörst. Vor dem Prüfen kannst du die Aufnahme beliebig oft abspielen.",
        "Wenn du einen Laut nicht zuordnen kannst, zeigt „Help“ die Lösung. Höre noch einmal zu und lies dabei mit.",
      ],
    },
    {
      id: "images",
      en: [
        "Practice images",
        "Connect a word to a picture",
        "Review a word with its translation and a picture in place of example sentences. Only cards with a picture appear in this mode.",
        "Build a folder with photos of everyday objects. When you know the names, switch to Visual quiz.",
      ],
      de: [
        "Mit Bildern üben",
        "Wörter mit Bildern verbinden",
        "Lerne ein Wort mit seiner Übersetzung und einem Bild anstelle der Beispielsätze. Hier erscheinen nur Karten mit Bild.",
        "Lege einen Ordner mit Fotos von Alltagsgegenständen an. Wenn du die Namen kennst, probiere das Bilderquiz.",
      ],
    },
    {
      id: "visual",
      en: [
        "Visual quiz",
        "Name what you see",
        "Start with just a picture. Type the word from memory and check your spelling. Only cards with pictures enter this quiz.",
        "Try naming the object out loud before you type. If you draw a blank, reveal the answer.",
      ],
      de: [
        "Bilderquiz",
        "Was siehst du?",
        "Du siehst zunächst nur ein Bild. Tippe das passende Wort aus dem Gedächtnis ein und prüfe die Schreibweise. Nur Karten mit Bildern kommen ins Quiz.",
        "Benenne den Gegenstand laut, bevor du tippst. Fällt dir das Wort nicht ein, lass dir die Lösung anzeigen.",
      ],
    },
  ],
  [
    {
      id: "leitner",
      en: [
        "Leitner",
        "Five boxes for your reviews",
        "Tap the graduation cap in Practice words or Top-Bottom to add a card. Open Leitner from the side menu to review the cards that are due.",
        "Remembered a word? Its next review moves further away. Words you miss come back sooner. Try hiding the picture until you reveal the answer.",
      ],
      de: [
        "Leitner",
        "Fünf Fächer zum Wiederholen",
        "Tippe beim Üben in „Practice words“ oder „Top-Bottom“ auf den Doktorhut, um eine Karte hinzuzufügen. Öffne „Leitner“ im Seitenmenü, um fällige Karten zu wiederholen.",
        "Gewusst? Dann wird der Abstand bis zur nächsten Wiederholung länger. Vergessene Wörter kommen früher zurück. Du kannst das Bild auch erst mit der Lösung anzeigen.",
      ],
    },
  ],
];
export const tourText = {
  en: {
    title: "Inside Recallody",
    groups: ["Add words", "9 study modes", "Leitner"],
    links: [
      "See how to add words",
      "Explore all 9 modes",
      "See the five boxes",
    ],
    screen: "Android screenshot",
    example: "Illustrative preview",
    zoom: "Enlarge screen",
    close: "Close preview",
    prev: "Previous screen",
    next: "Next screen",
    box: "Box",
    day: "day",
    days: "days",
    intervals: "Review intervals shown in the app",
    tip: "Study tip",
    play: "Play tour",
    pause: "Pause",
    replay: "Replay animation",
  },
  de: {
    title: "So funktioniert Recallody",
    groups: ["Wörter", "9 Lernmethoden", "Leitner"],
    links: [
      "Wörter hinzufügen",
      "Alle 9 Methoden entdecken",
      "Die fünf Fächer ansehen",
    ],
    screen: "Android-Screenshot",
    example: "Beispielansicht",
    zoom: "Ansicht vergrößern",
    close: "Vorschau schließen",
    prev: "Vorherige Ansicht",
    next: "Nächste Ansicht",
    box: "Fach",
    day: "Tag",
    days: "Tage",
    intervals: "Wiederholungsabstände in der App",
    tip: "Lerntipp",
    play: "Tour starten",
    pause: "Pause",
    replay: "Animation wiederholen",
  },
};
