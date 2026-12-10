# Mariakerk (Ruinen)

Voormalige kloosterkerk aan de Brink met een steile langskap, een toren met lantaarn en het aangebouwde ontmoetingspaviljoen.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1690100000010596`. De terugvalhoogte voor het maaiveld is NAP +9,193 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-maria-kerk-ruinen.mjs`.

## Bouwvorm en bronnen

De oostelijke aanbouw uit 2025 is ingemeten op de actuele BAG-contour, luchtfoto en AHN6. Het lage vlakke deel ligt op NAP +12,94 m. De hogere dwarsvleugel heeft een schilddak met een nok van ongeveer NAP +15,0 m. De torenbekroning volgt AHN4, AHN6 en gevelbeelden. De houten gevels, de aansluiting op de kerk en de glaspartijen zijn op printschaal als reliëf uitgevoerd. De hoogste voor het model gebruikte AHN-cel ligt op NAP +47,153 m. De modeltop ligt op NAP +47,260 m, 38,07 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn voor de afdrukschaal vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1690100000010596)
- [PDOK AHN4](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/32969)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928)
- [Protestantse Gemeente Ruinen, kerkgebouw](https://www.pkn-ruinen.nl/geschiedenis/mariakerk)
- [Bouwhistorisch onderzoek Mariakerk](https://archeologieinruinen.nl/Bouwhistorisch%20onderzoek%20Mariakerk%20Ruinen.pdf)
- [De Wolden Nieuws, bouwfoto’s van het paviljoen](https://de-wolden.nieuws.nl/nieuws/het-gaat-snel-met-de-aanbouw-achter-de-mariakerk-in-ruinen)
- [De Wolden Nieuws, opening van de aanbouw](https://de-wolden.nieuws.nl/nieuws/opening-van-nieuwe-aanbouw-van-mariakerk-in-ruinen)

## Controle

De generator meldt `NoError` en genus 0 voor het gesloten volume. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk van de kerk overlapt afgerond 100,00% met de BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 319 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, met een brim van 3 mm, zonder steunmateriaal of printwaarschuwingen. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Westtoren met schildvormige kap en lantaarn.
- ZO — Zuidgevel, oostelijke aanbouw en het lage verbindingsdeel.
- NO — Oostgevel met de nieuwe aanbouw en de hogere dwarsvleugel.
- NW — Verhouding tussen langskap, toren en het nieuwe paviljoen.
