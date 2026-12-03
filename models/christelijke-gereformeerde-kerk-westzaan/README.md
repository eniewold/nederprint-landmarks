# Christelijke Gereformeerde Kerk (Westzaan)

De zaalkerk aan de J.J. Allanstraat 185 is in 1907 gebouwd naar een ontwerp
van J.A. Versteeg. De eigen kerkgemeente documenteert de zij- en achteraanbouw
uit 1984. Het model omvat de kerkzaal, het geschilde achtereinde van de
hoofdkap, de voorgevel met drie pinakels en roosvenster, het lage
achtervolume en de zijaanbouw met glazen zadeldak.

## Plaats en metingen

- RD-oorsprong (113422, 496076). De lokale X-as volgt de nok van de
  straat naar de achterzijde, onder een hoek van 188,49° linksom vanaf
  de positieve RD-X-as.
- BAG-pand `0479100000003531` (181,94 m²). De naastgelegen pastorie
  blijft een afzonderlijk PDOK-pand.
- Het omliggende maaiveld ligt rond −0,54 m NAP. De nok van de kerkzaal
  ligt rond +7,72 m NAP en die van de zijaanbouw op +4,50 m NAP.
  De gemodelleerde middenpinakel reikt tot +9,92 m NAP. Het AHN laat
  daarnaast plaatselijk hogere boomkruinen boven de zuidelijke
  aanbouw zien.
- De dakvlakken volgen de BAG, de PDOK-ortho en het AHN. Het glazen
  zadeldak en de aansluiting op het lagere verbindingsdeel zijn met
  straatfoto’s gecontroleerd.
- De pinakelhoogtes, kroonlijsten, profiel van de gemetselde lisenen,
  diepte van de gevelopeningen en vensterindeling van de minder goed
  zichtbare achtergevel zijn geschat. De kleine spitsbekroningen,
  maaswerk en afzonderlijke glasstijlen zijn samengevoegd of weggelaten
  waar ze onder de printmaat vallen.

## Reproduceren en controleren

```sh
node scripts/generate-christelijke-gereformeerde-kerk-westzaan.mjs
```

De GLB bevat één gesloten `building:kerk`-volume. De binaire STL is op 1:1000
circa 19,5 × 13,1 × 11,1 mm. De generator controleert dat de mesh één volume
met genus 0 is en geen ondervlakken boven de vlakke voet heeft die meer
dan 45° van verticaal afwijken.

Vier gelijke camerahoeken zijn naast de PDOK 3D Basisvoorziening beoordeeld
aan de hand van schuine foto’s en de luchtfoto. De primaire foto's tonen
de straatgevel en de zuidelijke zijgevel. Voor de achterzijde geven de
ortho en AHN het daksilhouet en de grondvorm. Van het noordoosten en
zuidoosten zijn de pinakels, het roosvenster en de trap herkenbaar.
De twee westelijke aanzichten tonen het achterschild, de schoorsteen,
de vlakke achteraanbouw en de glazen zijaanbouw als afzonderlijke delen.

## Bronnen

- [Geschiedenis van de kerkgemeente](https://cgkbeverwijk-westzaan.nl/geschiedenis/)
- [Actuele straatfoto’s van de kerkgemeente](https://cgkbeverwijk-westzaan.nl/)
- [Historische kerkfoto, Westzaanse Digitale Beeldbank](https://beeldbank.westzaansedigitalebeeldbank.nl/WDB/php_afbeelding.php?id=405&x=2&xx=straat)
- [Straatfoto door Marcel Mulder](https://www.nederland-in-beeld.nl/Noord-Holland/Westzaan/Algemeen.html)
- [ZaanWiki over de architect](https://www.zaanwiki.nl/encyclopedie/doku.php?id=kerkgebouwen)
- [3D BAG-gebouw](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0479100000003531)
- [AHN5 DSM en DTM](https://www.ahn.nl/) en [PDOK actuele luchtfoto](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
