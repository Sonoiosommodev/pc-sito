PC Custom Shop - README
=======================

Questo progetto è un sito semplice per la vendita di PC fissi custom,
con tre categorie principali:
- Gaming
- Lavoro
- Casual

Contenuto della cartella
------------------------
- index.html   -> Pagina principale del sito
- style.css    -> Stili grafici del sito
- script.js    -> Logica del carrello e simulazione dei pagamenti
- README.txt   -> Istruzioni per pubblicazione e integrazione pagamenti reali


COME APRIRE IL SITO IN LOCALE
-----------------------------
1. Crea una cartella sul tuo PC, ad esempio: pc-custom-shop
2. Salva in quella cartella i file:
   - index.html
   - style.css
   - script.js
   - README.txt
3. Fai doppio clic su index.html
4. Il sito si aprirà nel browser (Chrome, Edge, Firefox, ecc.)


COME PUBBLICARE IL SITO ONLINE
------------------------------
Opzione 1: Hosting statico (es. Netlify, Vercel)
------------------------------------------------
1. Crea un account su:
   - netlify.com oppure vercel.com
2. Crea un nuovo progetto / nuovo sito
3. Carica la cartella con i file (index.html, style.css, script.js)
4. Il servizio ti darà un URL tipo:
   - https://tuo-sito.netlify.app
5. Se hai un dominio (es. www.tuodominio.it), collegalo dal pannello di Netlify/Vercel
6. Assicurati che HTTPS (lucchetto) sia attivo (di solito è automatico e gratuito)


Opzione 2: Hosting tradizionale (es. Aruba, OVH, ecc.)
-------------------------------------------------------
1. Compra un piano hosting (Linux) con supporto a HTML
2. Accedi al pannello (cPanel o simile)
3. Vai nella sezione File Manager o FTP
4. Carica i file nella cartella public_html o www
5. Apri il tuo dominio nel browser e dovresti vedere il sito


COME ATTIVARE PAGAMENTI REALI
=============================

IMPORTANTE:
-----------
Il codice JavaScript attuale (script.js) simula soltanto il flusso di pagamento.
Per transazioni reali devi usare servizi esterni sicuri (Stripe, PayPal, Klarna, Scalapay, ecc.).
Serve anche un backend (es. Node.js, PHP) per gestire le chiamate sicure ai loro server.


1) PAGAMENTI CON CARTA (Stripe)
-------------------------------
Stripe è uno dei servizi più usati per accettare pagamenti con carta.

Passi principali:
1. Vai su https://stripe.com e crea un account
2. Completa la verifica dell’identità e dell’attività
3. Nel pannello Stripe, vai su "Developers" -> "API keys"
4. Otterrai una "Publishable key" (pubblica) e una "Secret key" (privata)
5. Crea una pagina di checkout usando:
   - Stripe Checkout (più semplice)
   - oppure le Payment Links (ancora più semplice)

Metodo facile: Payment Links
---------------------------
1. Dal pannello Stripe vai su "Payment Links"
2. Crea un link di pagamento per un prodotto (es. "Gaming Beast - 1899€")
3. Copia il link generato
4. Nel tuo HTML, invece di chiamare paga('carta'), fai aprire quel link:
   - ad esempio trasformando il bottone in un <a> href="LINK_STRIPE" target="_blank">

Metodo più avanzato: Stripe Checkout + backend
----------------------------------------------
Serve un server (Node.js/PHP). Il flusso è:
1. Il cliente clicca su "Paga con Carta"
2. Il browser manda una richiesta al tuo server (es. /create-checkout-session)
3. Il server parla con Stripe usando la Secret Key e crea una "sessione di pagamento"
4. Stripe restituisce un URL di checkout
5. Il browser viene reindirizzato a quell’URL
6. Il cliente paga su Stripe
7. Stripe reindirizza di nuovo al tuo sito con l’esito (success o cancel)


2) PAGAMENTI CON PAYPAL
------------------------
PayPal permette di pagare con saldo PayPal, carta e spesso anche a rate (PayPal Pay Later).

Passi principali:
1. Vai su https://developer.paypal.com
2. Crea un account Business (se non lo hai)
3. Nel pannello "Developer" crea una nuova app (REST API app)
4. Otterrai:
   - Client ID
   - Secret
5. Usa gli script ufficiali PayPal per integrare il pulsante nel tuo sito.

Esempio base (solo concetto):
- Aggiungi uno script PayPal nel tuo index.html
- Aggiungi un div dove comparirà il pulsante
- PayPal gestirà il pagamento e ti restituirà l’esito


3) PAGAMENTI A RATE (Scalapay, Klarna, PayPal Rate)
----------------------------------------------------
In Italia sono molto usati:
- Scalapay
- Klarna
- PayPal Pay Later

Passi generali:
1. Vai sul sito del servizio che vuoi usare (es. Scalapay)
2. Registri la tua attività (serve partita IVA)
3. Vengono fatte verifiche e attivato l’account merchant
4. Ti forniranno documentazione tecnica e codici da integrare nel checkout
5. A livello pratico è simile a Stripe:
   - o un link di pagamento
   - o un widget da integrare in pagina
   - o un’integrazione server-to-server


CONSIGLI PER PASSARE DA DEMO A REALE
------------------------------------
1. Usa sempre l’ambiente di test (sandbox) dei servizi:
   - Stripe test keys
   - PayPal sandbox
2. Verifica:
   - Totale corretto
   - Descrizione dei prodotti
   - Esiti di pagamento (success / failure)
3. Solo dopo che hai testato tutto in sandbox passa alle chiavi "live".


COME CREARE IL FILE ZIP
------------------------
1. Crea una cartella sul tuo PC, ad esempio: pc-custom-shop
2. Salva dentro i 4 file:
   - index.html
   - style.css
   - script.js
   - README.txt
3. Su Windows:
   - Seleziona i file -> tasto destro -> "Invia a" -> "Cartella compressa"
4. Su Mac:
   - Seleziona i file -> tasto destro -> "Comprimi 4 elementi"
5. Otterrai un file tipo: pc-custom-shop.zip


FINE README
-----------
