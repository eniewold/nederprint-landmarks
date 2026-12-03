# Gerardus Majellakerk (Onderdijk)

De kerk staat aan Nes 134 in Onderdijk, gemeente Medemblik. Het BAG-postadres
is 1693 CK Wervershoof. H.P.J. de Vries ontwierp de katholieke kruiskerk,
die in 1928–1929 is gebouwd. De kerk en de latere lage aanbouwen zijn
gemodelleerd in hun huidige vorm.

## Plaats en metingen

- RD-oorsprong (138177, 528564). De lokale X-as volgt de nok van de
  voorgevel naar het koor en staat in RD 37,22° linksom vanaf het oosten.
- BAG-pand `0459100000006074` (866,33 m²). De naastgelegen pastorie
  blijft het afzonderlijke PDOK-pand `0459100000005535`.
- Het omliggende maaiveld ligt rond −0,88 m NAP. De nok van het schip
  ligt op +13,99 m NAP en die van de kruisbeuken op +13,94 m NAP.
  De gemodelleerde nok van de toren ligt op +28,02 m NAP. De dunne
  bekroning reikt in het AHN tot +29,53 m NAP en blijft onder de
  printgrens. De schoorsteentop ligt op +15,04 m NAP.
- De kerk is opgebouwd uit afzonderlijke dakvlakken voor het schip,
  beide kruisbeuken, het veelhoekige koor en het zadeldak op de toren.
  De parochiezaal, de lage zijruimten en het kleine aflopende
  achtervolume zijn afgeleid uit de BAG, de luchtfoto’s en het AHN.
- De dieptes, afmetingen en exacte plaats van een deel van de
  raam- en galmnissen, de profilering van de torenkroon en
  schoorsteenkap, en de contour van het kleine achtervolume zijn
  geschat. Het mozaïek boven de hoofdingang is als ondiepe spitsboogvormige
  nis weergegeven. Maaswerk, lamellen, wijzers en torenkruis zijn
  vanwege hun geringe dikte weggelaten.

## Reproduceren en controleren

```sh
node scripts/generate-gerardus-majellakerk-wervershoof.mjs
```

De GLB bevat één gesloten `building:kerk`-volume. De binaire STL is op 1:1000
circa 50,9 × 22,4 × 29,6 mm. De generator controleert dat de mesh één volume
met genus 0 is en geen ondervlakken boven de vlakke voet heeft die meer
dan 45° van verticaal afwijken.

Vier gelijke camerahoeken zijn naast de PDOK 3D Basisvoorziening beoordeeld
aan de hand van schuine foto’s. Vanuit het noordoosten komen de koorkap,
schoorsteen en drie achtervolumes uit. Het zuidoostelijke aanzicht toont
de zuidelijke kruisbeuk, de lage uitbreiding en de zijgevel van de toren.
Het zuidwestelijke aanzicht toont het entreeportaal, de vijf lancetvensters
en het torendak. Vanuit het noordwesten is de hoge venstergroep in de
noordelijke kruisbeuk zichtbaar.

## Bronnen

- [Bisdom Haarlem-Amsterdam over de kerk in Onderdijk](https://www.bisdomhaarlem-amsterdam.nl/pdf/sk201302.pdf#page=7)
- [Verkoopdocumentatie namens de parochie met locatie en bouwjaren](https://www.colliers.com/nl-nl/properties/nes-134-onderdijk-wervershoof/nld-134-nes-wervershoof-1693-ck/nld61001032)
- [Schuine luchtfoto van de kerk en de lage uitbreidingen](https://www.fundainbusiness.nl/religieus/wervershoof/object-43361333-nes-134/)
- [Fototentoonstelling Stichting Oud Onderdijk](https://www.rodi.nl/medemblik/historie/411801/fototentoonstelling-oud-onderdijk-in-dorpshuis)
- [Straatfoto’s op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Gerardus_Majellakerk_(Onderdijk))
- [3D BAG-gebouw](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0459100000006074)
- [AHN5 DSM en DTM](https://www.ahn.nl/) en [PDOK actuele luchtfoto](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
