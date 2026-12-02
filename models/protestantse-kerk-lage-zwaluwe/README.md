# Protestantse Kerk · Lage Zwaluwe

De Protestantse Kerk staat aan Kerkstraat 49. De monumenteninventaris dateert de zaalkerk in 1816 en de galerijuitbouw in 1867. De kerkelijke onderhoudsbeschrijving noemt 1868 voor het huidige gebouw en de BAG registreert 1840. De contour van BAG-pand `1719100000020437` omvat de zaal, galerij, toren en aaneengebouwde lage delen aan de begraafplaats. Het zelfstandige buurpand `1719100000020436` houdt zijn eigen kaartvolume. [Protestantse gemeente De Verbinding](https://pkn-terheijdenwagenberg.nl/contact), [Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu02_01/sten009monu02_01_0098.php), [Kerkelijk onderhoudsplan](https://studylibnl.com/doc/757436/onderhoudsplan-protestantse-gemeente-lage-zwaluwe)

## Metingen en vorm

| Gegeven | Waarde |
| --- | --- |
| RD-oorsprong | 107664 / 413827 |
| Oriëntatie | Lokale +X loopt langs de zaal naar het zuidoosten, 33,30° met de klok mee vanaf RD-oost |
| Buitenwerks | 21,49 × 27,05 × 17,25 m |
| AHN-grondmonsters | 1,56–2,53 m NAP, mediaan 2,24 m |
| Referentievlak en terrein-offset | 1,55 m NAP en −0,70 m terrein-offset |
| Zaal en galerij | Hoofd- en dwarsnok rond 12,2 m NAP, goot rond 9,6–9,8 m NAP |
| Aanbouwdaken | Circa 6,3–6,5 m NAP voor de achteraanbouw, circa 4,3–4,9 m NAP voor de lage aansluitingen |
| Toren | 3DBAG-kap circa 17,1 m NAP, hoogste AHN-cel 18,63 m NAP, modeltop 18,80 m NAP |

De zaal en haakse galerij hebben hellende dakvlakken die in elkaar snijden. De vorm van de drie lagere aanbouwen volgt BAG, 3DBAG en de luchtfoto. De bakstenen torenschacht staat iets uit de as van de zaal en draagt een vierkante klokkenlantaarn met uivormige bekroning. De bovenkant van die bekroning is geschat uit de hoogste AHN-cel en de schuine foto's. De vensterposities, nisdiepten, deurmaten en klokvlakken zijn uit foto's geschat. De lantaarn krijgt vier blinde uitsparingen voor een robuuste print. Fijne glasroeden, balusters, uurwijzers, vlaggenstok en windvaan zijn op deze schaal weggelaten.

## Genereren en controleren

```sh
node scripts/generate-protestantse-kerk-lage-zwaluwe.mjs
```

De GLB gebruikt meters. De STL meet op 1:1000 ongeveer 21,49 × 27,05 × 17,25 mm. Het model vormt één gesloten volume met genus nul, 854 driehoeken en geen neerwaartse vlakken die steun nodig hebben. Controleer op de kaart de vierkante lantaarn met uivormige bekroning, de aansluiting van de beide kappen en de lage aanbouwen aan de begraafplaats. [Controlekaart](http://localhost:3000/kaart/51.71119/4.70231/200/1x1/0)

## Bronnen

- BAG-contouren en vlakbegrensde dakdelen. [3DBAG 1719100000020437](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1719100000020437)
- Gemeten dak- en maaiveldhoogtes en luchtfoto. [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK luchtfoto WMS](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- Foto's van de voorgevel, zijgevel aan de begraafplaats, galerij, lage aanbouw en lantaarn. [Kees Wittenbols, Lage Zwaluwe](https://breda-en-omgeving.nl/fotos-lage-zwaluwe.htm), [Wikimedia Commons, Lage Zwaluwe](https://commons.wikimedia.org/wiki/Category:Protestantse_Kerk,_Lage_Zwaluwe)
- Recente foto's van de inwendige verbouwing. [Gezamenlijk kerkblad juli 2025, p. 26](https://pkn-terheijdenwagenberg.nl/wp-content/uploads/2025/07/Gezamenlijk-Kerkblad-2025-07.pdf#page=26)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.71119/4.70231/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 854 driehoeken zonder steungroepen.
