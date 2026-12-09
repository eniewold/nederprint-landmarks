# Dorpskerk (Zunderdorp)

Rechtgesloten zaalkerk aan Achterlaan 12 met een lage zuidelijke aanbouw en een westtoren van drie geledingen. De 15e-eeuwse toren staat nog tegen de kleinere kerk die na de brand van 1710 werd gebouwd. De huidige vierzijdige spits dateert uit 1927 en verving de spits die bij de brand van 1925 verloren ging.

Het Rijksmonumentenregister en *Monumenten in Nederland* plaatsen het schip in 1711, met een ingreep in 1824. De gemeentelijke archeologische rapportage noemt op basis van twee oudere publicaties gehele herbouw in 1854. De precieze datering van de huidige muren verschilt per bron. BAG en OpenStreetMap geven 1975. Voor die datum is geen vervangende nieuwbouw gedocumenteerd in de geraadpleegde erfgoedbronnen.

## Model en plaatsing

- De RD-oorsprong ligt op `[126399, 491095]` (EPSG:28992). De lokale X-as volgt de nok van de toren naar de oostgevel, 5,3° zuidelijk van oost. Het referentiemaaiveld ligt op NAP −0,14 m.
- Kerk, aanbouw en toren vervangen samen `NL.IMBAG.Pand.0363100012161733`. De modelvoet overlapt 263,04 van 263,16 m² van de BAG-contour (99,96%).
- Het schip heeft twee doorlopende dakvlakken met een gemeten nok rond NAP +13,81 m. De lage aanbouw heeft een afzonderlijk schilddak. De hoogste AHN-meting aan de spits is NAP +32,97 m.
- Geschat uit foto's en hoogtegegevens zijn de torenversnijdingen en kroonlijst, de top van het leien dak (NAP +32,69 m), de diepte en exacte afmetingen van de panelen, galmgaten, klok, ingang en vensters, en de aansluiting van het schilddak op het schip.
- Windvaan, fijn maaswerk, galmborden, kozijnroeden en fijn metselreliëf zijn weggelaten vanwege schaal 1:1000. Vensters, ingang en galmgaten zijn als blinde nissen uitgevoerd.

## Controle

Vier schuine aanzichten van model en automatische 3D BAG-reconstructie zijn vergeleken met de luchtfoto en de beschikbare bronfoto's. De westzijden tonen de gereconstrueerde torenspits, de drie geledingen en de nissen. De oostzijden laten de gesloten gevel en het afzonderlijke schilddak zien. Het rapport over het archeologisch onderzoek toont de zuidoostelijke aanbouw met rechthoekige vensters. De restauratiefoto's tonen de torenpanelen en galmgaten.

Het GLB bevat één gesloten gebouwvolume. Het binaire STL meet 25,2 × 19,3 × 33,6 mm op 1:1000 en heeft 1.394 driehoeken. Iedere rand hoort bij twee vlakken. Er zijn geen driehoeken met oppervlak nul en de controle op onondersteunde 45°-vlakken geeft geen vlakken groter dan 0,02 m² op ware grootte.

Genereren met `node scripts/generate-dorpskerk-zunderdorp.mjs`.

[Controlekaart](http://localhost:3000/kaart/52.40695457/4.96676272/300/1:1/0)

## Bronnen

- [Rijksmonument 6789, kerk](https://monumentenregister.cultureelerfgoed.nl/monumenten/6789) en [rijksmonument 6790, toren](https://monumentenregister.cultureelerfgoed.nl/monumenten/6790)
- [Monumenten in Nederland, Zunderdorp](https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0197.php)
- [Gemeente Amsterdam, archeologisch rapport AAR 68](https://openresearch.amsterdam/image/2020/4/21/ra_aar68zun3_10.pdf#page=13)
- [Kerk van Zunderdorp, adres](https://www.kerkzunderdorp.nl/contact/)
- [Burgy, torenrestauratie en bronfoto](https://www.burgy.nl/nieuws/groot-onderhoud-aan-de-kerktoren-van-zunderdorp)
- [Protestantse Kerk, overzichtsfoto](https://protestantsekerk.nl/verdieping/protestantse-gemeente-zunderdorp-vervangt-oudere-kerkenraadsleden-door-jongere-mensen/)
- [OpenStreetMap](https://www.openstreetmap.org/way/280861397)
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012161733), [AHN](https://www.ahn.nl/ahn-viewer) en [actuele PDOK-luchtfoto](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok)

