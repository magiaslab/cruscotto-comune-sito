# Binario A — Leggere i dati

Quattro lezioni da due ore. Nessun account, nessun deploy: serve un browser e un foglio di calcolo.
Il cruscotto è l'oggetto di studio, non il prodotto.

**Prodotto finale del binario:** un data report sul proprio comune e una richiesta di accesso civico
generalizzato scritta dalla classe.

Ogni lezione ha due parti: la **guida per il docente** e la **scheda studente**, da stampare o
distribuire. Licenza CC BY-SA 4.0.

---
---

# Lezione 1 — Che cos'è un dato aperto

**Binario A · 120 minuti**

## Obiettivi

Al termine della lezione lo studente sa:

- distinguere un dato da un'informazione e da un'opinione;
- riconoscere le quattro condizioni che rendono un dato *aperto* (disponibile online, in formato
  leggibile da una macchina, con una licenza che ne consente il riuso, gratuito);
- leggere una licenza e dire che cosa può farci;
- collocare un dataset sulla scala delle cinque stelle;
- rispondere alla domanda "questo numero da dove viene?".

## Prerequisiti

Nessuno.

## Materiali

Proiettore o LIM · un dispositivo ogni due studenti (va bene lo smartphone) · scheda studente 1 ·
kit dati offline (piano B se la rete non regge).

## Svolgimento

**Apertura — 10 minuti.**
Apri il cruscotto di San Vincenzo e proiettalo. Non spiegare niente. Chiedi soltanto:
*«Questo numero — 6.342 abitanti — chi lo ha scritto? Come faccio a sapere che è vero? Di quando è?»*
Raccogli le risposte alla lavagna senza correggerle. Tornerai su quella lavagna in chiusura.

**Mini-lezione — 25 minuti.**
Tre concetti, non uno di più.

1. **Dato, informazione, opinione.** «6.342» è un dato. «San Vincenzo è un comune piccolo» è
   un'informazione: qualcuno ha confrontato il dato con qualcosa. «San Vincenzo è troppo piccolo»
   è un'opinione. Il percorso lavora sul passaggio dal primo al secondo, e sul riconoscere quando
   qualcuno ha fatto di nascosto il salto al terzo.

2. **Che cosa rende un dato *aperto*.** Non basta che sia online. Servono quattro cose insieme:
   sta su internet e si scarica; è in un formato che una macchina può leggere (CSV sì, la
   fotografia di una tabella no); ha una licenza che dice esplicitamente che puoi riusarlo; non
   costa nulla. Un PDF pubblicato sul sito del comune è pubblico, ma non è aperto.

3. **Le cinque stelle.** La scala di Tim Berners-Lee, spiegata con esempi presi dal comune:
   ★ un PDF del bilancio sul sito · ★★ lo stesso bilancio in Excel · ★★★ in CSV, formato non
   proprietario · ★★★★ con un indirizzo web stabile per ogni voce · ★★★★★ collegato ad altri dati
   aperti. Il salto che conta davvero, a scuola, è quello dalla prima alla terza stella.

Sulle licenze bastano tre nomi: **CC0** (fai quello che vuoi), **CC BY** (fai quello che vuoi,
citando la fonte), **ODbL** (fai quello che vuoi, ma se ridistribuisci lo fai con la stessa
licenza — è quella di OpenStreetMap). E una regola: *se la licenza non è scritta da nessuna parte,
il dato non è riusabile*, anche se è online.

**Esempio guidato, prima dell'attività.** Aprite insieme
`https://cruscotto-italia.dati.gov.it/data/demografia/049018.json`: è la popolazione di San Vincenzo.
`_source` dice chi conta, `_riferimento` a quando si riferisce, `popolazione_totale` è il numero. La licenza
(CC BY 4.0) è nella pagina delle API, `https://cruscotto-italia.dati.gov.it/api.html`. Se la rete cade, usate il CSV del kit.

**Attività — 55 minuti — "Caccia al dato".**
A coppie. Consegna sulla scheda studente 1.

