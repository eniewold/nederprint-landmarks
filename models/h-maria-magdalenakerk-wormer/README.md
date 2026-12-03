# H. Maria Magdalenakerk (Wormer)

De neoromaanse kerk aan de Dorpsstraat 351 is in 1868–1869 gebouwd naar
ontwerp van H.J. van den Brink en werd aan het eind van de jaren twintig
van de twintigste eeuw uitgebreid met een dwarsschip en koor. De kerk is
een gemeentelijk monument. Het model omvat de fronttoren met vier
frontalen en een naaldspits, de kruisbeuken, de halfronde apsis, zes
kleine dakkapellen, de schoorsteen en de lagere aanbouwen.

## Plaats en metingen

- RD-oorsprong (117253, 501647). De X-as volgt de nok van de fronttoren
  naar het koor en staat in RD 89,95° linksom vanaf het oosten.
- BAG-pand `0880100000005066` (1005,69 m²). De naastgelegen pastorie
  blijft het afzonderlijke PDOK-pand `0880100000008694`.
- Het omliggende maaiveld ligt rond −0,53 m NAP. De nok van het schip
  ligt op +13,43 m NAP en die van de kruisbeuken op +13,58 m NAP.
  De hoogste AHN5-retour op de toren ligt op +34,34 m NAP. De
  gemodelleerde spitspunt ligt op +34,42 m NAP.
- De dakvlakken, kilgoten en lage aanbouwen volgen de 3D BAG en het AHN.
  Van de kleine dakkapellen zijn vier posities in de hoogtekaart te
  onderscheiden. De luchtfoto’s geven drie kapellen per dakhelft.
  De halfronde koorkap en de schoorsteen volgen de fotobronnen en de
  gemeten dakhoogtes.
- Het precieze profiel van de frontalen, de spitsvoet en
  dakkapellen, de diepte van de steunberen en nissen en de aansluitingen
  van enkele lage achterdaken zijn geschat. Het roosvenster is
  vereenvoudigd tot een ronde nis met zes lobben. Galmlamellen,
  maaswerk en het torenkruis blijven onder de printmaat.
- De historische achtertoren is volgens het Historisch Genootschap
  tussen 1966 en 1979 verdwenen. Het model geeft de huidige toestand weer.

## Reproduceren en controleren

```sh
node scripts/generate-h-maria-magdalenakerk-wormer.mjs
```

De GLB bevat één gesloten `building:kerk`-volume. De binaire STL is op 1:1000
circa 54,0 × 27,2 × 35,7 mm. De generator controleert dat de mesh één volume
met genus 0 is en geen ondervlakken boven de vlakke voet heeft die meer
dan 45° van verticaal afwijken.

Vier gelijke camerahoeken zijn naast de PDOK 3D Basisvoorziening beoordeeld
aan de hand van schuine foto’s en het AHN. Het noordoostelijke en
noordwestelijke aanzicht tonen de halfronde koorsluiting met schoorsteen
en de lage achterbouwen. Vanuit het zuidoosten zijn de geveldetails,
de frontalen en de oostelijke dakkapellen zichtbaar. Het zuidwestelijke
aanzicht toont de ritmiek van de schipvensters, de lage zijaanbouw
met een eigen kap en de torenspits.

## Bronnen

- [Maria Magdalenaparochie](https://katholiekzaanstreek.nl/gemeenschappen/maria-magdalena-wormer/)
- [Erfgoednota Wormerland](https://lokaleregelgeving.overheid.nl/CVDR673094)
- [Monumenten in Nederland over Wormer](https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0188.php)
- [Luchtfoto bij Open Monumentendagen Wormerland](https://wormerland.nl/open-monumentendagen)
- [Schuine luchtfoto’s op Zaans.nl](https://www.zaans.nl/nl/locaties/244215706/maria-magdalenakerk)
- [Historische kerkfoto en toelichting van het Historisch Genootschap Wormer](https://genootschapwormer.nl/wp-content/uploads/2018/05/Torenklanken_15-2009.pdf)
- [RCE-foto van het exterieur](https://commons.wikimedia.org/wiki/File:Maria_Magdalenakerk_-_Wormer_-_20217394_-_RCE.jpg)
- [3D BAG-gebouw](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0880100000005066)
- [AHN5 DSM en DTM](https://www.ahn.nl/) en [PDOK actuele luchtfoto](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
