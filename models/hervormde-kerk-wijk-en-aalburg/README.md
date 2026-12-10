# Hervormde Kerk Wijk (Wijk en Aalburg)

Hervormde kerk aan de Grote Kerkstraat met een hoog westelijk torenlichaam, een achtzijdige leien spits en een laag vijfzijdig koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt de BAG-panden `0738100000005013` en `0738100000000226`. De terugvalhoogte voor het maaiveld is NAP +3,597 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-hervormde-kerk-wijk-en-aalburg.mjs`.

## Bouwvorm en bronnen

Kerkgebouw en westtoren hebben afzonderlijke BAG-nummers. De huidige toren met gekoppelde galmgaten, de naaldspits en het aangebouwde traptorentje volgt de restauratiefoto’s na het herstel. De 3D BAG en AHN ondersteunen het brede, bovenin afgeplatte schip en de lagere vijfzijdige koorsluiting. De fijnere geveldetails onder gebladerte zijn vereenvoudigd. De hoogste bruikbare AHN-cel ligt op NAP +55,49 m. De modeltop ligt op NAP +55,78 m, 52,18 m boven de terugvalhoogte van het maaiveld.

De dunne windvaan en het fijne uurwerkreliëf zijn weggelaten op schaal 1:1000.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0738100000005013)
- [3D BAG-gegevens van de westtoren](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0738100000000226)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister 6803](https://monumentenregister.cultureelerfgoed.nl/monumenten/6803)
- [Hervormde Gemeente Wijk, kerkgebouw](https://hervormdwijk.nl/wie-zijn-wij/gebouwen/kerk/)
- [Aannemer Oome, restauratie en huidig zijaanzicht](https://oomeraamsdonk.nl/portfolio-items/restauratie-nh-kerk-te-wijk-en-aalburg/)
- [AD, luchtfoto met toren](https://www.ad.nl/rivierenland/groeten-uit-wijk-en-aalburg-het-brabantse-dorpje-waar-je-nog-stokvis-kunt-kopen~a8cfc5cc/)
- [Fotocollectie van de kerk aan de Grote Kerkstraat](https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk_(Wijk,_Aalburg))

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met de gezamenlijke BAG-contour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 437 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. De slicertest gebruikt een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.
