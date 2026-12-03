# Nederlands Hervormde Kerk in Watergang

De eenbeukige kerk aan de Dorpsstraat 37 is in 1642 gebouwd en staat in het
Rijksmonumentenregister onder nummer 23824. De voorgevel en de houten
geveltoren zijn in 1832 toegevoegd. De huidige toren dateert van de
restauratie in 1985. Het model omvat het steile zadeldak, de vijfzijdige
koorsluiting, de steunberen, de westelijke toegang met trap, de houten
geveltoren en de lage oostelijke aanbouw.

## Plaats en metingen

- RD-oorsprong (125466, 494748). De X-as volgt de nok van de westgevel
  naar het koor en staat in RD 1,85° rechtsom vanaf het oosten.
- BAG-pand `0852100000007737` (234,35 m²). De daken zijn opgebouwd uit
  vlakken op basis van 3D BAG en AHN5. Het omliggende maaiveld ligt rond
  −0,60 m NAP. De gemodelleerde nok ligt op +14,35 m NAP en de
  torenkroon op +19,68 m NAP.
- De hoogste AHN-retour op de hartlijn van de toren is +27,14 m NAP.
  De spitspunt van het model ligt op +26,62 m NAP. De dunne bekroning
  boven de leien blijft onder de printgrens.
- De exacte profilering van de spitsvoet en kroonlijsten, de dikte van
  de getrapte ingang, de diepte van de steunberen en raam- en
  galmnissen en de vensterindeling van de lage aanbouw zijn geschat.
  De galmgaten zijn als blinde nissen uitgevoerd. Raamroeden, lamellen,
  wijzers en windvaan zijn vanwege hun geringe dikte weggelaten.

## Reproduceren en controleren

```sh
node scripts/generate-nederlands-hervormde-kerk-watergang.mjs
```

De GLB bevat één gesloten `building:kerk`-volume. De binaire STL is op 1:1000
circa 25,1 × 12,8 × 27,9 mm. De generator controleert dat de mesh één volume
met genus 0 is en geen ondervlakken boven de vlakke voet heeft die meer
dan 45° van verticaal afwijken.

Vier gelijke camerahoeken zijn naast de PDOK 3D Basisvoorziening beoordeeld
aan de hand van schuine foto’s. Vanuit het noordoosten komen de koorschilden,
de koorsteunberen en de lage aanbouw uit. Het zuidoostelijke aanzicht toont
de vensternissen tussen de steunberen. Het zuidwestelijke aanzicht toont
de hoofdingang en de twee uitspringende pijlers. Vanuit het noordwesten
zijn de geledingen van de geveltoren met dubbele galmnissen en de westelijke
trap zichtbaar.

## Bronnen

- [Rijksmonument 23824](https://www.monumenten.nl/monument/23824)
- [Monumentenlijst Waterland](https://www.waterland.nl/file/monumentenlijst-waterland-2024pdf)
- [Kerkenvisie Waterland](https://www.markernieuws.com/2024/images/18830_Kerkenvisie_Waterland.pdf#page=74)
- [Schuine gevelbeelden en RCE-foto’s op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk,_Watergang)
- [3D BAG-gebouw](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0852100000007737)
- [AHN5 DSM en DTM](https://www.ahn.nl/) en [PDOK actuele luchtfoto](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
