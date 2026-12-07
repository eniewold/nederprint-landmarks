# Gereformeerde Gemeente (Krabbendijke)

Het huidige kerkgebouw aan de Johan Willem Frisostraat 1 dateert uit 1929–1930. De BAG vermeldt bouwjaar 1924. In 1973 kwam er een vergaderzaal bij en in 1991 volgde een verdere uitbreiding. Bij de verbouwing van 2009–2010 zijn aan weerszijden van het voorportaal lage ruimten toegevoegd. Het model omvat het voorportaal met dubbele rondboog, de kruisende zadeldaken, de houten dakruiter en de aangesloten achterzalen binnen hetzelfde BAG-pand.

## Ligging en maat

| Gegeven | Waarde |
| --- | --- |
| RD-anker | 66.361, 383.062 |
| Lokale x-as | −12,25° ten opzichte van RD-oost |
| Vervangen BAG-pand | `NL.IMBAG.Pand.0703100000021689` |
| Maaiveldreferentie | +0,93 m NAP, mediaan rond het gebouw uit AHN5 DTM |
| Hoofdnok | circa +17,84 m NAP |
| Spits van de dakruiter | +25,56 m NAP. Hoogste AHN5-celwaarde +26,16 m |
| Begrenzing lokaal | x −34,34 tot +31,21 m, y −19,85 tot +21,39 m, z −0,72 tot +24,63 m |
| Print op 1:1000 | 65,55 × 41,24 × 25,35 mm |

## Bronnen en aannames

- De kerkgeschiedenis onderscheidt de huidige kerk uit 1929–1930 van eerdere kerkgebouwen. De uitbreidingen aan de voorzijde zijn te zien op foto’s na de verbouwing van 2009–2010. [ReliWiki](https://reliwiki.nl/index.php/Krabbendijke,_Johan_Willem_Frisostraat_1_-_Gereformeerde_Gemeente), [Gereformeerde Gemeente Krabbendijke 175 jaar](https://www.gergeminfo.nl/download/protected/cHJvdGVjdGVkOjptZWRpYS9zYWFtYmluZGVyczIwMTEvU2FhbWJpbmRlci0yMDExMTAyMC5wZGY%3D?embedded=#page=7)
- De BAG-contour, 3DBAG en AHN5 zijn gebruikt voor de oriëntatie, dakhellingen, nokken en hoogtesprongen tussen de lage achterzalen. De tegenwoordige contour en de overige bebouwing bij de kerk zijn op de luchtfoto onderscheiden. [3DBAG-pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0703100000021689), [AHN Viewer](https://www.ahn.nl/ahn-viewer), [PDOK-luchtfoto](https://www.pdok.nl/introductie/-/article/luchtfoto-rgb-open-data)
- De maat van de boogtoegangen, gevelvensters en traptreden, de vorm van de spits tussen hoogtecellen, de diepte van de galmnissen en details van de lage achterbouw zijn geschat uit de straat- en luchtfoto’s. De windwijzer, het hekwerk, de daklichtkoepels en de fijne vensterroeden zijn weggelaten. [Schuine straat- en luchtfoto’s op ReliWiki](https://reliwiki.nl/index.php/Krabbendijke,_Johan_Willem_Frisostraat_1_-_Gereformeerde_Gemeente), [Gereformeerde Gemeente Krabbendijke](https://www.gergemkrabbendijke.nl/)

## Controle

Vier renders vanuit noordoost, zuidoost, zuidwest en noordwest zijn naast de echte PDOK-reconstructie beoordeeld. De dubbele entree, de opeenvolgende kapvormen en de dakruiter zijn bovendien getoetst aan schuine straat- en luchtfoto’s. Voor de recente achterbouw zijn de PDOK-reconstructie en de orthofoto gebruikt. Het model dekt 99,9% van de BAG-contour met een overlapscore (IoU) van 98,9%. De gemiddelde absolute hoogteafwijking is 0,18 m over 6.511 AHN5-dakcellen met modeldekking. Daarvan ligt 97,8% binnen 1 m.

De geëxporteerde binaire STL vormt één aaneengesloten printdeel met 2.362 driehoeken, zonder open of meervoudig gedeelde randen, ontaarde driehoeken of vlakken die volgens de 45°-controle steun vereisen. Het volume op 1:1000 is 15,478 cm³. [Controlekaart](http://localhost:3000/kaart/51.42970/4.11258/200/1x1/0)

Opnieuw genereren met `node scripts/generate-gereformeerde-gemeente-krabbendijke.mjs` vanuit `nederprint-landmarks`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
