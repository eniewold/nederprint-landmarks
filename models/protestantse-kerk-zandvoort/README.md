# Protestantse kerk in Zandvoort

De Protestantse kerk aan Poststraat 1 is de Dorpskerk van Zandvoort, rijksmonument 401939. Het schip met driezijdig gesloten koor dateert uit 1848–1849. De dwarsvleugels werden in 1890 toegevoegd. De grafkapel van Paulus Loot aan de zuidmuur dateert uit 1728. De laatmiddeleeuwse westtoren werd in 1618 herbouwd. [Rijksdienst voor het Cultureel Erfgoed](https://monumentenregister.cultureelerfgoed.nl/monumenten/401939), [Dorpskerk Zandvoort](https://kerkzandvoort.nl/het-gebouw).

Kerk, toren, dwarsvleugels en grafkapel liggen in BAG-pand `0473100000005165`. De BAG-contour beslaat 528,36 m². De RD-oorsprong is [96545, 487434]. De lokale x-as loopt van de toren naar het koor onder 9,91° ten opzichte van RD-oost. Het mediane maaiveld rond het pand is 3,69 m NAP. De nokken van schip en dwarsvleugels liggen op 17,68 en circa 15,24 m NAP. Het hoogste AHN-punt op de torenspits ligt op 44,28 m NAP en de modelspits eindigt op 44,31 m NAP. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0473100000005165), [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

De twee schilddaken van de dwarsvleugels snijden aan weerskanten in het dak van het schip. De toren heeft een ingesnoerde achtzijdige spits, overhoekse steunberen en per zijde twee galmgaten met een vierkante wijzerplaat. Langs schip, koor, dwarsvleugels en grafkapel is de kroonlijst in reliëf opgenomen. Vier schuine aanzichten zijn gecontroleerd tegen de PDOK-gebouwgeometrie uit de kaart en tegen foto’s. De kaartmesh kapt de spits af op circa 28,19 m boven de eigen gebouwbasis. AHN en de foto’s geven de volledige spits. [Foto van de toren](https://visitzandvoort.nl/locaties/protestantse-kerk/), [Grafkapel en zuidgevel](https://commons.wikimedia.org/wiki/File:Exterieur_ZUIDGEVEL,_GRAFKAPEL_-_Zandvoort_-_20282700_-_RCE.jpg), [Oostgevel met koor](https://commons.wikimedia.org/wiki/File:Exterieur_OOSTGEVEL_-_Zandvoort_-_20282701_-_RCE.jpg).

De detaillering van de spitsvoet en steunberen, de diepte en exacte afmetingen van de gevelopeningen en de profielen van de kroonlijsten zijn op foto’s geschat. De uurwerkplaten zijn vereenvoudigd tot vierkante plaatjes. De haan, roeden, lamellen en kleine kroonlijstdetails vervallen op deze schaal.

De STL op 1:1000 meet 37,8 × 27,5 × 41,3 mm en begint met een vlakke basis op Z = 0 mm. De generator controleert dat de mesh één gesloten volume zonder tunnels vormt en dat er buiten de bodemplaat geen steunvereisende vlakken voorkomen.

```powershell
node scripts/generate-protestantse-kerk-zandvoort.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.37167/4.52885/200/1x1/0).

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
