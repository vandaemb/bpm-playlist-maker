// Site-brede gegevens en teksten voor de gegenereerde pagina's (alles per taal: nl, en, fr, de).
export const SITE = { origin: "https://bpm-playlist-maker.pages.dev", name: "BPM Playlist", date: "2026-11-30" };
export const LANGS = ["nl", "en", "fr", "de"];
export const PREFIX = { nl: "", en: "/en", fr: "/fr", de: "/de" };
export const LOCALE = { nl: "nl_BE", en: "en_GB", fr: "fr_BE", de: "de_DE" };
export const GUIDE_SECTION = { nl: "gids", en: "guides", fr: "guides", de: "ratgeber" };
export const TRACKS = 150359;

// Metadata van de tool-pagina (startpagina per taal)
export const TOOL = {
  nl: {
    title: "BPM Playlist: zoek nummers op tempo voor joggen en wandelen",
    desc: "Kies je tempo in BPM, een genre en een periode en vind nummers op jouw ritme uit ruim 150.000 titels. Gratis, zonder account. Kopieer de links naar Spotify.",
    ogAlt: "BPM Playlist: loop op het ritme",
  },
  en: {
    title: "BPM Playlist: find songs by tempo for running and walking",
    desc: "Pick your tempo in BPM, a genre and a period and find songs at your pace from over 150,000 tracks. Free, no account. Copy the links straight into Spotify.",
    ogAlt: "BPM Playlist: run to the rhythm",
  },
  fr: {
    title: "BPM Playlist : trouve des titres selon le tempo pour courir",
    desc: "Choisis ton tempo en BPM, un genre et une période et trouve des titres à ton rythme parmi plus de 150 000. Gratuit, sans compte. Copie les liens dans Spotify.",
    ogAlt: "BPM Playlist : cours en rythme",
  },
  de: {
    title: "BPM Playlist: Songs nach Tempo für Joggen und Walking finden",
    desc: "Wähle dein Tempo in BPM, ein Genre und einen Zeitraum und finde Songs in deinem Takt aus über 150.000 Titeln. Kostenlos, ohne Konto. Links direkt in Spotify.",
    ogAlt: "BPM Playlist: lauf im Takt",
  },
};

