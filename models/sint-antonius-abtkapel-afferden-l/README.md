# Sint-Antonius Abtkapel (Heukelom bij Afferden)

Bakstenen Sint-Antonius Abtkapel in Heukelom met een steile doorgaande kap, hoeksteunberen en een klokkentorentje boven de entree.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0893100000144921`. De terugvalhoogte voor het maaiveld is NAP +12,710 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-sint-antonius-abtkapel-afferden-l.mjs`.

## Bouwvorm en bronnen

Het profiel volgt de gemeten kap, met een nok op ongeveer NAP +22,51 m. Aan de voorkant is het klokkentorentje terug te zien in 3D BAG en op de foto’s van de gerestaureerde kapel. Het AHN geeft NAP +25,45 m direct naast het meetgat. De modeltop is met een korte extrapolatie geschat. De geschatte modeltop ligt op NAP +26,05 m. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 9030](https://monumentenregister.cultureelerfgoed.nl/monumenten/9030)
- [Stichting Kruisen en Kapellen in Limburg, gevels en restauratie](https://www.kruisenenkapellenlimburg.nl/st-antonius-abt-kapel)
- [Wikimedia Commons, gevelaanzichten](https://commons.wikimedia.org/wiki/Category:Sint-Antonius_Abtkapel,_Heukelom)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0893100000144921), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, met een brim van 3 mm voor bedhechting. Een fysieke proefprint is nog niet uitgevoerd.
