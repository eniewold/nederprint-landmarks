# Mariakerk (Tilburg)

Mariakerk aan De Schans in Tilburg met neogotische voorgevel, kruisarmkappen, slanke vieringruiter en aangebouwde pastorie.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0855100000366283`. De terugvalhoogte voor het maaiveld is NAP +13,002 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-mariakerk-tilburg.mjs`.

## Bouwvorm en bronnen

De straatfoto’s tonen de neogotische voorgevel, de vieringruiter en de pastorie aan De Schans. De 3D BAG en luchtfoto geven het veelhoekige koor, de verschillende aanbouwhoogten en de verbinding met de pastorie. De pastorie is als afzonderlijk herkenbaar bouwvolume met schilddak opgenomen binnen hetzelfde BAG-pand. Geveldetails aan de tuinzijde zijn vereenvoudigd. De hoogste bruikbare AHN-cel bij de dakruiter ligt rond NAP +43,54 m. De modeltop is afgeleid uit de hoogtemeting en het aanzicht. De modeltop ligt op NAP +44,22 m, 31,22 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 521101](https://monumentenregister.cultureelerfgoed.nl/monumenten/521101)
- [Heemkundekring Tilburg, kerk en pastorie aan De Schans](https://www.monumententilburg.nl/monumenten/mariakerk-en-mariabeeld-de-schans/)
- [Abdij van Berne, vooraanzicht met pastorie](https://www.abdijvanberne.nl/nieuws/150-jaar-mariakerk-tilburg/)
- [Caparol, gerestaureerde voorgevel](https://www.caparol.nl/referenties/monumenten/mariakerk-tilburg)
- [Ridge, restauratie van kerk en pastorie](https://www.ridge.nl/project/tilburg/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0855100000366283), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 262 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