// Teksten rond de gidsen en tempopagina's
export const UI = {
  nl: {
    guides: "Gidsen", playlists: "Playlists per tempo", exploreTitle: "Meer over tempo, cadans en muziek", exploreSub: "Korte gidsen en nummerlijsten per tempo.",
    home: "BPM Playlist", sources: "Bronnen", related: "Verder lezen", openTool: "Open de tool", updated: "Bijgewerkt", breadcrumb: "Kruimelpad",
    ctaTitle: "Zoek nummers op jouw tempo", ctaText: "Kies je tempo met de schuif, voeg nummers toe en kopieer ze naar Spotify. Gratis en zonder account.", ctaBtn: "Naar de tool",
    bpmTitle: (n) => `${n} BPM playlist: nummers op jouw tempo`, bpmDesc: (n, a) => `Populaire nummers met ${n} BPM, geschikt voor ${a}. Bekijk de lijst en maak in de tool je eigen playlist rond ${n} slagen per minuut.`,
    bpmH1: (n) => `${n} BPM playlist`, bpmFor: "Past bij", bpmList: (n) => `Populaire nummers rond ${n} BPM`, bpmListNote: "Gesorteerd op populariteit in de dataset. Tempo's zijn schattingen en kunnen een paar slagen afwijken.",
    colTitle: "Titel", colArtist: "Artiest", colYear: "Jaar", colBpm: "BPM", bpmMake: (n) => `Maak een playlist rond ${n} BPM`, otherTempos: "Andere tempo's", allTempos: "Alle tempopagina's",
    disclaimer: "Dit is algemene informatie en geen medisch advies. Heb je gezondheidsklachten of twijfel je over je inspanning, overleg dan met je huisarts.",
    footnavLabel: "Meer lezen",
  },
  en: {
    guides: "Guides", playlists: "Playlists by tempo", exploreTitle: "More on tempo, cadence and music", exploreSub: "Short guides and track lists by tempo.",
    home: "BPM Playlist", sources: "Sources", related: "Keep reading", openTool: "Open the tool", updated: "Updated", breadcrumb: "Breadcrumb",
    ctaTitle: "Find songs at your tempo", ctaText: "Set your tempo with the slider, add tracks and copy them to Spotify. Free, no account.", ctaBtn: "Open the tool",
    bpmTitle: (n) => `${n} BPM playlist: songs at your pace`, bpmDesc: (n, a) => `Popular songs at ${n} BPM, suited to ${a}. Browse the list and build your own playlist around ${n} beats per minute in the tool.`,
    bpmH1: (n) => `${n} BPM playlist`, bpmFor: "Suits", bpmList: (n) => `Popular songs around ${n} BPM`, bpmListNote: "Sorted by popularity in the dataset. Tempos are estimates and can be a few beats off.",
    colTitle: "Title", colArtist: "Artist", colYear: "Year", colBpm: "BPM", bpmMake: (n) => `Build a playlist around ${n} BPM`, otherTempos: "Other tempos", allTempos: "All tempo pages",
    disclaimer: "This is general information, not medical advice. If you have health problems or doubts about your effort level, talk to your doctor.",
    footnavLabel: "Read more",
  },
  fr: {
    guides: "Guides", playlists: "Playlists par tempo", exploreTitle: "En savoir plus sur le tempo, la cadence et la musique", exploreSub: "Courts guides et listes de titres par tempo.",
    home: "BPM Playlist", sources: "Sources", related: "À lire aussi", openTool: "Ouvrir l'outil", updated: "Mis à jour", breadcrumb: "Fil d'Ariane",
    ctaTitle: "Trouve des titres à ton tempo", ctaText: "Règle ton tempo avec le curseur, ajoute des titres et copie-les dans Spotify. Gratuit, sans compte.", ctaBtn: "Ouvrir l'outil",
    bpmTitle: (n) => `Playlist ${n} BPM : titres à ton rythme`, bpmDesc: (n, a) => `Titres populaires à ${n} BPM, adaptés à ${a}. Parcours la liste et crée ta playlist autour de ${n} BPM dans l'outil.`,
    bpmH1: (n) => `Playlist ${n} BPM`, bpmFor: "Convient à", bpmList: (n) => `Titres populaires autour de ${n} BPM`, bpmListNote: "Classés par popularité dans la base de données. Les tempos sont des estimations et peuvent différer de quelques battements.",
    colTitle: "Titre", colArtist: "Artiste", colYear: "Année", colBpm: "BPM", bpmMake: (n) => `Crée une playlist autour de ${n} BPM`, otherTempos: "Autres tempos", allTempos: "Toutes les pages tempo",
    disclaimer: "Ces informations sont générales et ne remplacent pas un avis médical. En cas de problème de santé ou de doute sur ton effort, parle à ton médecin.",
    footnavLabel: "À lire",
  },
  de: {
    guides: "Ratgeber", playlists: "Playlists nach Tempo", exploreTitle: "Mehr zu Tempo, Kadenz und Musik", exploreSub: "Kurze Ratgeber und Titellisten nach Tempo.",
    home: "BPM Playlist", sources: "Quellen", related: "Weiterlesen", openTool: "Tool öffnen", updated: "Aktualisiert", breadcrumb: "Brotkrumen-Navigation",
    ctaTitle: "Finde Songs in deinem Tempo", ctaText: "Stelle dein Tempo mit dem Regler ein, füge Titel hinzu und kopiere sie nach Spotify. Kostenlos, ohne Konto.", ctaBtn: "Zum Tool",
    bpmTitle: (n) => `${n}-BPM-Playlist: Songs in deinem Takt`, bpmDesc: (n, a) => `Beliebte Songs mit ${n} BPM, passend für ${a}. Durchstöbere die Liste und baue im Tool deine eigene Playlist um ${n} Schläge pro Minute.`,
    bpmH1: (n) => `${n}-BPM-Playlist`, bpmFor: "Passt zu", bpmList: (n) => `Beliebte Songs um ${n} BPM`, bpmListNote: "Nach Beliebtheit im Datensatz sortiert. Tempi sind Schätzungen und können um einige Schläge abweichen.",
    colTitle: "Titel", colArtist: "Künstler", colYear: "Jahr", colBpm: "BPM", bpmMake: (n) => `Playlist um ${n} BPM erstellen`, otherTempos: "Andere Tempi", allTempos: "Alle Tempoleiten",
    disclaimer: "Dies sind allgemeine Informationen und keine medizinische Beratung. Bei gesundheitlichen Beschwerden oder Zweifeln an deiner Belastung sprich mit deinem Arzt.",
    footnavLabel: "Mehr lesen",
  },
};
UI.de.allTempos = "Alle Temposeiten";

