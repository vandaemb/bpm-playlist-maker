// Gids 2: hartslagzones, met rekenmachine (js/zones.js). Algemene informatie, geen medisch advies.
export const hr = {
  key: "hr",
  slug: { nl: "hartslagzones", en: "heart-rate-zones", fr: "zones-de-frequence-cardiaque", de: "herzfrequenzzonen" },
  calc: true,
  disclaimer: true,
  sources: [
    ["Garmin: Heart rate zone calculations", "https://www8.garmin.com/manuals-apac/webhelp/fenix9/EN-SG/GUID-B122B5DD-C705-4BCA-A2C0-B4583B1C1259-7079.html"],
    ["Cleveland Clinic: Exercise heart rate zones explained", "https://health.clevelandclinic.org/exercise-heart-rate-zones-explained"],
    ["Top End Sports: Maximum heart rate calculator (Tanaka et al., 2001)", "https://www.topendsports.com/testing/heart-rate-max.htm"],
    ["Karageorghis et al. (2011), Music-tempo preference and exercise intensity", "https://research.usq.edu.au/download/02aae170ad151ba68f99104bab56c9730fa4ec4c6ee414d944d5fb0404023014/269400/Karageorghis_Terry_Lane_Bishop_Priest_2011_PV.pdf"],
    ["Karageorghis & Priest (2012), Music in the exercise domain (PMC)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3737354"],
  ],
  related: ["cadence", "music"],
  // tabelgegevens (zones 1 t/m 5); percentages zijn van de maximale hartslag
  zones: [[50, 60], [60, 70], [70, 80], [80, 90], [90, 100]],
  nl: {
    title: "Hartslagzones berekenen en gebruiken | BPM Playlist",
    desc: "Bereken je hartslagzones met je leeftijd, begrijp zone 1 tot 5 en ontdek hoe muziek en tempo daarbij passen. Met rekenmachine, zonder account.",
    h1: "Hartslagzones berekenen: zo gebruik je ze bij het lopen",
    lead: "Hartslagzones verdelen je inspanning in vijf niveaus, van heel rustig tot maximaal. Zo weet je of je een herstelloopje doet of een zware interval, los van het tempo van je muziek.",
    calc: { title: "Bereken je zones", age: "Leeftijd (jaar)", max: "Gemeten maximale hartslag (optioneel)", result: "Geschatte maximale hartslag: {n} slagen per minuut", hint: "Vul je leeftijd in. Heb je je maximale hartslag laten meten, vul die dan in: dat is nauwkeuriger.", unit: "slagen/min", cols: ["Zone", "% van max", "Hartslag", "Gevoel", "Waarvoor"],
      rows: [["1", "Heel rustig", "Opwarmen, herstel"], ["2", "Comfortabel, praten lukt makkelijk", "Basisconditie, lange rustige duurlopen"], ["3", "Matig, praten wordt moeilijker", "Aerobe conditie"], ["4", "Zwaar, nog maar korte zinnen", "Tempotraining, drempel"], ["5", "Maximaal, praten lukt niet", "Korte sprints en intervallen"]] },
    sections: [
      { h: "Wat zijn hartslagzones?", p: [
        "Een hartslagzone is een percentage van je maximale hartslag, het hoogste aantal slagen per minuut dat je hart kan halen. Het meest gebruikte model heeft vijf zones: 50–60%, 60–70%, 70–80%, 80–90% en 90–100%. In wetenschappelijk onderzoek gebruikt men vaak een model met drie zones.",
        "Hoe hoger de zone, hoe zwaarder het aanvoelt. In zone 2 kun je gewoon een gesprek voeren, in zone 5 lukt dat niet meer." ] },
      { h: "Hoe schat je je maximale hartslag?", p: [
        "De bekendste formule is 220 min je leeftijd, maar dat is een ruwe vuistregel. De formule van Tanaka (208 min 0,7 maal je leeftijd) is gebaseerd op een meta-analyse van 351 studies met 18.712 deelnemers en geldt als nauwkeuriger, vooral boven de veertig.",
        "Het blijft een schatting: individuele verschillen van tien slagen of meer zijn normaal. Het nauwkeurigst is een inspanningstest of VO2max-test bij een professional." ] },
      { h: "Hartslag en muziek: twee verschillende dingen", p: [
        "Onderzoek bij jonge volwassenen vond dat de voorkeur voor muziektempo binnen een smalle band van ongeveer 125 tot 140 BPM bleef, ongeacht de intensiteit van de inspanning. Het tempo van je muziek hoeft je hartslag dus niet te volgen.",
        "Muziek die je motiveert verlaagt bij lichte tot matige inspanning de ervaren moeite met ongeveer 10%; bij hogere intensiteit niet meer. Gebruik je hartslag om je inspanning te sturen en je cadans om de BPM te kiezen, zie [[g:cadence|de gids over loopcadans]] en [[g:music|muziek en prestaties]]. Zoek meteen nummers: [[t:150|open de tool]]." ] },
    ],
  },
  en: {
    title: "Heart rate zones: calculate and use them | BPM Playlist",
    desc: "Calculate your heart rate zones from your age, understand zones 1 to 5 and see how music and tempo fit in. With calculator, no account needed.",
    h1: "Heart rate zones: how to calculate and use them when running",
    lead: "Heart rate zones split your effort into five levels, from very easy to maximal. They tell you whether you are doing a recovery jog or a hard interval, separately from the tempo of your music.",
    calc: { title: "Calculate your zones", age: "Age (years)", max: "Measured maximum heart rate (optional)", result: "Estimated maximum heart rate: {n} beats per minute", hint: "Enter your age. If you have had your maximum heart rate measured, enter that instead: it is more accurate.", unit: "bpm", cols: ["Zone", "% of max", "Heart rate", "Feels like", "Used for"],
      rows: [["1", "Very easy", "Warm-up, recovery"], ["2", "Comfortable, you can chat easily", "Base fitness, long easy runs"], ["3", "Moderate, talking gets harder", "Aerobic fitness"], ["4", "Hard, only short sentences", "Tempo training, threshold"], ["5", "Maximal, you cannot talk", "Short sprints and intervals"]] },
    sections: [
      { h: "What are heart rate zones?", p: [
        "A heart rate zone is a percentage of your maximum heart rate, the highest number of beats per minute your heart can reach. The most common model has five zones: 50–60%, 60–70%, 70–80%, 80–90% and 90–100%. In scientific research a three-zone model is used often.",
        "The higher the zone, the harder it feels. In zone 2 you can hold a normal conversation, in zone 5 you cannot." ] },
      { h: "How do you estimate your maximum heart rate?", p: [
        "The best-known formula is 220 minus your age, but that is a rough rule of thumb. The Tanaka formula (208 minus 0.7 times your age) is based on a meta-analysis of 351 studies with 18,712 participants and is considered more accurate, especially over forty.",
        "It remains an estimate: individual differences of ten beats or more are normal. The most accurate way is an exercise or VO2max test with a professional." ] },
      { h: "Heart rate and music: two different things", p: [
        "Research with young adults found that preferred music tempo stayed within a narrow band of roughly 125 to 140 BPM regardless of exercise intensity. So your music tempo does not have to follow your heart rate.",
        "Motivational music reduces perceived exertion by about 10% at low to moderate effort; at higher intensities it no longer does. Use your heart rate to steer your effort and your cadence to choose the BPM, see [[g:cadence|the running cadence guide]] and [[g:music|music and performance]]. Find songs right away: [[t:150|open the tool]]." ] },
    ],
  },
  fr: {
    title: "Zones de fréquence cardiaque : calcul et usage | BPM Playlist",
    desc: "Calcule tes zones de fréquence cardiaque à partir de ton âge, comprends les zones 1 à 5 et vois comment la musique et le tempo s'y intègrent. Avec calculateur, sans compte.",
    h1: "Zones de fréquence cardiaque : comment les calculer et les utiliser en courant",
    lead: "Les zones de fréquence cardiaque répartissent ton effort en cinq niveaux, de très facile à maximal. Elles disent si tu fais un footing de récupération ou un fractionné dur, indépendamment du tempo de ta musique.",
    calc: { title: "Calcule tes zones", age: "Âge (années)", max: "Fréquence cardiaque maximale mesurée (facultatif)", result: "Fréquence cardiaque maximale estimée : {n} battements par minute", hint: "Indique ton âge. Si ta fréquence maximale a été mesurée, saisis-la : c'est plus précis.", unit: "bpm", cols: ["Zone", "% du max", "Fréquence", "Sensation", "Pour quoi faire"],
      rows: [["1", "Très facile", "Échauffement, récupération"], ["2", "Confortable, tu peux discuter aisément", "Condition de base, longues sorties tranquilles"], ["3", "Modéré, parler devient plus difficile", "Condition aérobie"], ["4", "Dur, seulement de courtes phrases", "Travail au tempo, seuil"], ["5", "Maximal, impossible de parler", "Sprints courts et fractionnés"]] },
    sections: [
      { h: "Que sont les zones de fréquence cardiaque ?", p: [
        "Une zone est un pourcentage de ta fréquence cardiaque maximale, le nombre de battements par minute le plus élevé que ton cœur peut atteindre. Le modèle le plus courant compte cinq zones : 50–60 %, 60–70 %, 70–80 %, 80–90 % et 90–100 %. La recherche scientifique utilise souvent un modèle à trois zones.",
        "Plus la zone est haute, plus l'effort est dur. En zone 2, tu peux tenir une conversation normale ; en zone 5, plus du tout." ] },
      { h: "Comment estimer ta fréquence cardiaque maximale ?", p: [
        "La formule la plus connue est 220 moins ton âge, mais c'est une règle approximative. La formule de Tanaka (208 moins 0,7 fois ton âge) repose sur une méta-analyse de 351 études et 18 712 participants et est jugée plus précise, surtout après quarante ans.",
        "Cela reste une estimation : des écarts individuels de dix battements ou plus sont normaux. Le plus précis est un test d'effort ou un test de VO2max avec un professionnel." ] },
      { h: "Fréquence cardiaque et musique : deux choses différentes", p: [
        "Une recherche menée auprès de jeunes adultes a montré que la préférence de tempo musical restait dans une bande étroite d'environ 125 à 140 BPM, quelle que soit l'intensité de l'effort. Le tempo de ta musique n'a donc pas à suivre ton rythme cardiaque.",
        "Une musique motivante réduit l'effort perçu d'environ 10 % à effort faible ou modéré ; à plus forte intensité, plus du tout. Utilise ta fréquence cardiaque pour doser l'effort et ta cadence pour choisir le BPM, voir [[g:cadence|le guide sur la cadence de course]] et [[g:music|musique et performance]]. Trouve des titres tout de suite : [[t:150|ouvre l'outil]]." ] },
    ],
  },
  de: {
    title: "Herzfrequenzzonen berechnen und nutzen | BPM Playlist",
    desc: "Berechne deine Herzfrequenzzonen aus deinem Alter, verstehe Zone 1 bis 5 und sieh, wie Musik und Tempo dazu passen. Mit Rechner, ohne Konto.",
    h1: "Herzfrequenzzonen berechnen: So nutzt du sie beim Laufen",
    lead: "Herzfrequenzzonen teilen deine Belastung in fünf Stufen von sehr locker bis maximal. Sie zeigen, ob du gerade einen Regenerationslauf oder ein hartes Intervall läufst, unabhängig vom Tempo deiner Musik.",
    calc: { title: "Zonen berechnen", age: "Alter (Jahre)", max: "Gemessene maximale Herzfrequenz (optional)", result: "Geschätzte maximale Herzfrequenz: {n} Schläge pro Minute", hint: "Gib dein Alter ein. Wurde deine maximale Herzfrequenz gemessen, trage sie ein: Das ist genauer.", unit: "bpm", cols: ["Zone", "% vom Max", "Herzfrequenz", "Gefühl", "Wofür"],
      rows: [["1", "Sehr locker", "Aufwärmen, Regeneration"], ["2", "Angenehm, Unterhaltung gut möglich", "Grundlagenausdauer, lange lockere Läufe"], ["3", "Mäßig, Sprechen wird schwerer", "Aerobe Fitness"], ["4", "Hart, nur kurze Sätze", "Tempotraining, Schwelle"], ["5", "Maximal, Sprechen unmöglich", "Kurze Sprints und Intervalle"]] },
    sections: [
      { h: "Was sind Herzfrequenzzonen?", p: [
        "Eine Herzfrequenzzone ist ein Prozentsatz deiner maximalen Herzfrequenz, also der höchsten Schlagzahl pro Minute, die dein Herz erreichen kann. Das gängigste Modell hat fünf Zonen: 50–60 %, 60–70 %, 70–80 %, 80–90 % und 90–100 %. In der Forschung wird oft ein Drei-Zonen-Modell verwendet.",
        "Je höher die Zone, desto anstrengender fühlt es sich an. In Zone 2 kannst du dich normal unterhalten, in Zone 5 nicht mehr." ] },
      { h: "Wie schätzt du deine maximale Herzfrequenz?", p: [
        "Die bekannteste Formel lautet 220 minus Lebensalter, ist aber nur eine grobe Faustregel. Die Tanaka-Formel (208 minus 0,7 mal Lebensalter) beruht auf einer Metaanalyse von 351 Studien mit 18.712 Teilnehmern und gilt als genauer, besonders über vierzig.",
        "Es bleibt eine Schätzung: individuelle Abweichungen von zehn Schlägen oder mehr sind normal. Am genauesten ist ein Belastungs- oder VO2max-Test bei einem Profi." ] },
      { h: "Herzfrequenz und Musik: zwei verschiedene Dinge", p: [
        "Forschung mit jungen Erwachsenen fand, dass die bevorzugte Musikgeschwindigkeit unabhängig von der Belastungsintensität in einem engen Band von etwa 125 bis 140 BPM blieb. Dein Musiktempo muss deiner Herzfrequenz also nicht folgen.",
        "Motivierende Musik senkt die empfundene Anstrengung bei leichter bis mäßiger Belastung um etwa 10 %; bei höherer Intensität nicht mehr. Steuere deine Belastung mit der Herzfrequenz und wähle die BPM nach deiner Kadenz, siehe [[g:cadence|den Ratgeber zur Laufkadenz]] und [[g:music|Musik und Leistung]]. Finde gleich Songs: [[t:150|Tool öffnen]]." ] },
    ],
  },
};
