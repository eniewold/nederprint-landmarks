# Nederlandse Gereformeerde Kerk (Hoek)

De zaalkerk uit 1903 staat op de hoek van de Tramstraat en de Keijzerstraat. De trapgevel aan de Tramstraat bevat een ronde vensternis boven een grote rondboognis met portaal en bovenvenster. Langs de Keijzerstraat staan vijf traveeën, waarvan de eerste blind is. De lagere vergaderzaal aan de achterzijde is in de jaren zeventig toegevoegd. De gemeente Terneuzen vermeldt het gebouw als gemeentelijk monument.

## Ligging en maat

| Gegeven | Waarde |
| --- | --- |
| RD-anker | 42.943, 370.166 |
| Lokale x-as | −70,12° ten opzichte van RD-oost |
| Vervangen BAG-pand | `NL.IMBAG.Pand.0715100000030714` |
| Maaiveldreferentie | +1,41 m NAP, mediaan rond het gebouw uit AHN5 DTM |
| Hoofdnok | circa +12,80 m NAP |
| Hoogste trede van de gevel | circa +14,02 m NAP |
| Begrenzing lokaal | x −12,88 tot +10,73 m, y −9,86 tot +6,16 m, z −0,72 tot +12,61 m |
| Print op 1:1000 | 23,61 × 16,02 × 13,33 mm |

## Bronnen en aannames

- Het kerkenpaspoort documenteert het bouwjaar, de vergaderzaal, het gemeentelijk monument en de opbouw van de entree- en zijgevel. Het kerkgebouw behoort sinds 2023 tot de Nederlandse Gereformeerde Kerken. [Kerkenvisie Terneuzen, p. 83](https://www.terneuzen.nl/app/uploads/2026/02/2024-10-30-Kerkenvisie-Terneuzen.pdf#page=83), [NGK Hoek](https://ngk.nl/kerken/ngk-hoek/)
- AHN5 en de dakvlakken van 3DBAG zijn gebruikt voor de ligging, de zadeldakhellingen en de vergaderzaal met afgeschuinde dakranden. De contour bewaart de kleine verbreding van het schip vanaf de entree. [3DBAG-pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0715100000030714), [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- De traphoogtes en diepte van de centrale gevelpartij, rondboognissen en vensters zijn geschat uit de straatfoto's. De smalle metalen bekroning, dakpannen, roeden en tekstplaat zijn op deze schaal weggelaten. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hoek_-_Gereformeerde_Kerken_Vrijgemaakt_1.jpg), [NOS-straatbeeld](https://nos.nl/artikel/2011724-je-bent-een-stukje-van-jezelf-kwijt)
- De gevelreliëfs aan de erfzijde en enkele openingen van de vergaderzaal zijn vereenvoudigd. Voor de achterzijde zijn de open luchtfoto en de PDOK-reconstructie gebruikt voor vorm en plaatsing. De zonnepanelen en daklichten zijn als deel van het doorlopende dakoppervlak gemodelleerd. [PDOK 3D Basisvoorziening](https://www.pdok.nl/introductie/-/article/3d-basisvoorziening), [PDOK luchtfoto](https://www.pdok.nl/introductie/-/article/luchtfoto-rgb-open-data)

## Controle

Vier renders vanuit noordoost, zuidoost, zuidwest en noordwest zijn naast de echte PDOK-reconstructie beoordeeld. De trapgevel en de zijgevel aan de Keijzerstraat zijn daarnaast getoetst aan schuine straatfoto's. Het model dekt het volledige BAG-vlak met een overlapscore (IoU) van 99,3%. Bij 1.022 AHN5-dakcellen is de gemiddelde absolute hoogteafwijking 0,11 m en ligt 99,3% binnen 1 m.

De geëxporteerde binaire STL vormt één gesloten printdeel met 1.156 driehoeken, zonder open of meervoudig gedeelde randen, ontaarde driehoeken of vlakken die volgens de 45°-controle steun vereisen. Het volume op 1:1000 is 2,325 cm³. [Controlekaart](http://localhost:3000/kaart/51.30965/3.78003/200/1x1/0)

Opnieuw genereren met `node scripts/generate-nederlandse-gereformeerde-kerk-hoek.mjs` vanuit `nederprint-landmarks`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
