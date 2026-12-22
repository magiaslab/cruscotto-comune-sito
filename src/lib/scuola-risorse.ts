/** Pacchetto docente, missioni, percorso «5 numeri», rubrica, pilota. Solo dati: li leggono anche gli script. */
import type { Tappa } from "./scuola-didattica";

export type Documento = { id: string; titolo: string; quando: string; paragrafi: string[] };

/** Le parti fra parentesi quadre vanno sostituite. */
export const PACCHETTO: Documento[] = [
  {
    id: "scheda-ptof",
    titolo: "Scheda progetto per il PTOF",
    quando: "Per il collegio docenti o la commissione PTOF.",
    paragrafi: [
      "Titolo: Cruscotto Comune a scuola. Leggere e raccontare i dati del proprio territorio.",
      "Istituto e classi: [ISTITUTO], classi [CLASSI], anno scolastico [ANNO].",
      "Docente referente: [NOME]. Docenti coinvolti: [NOMI E DISCIPLINE].",
      "Bisogno: gli studenti incontrano ogni giorno numeri e grafici sul territorio, ma raramente sanno risalire a chi li ha prodotti, quando e con quale scopo.",
      "Obiettivi: riconoscere un dato aperto; leggere un indicatore indicando fonte e periodo; confrontare comuni simili; conoscere il diritto di accesso civico generalizzato; presentare un risultato dichiarandone i limiti.",
      "Attività e durata: [4 / 8 / 16 / 33] ore, in moduli da 55 minuti, da [MESE] a [MESE].",
      "Prodotto finale: [poster «Il mio comune in 5 numeri» / data report / cruscotto pubblicato].",
      "Valutazione: rubrica su sei dimensioni e autovalutazione iniziale e finale.",
      "Risorse: un dispositivo ogni due studenti, proiettore. Nessun costo per servizi o licenze. Ore aggiuntive del personale: [ORE, SE PREVISTE].",
      "Materiali: www.cruscottocomune.it/scuola, licenza CC BY-SA 4.0. Progetto indipendente, non ufficiale.",
    ],
  },
  {
    id: "uda",
    titolo: "Unità di apprendimento di educazione civica",
    quando: "Da allegare alla programmazione della classe.",
    paragrafi: [
      "Titolo: I numeri del mio comune.",
      "Classe: [CLASSE]. Periodo: [PERIODO]. Ore: [ORE].",
      "Riferimento: Linee guida per l'insegnamento dell'educazione civica, DM 183 del 7 settembre 2024.",
      "Nuclei: Costituzione (trasparenza e diritto di accesso); sviluppo economico e sostenibilità (rifiuti, suolo, servizi); cittadinanza digitale (affidabilità delle fonti).",
      "Discipline e ore: italiano [ORE], geografia [ORE], matematica [ORE], tecnologia o informatica [ORE], diritto [ORE, se previsto].",
      "Compito di realtà: spiegare a chi non conosce i dati una situazione del proprio comune, con fonti, periodo e limiti.",
      "Fasi: che cos'è un dato aperto; dove stanno i dati; leggere un indicatore; il dato che manca; restituzione.",
      "Personalizzazione: schede in versione base e avanzata, testo letto ad alta voce, mappa della lezione, ruoli nel gruppo. Per gli alunni con PEI o PDP: [ADATTAMENTI].",
      "Verifica: schede, prodotto finale, osservazione con la rubrica. Nel giudizio di educazione civica pesano soprattutto collaborazione e cittadinanza attiva.",
    ],
  },
  {
    id: "registro",
    titolo: "Testi per il registro elettronico",
    quando: "Una riga per modulo, da incollare.",
    paragrafi: [
      "Modulo 1.1: Dato, informazione, opinione. Le condizioni di un dato aperto. Prova guidata su un file CSV.",
      "Modulo 1.2: Ricerca di un dataset sul territorio e compilazione della scheda 1.",
      "Modulo 2.1: Le fonti pubbliche italiane. Fonte primaria e derivata.",
      "Modulo 2.2: Schedatura delle fonti in gruppo e confronto.",
      "Modulo 3.1: Anatomia di un indicatore. Confronto fra tre comuni.",
      "Modulo 3.2: Grafici e titoli ingannevoli. Avvio del data report.",
      "Modulo 4.1: Trasparenza e accesso civico. Scelta del dato da richiedere.",
      "Modulo 4.2: Scrittura della richiesta di accesso civico generalizzato.",
      "Modulo 5.1: Che cosa sono repository e fork. Copia del progetto dall'account del docente.",
      "Modulo 5.2: Pubblicazione del sito e controllo.",
      "Modulo 6.1: Raccolta dei dati di configurazione del comune.",
      "Modulo 6.2: Compilazione e caricamento della configurazione.",
      "Modulo 7.1: Verifica dei dati sulle fonti primarie.",
      "Modulo 7.2: Prove di accessibilità, menzioni, segnalazioni.",
      "Modulo 8.1: Costruzione di una presentazione basata sui dati.",
      "Modulo 8.2: Presentazioni dei gruppi e valutazione fra pari.",
    ],
  },
  {
    id: "famiglie",
    titolo: "Comunicazione alle famiglie",
    quando: "Prima di iniziare. Va fatta controllare alla scuola: non sostituisce l'informativa privacy dell'istituto.",
    paragrafi: [
      "Gentili famiglie,",
      "la classe [CLASSE] lavorerà sui dati pubblici del nostro comune: popolazione, ambiente, servizi. Il percorso dura [ORE] ore e fa parte di [EDUCAZIONE CIVICA / PROGETTO].",
      "Agli studenti non è chiesto di aprire account né di fornire dati personali. Le schede online si salvano solo nel dispositivo usato. Se la classe pubblicherà un sito, l'account sarà del docente o della scuola.",
      "Nel sito e nelle presentazioni compariranno soltanto il nome della scuola, la classe e l'anno scolastico. Non saranno pubblicati nomi, foto, video o voci degli studenti.",
      "Se è prevista un'uscita sul territorio, riceverete l'autorizzazione della scuola con data, luogo e accompagnatori.",
      "I materiali sono pubblici: www.cruscottocomune.it/scuola. Per domande: [NOME DOCENTE], [CONTATTO DELLA SCUOLA].",
    ],
  },
  {
    id: "sblocco-siti",
    titolo: "Richiesta al referente informatico",
    quando: "Almeno una settimana prima.",
    paragrafi: [
      "Oggetto: siti da rendere raggiungibili per la classe [CLASSE], dal [DATA].",
      "Per un'attività didattica chiedo di verificare dalla rete degli studenti, non da quella della segreteria, che si aprano questi siti:",
      "Per tutte le lezioni: cruscottocomune.it, cruscottosanvincenzo.it, cruscotto-italia.dati.gov.it, dati.gov.it, istat.it, isprambiente.it, openstreetmap.org.",
      "Solo per la parte di costruzione, dal dispositivo del docente: github.com, vercel.com e gli indirizzi che finiscono in vercel.app. Questi ultimi servono anche agli studenti, per vedere il sito pubblicato.",
      "Dispositivi: [NUMERO E TIPO]. Aula: [AULA]. Orario: [ORARIO].",
      "Se qualcosa non si può sbloccare, mi basta saperlo entro [DATA]: uso i materiali scaricati.",
      "Grazie, [NOME]",
    ],
  },
  {
    id: "accesso-civico",
    titolo: "Richiesta di accesso civico generalizzato",
    quando: "Lezione 4. La classe scrive la parte centrale; i dati personali di chi firma li aggiunge il docente.",
    paragrafi: [
      "Al Comune di [COMUNE], [UFFICIO, SE NOTO], e p.c. al Responsabile della prevenzione della corruzione e della trasparenza. PEC: [PEC]",
      "Oggetto: richiesta di accesso civico generalizzato, art. 5, comma 2, D.lgs. 33/2013.",
      "[NOME E COGNOME, DATI DI CHI FIRMA], in qualità di [docente / dirigente] dell'istituto [ISTITUTO], chiede i seguenti dati:",
      "[CHE COSA, DI QUALE PERIODO, CON QUALE DETTAGLIO]",
      "Si chiede, se possibile, un formato aperto e riutilizzabile, per esempio CSV. La richiesta non riguarda dati riferibili a singole persone.",
      "Risposta a: [MAIL O PEC]. Il procedimento si conclude entro trenta giorni dalla presentazione (art. 5, comma 6).",
      "[LUOGO E DATA], [FIRMA]",
    ],
  },
  {
    id: "pilota",
    titolo: "Prova con una classe pilota",
    quando: "Per provare il percorso con una sola classe prima di estenderlo.",
    paragrafi: [
      "Che cosa si prova: lezioni 1 e 3, quattro moduli da 55 minuti, con una classe e un docente referente.",
      "Prima: il docente segna quanti minuti impiega a prepararsi. Obiettivo: meno di 15 per modulo. Gli studenti compilano l'autovalutazione.",
      "Durante: un osservatore annota ora, attività e punto preciso in cui un gruppo si ferma. Niente nomi.",
      "Dopo ogni modulo, domande agli studenti: che cosa dovevi fare? Dove ti sei bloccato? Che parola non hai capito?",
      "Dopo ogni modulo, domande al docente: minuti di preparazione? Che cosa hai saltato? Che cosa hai dovuto spiegare due volte?",
      "Il percorso funziona se: almeno 8 gruppi su 10 consegnano la scheda senza aiuto sulla consegna; il modulo sta nei 55 minuti; il docente lo rifarebbe.",
      "Se un punto blocca più di due gruppi, si cambia la scheda prima di passare a un'altra classe.",
    ],
  },
];

