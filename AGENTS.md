# Copain 2027 – arbetsflöde för svenska och engelska

- Svenska är originalspråket. Redigera de svenska HTML-sidorna (i Sites-arbetskopian ligger de i `dist/`, i GitHub-repot i roten).
- Ändra inte de genererade engelska sidorna i `en/` för hand. Engelska texter finns i `translations/en.json`. Översätt nya/ändrade texter idiomatiskt, med samma uppgifter, datum och allergener som originalet.
- Kör `python3 scripts/build_english.py` efter förändringar och sedan `python3 scripts/build_english.py --check` före publicering. Bygget stoppar om en text saknar översättning. Spara/gör commit av både källor och genererade sidor.
- Bilder, CSS, mobilmeny, säsongsanimationer, datum, ankarlänkar och formulärfält är gemensamma. Behåll språkväxlingen på varje sida.
- Svenska beställningsformuläret registreras hos Netlify; engelska formuläret använder samma formulärnamn och fält. Förhandsvisningen får inte skicka riktiga beställningar. Testa verklig Netlify-leverans inför produktionssättning.
- Arbeta i `redesign-2027` och privat förhandsvisning. Ändra inte `main` eller produktionssätt utan uttryckligt godkännande.
- Återställningspunkt innan språkversionen: GitHub-gren `backup-redesign-2027-before-english-2026-12-26`, Sites version 32.

## SEO inför lansering
- Samma byggkommando genererar canonical, hreflang, delningsmetadata, Bakery/CafeOrCoffeeShop JSON-LD, sitemap.xml och robots.txt för produktionsdomänen https://copainbageri.se. Redigera källtexter och generator, inte de genererade blocken manuellt.
- Strukturerade ordinarie och avvikande öppettider läses från den svenska startsidan. Vid nya datumformat uppdateras parsern i `scripts/seo_metadata.py`; kontrollera att JSON-LD följer den synliga informationen. Ändra aldrig kontaktuppgifter eller tider enbart i metadata.
- Sortimentet ska vara indexerbart i produktion; tack-sidorna ska alltid ha noindex och inte inkluderas i sitemap.
- Förhandsvisningen ska förbli privat. Om Netlify branch deploys används måste de också skyddas eller få noindex; tillåt inte att utvecklingsdomäner indexeras. Kontrollera detta vid produktionssättning utan att blockera den publika produktionsdomänen.
- Behåll befintlig `_redirects` (inklusive /facebook), gamla fungerande ankarlänkar och eventuell Google-verifiering. Kontrollera aktuellt Search Console-läge, sitemap, korrekt domän/HTTPS, robots och strukturerade data samt mät PageSpeed på den publika sidan vid lansering. Inga externa sökindex, analyser eller produktion uppdateras utan uttryckligt godkännande.

## Frivillig webbstatistik (GA4)
- `dist/analytics.js` (GitHub: `analytics.js`) hanterar statistik och kakval på båda språken. Ladda aldrig Google-taggen före samtycke eller på en utvecklingsdomän; endast HTTPS på copainbageri.se och www.copainbageri.se. Inga formulärfält, fritext, fullständiga frågesträngar eller kontaktuppgifter i händelser.
- Google Analytics: G-NYBT79DPGL. Stäng av Förbättrad mätning i webbflödet, behåll Google Signals och annonsanpassning av, sätt lagring av händelse- och användardata till två månader (utan förlängning för ny aktivitet) samt kontrollera Googles databehandlingsvillkor innan produktionslansering. Policyn förutsätter dessa inställningar.
- Kontrollera i produktionswebbläsarens nätverkspanel och GA4 Realtime: ingen Google Analytics-trafik före godkännande/efter avslag, radering av statistikkakor vid återkallelse, korrekta händelser och inga personuppgifter. Verifiera riktiga Netlify-beställningar före mätning av förbeställningar; `generate_lead` registreras på tack-sidan bara efter markerad formulärinskickning med samtycke (inte betalning eller bekräftad order). Markera vid behov `generate_lead` som nyckelhändelse i GA4.

## Netlify-produktion
- Netlify Pretty URLs tar bort .html i publicerade sidlänkar. Canonical, hreflang och sitemap använder de rena sökvägarna, medan HTML-filer och interna källänkar behåller .html för Sites-förhandsvisningen. Tack-sidans statistik stöder båda URL-varianterna.
- Riktiga beställningar tillåts endast på den ordinarie HTTPS-domänen. Privat Sites-förhandsvisning simulerar, övriga förhandsmiljöer blockerar riktiga inskick.
- Produktionsflaggan PRODUCTION_ANALYTICS_ENABLED i analytics.js styr om GA4 är aktivt; aktivera den först efter bekräftade GA4-inställningar. När flaggan är av visas heller ingen kakdialog på produktionsdomänen, och policyn informerar om att webbstatistik är pausad.
