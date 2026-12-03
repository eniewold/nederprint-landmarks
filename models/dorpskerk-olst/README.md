# Dorpskerk in Olst

De Dorpskerk staat aan Kerkplein 1. Het brede, eenbeukige schip dateert uit de late vijftiende eeuw en het lagere, gotische koor van rond 1500. De tufstenen onderbouw van de westtoren dateert van omstreeks 1200. De twee hogere, bakstenen geledingen ontstonden in de vijftiende en vroege zestiende eeuw. Kerk en toren zijn afzonderlijk beschermd als rijksmonumenten 31437 en 31438. De BAG omvat beide in pand `1773100000002590`. Het geregistreerde BAG-jaar 1880 komt overeen met het door het register vermelde bouwjaar van het orgel. [Monumentenregister kerk](https://monumentenregister.cultureelerfgoed.nl/monumenten/31437), [Monumentenregister toren](https://monumentenregister.cultureelerfgoed.nl/monumenten/31438), [Protestantse Gemeente Olst](https://www.pkn-olst.nl/kerktoren/), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1773100000002590).

De RD-oorsprong is [204496, 483555]. De lokale x-as loopt van de westtoren naar het koor en is −3,25° gedraaid ten opzichte van RD-oost. De BAG-omtrek beslaat 447,11 m². AHN6 geeft een mediaan maaiveld van 4,95 m NAP. De nok van het schip ligt op circa 24,79 m NAP en die van het koor op 19,86 m NAP. Het hoogste AHN6-punt op de spits meet 48,98 m NAP. De leien modelspits eindigt op 48,30 m NAP. [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

Het schip, het koor met driezijdige sluiting en de lagere uitbouwen zijn opgebouwd uit de gemeten dakvlakken. Steunberen, de topgevel tussen schip en koor, drie torengeledingen en de ingesnoerde achtzijdige spits zijn als afzonderlijke bouwdelen gemodelleerd. Vier schuine aanzichten zijn vergeleken met de PDOK-gebouwgeometrie uit de kaart, archiefbeelden en exterieurfoto’s. De PDOK-mesh mist delen van de klokkengeleding en de volledige torenspits. Het register, de foto's en het AHN geven vorm en hoogte van de complete toren. [Schuine bronfoto’s](https://commons.wikimedia.org/wiki/Category:Dorpskerk,_Olst), [RCE-archiefbeeld van de zuidoostgevel](https://commons.wikimedia.org/wiki/File:Overzicht_zuidoostgevel_met_kerktoren_-_Olst_-_20351119_-_RCE.jpg).

De maat en hoek van de overgang naar de achtzijdige spits, de precieze hoogte van de leien top, de profielmaten van gevelsteunberen en lijsten, en de positie en diepte van de venster- en galmnissen zijn geschat uit de foto's en de beschikbare hoogtepunten. Portalen, galmgaten en wijzerplaten zijn vereenvoudigd tot blinde nissen. Galmlamellen, maaswerk, kleine dakdetails, wijzers en windvaan vervallen op deze schaal.

Het STL-model op 1:1000 meet 37,4 × 16,9 × 44,1 mm en begint met een vlakke basis op Z = 0 mm. De generator controleert dat de mesh één gesloten volume vormt en dat er buiten de bodemplaat geen steunvereisende vlakken voorkomen.

```powershell
node scripts/generate-dorpskerk-olst.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.33769/6.11345/200/1x1/0).

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
