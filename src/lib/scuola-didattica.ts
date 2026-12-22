/**
 * Contenuti didattici aggiunti alle otto lezioni: versione base per gli studenti,
 * moduli da 55 minuti, slide, ruoli, soluzioni.
 * Solo dati e tipi: lo leggono anche gli script in `scripts/` con Node, senza build.
 */

export type Campo = {
  id: string;
  etichetta: string;
  /** Inizio frase già scritto, da completare. */
  avvio?: string;
  righe?: number;
};

export type SchedaBase = { titolo: string; campi: Campo[]; controlli: string[] };
export type Tappa = { min: number; titolo: string; testo: string };
export type Slide = { titolo: string; punti: string[] };
export type Soluzione = { domanda: string; risposta: string };

export type Didattica = {
  numero: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  /** Spiegazione breve, frasi corte. È il testo che viene letto ad alta voce. */
  facile: string[];
  passi: [string, string, string];
  link: { href: string; label: string }[];
  mappa: string[];
  glossario: string[];
  base: SchedaBase;
  moduli: [Tappa[], Tappa[]];
  ruoli: { nome: string; compito: string }[];
  slide: Slide[];
  soluzioni: Soluzione[];
};

export const RUOLI = [
  { nome: "Cercatore", compito: "Trova il dato e copia l'indirizzo della pagina." },
  { nome: "Verificatore", compito: "Controlla anno, fonte e licenza. Può bloccare il gruppo se manca qualcosa." },
  { nome: "Grafico", compito: "Compila la scheda e mette i numeri in ordine." },
  { nome: "Portavoce", compito: "Racconta alla classe che cosa avete trovato e che cosa no." },
];

const KIT = { href: "/scuola/kit", label: "Kit dati del comune (funziona anche se i portali sono lenti)" };
const SV = { href: "https://www.cruscottosanvincenzo.it", label: "Cruscotto San Vincenzo" };

