# Copain 2027 – arbetsflöde för svenska och engelska

- Svenska är originalspråket. Redigera de svenska HTML-sidorna (i Sites-arbetskopian ligger de i `dist/`, i GitHub-repot i roten).
- Ändra inte de genererade engelska sidorna i `en/` för hand. Engelska texter finns i `translations/en.json`. Översätt nya/ändrade texter idiomatiskt, med samma uppgifter, datum och allergener som originalet.
- Kör `python3 scripts/build_english.py` efter förändringar och sedan `python3 scripts/build_english.py --check` före publicering. Bygget stoppar om en text saknar översättning. Spara/gör commit av både källor och genererade sidor.
- Bilder, CSS, mobilmeny, säsongsanimationer, datum, ankarlänkar och formulärfält är gemensamma. Behåll språkväxlingen på varje sida.
- Svenska beställningsformuläret registreras hos Netlify; engelska formuläret använder samma formulärnamn och fält. Förhandsvisningen får inte skicka riktiga beställningar. Testa verklig Netlify-leverans inför produktionssättning.
- Arbeta i `redesign-2027` och privat förhandsvisning. Ändra inte `main` eller produktionssätt utan uttryckligt godkännande.
- Återställningspunkt innan språkversionen: GitHub-gren `backup-redesign-2027-before-english-2026-12-26`, Sites version 32.