export type Missione = { id: string; titolo: string; cosa: string; confronto: string; campi: string[]; seNonTorna: string; link: string };

export const MISSIONI: Missione[] = [
  { id: "defibrillatori", titolo: "Defibrillatori", cosa: "Controllate se i defibrillatori sulla mappa ci sono davvero e se si raggiungono.", confronto: "OpenAEDMap", link: "https://openaedmap.org/", campi: ["Luogo", "Sulla mappa?", "Trovato?", "Orario di accesso scritto?"], seNonTorna: "Il docente segnala la differenza. Non aprite mai la teca." },
  { id: "fontanelle", titolo: "Fontanelle", cosa: "Contate le fontanelle di un quartiere e segnate quali funzionano.", confronto: "OpenStreetMap", link: "https://www.openstreetmap.org/", campi: ["Luogo", "Sulla mappa?", "Funziona?", "Si raggiunge in carrozzina?"], seNonTorna: "Una fontanella che manca sulla mappa si può proporre come correzione." },
  { id: "fermate", titolo: "Fermate dell'autobus", cosa: "Guardate se alla fermata ci sono orario, panchina e pensilina.", confronto: "OpenStreetMap", link: "https://www.openstreetmap.org/", campi: ["Fermata", "Orario esposto?", "Panchina?", "Pensilina?"], seNonTorna: "Se nessun ente pubblica questo elenco, è un buon candidato per la lezione 4." },
  { id: "rifiuti", titolo: "Punti di raccolta dei rifiuti", cosa: "Segnate i punti di raccolta intorno alla scuola e che materiali accettano.", confronto: "Sito del gestore dei rifiuti", link: "/scuola/kit", campi: ["Luogo", "Materiali", "Indicazioni leggibili?", "Sul sito del gestore?"], seNonTorna: "Confrontate con la percentuale di differenziata del kit: che cosa può spiegarla, e che cosa no?" },
  { id: "accessi", titolo: "Ingressi accessibili", cosa: "Osservate dall'esterno gli ingressi di cinque luoghi pubblici.", confronto: "OpenStreetMap", link: "https://www.openstreetmap.org/", campi: ["Luogo", "Gradini?", "Rampa?", "Porta larga?"], seNonTorna: "Descrivete il luogo, mai le persone che lo usano." },
];

