# Hervormde kerk (Sint-Annaland)

De huidige kerk aan Ring 1 werd in 1899 gebouwd naar ontwerp van Cornelis Bruijnzeel en in 1900 in gebruik genomen. Ze staat op de plaats van de oudere Sint-Annakerk. De kerk is ontworpen als een kruiskerk met bakstenen geveltoren en een houten lantaarn onder de ingezwenkte spits. De naoorlogse uitbreiding is ontworpen door H. Kooij. Het model omvat de huidige lagere achterbouw van kerkelijk centrum Het Trefpunt.

## Ligging en maat

| Gegeven | Waarde |
| --- | --- |
| RD-anker | 65.974, 402.024 |
| Lokale x-as | 69,85° tegen de klok in vanaf RD-oost |
| Vervangen BAG-pand | `NL.IMBAG.Pand.0716100000070750` |
| Maaiveldreferentie | +1,29 m NAP, mediaan rond de kerk uit AHN5 DTM |
| Hoofdnok | circa +17,20 m NAP |
| Torenspits | +26,42 m NAP, hoogste AHN5-celwaarde +26,89 m |
| Begrenzing lokaal | x −21,79 tot +22,75 m, y −14,38 tot +17,72 m, z −0,72 tot +25,13 m |
| Print op 1:1000 | 44,54 × 32,10 × 25,85 mm |

## Bronnen en aannames

- Het kerkenpaspoort documenteert het bouwjaar, de architect en de naoorlogse uitbreiding. Het historisch overzicht vermeldt de ingebruikname in 1900. [Kerkenvisie Tholen, p. 68](https://www.erfgoedzeeland.nl/media/3xnnaw2g/kerkenvisie-tholen-aangepast-20042023.pdf#page=68), [Kerk & Orgel](https://www.kerk-en-orgel.nl/record.php?action=display&id=6736&item=433&page_num=22&province=zld)
- De BAG-contour en de 3DBAG-dakvlakken vormen de basis voor de hoofd- en dwarskappen en de lagere achterbouw. AHN4 en AHN5 begrenzen de spits. De top op +26,42 m NAP volgt de leien kap. De hoogste rasterretouren reiken tot de zone van het slanke topornament. [3DBAG-pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0716100000070750), [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- De lantaarn, uurwerknissen, portalen, vensters en steunberen zijn vanaf foto's op de schaal van het model benaderd. De houten lantaarn heeft twee verdiepte boogvelden per zijde met een gesloten, dragende kern. Fijne balustrades, wijzers, vensterroeden en de windvaan blijven op printschaal achterwege. [Reliwiki](https://reliwiki.nl/index.php/Sint_Annaland,_Ring_1_-_Hervormde_Kerk), [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk_(Sint_Annaland))

## Controle

Vier renders vanuit noordoost, zuidoost, zuidwest en noordwest zijn naast de echte PDOK-reconstructie en schuine bronfoto's beoordeeld. De dakvormen van het kruis en de achterbouw komen overeen met de reconstructie. De galerij van de lantaarn en het ingangsportaal volgen de foto's. Het model dekt 99,6% van de BAG-contour. De overlapscore (IoU) is 98,9%. De gemiddelde absolute hoogteafwijking is 0,25 m over 2.986 AHN5-dakcellen met modeldekking, waarvan 97,6% binnen 1 m ligt. Grotere verschillen liggen vooral langs de torenschacht en de voorbouw, waar een smalle hogere vorm of een rand in het raster over meerdere cellen valt.

De geëxporteerde binaire STL vormt één aangesloten printdeel van 2.186 driehoeken met gesloten randen. Er zijn geen ontaarde driehoeken of vlakken die volgens de 45°-controle steun vereisen. Het volume op 1:1000 is 9,452 cm³. [Controlekaart](http://localhost:3000/kaart/51.60005/4.10221/200/1x1/0)

Opnieuw genereren met `node scripts/generate-hervormde-gemeente-sint-annaland.mjs` vanuit `nederprint-landmarks`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
