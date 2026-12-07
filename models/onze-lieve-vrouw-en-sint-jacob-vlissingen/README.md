# Onze Lieve Vrouw en Sint Jacob (Vlissingen)

De rooms-katholieke kerk aan Singel 106 werd in 1910–1911 gebouwd naar ontwerp van A.A.J. Margry en op 19 december 1911 ingewijd. De geplande torenpartij is tijdens de bouw vervallen. J. van Velsen ontwierp de uitbreiding van 1938. Het model toont de huidige kruisbasiliek met een hoge voorgevel, lagere zijbeuken, drie ronde koor- en dwarsarmuitbouwen en de kleine koepelvormige dakruiter.

## Ligging en maat

| Gegeven | Waarde |
| --- | --- |
| RD-anker | 28.625, 386.005 |
| Lokale x-as | 58,12° met de klok mee vanaf RD-oost |
| Vervangen BAG-pand | `NL.IMBAG.Pand.0718100000002458` |
| Maaiveldreferentie | +0,80 m NAP, mediaan rond de kerk uit AHN5 DTM |
| Hoofdnok | circa +21,10 m NAP |
| Koepelvormige dakruiter | +24,32 m NAP. Hoogste AHN5-celwaarde bij het topornament +24,97 m |
| Begrenzing lokaal | x −25,99 tot +24,30 m, y −12,89 tot +19,81 m, z −0,72 tot +23,52 m |
| Print op 1:1000 | 50,29 × 32,70 × 24,24 mm |

## Bronnen en aannames

- Het monumentenoverzicht documenteert Margry, de onuitgevoerde torenpartij, de uitbreiding uit 1938 en wijzigingen na de Tweede Wereldoorlog. [Monumenten in Nederland. Zeeland](https://www.dbnl.org/tekst/sten009monu09_01/sten009monu09_01_0102.php), [Zeeland.com](https://www.zeeland.com/nl-nl/visit/570_nl/onze-lieve-vrouwekerk-in-vlissingen)
- BAG, 3DBAG en AHN5 bepalen de plaatsing en hoofdvormen. Onder meer de dakvoet van beide zijbeuken volgt de daling in de rasterprofielen. De rondingen zijn gefacetteerd op basis van de BAG. De hoogte van de koepel is benaderd vanaf hoogtebeelden en schuine foto’s. De printvorm eindigt bij de koepel zodat het fijne topornament niet als los uitsteeksel uit de export komt. [3DBAG-pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0718100000002458), [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- De steunberen, dakkapellen, kleine kappen van de traptorens en dieptes van de rondboognissen zijn vanaf foto’s benaderd. De portalen en vensters zijn reliëf met een dichte borstwering. Fijne vensterroeden, het gevelbeeld en kruisornamenten blijven op printschaal achterwege. [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Onze-Lieve-Vrouw_van_de_Heilige_Rozenkrans_en_Sint-Jacobus_de_Meerderekerk_(Vlissingen)), [Foto’s op Zeeland.com](https://www.zeeland.com/nl-nl/visit/570_nl/onze-lieve-vrouwekerk-in-vlissingen)

## Controle

Vier renders vanuit noordoost, zuidoost, zuidwest en noordwest zijn naast de echte PDOK-reconstructie en schuine bronfoto’s beoordeeld. De dakruiter en de dakdetails zijn als herkenbare volumes toegevoegd op basis van foto’s. Het model dekt 99,6% van de BAG-contour met een overlapscore (IoU) van 98,7%. De gemiddelde absolute hoogteafwijking is 0,41 m over 4.141 geldige AHN5-dakcellen met modeldekking, waarvan 94,3% binnen 1 m ligt. Grotere verschillen liggen vooral langs de hoge overgang tussen bovenbouw en zijbeuk en rond de kleine kappen bij de koorsluiting.

De geëxporteerde binaire STL vormt één aangesloten printdeel van 3.342 driehoeken met gesloten randen. Er zijn geen ontaarde driehoeken of vlakken die volgens de 45°-controle steun vereisen. Het volume op 1:1000 is 16,819 cm³. [Controlekaart](http://localhost:3000/kaart/51.44896/3.56909/200/1x1/0)

Opnieuw genereren met `node scripts/generate-onze-lieve-vrouw-en-sint-jacob-vlissingen.mjs` vanuit `nederprint-landmarks`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
