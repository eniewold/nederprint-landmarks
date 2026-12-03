# Sint-Bavokerk (Ursem)

De driebeukige katholieke kerk aan de Noorddijkerweg 1 is in 1920–1921 gebouwd
naar ontwerp van A. J. Kropholler. De kerk is een provinciaal monument.
Het model omvat het doorlopende pannendak, de westtoren met vierkante
naaldspits, de twee veelhoekige traptorens bij de hoofdingang, het zuidelijke
zijportaal, het driezijdig gesloten koor met een eigen schildkap en de lagere
dienstruimten aan de noordkant.

## Plaats en metingen

- RD-oorsprong (121337, 515553). De lokale X-as volgt de nok van de toren
  naar het koor, 25,90° met de klok mee ten opzichte van de RD-X-as.
- BAG-pand `1598100000010594` (825,04 m²). De losstaande voormalige pastorie
  blijft een eigen pand. Het AHN en de actuele ortho tonen de onderbreking
  tussen kerk en pastorie waar de BAG-contour van de kerk nog verder doorloopt.
- Uit AHN5 en LoD2.2 volgen een maaiveld rond −1,60 m NAP, een nok op
  +16,65 m NAP en een torenkroon op +24,70 m NAP. De hoogste AHN-retour op
  de spits ligt op +33,57 m NAP. De gemodelleerde spitspunt ligt op
  +33,65 m NAP, zonder kruis of windvaan.
- De aanzet van de spits, het verloop van de traptorenkappen, de diepte van
  de steunberen, de plaats en afmetingen van de blinde gevelnissen en de
  aansluitingen van lage noordelijke dakvlakken zijn geschat uit de foto's
  en uit het hoogteverschil tussen aangrenzende vlakken. De historische
  luchtfoto laat de groepen van drie koorvensters zien. Van de noordgevel
  is de positie van enkele vensters benaderd.
- Glasroeden, galmlamellen, wijzers, kruis en windvaan zijn weggelaten omdat
  hun dikte onder de printgrens van 0,9 m ligt.

## Reproduceren en controleren

```sh
node scripts/generate-sint-bavokerk-ursem.mjs
```

De GLB bevat één gesloten `building:kerk`-volume. De binaire STL is op 1:1000
circa 38,0 × 31,2 × 36,0 mm. De generator controleert dat de mesh één volume
met genus 0 is en geen afhangende vlakken boven de vlakke voet heeft die
meer dan 45° van verticaal afwijken.

Vier gelijke camerahoeken zijn naast de PDOK 3D Basisvoorziening beoordeeld.
Vanuit het noordoosten komen de torenspits, koorkap en lage noordelijke
dienstruimten duidelijk uit. Het zuidoostelijke aanzicht toont de geleding
van de koorkap en de drie groepen koorvensters. Vanaf het zuidwesten zijn
het zijportaal, de boogvensters en de steunberen zichtbaar. Aan de
noordwestzijde zijn de hoofdingang en de twee afzonderlijke traptorenkappen
te herkennen.

## Bronnen

- [Kerkenvisie van de gemeente Koggenland](https://cuatro.sim-cdn.nl/koggenland/uploads/kerkenvisie_koggenland.pdf#page=36)
- [Provinciaal monument P-150122](https://www.monumenten.nl/monument/p-150122)
- [Schuine foto's van de Sint-Bavokerk op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint_Bavokerk_(Ursem))
- [Dorpsgevel op de foto van het Westfries Genootschap](https://westfriesgenootschap.nl/de-rooms-katholieke-kerk-in-ursem)
- [Historische luchtfoto NH338 van Noorddijkerweg 1](https://lfn-luchtfotografie-nederland.jouwweb.nl/u)
- [Historische Kring Ursem](https://www.historischekringursem.nl/wp-content/uploads/2015/08/tentoonstelling-2010.pdf)
- [3D BAG-gebouw](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1598100000010594)
- [AHN5 DSM en DTM](https://www.ahn.nl/) en [PDOK actuele luchtfoto](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
