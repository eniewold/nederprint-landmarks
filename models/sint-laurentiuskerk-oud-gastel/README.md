# Sint-Laurentiuskerk (Oud Gastel)

Sint-Laurentiuskerk in Oud Gastel met een middeleeuwse westtoren, een neogotisch driebeukig schip, dwarsschip, slanke vieringruiter en veelhoekig koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1655100000489310`. De terugvalhoogte voor het maaiveld is NAP +2,968 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-laurentiuskerk-oud-gastel.mjs`.

## Bouwvorm en bronnen

De 3D BAG en luchtfoto geven de ligging van het schip, het dwarsschip, het veelhoekige koor en de lage noordelijke aansluiting. De foto’s en de afzonderlijke monumentbeschrijving van de westtoren onderbouwen de vier geledingen, overhoekse steunberen en achtkante spits. De AHN-metingen geven bruikbare hoogten rond de torenbekroning en bij de vieringruiter. Boven het eigenlijke torenmidden ontbreken rastercellen. De punt van de westtorenspits is uit het beschikbare beeld geschat. De hoogste bruikbare AHN-cel bij de bekroning ligt op NAP +53,24 m. De modeltop ligt op NAP +60,32 m, 57,35 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 521551](https://monumentenregister.cultureelerfgoed.nl/monumenten/521551)
- [Rijksmonumentenregister 31944, westtoren](https://monumentenregister.cultureelerfgoed.nl/monumenten/31944)
- [Kerk & Orgel, zijaanzicht](https://kerk-en-orgel.nl/record.php?action=display&id=5620)
- [BHIC, geschiedenis van de Laurentiuskerk](https://www.bhic.nl/ontdekken/verhalen/de-h-laurentiuskerk-in-oud-gastel)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1655100000489310), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 480 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
