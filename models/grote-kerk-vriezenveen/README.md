# Grote Kerk in Vriezenveen

De Grote Kerk aan Westeinde 39 is een gemeentelijk monument. Op deze plek verrees in 1666 een hervormde kerk. De huidige bakstenen noordtoren kwam bij de verbouwing van 1923 in de plaats van de houten toren. In 1967 kreeg het kerkgebouw zijn huidige hoofdvorm. Het BAG-jaar is 1680. BAG-pand `1700100000015994` omvat 1.363,00 m², inclusief de aangebouwde lagere vleugels. De voet van het model is gecontroleerd op overlap met het afzonderlijke achterpand `1700100000019112`. [Hervormd Vriezenveen](https://hervormdvriezenveen.nl/kerkdiensten/), [Gemeentelijke monumentenkaart](https://www.twenterand.nl/_flysystem/media/welstandsnota_gemeente_twenterand.pdf#page=92), [Vereniging Oud Vriezenveen](https://www.oudvriezenveen.nl/documentatiecentrum/verhalen/de-toren-van-de-nederduits-hervormde-kerk-in-vriezenveen), [Monumenten Inventarisatie Project](https://020apps.nl/mip/beschrijvingen/Vriezenveen.pdf#page=26), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1700100000015994).

De RD-oorsprong is [239257, 492265]. De lokale x-as loopt dwars op de as van de noordtoren en is 9,18° gedraaid ten opzichte van RD-oost. Het mediane maaiveld rond de kerk ligt op 10,87 m NAP. De hoogste nok van de hoofdkerk ligt op circa 28,13 m NAP en die van de zuidelijke aanbouw op 24,15 m NAP. Het hoogste AHN6-punt op de toren meet 47,21 m NAP. De leien helm eindigt in het model op 45,28 m NAP, onder de metalen bekroning. [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

De twee elkaar snijdende schilddaken van de kerk, de twee verspringende zadeldaken van de zuidelijke vleugel en de lage platte volumes volgen de gemeten dakvlakken. De bakstenen torenschacht, klokvelden, galerij en gebogen leien helm zijn afzonderlijk gemodelleerd. Vier schuine aanzichten zijn vergeleken met de PDOK-gebouwgeometrie uit de kaart, schuine exterieurfoto’s en het luchtbeeld van Hervormd Vriezenveen. De PDOK-mesh bevat de hoogte van de toren. De open galerij en de gebogen helm zijn uitgewerkt op basis van de bronnen. [Schuin luchtbeeld van de kerk](https://hervormdvriezenveen.nl/wp-content/uploads/2024/12/DJI_0833-1024x576.jpg), [Gevel- en detailfoto’s](https://www.reliwiki.nl/index.php/Vriezenveen,_Westeinde_39_-_Grote_Kerk), [Noordgevel](https://commons.wikimedia.org/wiki/File:Ned._Hervormde_Kerk_Vriezenveen.JPG).

De exacte ronding en tophoogte van de helm, de maten van de wijzerplaten en galerij, de vorm van de luifel en de positie en diepte van de vensters zijn geschat uit de hoogteprofielen en gevelbeelden. De galerij en gevelvensters zijn vereenvoudigd tot blinde nissen. Galerijroeden, lamellen, wijzers en de metalen windhaan vervallen op deze schaal.

Het STL-model op 1:1000 meet 38,2 × 52,6 × 35,1 mm en begint met een vlakke basis op Z = 0 mm. De generator controleert dat de mesh één gesloten volume vormt en dat er buiten de bodemplaat geen steunvereisende vlakken voorkomen.

```powershell
node scripts/generate-grote-kerk-vriezenveen.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.41172/6.62559/200/1x1/0).

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
