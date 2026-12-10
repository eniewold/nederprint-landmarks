# Sint-Petrus'-Bandenkerk (Diemen)

Hallenkerk met rondvensters, westwerk, vierkante klokkentoren met glooiend tentdak, transept en verlaagd koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0384100000004250`. De terugvalhoogte voor het maaiveld is NAP -1,072 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-petrus-bandenkerk-diemen.mjs`.

## Bouwvorm en bronnen

Koor, transept, biechtruimten, sacristie en dakkapellen volgen de monumentbeschrijving en luchtfoto. De laagste BAG-maaiveldwaarde ligt aan de aflopende tuinzijde. Vensters aan de koorzijde zijn schematisch weergegeven. De knik in de verbindingsgang valt binnen het kerkmodel tot aan het pand van de pastorie. De hoogste AHN-cel binnen de BAG-contour ligt op NAP +32,825 m. De modeltop ligt op NAP +32,190 m, 33,26 m boven de terugvalhoogte van het maaiveld.

Kruis, opengewerkte bol, tegeldecor en fijn venstertracé zijn vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0384100000004250)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/509011)
- [Diemer Nieuws, voorgevel en toren](https://www.diemernieuws.nl/algemeen/algemeen/77643/klok-sint-petrus-bandenkerk-is-al-tijdje-stil)
- [Diemer Nieuws, westwerk en zijportalen](https://www.diemernieuws.nl/mensen/mensen/367173/zondagmiddag-kerstconcert-in-sint-petrus-bandenkerk)
- [DH Architectuur, pastorie en omgeving](https://www.dh-architectuur.nl/werk/pastorie-diemen/)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 279 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm, een laaghoogte van 0,12 mm en een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.