Ogni coppia cerca su [dati.gov.it](https://www.dati.gov.it/) un dataset che riguardi il proprio
comune (o, se il comune è piccolo e non compare, la propria provincia o regione) e compila la
scheda: titolo, ente che lo pubblica, data dell'ultimo aggiornamento, formato, licenza, quante
stelle, e una frase su che cosa ci si potrebbe fare.

Passa fra i banchi. La domanda giusta da fare a chi si blocca non è «hai trovato?» ma
**«di quando è quel dato?»**.

**Confronto — 20 minuti.**
In plenaria, tre colonne alla lavagna: *dataset trovati* · *aggiornati negli ultimi 12 mesi* ·
*davvero riusabili (formato + licenza)*. Il conto finale sarà molto più basso del primo. È il
risultato didattico della lezione, e non va addolcito.

**Chiusura — 10 minuti.**
Torna alla lavagna dell'apertura e rispondi alle domande di inizio lezione con quello che ora la
classe sa. Frase da portare a casa:

> Un dato non è aperto perché è online. È aperto se qualcuno ti ha dato il permesso di riusarlo,
> e te lo ha dato in un formato che si può usare.

## Cosa può andare storto

- **Il portale è lento o il comune non ha dataset propri.** È normalissimo, soprattutto sotto i
  5.000 abitanti. Trasformalo in contenuto: *perché il nostro comune non pubblica dati?* Ripiega su
  provincia e regione, e annota la domanda: tornerà nella lezione 4.
- **La rete non regge 13 ricerche simultanee.** Usa il kit dati offline: le schermate e i CSV già
  scaricati bastano per l'attività.
- **Qualcuno trova un dataset senza licenza dichiarata.** È il caso più istruttivo di tutti. Fallo
  presentare per primo nel confronto.

## Compito

Trovare su un giornale, un telegiornale o un social un grafico o un numero riferito a un territorio
e scrivere tre righe: da quale dato viene, chi lo ha prodotto, a che periodo si riferisce. Se non si
riesce a rispondere, scrivere che non è stato possibile: è una risposta valida e frequente.

## Collegamenti

Educazione civica (cittadinanza digitale) · italiano · informatica · DigComp area 1.1 e 1.2.

---

## Scheda studente 1 — Caccia al dato

**Nomi:** ………………………………………  **Classe:** ………  **Data:** ………

Cerca su `dati.gov.it` un dataset che riguardi il tuo comune, la tua provincia o la tua regione.
Poi compila la scheda.

| Domanda | Risposta |
|---|---|
| Titolo del dataset | |
| Chi lo pubblica (ente) | |
| A che periodo si riferisce il dato | |
| Data dell'ultimo aggiornamento | |
| In che formato si scarica | |
| Che licenza ha | |
| Quante stelle (1–5) e perché | |
| Che cosa ci potresti fare | |

**Rispondi in una riga ciascuna:**

1. Il dato è leggibile da un programma o solo da una persona? Come lo hai capito?
   …………………………………………………………………………

2. Se domani volessi pubblicare questo dato sul tuo sito, potresti? Che cosa dovresti scrivere?
   …………………………………………………………………………

3. Quanto è vecchio il dato più recente che hai trovato?
   …………………………………………………………………………

4. C'è qualcosa che ti aspettavi di trovare e non c'era? Che cosa?
   …………………………………………………………………………

> **Attenzione.** Se non trovi la licenza scritta da nessuna parte, la risposta corretta non è
> «libera»: è «non dichiarata». Sono due cose molto diverse.

---
---

# Lezione 2 — Dove stanno i dati del tuo comune

**Binario A · 120 minuti**

## Obiettivi

Al termine della lezione lo studente sa:

- nominare le principali fonti pubbliche italiane e dire che cosa produce ciascuna;
- distinguere una fonte primaria da una derivata;
- leggere i metadati di un dataset: periodo di riferimento, granularità, frequenza di aggiornamento;
- capire la differenza fra un dato *aggiornato* e un dato *recente*.

## Prerequisiti

Lezione 1.

## Materiali

Proiettore · un dispositivo ogni due studenti · scheda studente 2 · la pagina
[Fonti](https://www.cruscottocomune.it/fonti) del progetto · kit dati offline.

## Svolgimento

**Apertura — 10 minuti.**
Proietta la pagina Fonti del cruscotto. È una tabella lunga e un po' ostica: va bene così.
Domanda: *«Quante di queste fonti conoscevate? Chi pensate che paghi per produrre questi dati?»*
La risposta — le paghiamo noi, sono già nostre — è il motivo per cui esiste il diritto di riusarle.

**Mini-lezione — 25 minuti.**
Presenta le fonti raggruppandole per *chi produce cosa*, non per argomento.

| Chi | Che cosa produce | Dove si guarda |
|---|---|---|
| **ISTAT** | Popolazione, famiglie, istruzione, occupazione, redditi. Il censimento permanente | `esploradati.istat.it` |
| **AgID — Cruscotto Italia** | KPI comunali già filtrati per codice ISTAT: demografia, economia, scuole, finanza, turismo | `cruscotto-italia.dati.gov.it` |
| **OpenStreetMap** | Mappe, strade, civici, farmacie, percorsi. Prodotto dai volontari, non da un ente | `openstreetmap.org` |
| **MIM** | Anagrafe delle scuole, edilizia scolastica | Dati aperti del Ministero |
| **ISPRA** | Rifiuti, consumo di suolo, ambiente | `catasto-rifiuti.isprambiente.it` |
| **Agenzia delle Entrate** | Quotazioni immobiliari OMI | Osservatorio del mercato immobiliare |
| **Protezione Civile** | Allerte meteo-idrogeologiche | Bollettini nazionali e regionali |
| **Il tuo Comune** | Delibere, bilanci, calendario rifiuti, eventi | Sito istituzionale, sezione Amministrazione trasparente |

Poi i tre concetti che servono per l'attività:

- **Fonte primaria e fonte derivata.** L'ISTAT produce il dato sulla popolazione; il cruscotto lo
  mostra. Se il numero è sbagliato nel cruscotto può essere colpa di chi lo mostra, ma se è
  sbagliato all'origine nessuno se ne accorge. Risalire sempre alla primaria.
- **Granularità.** Lo stesso fenomeno può essere disponibile per regione, per provincia, per comune
  o per sezione di censimento. Più si scende, più il dato è utile e più è raro.
- **Latenza.** Il censimento è annuale, ma i risultati escono con uno o due anni di ritardo. Un
  dato pubblicato oggi può riferirsi a due anni fa. *Aggiornato* significa "pubblicato di recente";
  *recente* significa "riferito a un periodo vicino". Non sono la stessa cosa, e questa confusione è
  all'origine di metà degli errori che si leggono in giro.

**Attività — 55 minuti — "Schedare tre fonti".**
A gruppi di tre. Ogni gruppo prende tre fonti diverse dall'elenco (assegnale tu, così sono coperte
tutte) e per ciascuna compila la scheda studente 2, cercando i dati del **proprio** comune.

**Confronto — 20 minuti.**
Ogni gruppo presenta la fonte più sorprendente delle tre in un minuto. Poi due domande alla classe:
*qual è il dato più vecchio che abbiamo trovato?* e *quale fonte era più difficile da usare?*
Annota le risposte: servono nella lezione 4.

**Chiusura — 10 minuti.**

> Il dato più recente che riesci a trovare quasi mai è di oggi. Sapere di quando è vale quanto
> sapere quanto vale.

## Cosa può andare storto

- **I siti cambiano.** Alcuni portali istituzionali si riorganizzano senza preavviso. Verifica i
  link il giorno prima e tieni pronto il kit offline.
- **Un gruppo si perde nella navigazione di `esploradati.istat.it`.** Non è colpa loro: dai un
  percorso pre-scritto (l'indicatore esatto da cercare) invece di lasciarli liberi.
- **Un gruppo finisce in venti minuti.** Consegna extra: trovare lo *stesso* indicatore su due
  fonti diverse e verificare se coincidono. Spesso non coincidono, ed è la scoperta migliore della
  giornata.

## Compito

Trovare sul sito del proprio comune la sezione *Amministrazione trasparente* e scrivere tre dati
che ci sono e tre che non ci sono.

## Collegamenti

Geografia · statistica · educazione civica · informatica · DigComp area 1.1, 1.2, 1.3.

---

## Scheda studente 2 — Scheda fonte

*Compila una scheda per ciascuna delle tre fonti assegnate.*

**Nomi:** ………………………………………  **Fonte n.** ……

| Domanda | Risposta |
|---|---|
| Nome della fonte | |
| Ente che la produce | |
| Che cosa contiene sul mio comune | |
| Granularità (regione / provincia / comune / sezione) | |
| Periodo del dato più recente disponibile | |
| Ogni quanto viene aggiornata | |
| Formato scaricabile | |
| Licenza | |
| È una fonte primaria o derivata? | |

**Il numero che ho trovato**

Scegli **un** indicatore concreto sul tuo comune e trascrivilo:

- Indicatore: ……………………………………………
- Valore: …………………  Anno di riferimento: …………………
- Indirizzo web esatto da cui l'hai preso: ……………………………………………

**Due domande**

1. Quanti anni sono passati fra il periodo del dato e oggi?
   …………………………………………………………………………

2. Se un giornale scrivesse oggi questo numero al presente, sarebbe corretto? Perché?
   …………………………………………………………………………

---
---

# Lezione 3 — Leggere un cruscotto senza farsi fregare

**Binario A · 120 minuti**

## Obiettivi

Al termine della lezione lo studente sa:

- scomporre un indicatore nei suoi elementi (che cosa si conta, su che cosa si divide, in che
  periodo, secondo quale fonte);
- scegliere comuni comparabili per un confronto;
- riconoscere le trappole più comuni: percentuali su numeri piccoli, media confusa con mediana,
  asse verticale troncato, periodo scelto ad arte;
- riscrivere un titolo tendenzioso in forma corretta.

## Prerequisiti

Lezioni 1 e 2.

## Materiali

Proiettore · un dispositivo ogni due studenti · foglio di calcolo · scheda studente 3 ·
cruscotto di San Vincenzo e cruscotti di altri comuni (o kit dati offline).

## Svolgimento

**Apertura — 10 minuti.**
Proietta un KPI reale del cruscotto: *indice di turisticità 299,3 per 100 abitanti* (San Vincenzo, 2025). Chiedi:
*«Che cosa significa esattamente? Che cosa NON significa?»* Lascia sbagliare. Quasi sempre qualcuno
dirà «ci sono 299 turisti ogni 100 abitanti», che è falso: sono posti letto (18.980 divisi per 6.342
residenti), non persone. È l'errore su cui si costruisce tutta la lezione.

**Mini-lezione — 25 minuti.**

**Anatomia di un indicatore.** Ogni KPI ha quattro parti, e se ne manca una il numero non è
leggibile: *numeratore* (che cosa conto), *denominatore* (su che cosa lo divido), *periodo*,
*fonte*. Fai l'esercizio a voce su tre KPI del cruscotto.

**Le quattro trappole.**

1. **Percentuali su numeri piccoli.** In un comune di 6.000 abitanti, «+10% di nuove imprese» può
   voler dire tre partite IVA. La percentuale nasconde la dimensione: chiedi sempre il valore
   assoluto accanto.
2. **Media contro mediana.** Il cruscotto mostra il reddito **medio**. La mediana, cioè il valore
   che divide a metà i contribuenti, sarebbe spesso più informativa, perché pochi redditi molto grandi
   spostano la media. Esempio da lavagna: dieci persone, nove prendono 20.000 e una 500.000. Media 68.000,
   mediana 20.000. Quale racconta meglio il paese?
3. **L'asse troncato.** Un grafico che parte da 45% invece che da 0% trasforma una variazione di
   due punti in una montagna. Mostrane uno, poi lo stesso ridisegnato bene.
4. **Il periodo scelto ad arte.** Con la stessa serie storica si dimostra crescita o calo,
   scegliendo dove far partire il grafico. È la trappola più usata nel dibattito pubblico.

**Comparabilità.** Confrontare il proprio comune con il capoluogo non dice niente. Servono comuni
simili per popolazione, collocazione (costa/interno/montagna) e vocazione economica. Definire i
criteri *prima* di scegliere è metà del lavoro.

**Attività A — 30 minuti — "Tre comuni".**
A coppie. Scegliere tre comuni comparabili (criteri scritti sulla scheda) e confrontare cinque
indicatori: popolazione, reddito medio, raccolta differenziata, consumo di suolo, copertura FTTH.
Compilare la tabella e scrivere una frase di commento per ciascun indicatore. La frase deve
contenere il periodo del dato.

**Attività B — 25 minuti — "Il KPI ingannevole".**
Ogni coppia prende **uno** degli indicatori appena raccolti e scrive due titoli da giornale:
uno tendenzioso ma tecnicamente non falso, e uno corretto. Poi li scambia con un'altra coppia, che
deve indovinare quale sia quale e spiegare perché.

**Confronto — 20 minuti.**
Si leggono ad alta voce i titoli migliori. La domanda che chiude ogni lettura è sempre la stessa:
*«che cosa hai dovuto togliere per renderlo tendenzioso?»* Quasi sempre: il denominatore, il
periodo, o il confronto.

**Chiusura — 10 minuti.**

> Ogni numero ha un denominatore. Se non lo trovi, non è un numero: è uno slogan.

## Cosa può andare storto

- **Gli studenti scelgono comuni non comparabili** (il proprio contro Milano). Non correggerlo
  subito: lascia fare il confronto e poi chiedi che cosa hanno imparato. Impareranno il criterio
  sbagliando, e se lo ricorderanno.
- **Un indicatore non è disponibile per uno dei tre comuni.** Ottimo: è un dato mancante, si annota
  e si porta alla lezione 4.
- **Il foglio di calcolo diventa il problema.** Se la classe non lo padroneggia, fai fare la tabella
  su carta. L'obiettivo è il ragionamento, non lo strumento.

## Compito

Cominciare il data report con il modello (`/scuola/data-report`): la domanda, tre numeri con anno e
fonte, il confronto. Chi vuole porta anche un grafico che usa una delle quattro trappole.

## Collegamenti

Matematica e statistica · italiano (testo argomentativo) · educazione civica · arte e immagine
(visualizzazione) · DigComp area 1.2 e 3.1.

---

## Scheda studente 3 — Confronto fra tre comuni

**Nomi:** ………………………………………  **Data:** ………

**I miei criteri di scelta.** Ho scelto questi tre comuni perché sono simili per:

☐ popolazione  ☐ posizione (costa / interno / montagna)  ☐ economia prevalente  ☐ altro: ………

| Indicatore | Comune 1 …………… | Comune 2 …………… | Comune 3 …………… | Anno del dato |
|---|---|---|---|---|
| Popolazione | | | | |
| Reddito medio | | | | |
| Raccolta differenziata (%) | | | | |
| Consumo di suolo | | | | |
| Copertura FTTH (%) | | | | |

**Una frase per indicatore** (deve contenere l'anno del dato):

1. …………………………………………………………………………
2. …………………………………………………………………………
3. …………………………………………………………………………
4. …………………………………………………………………………
5. …………………………………………………………………………

**Il KPI ingannevole**

Indicatore scelto: ……………………………………………

- Titolo **tendenzioso** (vero ma fuorviante): ……………………………………………
- Titolo **corretto**: ……………………………………………
- Che cosa ho dovuto togliere per renderlo tendenzioso: ……………………………………………

**Un dato che non sono riuscito a trovare per tutti e tre i comuni:**
…………………………………………………………………………

---
---

# Lezione 4 — Il dato che manca

**Binario A · 120 minuti**

## Obiettivi

Al termine della lezione lo studente sa:

- valutare la qualità di un dato su quattro criteri: completezza, accuratezza, tempestività,
  coerenza;
- distinguere gli obblighi di pubblicazione dal diritto di accesso;
- spiegare che cos'è l'accesso civico generalizzato e chi può esercitarlo;
- scrivere una richiesta di accesso civico corretta e indirizzarla all'ufficio giusto.

## Prerequisiti

Lezioni 1–3. Serve l'elenco dei dati mancanti raccolto nelle lezioni precedenti.

## Materiali

Proiettore · modello di richiesta (file `05-modelli-e-kit.md`) · sito del proprio comune, sezione
Amministrazione trasparente · scheda studente 4.

## Svolgimento

**Apertura — 10 minuti.**
Rileggi alla classe l'elenco dei dati che nelle lezioni scorse *non* si sono trovati. Domanda:
*«Chi dice che questi dati non esistono? Forse esistono e non sono pubblicati. Che differenza fa?»*

**Mini-lezione — 30 minuti.**

**Qualità del dato: quattro criteri.** *Completezza* (ci sono tutti i casi o solo alcuni?),
*accuratezza* (il valore è giusto?), *tempestività* (quanto tempo passa fra il fatto e la
pubblicazione?), *coerenza* (lo stesso dato è uguale in due fonti diverse?). Applicali a voce a un
dato raccolto nella lezione 3.

**Tre strade diverse, che spesso si confondono.**

| | Che cos'è | Quando si usa |
|---|---|---|
| **Amministrazione trasparente** | Documenti che la PA *deve* pubblicare per legge | Prima di chiedere: guarda se c'è già |
| **Accesso civico semplice** | Chiedere la pubblicazione di un documento che doveva esserci e non c'è | Il documento è fra quelli obbligatori ma manca |
| **Accesso civico generalizzato (FOIA)** | Chiedere dati e documenti *anche* non soggetti a pubblicazione obbligatoria | Tutto il resto |

**L'accesso civico generalizzato** è previsto dall'art. 5, comma 2 del D.lgs. 33/2013, come
modificato dal D.lgs. 97/2016. In pratica:

- lo può chiedere **chiunque**, senza dover dimostrare un interesse, e **senza motivare** la
  richiesta (comma 3);
- **è gratuito**; si paga solo l'eventuale rimborso dei costi di riproduzione su carta (comma 4);
- se ci sono **controinteressati**, l'ufficio li avvisa: hanno 10 giorni per opporsi e il termine
  resta sospeso fino a un massimo di 10 giorni (comma 5);
- l'amministrazione deve rispondere con un **provvedimento espresso e motivato entro 30 giorni**
  (comma 6);
- può rifiutare, ma solo richiamando uno dei limiti dell'**art. 5-bis** (per esempio la protezione
  dei dati personali o la sicurezza) e spiegando quale pregiudizio concreto ne deriverebbe;
- in caso di diniego, differimento o silenzio si può chiedere il **riesame** al Responsabile della
  prevenzione della corruzione e della trasparenza (RPCT), che decide entro 20 giorni (comma 7).

Dillo chiaramente alla classe: **è un diritto, non un favore**. E il fatto che quasi nessuno lo
eserciti è esattamente il motivo per cui vale la pena esercitarlo a scuola.

**Attività — 50 minuti — "Scriviamo la richiesta".**

*Fase 1 (15 min).* La classe sceglie insieme che cosa chiedere. Criteri: deve essere un dato che
riguarda il comune, che serve al cruscotto, che non è già pubblicato, e formulato in modo preciso.
Esempi che funzionano bene: il calendario della raccolta rifiuti in formato riutilizzabile; l'elenco
degli alberi di proprietà comunale; le spese del comune per capitolo negli ultimi tre anni; i punti
di accesso wifi pubblici; l'elenco degli immobili comunali.

*Fase 2 (25 min).* A gruppi, ciascuno scrive una bozza usando il modello. Poi si sceglie o si
fonde nella versione della classe.

*Fase 3 (10 min).* Si individua il destinatario: la PEC del comune (sta sul sito istituzionale,
oppure su IPA), l'ufficio competente e, per conoscenza, l'RPCT.

**Confronto e decisione — 20 minuti.**
La classe decide se inviarla davvero. Consigliamo di farlo, con la firma del docente o del
dirigente. Spiega che cosa succede dopo: 30 giorni, una risposta, un rifiuto motivato o — la
possibilità più istruttiva di tutte — il silenzio. Qualunque cosa arrivi, sarà materiale della
lezione 8.

**Chiusura — 10 minuti.**

> I dati che mancano non sono un destino. Sono una richiesta che nessuno ha ancora scritto.

## Cosa può andare storto

- **La classe sceglie una richiesta troppo vaga** («tutti i dati del comune»). Rimandala indietro:
  una richiesta generica è la più facile da rifiutare, e imparare a essere precisi è metà
  dell'obiettivo.
- **Qualcuno propone di chiedere dati personali** (per esempio l'elenco dei residenti). È
  l'occasione perfetta per parlare dei limiti: il diritto di accesso finisce dove comincia la
  protezione dei dati personali.
- **Il dirigente non autorizza l'invio.** Fai comunque scrivere la richiesta e discuterne: il
  prodotto didattico c'è lo stesso. Ma prova a chiedere prima, con la richiesta già pronta in mano:
  è molto più facile ottenere un sì su un testo scritto bene che su un'idea.
- **La risposta arriva dopo la fine del percorso.** Succede spesso. Prevedilo: prendi l'impegno di
  comunicarla alla classe quando arriva, anche a percorso concluso.

## Compito

Completare il data report con la parte «che cosa manca e a chi lo abbiamo chiesto». È il prodotto
finale del binario A.

## Collegamenti

Diritto ed economia · educazione civica (Costituzione, trasparenza) · italiano (testo funzionale) ·
DigComp area 1.3 e 2.

---

## Scheda studente 4 — La richiesta

**Nomi:** ………………………………………  **Data:** ………

**Passo 1 — Il dato che manca**

- Che cosa vorremmo sapere: ……………………………………………
- Perché serve: ……………………………………………
- Ho verificato che non è già pubblicato su *Amministrazione trasparente*: ☐ sì
- Indirizzo della pagina che ho controllato: ……………………………………………

**Passo 2 — Rendere la richiesta precisa**

Riscrivi la richiesta rispondendo a queste quattro domande. Una richiesta vaga è la più facile da
rifiutare.

| | |
|---|---|
| **Che cosa** chiedo esattamente | |
| A **quale periodo** si riferisce | |
| In **quale formato** lo voglio (CSV, foglio di calcolo, elenco) | |
| A **quale ufficio** lo chiedo | |

**Passo 3 — Il testo**

*(usa il modello, poi trascrivi qui la frase centrale della richiesta)*

«Ai sensi dell'art. 5, comma 2 del D.lgs. 33/2013, chiedo …………………………………………»

**Passo 4 — Verifica prima dell'invio**

☐ Non chiedo dati personali di singole persone
☐ Ho indicato un periodo preciso
☐ Ho indicato il formato in cui voglio i dati
☐ Ho trovato la PEC del comune
☐ Non ho scritto perché mi serve *(non è obbligatorio, ma se lo scrivo devo sapere che non è un
requisito: il diritto non dipende dalla motivazione)*

**Che cosa succede adesso**

- Data di invio: ……………………
- Scadenza dei 30 giorni: ……………………
- Risposta ricevuta il: ……………………  ☐ accolta  ☐ rifiutata  ☐ nessuna risposta
- Se rifiutata, con quale motivazione: ……………………………………………

---

*Materiali del progetto [Cruscotto Comune](https://www.cruscottocomune.it/). Licenza CC BY-SA 4.0.
Progetto indipendente, non ufficiale.*