export const DIDATTICA: Didattica[] = [
  {
    numero: 1,
    facile: [
      "Un dato è un numero o un fatto scritto. Esempio: 6.342 abitanti.",
      "Un'informazione è un dato che ha un significato. Esempio: San Vincenzo è un comune piccolo.",
      "Un'opinione è quello che pensa una persona. Esempio: San Vincenzo è troppo piccolo.",
      "Un dato è aperto quando è online, un computer lo può leggere, è gratis e c'è scritto che puoi riusarlo.",
      "Se manca anche una sola di queste cose, il dato non è aperto.",
    ],
    passi: [
      "Apri il portale dei dati oppure il kit. Cerca un dato sul tuo comune, sulla provincia o sulla regione.",
      "Guarda chi lo pubblica, di quando è e che licenza ha.",
      "Compila la scheda. Se una cosa non è scritta, scrivi «non dichiarato».",
    ],
    link: [{ href: "https://www.dati.gov.it/", label: "dati.gov.it, il portale dei dati aperti" }, KIT, { href: "https://cruscotto-italia.dati.gov.it/data/demografia/049018.json", label: "Un dato aperto da vicino: la popolazione di San Vincenzo in JSON" }],
    mappa: ["Dato", "È online?", "Un computer lo legge?", "La licenza permette il riuso?", "È gratis?", "Dato aperto"],
    glossario: ["dato-aperto", "licenza", "csv", "dataset"],
    base: {
      titolo: "Caccia al dato",
      campi: [
        { id: "titolo", etichetta: "Come si chiama il dato che ho trovato", avvio: "Il dato si chiama " },
        { id: "chi", etichetta: "Chi lo pubblica", avvio: "Lo pubblica " },
        { id: "quando", etichetta: "Di quando è", avvio: "Il dato si riferisce al " },
        { id: "formato", etichetta: "In che formato è (CSV, Excel, PDF…)", avvio: "Il formato è " },
        { id: "licenza", etichetta: "Che licenza ha", avvio: "La licenza è " },
        { id: "uso", etichetta: "A che cosa può servire", avvio: "Questo dato può servire per ", righe: 2 },
      ],
      controlli: ["Ho scritto chi pubblica il dato", "Ho scritto l'anno", "Ho cercato la licenza"],
    },
    moduli: [
      [
        { min: 10, titolo: "Apertura", testo: "Proietta la slide 2. «Questo numero chi lo ha scritto? Di quando è?» Scrivi le risposte alla lavagna senza correggerle." },
        { min: 15, titolo: "Mini-lezione", testo: "Dato, informazione, opinione. Poi le quattro condizioni del dato aperto. Le cinque stelle solo se avanza tempo." },
        { min: 25, titolo: "Prova insieme", testo: "Tutta la classe compila una scheda sullo stesso file: la popolazione di San Vincenzo nell'API di Cruscotto Italia (link nella pagina studenti). Fonte e periodo sono scritti nel file, nelle voci che iniziano con il trattino basso. Se la rete cade, usa il CSV del kit. Così la scheda è chiara prima di lavorare da soli." },
        { min: 5, titolo: "Chiusura", testo: "«Che cosa ci serve sapere per fidarci di un numero?» Annota tre risposte: aprono il modulo 2." },
      ],
      [
        { min: 5, titolo: "Richiamo", testo: "Rileggi le tre risposte della volta scorsa." },
        { min: 30, titolo: "Caccia al dato", testo: "A coppie, scheda 1. Se la rete è lenta, metà classe usa il kit. La domanda che sblocca: «di quando è quel dato?»" },
        { min: 15, titolo: "Confronto", testo: "Tre colonne: trovati, aggiornati negli ultimi 12 mesi, davvero riusabili. Conta le schede per colonna." },
        { min: 5, titolo: "Chiusura", testo: "Torna alla lavagna del modulo 1. Leggi la frase da portare a casa." },
      ],
    ],
    ruoli: RUOLI,
    slide: [
      { titolo: "Che cos'è un dato aperto", punti: ["Lezione 1"] },
      { titolo: "6.342 abitanti", punti: ["Chi lo ha scritto?", "Di quando è?", "Come faccio a sapere che è vero?"] },
      { titolo: "Tre cose diverse", punti: ["Dato: 6.342 abitanti", "Informazione: è un comune piccolo", "Opinione: è troppo piccolo"] },
      { titolo: "Un dato è aperto se…", punti: ["è online", "un computer lo sa leggere", "la licenza permette di riusarlo", "è gratis"] },
      { titolo: "Pubblico non vuol dire aperto", punti: ["PDF del bilancio sul sito: pubblico", "Lo stesso bilancio in CSV con licenza CC BY: aperto"] },
      { titolo: "Dentro un file di dati", punti: ["_source: chi conta (ISTAT)", "_riferimento: 1 gennaio 2026 (stima)", "popolazione_totale: 6342", "Prima chi e quando, poi il numero"] },
      { titolo: "Adesso tocca a voi", punti: ["Trovate un dato sul comune, sulla provincia o sulla regione", "Compilate la scheda 1", "Se una cosa non è scritta: «non dichiarato»"] },
      { titolo: "Da portare a casa", punti: ["Un dato non è aperto perché è online.", "È aperto se qualcuno ti ha dato il permesso di riusarlo."] },
    ],
    soluzioni: [
      { domanda: "Esempio di scheda: titolo ed ente", risposta: "Indicatori del comune di San Vincenzo. Li raccoglie AgID con Cruscotto Italia; ogni numero ha poi il suo produttore (ISTAT, ISPRA, MEF…)." },
      { domanda: "Periodo", risposta: "Dipende dalla riga: popolazione al 1° gennaio 2026 (stima), redditi 2024. Un solo file può contenere anni diversi: è la cosa da far notare." },
      { domanda: "Scheda sul file dell'API", risposta: "Popolazione residente di San Vincenzo: 6.342. Produce ISTAT, pubblica AgID con Cruscotto Italia. Periodo: 1° gennaio 2026 (stima). Formato JSON, leggibile da un programma. La licenza CC BY 4.0 è nella pagina delle API: _source e _riferimento non bastano, va cercata." },
      { domanda: "Formato e stelle del CSV", risposta: "CSV, quindi tre stelle: strutturato e non proprietario. Non quattro, perché le singole voci non hanno un indirizzo stabile." },
      { domanda: "Licenza", risposta: "CC BY 4.0, dove non è indicato diversamente. Si può riusare citando la fonte." },
      { domanda: "Errore tipico", risposta: "Scrivere «libera» quando la licenza manca. La risposta giusta è «non dichiarata», e quel dato non si può riusare." },
    ],
  },
  {
    numero: 2,
    facile: [
      "I dati li producono enti diversi. L'ISTAT conta le persone. L'ISPRA studia l'ambiente e i rifiuti.",
      "La fonte primaria è chi produce il dato per primo.",
      "Un cruscotto è una fonte derivata: mostra dati fatti da altri.",
      "Un dato può essere pubblicato oggi e parlare di due anni fa. Aggiornato non vuol dire recente.",
    ],
    passi: [
      "Leggi il nome della fonte che ti ha dato il docente e apri la pagina.",
      "Cerca il tuo comune. Trova un numero e l'anno a cui si riferisce.",
      "Compila la scheda e copia l'indirizzo esatto della pagina.",
    ],
    link: [{ href: "/scuola/fonti", label: "Fonti spiegate per la classe" }, KIT],
    mappa: ["Ente che conta", "Fonte primaria", "Cruscotto (fonte derivata)", "Io che leggo", "Torno alla fonte per controllare"],
    glossario: ["fonte-primaria", "latenza", "granularita", "metadato"],
    base: {
      titolo: "Scheda di una fonte",
      campi: [
        { id: "fonte", etichetta: "Nome della fonte", avvio: "La fonte si chiama " },
        { id: "ente", etichetta: "Chi la produce", avvio: "La produce " },
        { id: "numero", etichetta: "Un numero sul mio comune", avvio: "Ho trovato questo numero: " },
        { id: "anno", etichetta: "Anno del numero", avvio: "Il numero si riferisce al " },
        { id: "indirizzo", etichetta: "Indirizzo della pagina" },
        { id: "eta", etichetta: "Quanti anni ha questo dato", avvio: "Da allora sono passati " },
      ],
      controlli: ["L'anno del dato è scritto", "Ho copiato l'indirizzo", "So chi ha prodotto il numero"],
    },
    moduli: [
      [
        { min: 10, titolo: "Apertura", testo: "Proietta la pagina Fonti. «Quante ne conoscevate? Chi paga per produrre questi dati?»" },
        { min: 20, titolo: "Mini-lezione", testo: "Chi produce che cosa. Poi primaria e derivata, granularità, aggiornato e recente. Un esempio per ciascuna." },
        { min: 20, titolo: "Una fonte insieme", testo: "Popolazione del comune: dal kit si risale all'ISTAT. La classe compila la scheda 2 alla lavagna." },
        { min: 5, titolo: "Consegna", testo: "Assegna le fonti ai gruppi, con l'indicatore preciso da cercare." },
      ],
      [
        { min: 5, titolo: "Richiamo", testo: "Fonte primaria e derivata: un esempio a testa da due studenti." },
        { min: 30, titolo: "Schedare le fonti", testo: "Gruppi da tre o quattro con i ruoli. Livello base: una fonte. Livello avanzato: due o tre." },
        { min: 15, titolo: "Confronto", testo: "Un minuto a gruppo. Poi: qual è il dato più vecchio? Quale fonte era più difficile? Conserva le risposte per la lezione 4." },
        { min: 5, titolo: "Chiusura", testo: "Frase da portare a casa e compito." },
      ],
    ],
    ruoli: RUOLI,
    slide: [
      { titolo: "Dove stanno i dati del tuo comune", punti: ["Lezione 2"] },
      { titolo: "Chi produce che cosa", punti: ["ISTAT: persone, famiglie, lavoro", "ISPRA: rifiuti, suolo", "Ministero dell'Istruzione: scuole", "OpenStreetMap: mappe fatte da volontari", "Il Comune: bilanci, delibere, servizi"] },
      { titolo: "Primaria o derivata?", punti: ["Primaria: chi conta per primo", "Derivata: chi riporta un numero di altri", "Un cruscotto è sempre derivato"] },
      { titolo: "Aggiornato non è recente", punti: ["Pubblicato oggi", "ma riferito a due anni fa"] },
      { titolo: "Adesso tocca a voi", punti: ["Una fonte per gruppo", "Un numero sul nostro comune", "Anno e indirizzo della pagina, sempre"] },
      { titolo: "Da portare a casa", punti: ["Sapere di quando è un dato vale quanto sapere quanto vale."] },
    ],
    soluzioni: [
      { domanda: "Esempio: popolazione di San Vincenzo", risposta: "6.342 residenti, riferiti al 1° gennaio 2026 (stima). Fonte primaria: ISTAT. Il cruscotto è fonte derivata." },
      { domanda: "Granularità", risposta: "Comune. L'ISTAT scende anche alla sezione di censimento, ma non per tutti gli indicatori." },
      { domanda: "Se un giornale lo scrivesse oggi al presente?", risposta: "Accettabile se indica la data. «San Vincenzo ha 6.342 abitanti» senza data nasconde che è una stima di inizio anno." },
      { domanda: "Esempio di dato con ritardo", risposta: "Il reddito medio del kit si riferisce all'anno fiscale 2024: è il più recente del kit, ma non è di quest'anno." },
    ],
  },
  {
    numero: 3,
    facile: [
      "Un indicatore è un numero che riassume una situazione.",
      "Ha quattro parti: che cosa conto, su che cosa lo divido, in che anno, chi lo dice.",
      "Se manca una parte, il numero può ingannare.",
      "Per confrontare due comuni, scegli comuni simili: grandezza simile, mare o montagna, lavoro simile.",
    ],
    passi: [
      "Apri il kit e guarda la tabella dei tre comuni.",
      "Riempi la scheda. Se un numero manca, scrivi «manca»: servirà nella prossima lezione.",
      "Scrivi due titoli: uno che inganna e uno corretto.",
    ],
    link: [KIT, SV],
    mappa: ["Che cosa conto", "Diviso per che cosa", "In che anno", "Chi lo dice", "Indicatore leggibile"],
    glossario: ["kpi", "mediana", "latenza"],
    base: {
      titolo: "Confronto fra comuni",
      campi: [
        { id: "comuni", etichetta: "I comuni che confronto", avvio: "Confronto " },
        { id: "simili", etichetta: "Perché sono simili", avvio: "Sono simili perché " },
        { id: "pop", etichetta: "Popolazione dei tre comuni" },
        { id: "rd", etichetta: "Raccolta differenziata dei tre comuni (%)" },
        { id: "frase", etichetta: "Una frase sul confronto, con l'anno", avvio: "Il comune che differenzia di più è ", righe: 2 },
        { id: "inganna", etichetta: "Un titolo che inganna", righe: 2 },
        { id: "corretto", etichetta: "Lo stesso titolo, corretto", righe: 2 },
        { id: "manca", etichetta: "Un numero che non ho trovato", avvio: "Non ho trovato " },
      ],
      controlli: ["Ho scritto perché i comuni sono simili", "Nel titolo corretto ci sono fonte e anno, o dico che l'anno manca", "Ho segnato almeno un dato che manca"],
    },
    moduli: [
      [
        { min: 10, titolo: "Apertura", testo: "Proietta «299,3 per 100 abitanti». «Che cosa significa? Che cosa NON significa?» Sono posti letto ogni 100 residenti, non turisti." },
        { min: 20, titolo: "Mini-lezione", testo: "Le quattro parti di un indicatore. Poi due trappole: percentuali su numeri piccoli e media contro mediana." },
        { min: 20, titolo: "Tre comuni", testo: "A coppie, tabella del kit. Livello base: due indicatori. Livello avanzato: cinque." },
        { min: 5, titolo: "Chiusura", testo: "Quale numero manca nella tabella? Annotalo per la lezione 4." },
      ],
      [
        { min: 10, titolo: "Richiamo e trappole", testo: "Le altre due trappole: asse troncato e periodo scelto ad arte." },
        { min: 20, titolo: "Il titolo ingannevole", testo: "Ogni coppia scrive un titolo tendenzioso ma vero e uno corretto, poi li scambia con un'altra coppia." },
        { min: 20, titolo: "Confronto", testo: "Si leggono i titoli. «Che cosa hai tolto per farlo diventare tendenzioso?»" },
        { min: 5, titolo: "Consegna", testo: "Presenta il modello del data report: si comincia a casa con i numeri di oggi." },
      ],
    ],
    ruoli: RUOLI,
    slide: [
      { titolo: "Leggere un cruscotto senza farsi fregare", punti: ["Lezione 3"] },
      { titolo: "299,3 per 100 abitanti", punti: ["San Vincenzo, indice di turisticità, 2025", "Che cosa significa?", "Che cosa NON significa?"] },
      { titolo: "Quattro parti", punti: ["Che cosa conto: posti letto (18.980)", "Diviso per: residenti (6.342)", "Quando: 2025", "Chi lo dice: Cruscotto Italia (AgID)"] },
      { titolo: "Media e mediana", punti: ["Nove persone prendono 20.000 euro, una 500.000", "Media: 68.000", "Mediana: 20.000", "Il cruscotto mostra il reddito medio"] },
      { titolo: "Altre tre trappole", punti: ["Percentuali su numeri piccoli", "Asse del grafico che non parte da zero", "Periodo scelto apposta"] },
      { titolo: "Adesso tocca a voi", punti: ["Tre comuni, una tabella", "Un titolo che inganna e uno corretto", "Se un numero manca, scrivetelo"] },
      { titolo: "Da portare a casa", punti: ["Ogni numero ha un denominatore.", "Se non lo trovi, non è un numero: è uno slogan."] },
    ],
    soluzioni: [
      { domanda: "Tabella dei tre comuni", risposta: "È nel kit, già compilata. Di Castagneto Carducci mancano reddito, suolo e fibra: vanno segnati come mancanti, non stimati." },
      { domanda: "Raccolta differenziata", risposta: "Campiglia Marittima 74,1%, San Vincenzo 47,9%, Castagneto Carducci 41,4%. Anno 2024, fonte ISPRA." },
      { domanda: "Titolo tendenzioso", risposta: "«A San Vincenzo ogni abitante produce quasi il triplo dei rifiuti di Campiglia»: 1.380 kg contro 500. Il conto è giusto, la lettura no." },
      { domanda: "Titolo corretto", risposta: "«A San Vincenzo 1.380 kg di rifiuti per residente nel 2024 (ISPRA): ma nel conto dei rifiuti ci sono anche quelli dei turisti, nel denominatore no»." },
      { domanda: "Perché l'indice turistico è passato da 226,6 a 299,3?", risposta: "Le strutture contate sono passate da 203 a 1.137. Un salto così fa pensare a un cambio di che cosa si conta: prima di scrivere «boom di posti letto» si controlla la definizione alla fonte." },
    ],
  },
  {
    numero: 4,
    facile: [
      "A volte un dato non si trova. Forse non esiste. Forse esiste e nessuno lo ha pubblicato.",
      "Ogni ente pubblico ha una pagina che si chiama Amministrazione trasparente. Si guarda prima lì.",
      "Se il dato non c'è, chiunque può chiederlo. Si chiama accesso civico generalizzato.",
      "È gratis e non serve spiegare il motivo. Il comune risponde entro 30 giorni.",
      "Non si chiedono mai dati su singole persone.",
    ],
    passi: [
      "Scegliete un dato che manca. Controllate che non sia già su Amministrazione trasparente.",
      "Scrivete una richiesta precisa: che cosa, di che periodo, in che formato.",
      "Rileggete la lista di controllo. Poi decidete con la classe se inviarla.",
    ],
    link: [{ href: "/scuola/data-report", label: "Modello del data report" }, { href: "/scuola/pacchetto-docente", label: "Modello della richiesta (pacchetto docente)" }],
    mappa: ["Il dato manca", "Guardo Amministrazione trasparente", "Non c'è: scrivo la richiesta", "Il docente la invia", "Risposta entro 30 giorni", "Racconto com'è andata"],
    glossario: ["accesso-civico-generalizzato", "amministrazione-trasparente", "accesso-civico-semplice"],
    base: {
      titolo: "La nostra richiesta",
      campi: [
        { id: "cosa", etichetta: "Che cosa chiediamo", avvio: "Chiediamo l'elenco di ", righe: 2 },
        { id: "periodo", etichetta: "Di che periodo", avvio: "Riferito a " },
        { id: "formato", etichetta: "In che formato", avvio: "In formato CSV o foglio di calcolo" },
        { id: "guardato", etichetta: "Dove abbiamo già guardato", avvio: "Abbiamo controllato la pagina " },
        { id: "serve", etichetta: "A che cosa servirebbe al paese", avvio: "Con questo dato si potrebbe ", righe: 2 },
      ],
      controlli: ["Non chiediamo dati su singole persone", "Il periodo è scritto", "Il formato è scritto", "Abbiamo già controllato Amministrazione trasparente"],
    },
    moduli: [
      [
        { min: 10, titolo: "Apertura", testo: "Rileggi l'elenco dei dati mancanti. «Chi dice che non esistono?»" },
        { min: 20, titolo: "Mini-lezione", testo: "Le tre strade: Amministrazione trasparente, accesso civico semplice, accesso civico generalizzato. Livello base: solo la prima e la terza." },
        { min: 20, titolo: "Scegliere il dato", testo: "Ogni gruppo ne propone uno e controlla che non sia già pubblicato. Poi la classe vota." },
        { min: 5, titolo: "Chiusura", testo: "Il dato scelto si scrive alla lavagna in una frase." },
      ],
      [
        { min: 5, titolo: "Richiamo", testo: "Rileggi la frase del dato scelto." },
        { min: 25, titolo: "Scrivere la richiesta", testo: "A gruppi, scheda 4. I dati personali di chi firma li aggiunge il docente, fuori dall'aula." },
        { min: 20, titolo: "Una sola versione", testo: "Si fondono le bozze e si trova la PEC. La classe decide se inviarla." },
        { min: 5, titolo: "Chiusura", testo: "Segna la scadenza dei 30 giorni. A casa si completa il data report con «che cosa manca»." },
      ],
    ],
    ruoli: RUOLI,
    slide: [
      { titolo: "Il dato che manca", punti: ["Lezione 4"] },
      { titolo: "Non si trova. Quindi non esiste?", punti: ["Forse nessuno lo ha raccolto", "Forse c'è, ma non è pubblicato"] },
      { titolo: "Tre strade", punti: ["Amministrazione trasparente: guardo se c'è già", "Accesso civico semplice: doveva esserci e manca", "Accesso civico generalizzato: chiedo tutto il resto"] },
      { titolo: "Accesso civico generalizzato", punti: ["Lo può chiedere chiunque", "È gratis, senza spiegare il motivo", "Risposta entro 30 giorni", "Art. 5, comma 2, D.lgs. 33/2013"] },
      { titolo: "Vaga o precisa?", punti: ["No: «tutti i dati sui rifiuti»", "Sì: «elenco dei punti di raccolta, con indirizzo e tipo, in CSV»"] },
      { titolo: "Da portare a casa", punti: ["I dati che mancano sono una richiesta che nessuno ha ancora scritto."] },
    ],
    soluzioni: [
      { domanda: "Esempio di richiesta precisa", risposta: "«Elenco dei parchi giochi comunali, con indirizzo, superficie e anno dell'ultimo controllo, aggiornato alla data della risposta, in formato CSV»." },
      { domanda: "Quale strada?", risposta: "Bilancio che manca su Amministrazione trasparente: accesso civico semplice. Elenco dei parchi giochi: generalizzato." },
      { domanda: "Richiesta da correggere", risposta: "«Quanti alunni con disabilità ci sono in ogni classe?» In classi piccole si risale alle persone. Si chiede il totale per comune." },
      { domanda: "Che cosa vuol dire il silenzio", risposta: "Dopo 30 giorni si può chiedere il riesame al Responsabile della trasparenza. Non è una bocciatura della classe: è un fatto da raccontare." },
    ],
  },
  {
    numero: 5,
    facile: [
      "Il programma del cruscotto sta su un sito che si chiama GitHub.",
      "Facciamo una copia del programma. Questa copia si chiama fork.",
      "Poi la mettiamo su un computer sempre acceso. Questo si chiama deploy.",
      "Alla fine il nostro sito ha un indirizzo e chiunque lo può aprire.",
      "Si usa solo l'account del docente. Tu non devi iscriverti a niente.",
    ],
    passi: [
      "Guarda il passaggio proiettato. Segui il compito del tuo ruolo.",
      "Mentre il sito si costruisce, rispondi alle prime domande della scheda.",
      "Apri il sito nuovo e trova tre cose che non parlano del tuo comune.",
    ],
    link: [SV, { href: "/guida", label: "Guida con i passaggi" }],
    mappa: ["Template su GitHub", "Fork: la nostra copia", "Deploy su Vercel", "Indirizzo pubblico", "Controllo: funziona?"],
    glossario: ["repository", "fork", "deploy", "smoke-test"],
    base: {
      titolo: "Il primo sito della classe",
      campi: [
        { id: "fork", etichetta: "Che cos'è un fork", avvio: "Un fork è una copia che " },
        { id: "deploy", etichetta: "Che cosa vuol dire mettere online", avvio: "Mettere online vuol dire " },
        { id: "indirizzo", etichetta: "Indirizzo del nostro sito" },
        { id: "uno", etichetta: "Prima cosa da cambiare", avvio: "Non parla del nostro comune: " },
        { id: "due", etichetta: "Seconda cosa da cambiare" },
        { id: "tre", etichetta: "Terza cosa da cambiare" },
      ],
      controlli: ["Il sito si apre", "Ho scritto l'indirizzo", "Ho trovato tre cose da cambiare"],
    },
    moduli: [
      [
        { min: 10, titolo: "Apertura", testo: "San Vincenzo e la pagina del template. «Che cosa cambia fra questi due?»" },
        { min: 15, titolo: "Mini-lezione", testo: "Repository, fork, deploy. Una frase ciascuno." },
        { min: 25, titolo: "Il fork", testo: "Dall'account del docente, proiettato. Un gruppo detta i passaggi dalla guida, uno li annota, uno cerca licenza e ultima modifica, uno prepara le domande." },
        { min: 5, titolo: "Chiusura", testo: "La copia esiste. Ma il sito dov'è? Si risponde la prossima volta." },
      ],
      [
        { min: 5, titolo: "Richiamo", testo: "Fork e deploy: che differenza c'è?" },
        { min: 25, titolo: "Il deploy", testo: "Import su Vercel e Deploy. Durante l'attesa si compila la prima parte della scheda 5." },
        { min: 15, titolo: "Funziona?", testo: "Prima /api/kpi, poi il sito. «Di che comune è?» Di nessuno: è la configurazione di partenza." },
        { min: 10, titolo: "Confronto e chiusura", testo: "Ogni gruppo legge una cosa da cambiare. L'elenco serve nella lezione 6." },
      ],
    ],
    ruoli: [
      { nome: "Navigatore", compito: "Legge ad alta voce il passaggio della guida. Il docente lo esegue." },
      { nome: "Cronista", compito: "Scrive ora, passaggio e messaggi che compaiono." },
      { nome: "Esploratore", compito: "Dal proprio dispositivo cerca licenza, data dell'ultima modifica, README." },
      { nome: "Collaudatore", compito: "Apre il sito appena pubblicato e cerca che cosa non va." },
    ],
    slide: [
      { titolo: "Dal fork al sito online", punti: ["Lezione 5"] },
      { titolo: "Tre parole", punti: ["Repository: cartella con la storia delle modifiche", "Fork: copia che ricorda da dove viene", "Deploy: mettere il programma online"] },
      { titolo: "Ruoli di oggi", punti: ["Navigatore: legge i passaggi", "Cronista: scrive che cosa succede", "Esploratore: cerca le informazioni", "Collaudatore: prova il sito"] },
      { titolo: "Un solo account", punti: ["Si usa quello del docente o della scuola", "GitHub chiede almeno 13 anni, Vercel 16", "Nessuno studente si iscrive a niente"] },
      { titolo: "Funziona?", punti: ["Prima si apre /api/kpi", "Poi il sito", "Di che comune è questo cruscotto?"] },
      { titolo: "Da portare a casa", punti: ["Il codice è uguale per tutti i comuni.", "Cambia un file di configurazione."] },
    ],
    soluzioni: [
      { domanda: "Che cos'è un fork", risposta: "Una copia del progetto che resta collegata all'originale: può ricevere gli aggiornamenti e dice da dove viene." },
      { domanda: "Dove si trova il programma durante il deploy", risposta: "Vercel lo legge dalla copia su GitHub, lo costruisce sui suoi server e poi lo serve da lì." },
      { domanda: "Chi paga il computer", risposta: "Vercel, con il piano gratuito per usi personali o non commerciali. Gratis per noi non vuol dire senza costi: vale la pena discuterne." },
      { domanda: "Tre cose da cambiare", risposta: "Nome del comune, centro della mappa, manutentore del progetto. Vale ogni risposta che indica un punto preciso della pagina." },
    ],
  },
  {
    numero: 6,
    facile: [
      "Il programma non conosce il tuo comune. Glielo dici tu con un file.",
      "Il file contiene coppie: un nome e un valore. Esempio: nome, San Vincenzo.",
      "Ogni comune ha un codice ISTAT di sei cifre. Anche lo zero all'inizio conta.",
      "Alcune parti si accendono e si spengono. Se il comune non ha il mare, si spegne il porto.",
    ],
    passi: [
      "Cerca il pezzo di informazione affidato al tuo gruppo e scrivilo sulla scheda.",
      "Inseriscilo nel configuratore. Il sito controlla se c'è un errore.",
      "Scaricate il file. Il docente lo carica e il cruscotto cambia.",
    ],
    link: [{ href: "/scuola/configuratore", label: "Configuratore del file comune.json" }, KIT],
    mappa: ["Codice ISTAT", "Nome e provincia", "Coordinate", "Moduli accesi o spenti", "comune.json", "Il cruscotto del nostro comune"],
    glossario: ["codice-istat", "codice-catastale", "json", "commit"],
    base: {
      titolo: "Carta d'identità del comune",
      campi: [
        { id: "nome", etichetta: "Nome del comune" },
        { id: "istat", etichetta: "Codice ISTAT (sei cifre)" },
        { id: "catasto", etichetta: "Codice catastale (una lettera e tre cifre)" },
        { id: "coord", etichetta: "Latitudine e longitudine del municipio" },
        { id: "mare", etichetta: "Ha il mare? Un porto? Una stazione?", avvio: "Il nostro comune " },
        { id: "spento", etichetta: "Un modulo che spegniamo, e perché", avvio: "Spegniamo " , righe: 2 },
      ],
      controlli: ["Il codice ISTAT ha sei cifre", "Ho scritto dove ho trovato i codici", "Abbiamo spento le parti che non servono"],
    },
    moduli: [
      [
        { min: 10, titolo: "Apertura", testo: "Proietta il file di esempio. «Quale riga fa comparire il nome del comune?»" },
        { min: 15, titolo: "Mini-lezione", testo: "Configurazione e codice sono cose separate. JSON: chiavi, valori, virgole." },
        { min: 25, titolo: "Raccolta su carta", testo: "Quattro gruppi: identità, geografia, moduli, chi siamo. Ogni gruppo verifica i dati di un altro." },
        { min: 5, titolo: "Chiusura", testo: "Si raccolgono le schede. Regola: un modulo acceso senza dati è peggio di uno spento." },
      ],
      [
        { min: 5, titolo: "Richiamo", testo: "Che cosa succede se il codice ISTAT è sbagliato?" },
        { min: 25, titolo: "La configurazione vera", testo: "Si compila il configuratore e si scarica comune.json. Le classi avanzate lo scrivono a mano e lo confrontano." },
        { min: 15, titolo: "Caricamento", testo: "Il docente sostituisce config/comune.json su GitHub. Vercel ricostruisce il sito." },
        { min: 10, titolo: "Confronto", testo: "Riprendi le cose da cambiare della lezione 5: quante sono risolte?" },
      ],
    ],
    ruoli: [
      { nome: "Identità", compito: "Nome, provincia, regione, codice ISTAT e catastale." },
      { nome: "Geografia", compito: "Coordinate del municipio, raggio della mappa, lato del mare." },
      { nome: "Moduli", compito: "Che cosa accendere e che cosa spegnere, con il motivo." },
      { nome: "Chi siamo", compito: "Nome della classe e della scuola, menzioni, disclaimer." },
    ],
    slide: [
      { titolo: "Configurare l'identità del comune", punti: ["Lezione 6"] },
      { titolo: "Un programma, tanti comuni", punti: ["Il codice resta uguale", "Cambia il file comune.json"] },
      { titolo: "JSON in tre regole", punti: ["Le chiavi stanno fra virgolette", "I valori sono testi, numeri, true o false, elenchi", "Niente virgola dopo l'ultimo elemento"] },
      { titolo: "Due codici da non confondere", punti: ["ISTAT di San Vincenzo: 049018", "Catastale di San Vincenzo: I390", "Lo zero iniziale conta"] },
      { titolo: "Accendere o spegnere", punti: ["Porto e balneazione: solo se c'è il mare", "Treni: solo se c'è una stazione", "Un modulo vuoto è peggio di uno spento"] },
      { titolo: "Da portare a casa", punti: ["Una configurazione sbagliata non dà errore.", "Dà un risultato plausibile ma falso."] },
    ],
    soluzioni: [
      { domanda: "Identità di San Vincenzo", risposta: "istat_code 049018, provincia LI, regione Toscana, miur_codice_catastale I390, farmacie_di_turno_cod 49018." },
      { domanda: "Geografia di San Vincenzo", risposta: "Centro mappa 43.1006, 10.5417. Lato del mare: west." },
      { domanda: "Se cambiasse solo il codice ISTAT?", risposta: "I numeri sarebbero di un altro comune, sotto il nome del nostro. Nessun messaggio d'errore: per questo si controlla /api/kpi." },
      { domanda: "Moduli per un comune di montagna senza ferrovia", risposta: "Spenti porto, balneazione, erosione costiera e treni. Accesi rifiuti ISPRA, defibrillatori, chi amministra, terremoti." },
    ],
  },
  {
    numero: 7,
    facile: [
      "Adesso il sito è della classe. Se un numero è sbagliato, dobbiamo accorgercene noi.",
      "Verificare vuol dire: prendo il numero, cerco la fonte primaria, confronto.",
      "Se i numeri sono diversi, guardo prima l'anno. Spesso la differenza è lì.",
      "Un sito deve funzionare per tutti, anche per chi usa solo la tastiera o ingrandisce il testo.",
    ],
    passi: [
      "Scegli un numero del cruscotto. Scrivi il valore e l'anno.",
      "Cerca lo stesso numero nella fonte primaria e confronta.",
      "Prova la pagina con il tasto Tab e con lo zoom al 200%. Scrivi che cosa non va.",
    ],
    link: [{ href: "/scuola/fonti", label: "Fonti spiegate per la classe" }, KIT, { href: "https://cruscotto-italia.dati.gov.it/data/territorio/049018.json", label: "Rifiuti e suolo di San Vincenzo con gli anni, in JSON" }],
    mappa: ["Numero sul cruscotto", "Fonte primaria", "Stesso anno?", "Stesso valore?", "Correggo o segnalo"],
    glossario: ["fonte-primaria", "endpoint", "metadato"],
    base: {
      titolo: "Controllo di un numero",
      campi: [
        { id: "indicatore", etichetta: "Che numero controllo", avvio: "Controllo " },
        { id: "valore", etichetta: "Valore sul cruscotto e anno" },
        { id: "fonte", etichetta: "Valore nella fonte primaria e anno" },
        { id: "esito", etichetta: "Coincidono?", avvio: "I due numeri " },
        { id: "perche", etichetta: "Se sono diversi, perché", avvio: "Forse perché ", righe: 2 },
        { id: "accesso", etichetta: "Che cosa non va con Tab o con lo zoom", avvio: "Ho notato che ", righe: 2 },
      ],
      controlli: ["Ho confrontato lo stesso anno", "Ho provato il tasto Tab", "Ho provato lo zoom al 200%", "La pagina dice che non è ufficiale"],
    },
    moduli: [
      [
        { min: 5, titolo: "Apertura", testo: "«Da adesso questo sito è nostro. Se un numero è sbagliato, tocca a noi accorgercene.»" },
        { min: 15, titolo: "Mini-lezione", testo: "Come si verifica un numero. Mostra il caso di Sassetta (soluzioni)." },
        { min: 30, titolo: "Controllo dei dati", testo: "Una sezione a gruppo. Livello base: un numero. Livello avanzato: tre." },
        { min: 5, titolo: "Chiusura", testo: "Quanti numeri coincidono? Si scrive il conto." },
      ],
      [
        { min: 5, titolo: "Richiamo", testo: "Le differenze trovate: erano dello stesso anno?" },
        { min: 20, titolo: "Accessibilità", testo: "Quattro prove: Tab, zoom 200%, testo delle immagini, contrasto." },
        { min: 10, titolo: "Menzioni", testo: "Fonti, progetto originale, disclaimer, nome della scuola." },
        { min: 20, titolo: "Che cosa ne facciamo", testo: "Errore di configurazione: si corregge. Errore del programma o della fonte: si scrive la segnalazione, che invia il docente." },
      ],
    ],
    ruoli: RUOLI,
    slide: [
      { titolo: "Verificare", punti: ["Lezione 7"] },
      { titolo: "Da adesso è nostro", punti: ["Se un numero è sbagliato, tocca a noi accorgercene"] },
      { titolo: "Come si verifica", punti: ["Valore mostrato e anno", "Valore alla fonte e anno", "Coincidono? Se no, perché?"] },
      { titolo: "Che cosa non torna?", punti: ["Sassetta: 30.103 abitanti", "Suvereto: 554 abitanti"] },
      { titolo: "Quattro prove di accessibilità", punti: ["Solo tasto Tab", "Zoom al 200%", "Testo alternativo delle immagini", "Contrasto"] },
      { titolo: "Da portare a casa", punti: ["Pubblicare un dato è prendersi la responsabilità che sia vero."] },
    ],
    soluzioni: [
      { domanda: "Il caso di Sassetta e Suvereto", risposta: "Il 22 dicembre 2026 la tabella Confronto di San Vincenzo dava 30.103 abitanti a Sassetta e 554 a Suvereto. I codici ISTAT erano sbagliati: 049017 è Rosignano Marittimo e 049019 è Sassetta, mentre Suvereto è 049020. Nessun errore a schermo: solo numeri di altri comuni." },
      { domanda: "Causa più probabile di una differenza", risposta: "Nell'ordine: anni diversi, definizioni diverse, configurazione sbagliata, errore del programma." },
      { domanda: "Esempio di segnalazione", risposta: "Titolo: «Confronto: popolazione errata per Sassetta». Mi aspettavo poche centinaia di abitanti. Ho visto 30.103. Come si riproduce: aprire la pagina Confronto. Fonte: ISTAT, popolazione residente." },
      { domanda: "Se tutto coincide", risposta: "È un buon risultato: quei numeri ora sono controllati, con data e fonte." },
    ],
  },
  {
    numero: 8,
    facile: [
      "Raccontare un dato vuol dire farlo capire a chi non lo conosce.",
      "Si parte da una domanda, non da un numero.",
      "Si dice il numero, che cosa significa e con che cosa lo confronto.",
      "Si dice anche che cosa non sappiamo. Rende il racconto più credibile.",
      "Alla fine si propone una cosa che si può fare davvero.",
    ],
    passi: [
      "Scegliete una domanda sul vostro comune.",
      "Compilate le sei mosse nella scheda.",
      "Provate ad alta voce con il cronometro: cinque minuti.",
    ],
    link: [{ href: "/scuola/data-report", label: "Modello del data report" }, { href: "/scuola/rubrica", label: "Rubrica: su che cosa sarete valutati" }],
    mappa: ["Domanda", "Dato", "Contesto", "Confronto", "Limite", "Proposta"],
    glossario: ["kpi", "riuso", "metadato"],
    base: {
      titolo: "La nostra storia in sei mosse",
      campi: [
        { id: "domanda", etichetta: "1. Domanda", avvio: "Ci siamo chiesti se ", righe: 2 },
        { id: "dato", etichetta: "2. Dato, con anno e fonte", avvio: "Il numero è " },
        { id: "contesto", etichetta: "3. Che cosa significa", avvio: "Vuol dire che ", righe: 2 },
        { id: "confronto", etichetta: "4. Confronto", avvio: "Rispetto a " , righe: 2 },
        { id: "limite", etichetta: "5. Che cosa non sappiamo", avvio: "Non sappiamo ", righe: 2 },
        { id: "proposta", etichetta: "6. Proposta", avvio: "Si potrebbe ", righe: 2 },
      ],
      controlli: ["Ogni numero ha anno e fonte", "Abbiamo detto una cosa che non sappiamo", "Abbiamo detto che il cruscotto non è ufficiale", "Stiamo in cinque minuti"],
    },
    moduli: [
      [
        { min: 10, titolo: "Apertura", testo: "«Cinque minuti davanti al sindaco: che cosa dite?»" },
        { min: 15, titolo: "Mini-lezione", testo: "Le sei mosse con l'esempio dei rifiuti. Che grafico scegliere." },
        { min: 25, titolo: "Preparazione", testo: "Scheda 8 e una sola slide: quella con il numero principale." },
        { min: 5, titolo: "Chiusura", testo: "Ogni gruppo legge la propria domanda." },
      ],
      [
        { min: 15, titolo: "Ultimi ritocchi", testo: "Prova con il cronometro." },
        { min: 30, titolo: "Presentazioni", testo: "Quattro gruppi da cinque minuti più due di commento con la rubrica. Se i gruppi sono di più serve un terzo modulo." },
        { min: 10, titolo: "Chiusura", testo: "Dove si presenta davvero? E si ripete l'autovalutazione della prima lezione." },
      ],
    ],
    ruoli: [
      { nome: "Regista", compito: "Tiene il filo delle sei mosse e il cronometro." },
      { nome: "Verificatore", compito: "Controlla che ogni numero abbia anno e fonte." },
      { nome: "Grafico", compito: "Prepara il grafico, con la conclusione nel titolo." },
      { nome: "Voce", compito: "Presenta. Meglio in due, un pezzo a testa." },
    ],
    slide: [
      { titolo: "Raccontare i dati", punti: ["Lezione 8"] },
      { titolo: "Cinque minuti davanti al sindaco", punti: ["Che cosa gli direste?"] },
      { titolo: "Sei mosse", punti: ["Domanda", "Dato", "Contesto", "Confronto", "Limite", "Proposta"] },
      { titolo: "Che grafico uso?", punti: ["Nel tempo: linea", "Pochi elementi: barre", "Una sola proporzione: un numero grande"] },
      { titolo: "Il titolo dice la conclusione", punti: ["No: «Raccolta differenziata»", "Sì: «San Vincenzo differenzia meno della metà dei rifiuti»"] },
      { titolo: "Da portare a casa", punti: ["Un dato che nessuno legge non ha cambiato niente."] },
    ],
    soluzioni: [
      { domanda: "Domanda", risposta: "Ci siamo chiesti se San Vincenzo produce davvero più rifiuti dei comuni vicini." },
      { domanda: "Dato", risposta: "1.380 kg per abitante. Fonte: ISPRA, tramite Cruscotto Italia. Anno 2024." },
      { domanda: "Contesto", risposta: "Si divide per i residenti, ma d'estate i rifiuti li fanno anche i turisti: ci sono 299 posti letto ogni 100 residenti (2025)." },
      { domanda: "Confronto", risposta: "Campiglia Marittima 500 kg, Castagneto Carducci 1.030 kg." },
      { domanda: "Limite", risposta: "Non abbiamo i rifiuti mese per mese, quindi non possiamo dire quanto pesa l'estate." },
      { domanda: "Proposta", risposta: "Chiedere al Comune di pubblicare i rifiuti raccolti ogni mese, in CSV." },
    ],
  },
];

