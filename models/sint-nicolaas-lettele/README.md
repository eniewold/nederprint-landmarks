# Sint-Nicolaaskerk in Lettele

De Sint-Nicolaaskerk aan Bathmenseweg 37 is in 1894 gebouwd naar ontwerp van Gerard te Riele. De neogotische pseudobasiliek met vijf traveeën is gemeentelijk monument. De BAG-contour van het kerkgebouw en de aansluitende sacristie, pand `0150100000058829`, beslaat 543,12 m². De aangrenzende pastorie aan Bathmenseweg 35 blijft op de kaart zichtbaar als afzonderlijk pand `0150100000058830`. [Welstandsnota Deventer](https://lokaleregelgeving.overheid.nl/CVDR684667), [Aartsbisdom Utrecht](https://www.heiligelebuinus.nl/images/pdf/Lettele_H.Nicolaas_Decreet_onttrekking_aan_eredienst_2025-12-04_1.pdf), [Kerk en pastorie in de verkoopbrochure](https://lettele.nl/wp-content/uploads/2024/10/Kerk-Verkoopbrochure-Kerk-en-bijgebouwen-Lettele.pdf), [3D BAG-kerk](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0150100000058829), [3D BAG-pastorie](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0150100000058830).

De RD-oorsprong is [215334, 476906]. De lokale x-as volgt de nok van de toren naar het koor onder 7,49° ten opzichte van RD-oost. Het mediane maaiveld langs de buitengevels ligt op 8,86 m NAP. De nok van het schip meet circa 27,15 m NAP en die van de sacristie circa 16,86 m NAP. De hoogste terugkeer op de torenspits meet in AHN6 49,94 m NAP en in AHN4 46,79 m NAP. De leien spits eindigt in het model op 48,61 m NAP (39,75 m boven het lokale maaiveld). [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

De steunberen, twee lagere zijbeuken, lage westportalen, platte zuidelijke traptoren, vijfzijdige koorsluiting en sacristie zijn als afzonderlijke aansluitende bouwdelen opgebouwd. De westtoren heeft gekoppelde spitsbogige galmgaten, wijzerplaten en een ingesnoerde achtzijdige spits. Vier schuine modelaanzichten zijn vergeleken met de PDOK-gebouwgeometrie uit de kaart, met de luchtfoto, met gevelaanzichten en met schuine grond- en luchtbeelden. De PDOK-reconstructie toont de spits onvolledig en mist de kleine dakkapellen. [Verkoopbrochure met opstanden en schuine foto’s](https://lettele.nl/wp-content/uploads/2024/10/Kerk-Verkoopbrochure-Kerk-en-bijgebouwen-Lettele.pdf), [Schuin luchtbeeld](https://www.destentor.nl/deventer/kerk-van-lettele-is-verkocht-en-krijgt-opvallende-nieuwe-eigenaren~a8823fe8/260150468/), [Kerkfotografie](https://kerkfotografie.nl/sint-nicolaas-lettele/).

De exacte spitstop onder het metalen bekroningswerk is geschat uit AHN en de fotoverhoudingen. Ook de posities en hoogten van enkele dakkapellen, de afwerking van de traptoren en kleine steunberen, en de diepte van de gevelopeningen zijn geschat. Vensters, galmgaten en ingangen zijn blinde nissen. Kleine profielen, maaswerk en metalen ornamenten zijn vereenvoudigd of weggelaten.

De STL op 1:1000 meet 35,6 × 23,9 × 40,5 mm en begint met een vlakke basis op Z = 0 mm. De generator controleert dat de mesh één gesloten volume zonder tunnels vormt en dat er buiten de bodemplaat geen steunvereisende vlakken voorkomen.

```powershell
node scripts/generate-sint-nicolaas-lettele.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.27685/6.27127/200/1x1/0).

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
