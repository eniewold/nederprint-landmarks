# Burgwalkerk in Kampen

De Burgwalkerk aan Burgwal 60 is een neoclassicistische zaalkerk, gebouwd in 1874 en op 7 maart 1875 in gebruik genomen. De gemeente Kampen beschermt het gebouw als gemeentelijk monument GM0065. BAG registreert bouwjaar 1880 en een grondvlak van 698,10 m² voor pand `0166100000014138`. Het naastgelegen zalencentrum en de overige aangrenzende panden blijven als afzonderlijke gebouwen op de kaart zichtbaar. [Stichting De Burgwal](https://deburgwal.com/de-burgwal/historie-burgwalkerk/), [Historische bron over de ingebruikname](https://gereformeerdekerken.info/2026/05/06/de-gereformeerde-kerk-te-kampen-2/), [Gemeentelijk monumentenregister](https://www.kampen.nl/gemeentelijke-monumenten), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0166100000014138).

De RD-oorsprong is [190836, 507809]. De lokale x-as volgt de hoofdnok onder 120,45° ten opzichte van RD-oost en de Burgwalgevel ligt aan de positieve y-zijde. Het mediane maaiveld langs de buitengevels is 2,13 m NAP. De nok van het schilddak ligt op circa 21,35 m NAP. De hoogste terugkeer op de houten dakruiter ligt in AHN6 op 26,24 m NAP en in AHN4 op 23,29 m NAP. De modelspits eindigt op 26,13 m NAP. [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

De lange gevel aan de gracht heeft vijf hoge rondboogvensters, drie deuropeningen, vier pilasters met een doorlopend hoofdgestel en een driehoekig fronton. De houten dakruiter heeft een vierkante onderbouw, galmgaten en een slanke spits. Achter het schilddak sluiten lagere platte en hellende dakvlakken aan op het hoofdvolume. Vier schuine modelaanzichten zijn vergeleken met de PDOK-gebouwgeometrie uit de kaart, PDOK-luchtfoto en schuine gevelbeelden. De dakruiter ontbreekt in die PDOK-gebouwgeometrie. De foto’s tonen vooral de straatzijde. Aan de achterzijde zijn de gemeten dakvorm en BAG-contour aangehouden. [Schuin aanzicht aan de Burgwal](https://commons.wikimedia.org/wiki/File:Burgwal_60,_Kampen.jpg), [Gevelbeeld](https://www.destentor.nl/kampen/uren-bidden-bevrijding-en-genezing-verwacht-in-de-burgwalkerk~aa99645b/).

De exacte spitstop, overgangen van de houten geledingen, profielen van de lijsten en diepte van de gevelopeningen zijn geschat. Aan de achterzijde en bij de aanbouwen zijn de vensterposities deels geschat. Openingen zijn blinde nissen. Kleine glasroeden, galmlamellen, lijstprofielen en de metalen spitsbekroning vervallen op deze schaal.

De STL op 1:1000 meet 35,8 × 29,8 × 24,7 mm en begint met een vlakke basis op Z = 0 mm. De generator controleert dat de mesh één gesloten volume zonder tunnels vormt en dat er buiten de bodemplaat geen steunvereisende vlakken voorkomen.

```powershell
node scripts/generate-burgwalkerk-kampen.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.55672/5.91563/200/1x1/0).

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