// Zes tempopagina's: activiteit (korte naam) + twee zinnen uitleg per taal
export const TEMPOS = [110, 130, 150, 160, 170, 180];
export const TEMPO_TEXT = {
  110: {
    nl: { act: "stevig wandelen en cooldown", blurb: "Rond 110 BPM past een vlotte wandeltred of een rustige cooldown na een run. Het is ook een prettig tempo om je warm te lopen voordat je versnelt." },
    en: { act: "brisk walking and cooldowns", blurb: "Around 110 BPM suits a brisk walking pace or a gentle cooldown after a run. It is also a pleasant tempo for warming up before you speed up." },
    fr: { act: "la marche rapide et le retour au calme", blurb: "Autour de 110 BPM, on est sur un pas de marche soutenu ou un retour au calme après une course. C'est aussi un tempo agréable pour s'échauffer avant d'accélérer." },
    de: { act: "zügiges Gehen und Cooldowns", blurb: "Um 110 BPM passt ein zügiges Gehtempo oder ein lockeres Cooldown nach dem Lauf. Auch zum Aufwärmen vor dem Antritt ist dieses Tempo angenehm." },
  },
  130: {
    nl: { act: "power walking en een zeer rustige warming-up", blurb: "Rond 130 BPM zit je tussen stevig wandelen en een heel rustig joggingtempo. Het ligt in het bereik waar veel mensen tijdens het sporten graag muziek bij horen." },
    en: { act: "power walking and a very easy warm-up", blurb: "Around 130 BPM sits between brisk walking and a very easy jog. It falls in the range many people like to hear music in while exercising." },
    fr: { act: "la marche sportive et un échauffement très tranquille", blurb: "Autour de 130 BPM, on se situe entre la marche rapide et un jogging très lent. C'est une plage où beaucoup de gens aiment écouter de la musique en s'entraînant." },
    de: { act: "Power-Walking und ein sehr lockeres Aufwärmen", blurb: "Um 130 BPM liegst du zwischen zügigem Gehen und sehr langsamem Joggen. In diesem Bereich hören viele Menschen beim Sport gern Musik." },
  },
  150: {
    nl: { act: "rustig joggen", blurb: "Rond 150 BPM past bij een rustig joggingtempo, zeker voor wie net begint of een herstelloopje doet. Langzamere tempo's liggen vaak rond 150 tot 165 stappen per minuut." },
    en: { act: "easy jogging", blurb: "Around 150 BPM suits an easy jogging pace, especially for beginners or a recovery run. Slower paces often land around 150 to 165 steps per minute." },
    fr: { act: "le jogging tranquille", blurb: "Autour de 150 BPM, on est sur un jogging tranquille, surtout pour les débutants ou une sortie de récupération. Les allures lentes tournent souvent autour de 150 à 165 pas par minute." },
    de: { act: "lockeres Joggen", blurb: "Um 150 BPM passt ein lockeres Jogging-Tempo, besonders für Einsteiger oder einen Regenerationslauf. Langsamere Geschwindigkeiten liegen oft bei 150 bis 165 Schritten pro Minute." },
  },
  160: {
    nl: { act: "gemiddeld joggen", blurb: "Rond 160 BPM past bij een comfortabel joggingtempo dat je een tijdje volhoudt. Veel recreatieve lopers zitten ergens tussen 155 en 170 stappen per minuut." },
    en: { act: "steady jogging", blurb: "Around 160 BPM suits a comfortable jogging pace you can hold for a while. Many recreational runners sit somewhere between 155 and 170 steps per minute." },
    fr: { act: "le jogging régulier", blurb: "Autour de 160 BPM, on est sur un jogging confortable qu'on peut tenir un moment. Beaucoup de coureurs amateurs se situent entre 155 et 170 pas par minute." },
    de: { act: "gleichmäßiges Joggen", blurb: "Um 160 BPM passt ein angenehmes Jogging-Tempo, das du eine Weile durchhalten kannst. Viele Freizeitläufer liegen irgendwo zwischen 155 und 170 Schritten pro Minute." },
  },
  170: {
    nl: { act: "een stevige duurloop", blurb: "Rond 170 BPM past bij een flinke duurloop waarbij je vlot doorstapt. Sportprofessionals noemen vaak 170 tot 180 stappen per minuut als gangbaar bereik voor gemiddelde lopers, maar het verschilt per persoon." },
    en: { act: "a solid steady run", blurb: "Around 170 BPM suits a solid run at a good clip. Sports professionals often cite 170 to 180 steps per minute as a common range for average runners, but it varies from person to person." },
    fr: { act: "une course d'endurance soutenue", blurb: "Autour de 170 BPM, on est sur une belle sortie d'endurance à bonne allure. Les professionnels du sport citent souvent 170 à 180 pas par minute comme plage courante, mais cela varie d'une personne à l'autre." },
    de: { act: "einen zügigen Dauerlauf", blurb: "Um 170 BPM passt ein zügiger Dauerlauf. Sportprofis nennen oft 170 bis 180 Schritte pro Minute als üblichen Bereich für durchschnittliche Läufer, doch das ist von Person zu Person verschieden." },
  },
  180: {
    nl: { act: "snel lopen en tempotraining", blurb: "Rond 180 BPM past bij snelle lopen en intervallen. De bekende 180 stappen per minuut komt uit waarnemingen bij topatleten op hoge snelheid en is geen regel voor iedereen." },
    en: { act: "fast running and tempo workouts", blurb: "Around 180 BPM suits fast runs and intervals. The famous 180 steps per minute comes from observations of elite runners at high speed and is not a rule for everyone." },
    fr: { act: "la course rapide et les séances de tempo", blurb: "Autour de 180 BPM, on est sur des courses rapides et des fractionnés. Les fameux 180 pas par minute viennent d'observations de coureurs d'élite à haute vitesse et ne sont pas une règle pour tous." },
    de: { act: "schnelles Laufen und Tempotraining", blurb: "Um 180 BPM passt schnelles Laufen und Intervalltraining. Die bekannten 180 Schritte pro Minute stammen aus Beobachtungen bei Spitzenläufern bei hohem Tempo und sind keine Regel für alle." },
  },
};
