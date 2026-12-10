# Dorpskerk Wilp

Romaanse zaalkerk met hoog gotisch koor met vijfachtste sluiting, westtoren met ingesnoerde spits en een zuidelijke aanbouw met twee schilddaken.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0285100000100835`. De terugvalhoogte voor het maaiveld is NAP +7,267 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-dorpskerk-wilp.mjs`.

## Bouwvorm en bronnen

Het romaanse schip is als lage zaalkerk gemodelleerd. Het gotische koor is hoger, met een vijfachtste sluiting en steunberen. De zuidelijke aanbouw heeft twee afzonderlijke dakvolumes. De hoogtes volgen de 3D BAG en het AHN. De hoogste bruikbare AHN-DSM-meting in de omgeving van de spits is NAP +36,23 m. De modeltop ligt op NAP +36,50 m, een schatting uit de nabije meting en het dakprofiel. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Gemeente Voorst, kerkenpaspoort](https://www.voorst.nl/cultureel-erfgoed/kerken-in-de-gemeente-voorst/kerkenpaspoorten/dorpskerk-wilp)
- [Rijksmonumentenregister 38099, kerk](https://monumentenregister.cultureelerfgoed.nl/monumenten/38099)
- [Rijksmonumentenregister 38100, toren](https://monumentenregister.cultureelerfgoed.nl/monumenten/38100)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0285100000100835), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
