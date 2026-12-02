# St. Jan-Geboortekerk (Kudelstaart)

De rooms-katholieke kerk aan de Kudelstaartseweg 245 heeft een driebeukig schip, een driezijdig gesloten koor en een half ingebouwde toren. Het schip gaat terug tot 1822 en is na overstromingsschade in 1836 hersteld. Theo Asseler ontwierp de huidige voorgevel en toren, gebouwd in 1868–1870. De verbonden pastorie op nummer 247 dateert uit 1869. De actuele BAG vermeldt bouwjaar 1889 voor het gezamenlijke registratieobject van kerk en pastorie. De parochie programmeert nog vieringen in de kerk. [Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0098.php) · [Gemeente Aalsmeer](https://www.aalsmeer.nl/bewonersinitiatieven-kudelstaart) · [Parochie](https://rkkerkkudelstaart.nl/)

## Metingen en modelopbouw

- De BAG-voetafdruk van 598,12 m² omvat de kerk, de pastorie, de lage verbinding en de aanbouwen bij het koor. De catalogus vervangt één pand, `NL.IMBAG.Pand.0358100019099412`. De oorsprong in RD is [111510, 472360]. De lokale x-as loopt van het straatfront naar het koor onder −22,45° ten opzichte van RD-oost. [BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0) · [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0358100019099412)
- De mediaan van 29 geldige AHN-DTM-monsters rond het pand is NAP −0,87 m, met waarden van −1,27 tot −0,53 m. Het model hanteert dat peil als nul en loopt door tot lokaal −0,54 m voor aansluiting op het terrein. De hoofdnok ligt rond NAP +12,38 m. De hoogste relevante AHN-DSM-retour van de spits ligt op NAP +31,92 m. De planlocatie van de punt volgt de hoogste cluster in het torenvak. [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- Het zadeldak, de koorschilden, de lagere aanbouwdaken en het schilddak van de pastorie bestaan uit snijdende dakvlakken. De toren bestaat uit de vierkante romp, de klokverdieping met hoekpijlers, de achtkantige lantaarn met vier galmnissen en de slanke spits met een uitbuigende voet. Rondboogvensters markeren het straatfront, het schip en het koor.

## Schattingen en print

De foto’s bepalen de vorm en plaats van de rondboognissen, het profiel van de lantaarn en spits, de klokverdieping, de torenhoekpijlers en de zichtbare pastorieschoorstenen. De dieptes, bandprofielen en kleine dakdetails zijn proportioneel geschat. Onder het schaalminimum zijn onder meer het smeedwerk van de haan, uurwijzers, antennes, galmplanken en raamroeden weggelaten. [Schuin vooraanzicht](https://commons.wikimedia.org/wiki/File:1433_Kudelstaart,_Netherlands_-_panoramio_(2).jpg) · [Zijaanzicht en koor](https://rkkerkkudelstaart.nl/) · [Historisch kerkfront](https://ansichtkaartenbeurs.nl/zoeken/Kudelstaart)

De generator levert één gesloten volume op met 2.366 driehoeken. De STL is 32,7 × 26,7 × 33,3 mm op 1:1000. De controle op steile ondersnijdingen slaagt. De vier schuine renders zijn naast de PDOK-reconstructie en bronfoto’s gelegd.

```sh
node scripts/generate-st-jan-geboortekerk-kudelstaart.mjs
```

[Controlekaart](http://localhost:3000/kaart/52.23765/4.75053/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.23765/4.75053/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
