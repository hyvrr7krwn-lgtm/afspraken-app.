# Van der Wel & Italian Cycle Experience – afspraken-app

Versie 4. Installabele, statische PWA met beide originele logo’s en vijf afspraakmogelijkheden. Geen buildstap, API-sleutel of eigen database nodig.

## GitHub en hosting

1. Maak een repository op GitHub (bijvoorbeeld `afspraken-app`). Een private repository is geschikt voor broncodebeheer.
2. Pak het ZIP-bestand uit en upload alle bestanden en mappen naar de root van de repository; behoud de mapstructuur. Commit naar `main`.
3. Voor een technische GitHub Pages-proefpublicatie, voor zover toegestaan door de gebruiksvoorwaarden: Settings → Pages → Deploy from a branch → main → / (root) → Save. De relatieve paden ondersteunen een projectsubmap.
4. Open de getoonde HTTPS-URL. Gebruik voor de echte zakelijke klanten-app bij voorkeur eigen commerciële HTTPS-hosting, bijvoorbeeld `app.vanderweltweewielers.nl`. GitHub Pages is niet bedoeld als gratis hosting voor online bedrijfsvoering of sites die primair commerciële transacties faciliteren. Zie https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features#pages.

## Lokaal testen

Start vanuit de appmap `python3 -m http.server 8000` en open `http://localhost:8000/`. Gebruik op telefoons een HTTPS-publicatie.

## Afspraken

- Werkplaats: bestaande Plan-IT-module (iframe met directe uitwijklink).
- Van der Wel: bestaande proefrit en Private Shopping.
- Italian Cycle Experience: aparte Wilier-proefrit en Private Shopping, rechtstreeks gekoppeld aan de links op de officiële website.

Microsoft Bookings wordt buiten de app geopend; zo hoeft de app geen agenda, klantgegevens of toegangstokens op te slaan. De nieuwe links zijn op de officiële website aangetroffen; de agenda’s zelf konden niet volledig worden geladen in de testomgeving. Controleer alle vijf afspraakstromen, bevestigingsmails en beschikbaarheid op echte telefoons voordat de app aan klanten wordt aangeboden. Geen testafspraken gemaakt.

Bronnen: https://www.italiancycle-experience.nl/test-center/testrit/ en https://www.italiancycle-experience.nl/ en https://www.vanderweltweewielers.nl/service/werkplaats/.

## Installatie

iPhone: Safari → Deel → Zet op beginscherm. Android: Chrome → App installeren / Toevoegen aan startscherm. De app bevat een installatieknop en uitleg. Internet is vereist voor boeken.

## Onderhoud

Bij wijziging van de statische bestanden, verhoog de cacheversie in `sw.js`. Bewaar de relatieve paden. Controleer voor publicatie het privacybeleid van beide bedrijven en de boekingsaanbieders. De app zelf heeft geen formulieren of tracking.