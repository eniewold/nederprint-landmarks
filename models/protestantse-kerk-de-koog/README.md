# Protestantse Kerk (De Koog)

Zaalkerkje met zadeldak, uitgebouwd voorportaal en een houten klokkentoren met achtzijdige lantaarn.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0448100000003774`. De terugvalhoogte voor het maaiveld is NAP +2,649 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-protestantse-kerk-de-koog.mjs`.

## Bouwvorm en bronnen

De oostgevel en de toren volgen de gevelbeelden. De gesloten westelijke kopgevel en de kap zijn gereconstrueerd uit BAG en luchtfoto. De Schuilhut en Huisje Mosk hebben eigen pandcontouren. De hoogste AHN-cel binnen de BAG-contour ligt op NAP +18,433 m. De modeltop ligt op NAP +18,900 m, 16,25 m boven de terugvalhoogte van het maaiveld.

Windvaan, fijn maaswerk en jaartalankers zijn weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0448100000003774)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/35230)
- [Gemeente Texel, kerkenpaspoort](https://www.texel.nl/wp-content/uploads/2023/12/Kerkpaspoorten-Gemeente-Texel.pdf#page=11)
- [DBNL, monumentbeschrijving met westgevel](https://www.dbnl.org/tekst/berg229west01_01/berg229west01_01_0034.php)
- [VVV Texel, gevelbeelden](https://www.texel.net/en/activity/bezoek-kerk-dekoog/)
- [Oneindig Noord-Holland, zijgevel naast Huisje Mosk](https://onh.nl/verhaal/binnenkijker-huisje-mosk-in-de-koog-op-texel)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 137 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm, een laaghoogte van 0,12 mm en een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.
