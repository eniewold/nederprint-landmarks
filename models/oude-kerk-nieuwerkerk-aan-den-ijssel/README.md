# Oude Kerk (Nieuwerkerk aan den IJssel)

Laatgotische dorpskerk aan Kerkgang 3 met één schip, een driezijdig gesloten koor, een aangebouwde consistorie en een westtoren met een ingesnoerde naaldspits. De kerkbrochure en de Voorloopige lijst van de Nederlandse monumenten dateren kerk en toren in het eerste kwart van de 16e eeuw. Het Rijksmonumentenregister noemt de eerste helft van de 11e eeuw voor de toren. BAG en OpenStreetMap geven 1928, het jaar waarin de restauratie van 1927–1928 is afgerond.

## Model en plaatsing

- De RD-oorsprong ligt op `[101253, 442731]` (EPSG:28992). De lokale X-as volgt de nok 3,55° noordelijk van oost, van westtoren richting koor. Het referentiemaaiveld ligt op NAP −1,35 m.
- Kerk en toren vervangen samen `NL.IMBAG.Pand.1892100000630284`. De modelvoet overlapt 358,78 van 364,52 m² van de BAG-contour (98,43%). De schuin aangebouwde consistorie is onderdeel van hetzelfde pand.
- De dakvlakken van het schip en de koorsluiting volgen afzonderlijke metingen uit 3D BAG en AHN. Het schip heeft een nok rond NAP +14,08 m. De consistorie heeft een gedraaid schilddak en een lager verbindingsdeel. De hoogste geldige AHN-meting op de spits is NAP +26,36 m.
- Geschat uit foto's en metingen zijn het profiel en de knikken van de achtzijdige spits (tip op NAP +27,27 m), de geleding en lijst van de toren, de positie, breedte en diepte van de galmgaten, ingang en vensternissen, de hoogte van de steunberen en de precieze overgang van het lage dak naar de consistorie.
- Fijn maaswerk, natuurstenen banden, wijzers, kruis en windvaan zijn weggelaten vanwege schaal 1:1000. De vensters en galmgaten zijn als blinde nissen uitgevoerd.

## Controle

Vier schuine aanzichten van model en automatische 3D BAG-reconstructie zijn vergeleken. Aan de noord- en zuidzijde zijn spitsboogvensters toegevoegd. Aan de westzijde zijn het portaal, de nissen en de gemodelleerde spits zichtbaar. De oostzijde toont de koorsluiting en de aangesloten consistorie. De actuele luchtfoto en de kerkbrochure zijn gebruikt als visuele referentie.

Het GLB bevat één gesloten gebouwvolume. Het binaire STL meet 34,2 × 18,4 × 29,3 mm op 1:1000 en heeft 1.326 driehoeken. Iedere rand hoort bij twee vlakken. Er zijn geen driehoeken met oppervlak nul en de controle op onondersteunde 45°-vlakken geeft geen vlakken groter dan 0,02 m² op ware grootte.

Genereren met `node scripts/generate-oude-kerk-nieuwerkerk-aan-den-ijssel.mjs`.

[Controlekaart](http://localhost:3000/kaart/51.97032293/4.60520767/300/1:1/0)

## Bronnen

- [Rijksmonument 30450](https://monumentenregister.cultureelerfgoed.nl/monumenten/30450)
- [De Oude Kerk, brochure van de Hervormde Gemeente](https://hervormdnieuwerkerk.protestantsekerk.net/uploads/klant746/files/De-Oude-Kerk-versie-mei-2020%20%281%29.pdf)
- [Voorloopige lijst der Nederlandsche monumenten, DBNL](https://www.dbnl.org/tekst/_voo016voor12_01/_voo016voor12_01_0094.php)
- [OpenStreetMap](https://www.openstreetmap.org/way/44921083)
- [BAG-pand in 3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1892100000630284)
- [AHN](https://www.ahn.nl/ahn-viewer) en [actuele PDOK-luchtfoto](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok)