export const MISSIONI_REGOLE = [
  "Si esce solo con il docente e con l'autorizzazione della scuola.",
  "Si lavora dal marciapiede, in gruppi, su un percorso già visto dal docente.",
  "Niente foto di persone, targhe o citofoni.",
  "Si scrive quello che si vede. «Non ho potuto controllare» è una risposta valida.",
  "Se non si può uscire, la missione si fa come compito con un adulto oppure sulla mappa.",
];

export const CINQUE_NUMERI: {
  titolo: string;
  intro: string;
  moduli: { titolo: string; tappe: Tappa[] }[];
  controlli: string[];
} = {
  titolo: "Il mio comune in 5 numeri",
  intro:
    "Un percorso breve per la secondaria di primo grado: quattro moduli da 55 minuti, senza account, senza GitHub e senza Vercel. La classe sceglie cinque numeri sul proprio comune, controlla da dove vengono, li spiega con parole semplici e li mette su un poster da stampare e appendere. Va bene anche come prima esperienza, o come assaggio prima del binario B.",
  moduli: [
    { titolo: "Modulo 1 — Che cos'è un numero di cui fidarsi", tappe: [
      { min: 10, titolo: "Apertura", testo: "Slide della lezione 1: «6.342 abitanti. Chi lo ha scritto?»" },
      { min: 20, titolo: "Dato, informazione, opinione", testo: "Dieci frasi lette ad alta voce: la classe decide che cosa sono." },
      { min: 20, titolo: "Il nostro kit", testo: "A coppie si guarda la tabella del comune. Ognuno segna tre numeri che lo sorprendono." },
      { min: 5, titolo: "Chiusura", testo: "Ogni coppia dice un numero e perché." },
    ] },
    { titolo: "Modulo 2 — Scegliere i cinque numeri", tappe: [
      { min: 10, titolo: "Le quattro parti", testo: "Che cosa conto, diviso per che cosa, in che anno, chi lo dice." },
      { min: 25, titolo: "Scelta", testo: "Ogni gruppo sceglie cinque numeri di argomenti diversi e controlla anno e fonte." },
      { min: 15, titolo: "Confronto", testo: "Un comune simile per almeno due dei cinque numeri." },
      { min: 5, titolo: "Chiusura", testo: "Un numero senza anno resta, ma si scrive «anno non indicato»." },
    ] },
    { titolo: "Modulo 3 — Scrivere il poster", tappe: [
      { min: 5, titolo: "Richiamo", testo: "Un numero è uno slogan se manca il denominatore." },
      { min: 35, titolo: "Poster", testo: "Si compila il poster: per ogni numero, una frase che lo capisca anche un bambino delle elementari." },
      { min: 10, titolo: "Lettura incrociata", testo: "Un altro gruppo legge e segna le frasi poco chiare." },
      { min: 5, titolo: "Chiusura", testo: "Si salvano i testi e si stampa la prova." },
    ] },
    { titolo: "Modulo 4 — Raccontarlo", tappe: [
      { min: 10, titolo: "Correzioni", testo: "Si sistemano le frasi segnate." },
      { min: 30, titolo: "Mostra", testo: "Metà classe spiega il poster, metà gira e fa domande. Poi si cambia." },
      { min: 10, titolo: "Che cosa manca", testo: "Un numero che avremmo voluto e non c'era: a chi si potrebbe chiedere?" },
      { min: 5, titolo: "Chiusura", testo: "Dove si appendono i poster: atrio, biblioteca, municipio." },
    ] },
  ],
  controlli: ["Ogni numero ha una fonte", "Ogni numero ha l'anno, o la scritta «anno non indicato»", "Ogni frase si capisce senza spiegazioni", "Sul poster c'è scritto che non è un documento ufficiale"],
};