export const DATA_REPORT: SchedaBase = {
  titolo: "Data report sul mio comune",
  campi: [
    { id: "comune", etichetta: "Comune e classe" },
    { id: "domanda", etichetta: "1. La domanda", avvio: "Volevamo capire se ", righe: 2 },
    { id: "numeri", etichetta: "2. Tre numeri, ognuno con anno e fonte", righe: 4 },
    { id: "confronto", etichetta: "3. Il confronto con altri due comuni e perché li abbiamo scelti", righe: 4 },
    { id: "significa", etichetta: "4. Che cosa significa", avvio: "Questi numeri dicono che ", righe: 3 },
    { id: "nonsignifica", etichetta: "5. Che cosa NON significa", avvio: "Non vuol dire che ", righe: 2 },
    { id: "manca", etichetta: "6. Che cosa manca e a chi lo abbiamo chiesto", righe: 3 },
    { id: "fonti", etichetta: "7. Fonti, con indirizzo e data in cui le abbiamo guardate", righe: 4 },
  ],
  controlli: ["Ogni numero ha anno e fonte, o diciamo che l'anno non è indicato", "I comuni confrontati sono simili", "Abbiamo scritto che cosa manca", "Un'altra coppia ha riletto il testo"],
};

export function didatticaByNumero(n: number): Didattica | undefined {
  return DIDATTICA.find((d) => d.numero === n);
}

for (const d of DIDATTICA) {
  d.moduli.forEach((m, i) => {
    const tot = m.reduce((a, t) => a + t.min, 0);
    if (tot !== 55) throw new Error(`Lezione ${d.numero}, modulo ${i + 1}: ${tot} minuti, attesi 55`);
  });
}
