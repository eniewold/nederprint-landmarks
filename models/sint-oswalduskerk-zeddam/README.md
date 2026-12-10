# Sint-Oswalduskerk (Zeddam)

Neogotische driebeukige hallenkerk met drie evenwijdige kappen, polygonale koorsluitingen en een forse middeleeuwse westtoren.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1955100000009847`. De terugvalhoogte voor het maaiveld is NAP +22,470 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-sint-oswalduskerk-zeddam.mjs`.

## Bouwvorm en bronnen

De hallenkerk van Gerard te Riele heeft drie evenwijdige kappen die op gelijke hoogte eindigen. De forse westtoren is ouder en heeft een ingesnoerde spits. De lage aanbouw aan het koor volgt de luchtfoto en de bouwdelen uit 3D BAG. De hoogste bruikbare AHN-DSM-meting rond de spits is NAP +69,79 m. De modeltop ligt op NAP +70,02 m, een schatting uit de nabije meting en het dakprofiel. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 9289](https://monumentenregister.cultureelerfgoed.nl/monumenten/9289)
- [Berghapedia, bouwgeschiedenis](https://www.berghapedia.nl/index.php/Sint_Oswalduskerk)
- [Bezoek de Achterhoek, gevelbeeld](https://achterhoek.nl/Sint-Oswalduskerk-Zeddam)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1955100000009847), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
