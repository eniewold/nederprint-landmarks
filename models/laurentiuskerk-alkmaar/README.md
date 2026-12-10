# Oud-Katholieke Laurentiuskerk (Alkmaar)

Oud-katholieke Laurentiuskerk aan de Nassaulaan 43 in Alkmaar, met schilddak, gemetselde straatgevel en lage achterbouw.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0361100000014547`. De terugvalhoogte voor het maaiveld is NAP +0,321 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-laurentiuskerk-alkmaar.mjs`.

## Bouwvorm en bronnen

Het gemeentelijke monument aan Nassaulaan 43 is in 1953 gebouwd voor het Apostolisch Genootschap en sinds 1993 in gebruik bij de oud-katholieke Laurentiusparochie. De foto’s van Erfgoed Alkmaar geven de venstergroepen en het verdiepte portaal. De luchtfoto en 3D BAG bevestigen de aansluitende schildkap, de lagere langskap en de dakopbouw aan de achterzijde. De geveldetails bij de erfgrens zijn vereenvoudigd. De hoogste bruikbare AHN-cel ligt op NAP +12,68 m. De modeltop ligt op NAP +12,73 m, 12,41 m boven de terugvalhoogte van het maaiveld.

De smalle raamroeden en de vlakliggende dakramen zijn op schaal 1:1000 weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0361100000014547)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Erfgoed Alkmaar, foto’s en geschiedenis van Nassaulaan 43](https://www.erfgoedalkmaar.nl/monumentenkaart/oud-katholieke-parochiekerk-2/)
- [Gemeentelijke monumentenbeschrijving](https://www.erfgoedregistratie.nl/document/689b3f23-8c45-4ccb-a58c-c88cf9063ab6#page=1)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 105 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. De slicertest gebruikt een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.
