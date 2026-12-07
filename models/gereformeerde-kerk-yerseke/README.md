# Gereformeerde Kerk (Yerseke)

De huidige Gereformeerde Kerk aan Damstraat 20 is gebouwd in 1885–1886, op de plaats van het eerdere kerkgebouw dat in 1885 werd afgebroken. De gemeente nam de nieuwe kerk op 28 maart 1886 in gebruik. De BAG vermeldt voor de zaalkerk 1896. De bijgebouwen werden in 1972 uitgebreid. Het model omvat de kerkzaal, de Damstraatgevel met vier pinakels en de aaneengesloten lagere achterbouw. [Geschiedenis in het beleidsplan van de kerk](https://www.gereformeerdekerkyerseke.nl/beleidsplan), [Kleine monumenten in Yerseke, p. 11](https://www.hkdebevelanden.nl/uploads/files/Kleine%20Monumenten/Kleine%20monumenten%20Yerseke%20MJ%20de%20Regt.pdf#page=11)

## Ligging en maat

| Gegeven | Waarde |
| --- | --- |
| RD-anker | 62.044, 390.393 |
| Lokale x-as | 20,00° tegen de klok in vanaf RD-oost |
| Vervangen BAG-panden | `NL.IMBAG.Pand.0703100000030685` en `NL.IMBAG.Pand.0703100000029388` |
| Maaiveldreferentie | +0,65 m NAP, mediaan rond kerk en achterbouw uit AHN5 DTM |
| Hoofdnok | circa +12,82 m NAP |
| Hoogste pinakel | +16,48 m NAP. Hoogste AHN5-celwaarde bij het topornament +16,70 m |
| Begrenzing lokaal | x −26,33 tot +12,455 m, y −6,00 tot +11,10 m, z −0,72 tot +15,83 m |
| Print op 1:1000 | 38,785 × 17,10 × 16,55 mm |

## Bronnen en aannames

- De twee BAG-contouren, de 3DBAG-dakvlakken en beide AHN-rasterjaargangen geven de ligging, de hoofdvormen en de lagere aansluitende achterbouw. AHN5 toont dat het hoge dak bij het achterhuis voorbij de BAG-grens doorloopt. Het schilddak en de platte vleugel volgen de gemeten dakvlakken. [3DBAG-kerkpand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0703100000030685), [3DBAG-achterbouw](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0703100000029388), [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- De foto's bepalen het silhouet van de Damstraatgevel. De vier gemetselde schachten en hun pinakels zijn versterkt voor de schaal. De bronfoto’s en AHN begrenzen de spitsen. Venster- en portaalprofielen, lisenen en oculus zijn vanaf foto's benaderd. De vensterreeks aan de minder goed zichtbare zijde volgt het ritme van de zichtbare zijde. De fijne kruisen, roeden, geveltextuur en erfafscheiding blijven op printschaal achterwege. [Reliwiki](https://www.reliwiki.nl/index.php/Yerseke,_Damstraat_20_-_Gereformeerde_Kerk), [RCE via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Overzicht_noordwestgevel_-_Yerseke_-_20352849_-_RCE.jpg), [Historische afbeeldingen](https://www.hkdebevelanden.nl/uploads/files/Kleine%20Monumenten/Kleine%20monumenten%20Yerseke%20MJ%20de%20Regt.pdf#page=35)

## Controle

Vier renders vanuit noordoost, zuidoost, zuidwest en noordwest zijn naast de echte PDOK-reconstructie beoordeeld. De Damstraatgevel en zijgevel zijn vergeleken met recente en historische schuine foto's. Voor de achterbouw zijn de luchtfoto en de gemeten dakvlakken leidend. Het model dekt 99,8% van de gezamenlijke BAG-contouren met een overlapscore (IoU) van 98,7%. De gemiddelde absolute hoogteafwijking is 0,18 m over 1.645 AHN5-dakcellen. 98,0% ligt binnen 1 m. Grotere verschillen liggen vooral langs de smalle pinakels en de hoge dakrand bij de lagere achterbouw.

De geëxporteerde binaire STL vormt één aangesloten printdeel van 1.582 driehoeken met gesloten randen. Er zijn geen ontaarde driehoeken of vlakken die volgens de 45°-controle steun vereisen. Het volume op 1:1000 is 3,896 cm³. [Controlekaart](http://localhost:3000/kaart/51.49489/4.04859/200/1x1/0)

Opnieuw genereren met `node scripts/generate-gereformeerde-kerk-yerseke.mjs` vanuit `nederprint-landmarks`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
