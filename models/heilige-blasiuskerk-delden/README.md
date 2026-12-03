# Heilige Blasiuskerk in Delden

De rooms-katholieke Heilige Blasiuskerk aan Langestraat 76 heet ook de Nieuwe Blasiuskerk en is rijksmonument 34156. H.J. Wennekers ontwierp de neogotische pseudobasiliek uit 1872–1873. De toren aan de straatzijde heeft drie geledingen en een ingesnoerde naaldspits. Het BAG-pand `1735100000028446` omvat ook de Lourdeskapel, de achtkantige sacristie en de lage achterbouw. Het aangrenzende pand heeft een eigen BAG-identificatie. [Rijksdienst voor het Cultureel Erfgoed](https://monumentenregister.cultureelerfgoed.nl/monumenten/34156), [Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu03_01/sten009monu03_01_0027.php), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1735100000028446).

De BAG-contour beslaat 1.188,65 m². De RD-oorsprong is [245153, 475754]. De lokale x-as loopt van de straatgevel met de grote toren naar het driezijdig gesloten koor onder 91,42° ten opzichte van RD-oost. Het mediane maaiveld rond het pand is 21,09 m NAP. De nok van het schip ligt rond 43,45 m NAP en die van de Lourdeskapel op 35,59 m NAP. De hoogste AHN6-waarden op de torenspits en de dakruiter zijn 87,02 en 57,74 m NAP. In het model eindigen die op 86,76 en 57,56 m NAP. [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

De lange kap, de lagere zijbeuken, de apsis, de Lourdeskapel en de sacristie zijn opgebouwd uit aansluitende dakvlakken. Het model bevat de spits, de uitgesproken traptoren, de dakruiter en de lange geleding van spitsboogvensters en steunberen. Het is onder vier schuine kijkhoeken vergeleken met de PDOK-gebouwgeometrie uit de kaart en met schuine gevelbeelden. De PDOK-mesh eindigt rond 37,61 m boven haar gebouwbasis en geeft de dakruiter niet weer. Daarvoor zijn de AHN-metingen en foto’s gebruikt. [Actueel buitenaanzicht](https://www.tubantia.nl/hof-van-twente/zonder-extra-schenking-parochianen-overleeft-kerk-in-delden-niet~accdd3a2/), [Beelden van de toren en zijgevels](https://commons.wikimedia.org/wiki/Category:Nieuwe_Blasiuskerk), [Historisch schuin zicht](https://www.nieuwsuitdelden.nl/nieuws/de-geschiedenis-van-delden-in-beeldblik-op-heilige-blasius-en-voormalig-klooster).

Geschat zijn de precieze overgang naar beide spitsen, de profielen van de torenlijsten, de maten van vensters, portalen en galmgaten en de precieze plaats van enkele kleine dakkapellen. De uurwerken en gevelopeningen zijn vereenvoudigd tot blinde uitsparingen. Roeden, galmlamellen, windvanen en fijn beeldhouwwerk vervallen op deze schaal.

De STL op 1:1000 meet 62,4 × 25,9 × 66,5 mm en begint met een vlakke basis op Z = 0 mm. De generator controleert dat de mesh één gesloten volume zonder tunnels vormt en dat er buiten de bodemplaat geen steunvereisende vlakken voorkomen.

```powershell
node scripts/generate-heilige-blasiuskerk-delden.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.26242/6.70780/200/1x1/0).

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
