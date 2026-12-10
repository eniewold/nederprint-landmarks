# Lutherse Kerk (Enkhuizen)

Ingebouwde lutherse zaalkerk aan de Breedstraat met mezzanine, schilddak en hoge achtervensters.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0388100000229427`. De terugvalhoogte voor het maaiveld is NAP +2,571 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-lutherse-kerk-enkhuizen.mjs`.

## Bouwvorm en bronnen

De straatgevel volgt het Luther Museum en de tuinzijde volgt foto's van de verbouwing tot woning. Het met de belendingen gedeelde zijmuurvlak volgt BAG, luchtfoto en AHN. Het landelijk register beschrijft het kerkgebouw als vroeg-negentiende-eeuws. De hoogste gemeten AHN-cel ligt op NAP +14,561 m. De modeltop ligt op NAP +14,160 m. De modelhoogte boven het BAG-maaiveld bedraagt 11,59 m.

De gedeelde bouwmuren volgen de pandcontour. Raamroeden en fijn geprofileerde lijsten zijn vereenvoudigd. Het losstaande tuinhuis hoort bij de woninginrichting.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0388100000229427)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/14998)
- [Luther Museum, straatgevel](https://luthermuseum.nl/luthers/gemeenschap/enkhuizen)
- [Verkoopdocumentatie, huidige achtergevel en tuin](https://www.funda.nl/detail/koop/enkhuizen/huis-breedstraat-40/43303552/)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 98 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm, een laaghoogte van 0,12 mm en een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.
