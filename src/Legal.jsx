import { site, draft } from "./config";
const privacy = [
  [
    "Website and sample quiz",
    "The quiz runs in your browser. The page keeps answers in memory only for the current session. Closing the quiz clears them. The site uses locally hosted fonts and images and includes no advertising or analytics scripts. When you visit the hosted site, Netlify processes connection information such as your IP address and the requested URL to deliver and protect the site.",
  ],
  [
    "Your Android library",
    "Recallody stores your cards, folders, translations, images, settings, usage statistics, review history, and Leitner progress on your device. You can study without creating an account. The app does not upload your library to a Recallody server.",
  ],
  [
    "Speech and microphone",
    "When you request playback, the browser or device sends the text to its speech service. Some voices use an online provider. The website does not request microphone access. In the Android app, Recall Words can ask for microphone permission when you choose to speak. On-device recognition is preferred where available. If you enable the general system service, your speech may go to that provider. Recallody uses recognized text temporarily to check your answer and does not create its own recording. You can type instead.",
  ],
  [
    "Translation",
    "Google ML Kit can download language models when you request translations. The text is translated on your device. The SDK collects device and app information, installation identifiers, model events and performance data for diagnostics and usage analytics.",
  ],
  [
    "Photos, shared files, and backups",
    "Recallody reads files you choose and uses the camera with permission. The app resizes and stores card images locally. Media exports and full backups may include pictures. Full JSON backups do not have separate encryption. Keep them private. When you send a file to another service, that service handles its copy.",
  ],
  [
    "Removing data",
    "You can delete cards and folders, reset statistics, or clear app storage. Save an external backup before reinstalling. The app retains the three latest new automatic backups. Manage manual and older backups in Backup. Delete copies saved outside the app separately.",
  ],
  [
    "Support and privacy requests",
    "If you contact support, we use your email address and message to respond. Keep sensitive content out of your report. You may request access to, correction of, or deletion of information you sent us.",
  ],
];
const datenschutz = [
  [
    "Website und Beispielquiz",
    "Das Quiz läuft im Browser. Deine Antworten bleiben nur während der Runde im Arbeitsspeicher. Wenn du das Quiz schließt, werden sie verworfen. Bilder und Schriften liegen auf derselben Website. Wir setzen hier keine Werbe- oder Analyseskripte ein. Bei Aufrufen der gehosteten Website verarbeitet Netlify Verbindungsdaten wie IP-Adresse und angeforderte URL zur Auslieferung und zum Schutz der Website.",
  ],
  [
    "Deine Android-Bibliothek",
    "Recallody speichert Karten, Ordner, Übersetzungen, Bilder, Einstellungen, Nutzungsstatistiken, Lernverlauf und Leitner-Fortschritt auf deinem Gerät. Du kannst ohne Konto lernen. Die App lädt deine Bibliothek nicht auf einen Recallody-Server hoch.",
  ],
  [
    "Sprachausgabe und Mikrofon",
    "Beim Vorlesen übergibt der Browser oder das Gerät den Text an den Sprachdienst. Manche Stimmen arbeiten online. Die Website fragt keinen Mikrofonzugriff ab. In der Android-App fragt „Recall Words“ beim Sprechen nach einer Mikrofonfreigabe. Die Erkennung erfolgt bevorzugt lokal. Wenn du den allgemeinen Systemdienst aktivierst, kann der Anbieter deine Stimme erhalten. Recallody vergleicht den erkannten Text vorübergehend mit der Lösung und erstellt keine eigene Aufnahme. Du kannst auch tippen.",
  ],
  [
    "Übersetzung",
    "Google ML Kit kann Sprachmodelle herunterladen. Die Übersetzung erfolgt auf deinem Gerät. Das SDK erfasst für Diagnosen und Nutzungsanalysen Geräte- und App-Informationen, Installationskennungen, Modellereignisse und Leistungsdaten.",
  ],
  [
    "Fotos, geteilte Dateien und Sicherungen",
    "Recallody liest ausgewählte Dateien und verwendet die Kamera mit deiner Erlaubnis. Kartenbilder werden verkleinert und lokal gespeichert. Medienexporte und vollständige Sicherungen können Bilder enthalten. JSON-Sicherungen sind nicht gesondert verschlüsselt. Bewahre sie sicher auf. Wenn du Dateien teilst, verarbeitet der gewählte Dienst seine Kopie.",
  ],
  [
    "Daten löschen",
    "Du kannst Karten und Ordner löschen, Statistiken zurücksetzen oder den App-Speicher leeren. Sichere deine Daten vor einer Neuinstallation extern. Die drei neuesten automatischen Sicherungen werden aufbewahrt. Verwalte manuelle und ältere Sicherungen unter „Backup“. Externe Kopien löschst du am jeweiligen Speicherort.",
  ],
  [
    "Support und Datenschutzanfragen",
    "Wenn du den Support kontaktierst, verwenden wir deine E-Mail-Adresse und Nachricht für die Antwort. Bitte sende keine sensiblen Inhalte. Du kannst Auskunft, Berichtigung oder Löschung der übermittelten Daten anfragen.",
  ],
];
const terms = [
  [
    "Using Recallody",
    "Recallody helps you create and practice flashcards. The website offers a small interactive sample. The Android app lets you study your own material.",
  ],
  [
    "Your material",
    "You keep your rights to your own content. Only import, copy or distribute material you have permission to use. Check shared decks for personal information before sending them.",
  ],
  [
    "Paid features",
    "The free study tools include practice modes and backups. Premium adds collection sharing and Excel export. Check the price, features, and purchase conditions shown at checkout before buying. The website demo does not take payments.",
  ],
  [
    "Learning and backups",
    "Speech recognition and automatic translation can make mistakes. Check suggested text before relying on it. Keep an external backup before changing phones or clearing local data.",
  ],
  [
    "Help and consumer rights",
    "Use the support page for questions about the app. These terms do not limit mandatory consumer rights.",
  ],
];
const regeln = [
  [
    "Recallody nutzen",
    "Mit Recallody erstellst und übst du Karteikarten. Die Website enthält eine interaktive Vorschau. In der Android-App lernst du mit deinem eigenen Material.",
  ],
  [
    "Deine Inhalte",
    "Du behältst die Rechte an deinen eigenen Inhalten. Importiere, kopiere und teile nur Material, das du dafür verwenden darfst. Prüfe Sammlungen vor dem Teilen auf persönliche Daten.",
  ],
  [
    "Kostenpflichtige Funktionen",
    "Lernmethoden und Sicherungen sind kostenlos. Premium ergänzt das Teilen von Sammlungen und den Excel-Export. Prüfe vor dem Kauf Preis, Umfang und Kaufbedingungen im Bestellfenster. Die Demo auf der Website nimmt keine Zahlungen an.",
  ],
  [
    "Lernen und Datensicherung",
    "Spracherkennung und automatische Übersetzungen können Fehler enthalten. Prüfe Vorschläge vor der Verwendung. Sichere deine Daten extern, bevor du das Gerät wechselst oder lokale Daten löschst.",
  ],
  [
    "Hilfe und Verbraucherrechte",
    "Bei Fragen zur App hilft der Supportbereich. Zwingende Verbraucherrechte bleiben unberührt.",
  ],
];
export function Legal({ ctx: { t, page, german: g, home } }) {
  const imprint = page === "impressum",
    policy = page === "privacy";
  const rows = imprint
    ? []
    : policy
      ? g
        ? datenschutz
        : privacy
      : g
        ? regeln
        : terms;
  return (
    <div className="legal">
      {draft ? <div role="note">{t.draft}</div> : <p>{site.lastUpdated}</p>}
      {imprint && (
        <>
          <h2>Recallody</h2>
          <p>
            {g
              ? "Lernsoftware und digitale Karteikarten für Android."
              : "Study tools and digital flashcards for Android."}
          </p>
        </>
      )}
      {rows.map(([title, text]) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{text}</p>
        </section>
      ))}
      {policy && (
        <p className="flex flex-wrap gap-4 mt-6">
          <a href="https://developers.google.com/ml-kit/android-data-disclosure">
            Google ML Kit
          </a>
          <a href="https://policies.google.com/privacy">Google</a>
          <a href="https://www.netlify.com/privacy/">Netlify</a>
        </p>
      )}
      <h2>{g ? "Anbieter und Kontakt" : "Provider and contact"}</h2>
      {!site.provider || !site.addressLines.length ? (
        <p>
          {g
            ? "Die Angaben zum Anbieter und zur Geschäftsanschrift werden vor Veröffentlichung ergänzt."
            : "The provider’s legal name and business address will be added before publication."}
        </p>
      ) : (
        <address className="not-italic">
          {site.provider}
          {site.addressLines.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </address>
      )}
      {site.supportEmail && (
        <p>
          <a href={"mailto:" + site.supportEmail}>{site.supportEmail}</a>
        </p>
      )}
      <p className="mt-4">
        <a href={home + "support/"}>{t.help}</a>
      </p>
      {draft && !imprint && (
        <p>
          {g
            ? "Noch in Prüfung sind die Angaben zu Käufen und zum Anbieter sowie die endgültige Fassung für die Veröffentlichung."
            : "Purchase details, provider information, and the final release text are still under review."}
        </p>
      )}
    </div>
  );
}