export const RUBRICA: { nome: string; descrizione: string; livelli: { nome: string; descrittore: string; esempio: string }[] }[] = [
  { nome: "1. Comprensione del dato", descrizione: "Sa dire che cosa misura un numero, da dove viene e a quando si riferisce.", livelli: [
    { nome: "Iniziale", descrittore: "Riporta il numero senza fonte né periodo.", esempio: "«A San Vincenzo ci sono 6.342 abitanti.»" },
    { nome: "Base", descrittore: "Indica fonte e periodo se richiesto.", esempio: "«6.342 abitanti, ISTAT»; l'anno arriva solo dopo la domanda." },
    { nome: "Intermedio", descrittore: "Indica fonte e periodo da solo. Scompone l'indicatore.", esempio: "«299 posti letto ogni 100 residenti, 2025: 18.980 diviso 6.342.»" },
    { nome: "Avanzato", descrittore: "Valuta se due dati si possono confrontare.", esempio: "«I rifiuti per residente non sono confrontabili così: uno dei due comuni ha molti più turisti.»" },
  ] },
  { nome: "2. Verifica e senso critico", descrizione: "Non si fida di un numero solo perché è scritto da qualche parte.", livelli: [
    { nome: "Iniziale", descrittore: "Accetta il dato perché è pubblicato.", esempio: "«È sul sito, quindi è giusto.»" },
    { nome: "Base", descrittore: "Controlla la data e riconosce una trappola.", esempio: "«Il grafico parte da 45%, sembra più alto.»" },
    { nome: "Intermedio", descrittore: "Risale alla fonte primaria e spiega le trappole.", esempio: "«Ho cercato il valore nel Catasto rifiuti ISPRA: coincide.»" },
    { nome: "Avanzato", descrittore: "Documenta uno scostamento in modo che altri possano rifarlo.", esempio: "«Valore atteso, valore visto, pagina, passi, fonte. Forse è sbagliato il codice ISTAT.»" },
  ] },
  { nome: "3. Strumenti digitali", descrizione: "Usa portali, formati e strumenti sapendo che cosa sta facendo.", livelli: [
    { nome: "Iniziale", descrittore: "Trova un dato solo se guidato.", esempio: "Segue i link della scheda, un passo alla volta." },
    { nome: "Base", descrittore: "Naviga un portale e scarica un file.", esempio: "Scarica il CSV e lo distingue da un PDF." },
    { nome: "Intermedio", descrittore: "Sceglie la fonte adatta e organizza i dati.", esempio: "Mette i tre comuni in un foglio, con una colonna per l'anno." },
    { nome: "Avanzato", descrittore: "Controlla un servizio e spiega che cosa succede quando si pubblica.", esempio: "Apre /api/kpi per capire se il codice ISTAT è giusto." },
  ] },
  { nome: "4. Collaborazione e responsabilità", descrizione: "Lavora con gli altri e risponde di quello che pubblica.", livelli: [
    { nome: "Iniziale", descrittore: "Partecipa se sollecitato.", esempio: "Svolge il ruolo solo quando glielo si ricorda." },
    { nome: "Base", descrittore: "Porta a termine la propria parte e cita la fonte.", esempio: "Consegna la parte assegnata, con l'indirizzo della pagina." },
    { nome: "Intermedio", descrittore: "Integra il lavoro degli altri e rispetta le attribuzioni.", esempio: "Controlla la parte di un compagno prima di unirla." },
    { nome: "Avanzato", descrittore: "Prevede le conseguenze di ciò che si pubblica.", esempio: "«Questo modulo non ha dati: meglio spegnerlo e scriverlo.»" },
  ] },
  { nome: "5. Cittadinanza attiva", descrizione: "Solo se si è svolta la lezione 4.", livelli: [
    { nome: "Iniziale", descrittore: "Nota che un dato manca e si ferma.", esempio: "«Non c'era.»" },
    { nome: "Base", descrittore: "Sa che si può chiedere e in che cosa consiste il diritto.", esempio: "«Lo può chiedere chiunque, gratis.»" },
    { nome: "Intermedio", descrittore: "Scrive una richiesta precisa.", esempio: "Che cosa, periodo, formato, ufficio. Ha controllato che non fosse già pubblicato." },
    { nome: "Avanzato", descrittore: "Prevede i limiti e interpreta la risposta.", esempio: "Chiede dati aggregati per non toccare quelli personali." },
  ] },
  { nome: "6. Comunicazione pubblica", descrizione: "Solo se si è svolta la lezione 8 o il percorso «5 numeri».", livelli: [
    { nome: "Iniziale", descrittore: "Elenca numeri senza una domanda.", esempio: "«Popolazione, rifiuti, scuole…»" },
    { nome: "Base", descrittore: "Ha un inizio e una fine, con fonte e periodo.", esempio: "Presenta un tema solo, con le fonti." },
    { nome: "Intermedio", descrittore: "Segue le sei mosse e sceglie il grafico adatto.", esempio: "Il titolo del grafico dice la conclusione." },
    { nome: "Avanzato", descrittore: "Dice che cosa non sa e propone qualcosa di fattibile.", esempio: "«Mancano i dati mensili: proponiamo di pubblicarli.»" },
  ] },
];

export const RUBRICA_PESI = [
  { dimensione: "1. Comprensione del dato", a: 30, b: 20, completo: 20 },
  { dimensione: "2. Verifica e senso critico", a: 30, b: 25, completo: 25 },
  { dimensione: "3. Strumenti digitali", a: 15, b: 25, completo: 20 },
  { dimensione: "4. Collaborazione e responsabilità", a: 15, b: 15, completo: 15 },
  { dimensione: "5. Cittadinanza attiva", a: 10, b: 0, completo: 10 },
  { dimensione: "6. Comunicazione pubblica", a: 0, b: 15, completo: 10 },
];

