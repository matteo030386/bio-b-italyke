# Bio&B Italyke - sito web

Sito statico per Bio&B Italyke, country house biosostenibile a Viterbo, sviluppato in HTML, CSS e JavaScript senza framework.

## Link

- Repository GitHub: https://github.com/matteo030386/bio-b-italyke
- Sito pubblicato con GitHub Pages: https://www.bb-italyke.com/
- Booking engine Amenitiz: https://bio-b-italyke.amenitiz.io/it/booking/room#DatesGuests-BE

## Struttura pagine

- `index.html`: homepage con video hero, sezioni principali, CTA prenotazione e racconto visuale social.
- `antiqua.html`: seconda struttura del gruppo, un appartamento nel centro storico di Viterbo con terrazza, galleria, prenotazione condivisa e contatti diretti. Disponibile in italiano, inglese e cinese semplificato.
- `camere.html`: camere, servizi, slider immagini e colazione bio.
- `esperienze.html`: esperienze, vasca, sapori locali, benessere e CTA finale.
- `colazione.html`: app ospiti per comporre la colazione, controllare la distinta e inviare l'ordine via WhatsApp.
- `gruppi-eventi.html`: affitto dell'intera location per gruppi, ritiri, famiglie e piccoli eventi.
- `territorio.html`: Tuscia, Viterbo, borghi, terme e itinerari.
- `contatti.html`: recapiti e form che apre WhatsApp con messaggio precompilato.
- `faq.html`: risposte strutturate su camere, colazione, gruppi, esperienze e prenotazione.
- `privacy-policy.html`, `cookie-policy.html`: informative e gestione del consenso al booking esterno.
- `sitemap.html`, `sitemap.xml`: mappa navigabile del sito e indice per i motori di ricerca.
- `prenotazione.html`: pagina dedicata al booking engine Amenitiz in iframe.
- `prenota.html`: copia mantenuta per compatibilita con eventuali link precedenti.
- `en/`, `zh/`, `ja/`: versioni in inglese, cinese semplificato e giapponese. La navigazione giapponese rimanda alla pagina inglese di Antiqua.

## Asset principali

- `assets/css/styles.css`: stile globale, layout responsive, animazioni, overlay e gestione UI.
- `assets/js/main.js`: menu, slider, reveal allo scroll, parallax, form WhatsApp.
- Homepage ispirata alla gerarchia fotografica di Casa Angelina: video iniziale senza testo sovrapposto e slider con transizione a maschera, immagini pulite e didascalie editoriali separate sotto la fotografia.
- Anche le pagine Camere, Esperienze, Gruppi, Tuscia e Contatti separano completamente le fotografie di apertura dai testi, con una transizione a maschera e una fascia editoriale chiara sottostante.
- La fotografia “Camere 8” apre la pagina Camere e lo slider della homepage; usa sorgenti WebP responsive ad alta qualità fino a 2400 px, ricavate dall'originale 3000×2000 px.
- Dopo le esperienze in homepage, una fascia “Italyke nel mondo” mostra cinque orologi minimali senza quadrante, con tre lancette e l'ora locale reale di Viterbo, New York, Londra, Tokyo e Sydney.
- Il footer mobile centra copyright, link legali e icone social; la favicon usa il logo Italyke bianco su fondo marrone.
- La lancetta dei secondi degli orologi internazionali usa un'animazione continua e un perno centrale unico, ottimizzati anche per i browser mobili.
- Il video di apertura usa la versione stabilizzata con Topaz Video AI, accelerata a 2× e ottimizzata per il web in H.264 BT.709, 816×572 a 30 fps, senza audio e con poster dedicato.
- La hero è full screen e usa `object-fit: cover`, senza bande laterali o sfondo sfocato.
- Il color grading usa la LUT open source MIT `Sony_A7III_HLG3_BT2020_To_Rec709_Filmic` del progetto `cgardev/cameraluts`, con alte luci compresse, ombre sollevate e saturazione moderata.
- Il video della pagina gruppi è presentato in un riquadro rettangolare, senza cornice ad arco.
- `assets/fonts/`: font locali in stile Casa Angelina.
- `assets/img/logo.png`: logo usato nel menu e nel footer.
- `assets/img/sito-pubblicato/Immagini def/`: immagini selezionate usate nelle pagine.
- `assets/img/optimized/`: versioni WebP leggere e responsive delle immagini effettivamente caricate dal sito (`720w`, `1100w`, `1400w`).
- `assets/img/antiqua/`: foto originali della [galleria Wix di Bio&B Antiqua](https://sbruzzico.wixsite.com/italykeorganicfarm/bbantiqua), ottimizzate in WebP responsive, e anteprima Open Graph.
- `assets/img/seo/`: immagini Open Graph 1200x630 per anteprime social e SEO.
- `assets/img/generated/`: visuali editoriali generate a partire dalle fotografie reali di Italyke e della Tuscia.
- `assets/video/`: sorgenti video hero, versioni web leggere e poster homepage.

## Funzionalita implementate

- Header fisso con menu laterale arrotondato.
- Footer con logo, contatti, link navigazione e pulsante "prenota online" in tutte le pagine.
- Homepage con video hero, testi ad alto contrasto e CTA verso prenotazione.
- Video hero desktop/mobile ottimizzato per il web, con poster piu leggero, playback rallentato, sorgenti native nel markup e caricamento piu affidabile su mobile e iOS.
- Immagini delle pagine collegate a versioni WebP responsive con `srcset`, `sizes` e lazy loading dove possibile.
- Slider immagini in stile Casa Angelina.
- Effetto parallax leggero sulle immagini.
- Parallax disattivato su mobile stretto per mantenere lo scroll fluido.
- Effetto di comparsa/scomparsa delle foto durante lo scroll.
- Rifiniture mobile: dock azioni rapido con pulsanti iconici, gallerie verticali senza scroll orizzontale, micro-interazioni menu e pulsante telefono compatto "chiama".
- Header desktop con CTA "prenota online" piu visibile.
- Pagina prenotazione con header scuro dedicato: menu, email e telefono restano bianchi sopra il booking engine Amenitiz.
- Metadata SEO completi, canonical, social preview e dati strutturati con enfasi su gruppi e intera location.
- Booking engine Amenitiz incorporato in `prenotazione.html`.
- Fallback link per aprire Amenitiz in nuova scheda.
- Form contatti che apre WhatsApp con dati del modulo gia compilati.
- Bio&B Antiqua usa la stessa pagina di prenotazione Amenitiz di Bio&B Italyke in ogni lingua disponibile. WhatsApp ed email restano disponibili per preventivi e informazioni sul soggiorno.
- Font locali Cormorant Infant e Italiana, ispirati alla direzione tipografica di Poderaccio Bolsena.
- Banner preferenze che carica il booking Amenitiz solo dopo il consenso.
- FAQ con dati strutturati `FAQPage` e nuove pagine informative collegate nel footer.
- Video verticale per gruppi e video massaggi in H.264 con `faststart`, poster e caricamento su richiesta.
- Sezione massaggi in homepage con otto trattamenti disponibili, senza riferimenti al fornitore esterno.
- Sezione social editoriale in homepage con invito a fotografare il soggiorno e taggare `@bbitalyke`, senza widget o script esterni.
- Layout responsive mobile-first.
- Selettore lingua testuale `IT · EN · 中文 · 日本語` nel footer e nell'app colazione, senza bandiere.
- URL multilingua separati, canonical dedicati, collegamenti `hreflang` reciproci e sitemap XML con tutte le varianti linguistiche.
- Font e spaziature specifici per cinese e giapponese; cookie, contatti WhatsApp, booking e app colazione localizzati.

## Pubblicazione

Il repository locale e collegato a:

```bash
origin https://github.com/matteo030386/bio-b-italyke.git
```

Il sito e pubblicato tramite GitHub Pages da:

- branch: `main`
- path: `/`
- dominio principale: `https://www.bb-italyke.com/`
- dominio registrato e DNS gestiti su Wix; `www` punta a GitHub Pages e il dominio apex reindirizza a `www`.

Per pubblicare modifiche future:

```bash
git status
git add -A
git commit -m "Descrizione modifica"
git push
```

GitHub Pages ricostruira automaticamente il sito dopo il push.

## Note operative

- Non eliminare `prenotazione.html`: e la pagina usata dai pulsanti "prenota online".
- `prenota.html` e mantenuta come alias/copia di sicurezza.
- `prenota.html` ha canonical verso `prenotazione.html` ed e impostata `noindex` per evitare duplicati SEO.
- Aggiornare sempre questo `README.md` quando cambia struttura, asset, UX, SEO, pubblicazione o una regola operativa del progetto.
- La sezione social usa un visual editoriale stabile e leggero; non aggiungere widget Instagram se appesantiscono il caricamento.
- Dopo modifiche a CSS, JavaScript, video o immagini hero, aggiornare la query anti-cache nei riferimenti HTML, per esempio `?v=YYYYMMDD-descrizione`.
- Il video hero della homepage usa una sorgente mobile verticale e una sorgente desktop in `index.html`; mantenere `movflags +faststart`, profilo H.264 compatibile e tag colore `bt709` nelle versioni web per non peggiorare l'avvio su mobile e iOS.
- Canonical, robots, sitemap e dati strutturati sono allineati al dominio principale `https://www.bb-italyke.com/`.
- Quando cambia un testo o un collegamento di navigazione, aggiornare anche le pagine corrispondenti in `en/`, `zh/` e `ja/` e mantenere coerenti gli `hreflang`.
- Le immagini del vecchio sito non selezionate sono escluse dal repository tramite `.gitignore`.
- I video originali `assets/video/italyke-sponsor-hero.mp4` e `assets/video/italyke-sponsor-mobile.mp4` restano come sorgenti; il sito carica le versioni web `*-web.mp4`.
- Per cambiare l'URL Amenitiz, aggiornare iframe e link fallback in `prenotazione.html` e, se necessario, anche in `prenota.html`.

## Ultimo stato pubblicato

- Bio&B Antiqua: nuova pagina editoriale, richiamo nelle homepage italiana, inglese e cinese, link nei menu e nelle sitemap.
- La homepage include una sezione social editoriale con visuale del giardino, smartphone e ricordi della Tuscia.
- Cache busting montaggio mobile homepage: `v=20260805-mobile-topaz-v5`; il video desktop mantiene `v=20260805-cinematic-balanced`.
- Immagini: base WebP ridotte a circa 4.7 MB totali e varianti responsive `720w`/`1100w`/`1400w` collegate agli HTML.
- Video homepage: su desktop resta la versione Topaz esistente; su smartphone viene caricato il montaggio verticale dedicato di circa 40 secondi, stabilizzato con Topaz, senza la clip del pergolato, riprodotto a velocità naturale, con dissolvenze incrociate da 0,7 secondi e color grading più desaturato e leggermente sottoesposto, in H.264 BT.709 con `faststart`.
- Mobile: le sezioni con tre immagini/card sono verticali, senza scorrimento laterale.
- Booking Amenitiz: header scuro dedicato con controlli bianchi.
- Sito multilingua predisposto in italiano, inglese, cinese semplificato e giapponese; Amenitiz usa l'interfaccia inglese nelle versioni cinese e giapponese.

## Verifiche recenti

- `node --check assets/js/main.js`
- JSON-LD parsato correttamente in tutte le pagine HTML
- controllo riferimenti locali HTML, inclusi `poster`, `source` video e `srcset`
- controllo locale delle pagine principali con codice HTTP `200`
- GitHub Pages verificato con stato `built`
