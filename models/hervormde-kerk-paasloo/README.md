# Hervormde Kerk in Paasloo

De Hervormde Kerk aan Binnenweg 2 is rijksmonument 39905. Het monumentenregister dateert de huidige bakstenen kerk in het begin van de zestiende eeuw, met veranderingen in de zeventiende eeuw. Het BAG-jaar is 1336. De kerk is driebeukig en heeft houten gebinten. De houten dakruiter staat aan de westzijde en het hogere, driezijdig gesloten koor aan de oostzijde. Het vrijstaande baarhuis en het toegangshek vormen samen rijksmonument 506467 en vallen buiten het kerkmodel. [Kerkregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/39905), [Register van baarhuis en hek](https://monumentenregister.cultureelerfgoed.nl/monumenten/506467), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1708100000027883).

De RD-oorsprong is [197191, 536422]. De lokale x-as loopt van de westgevel naar het koor en is −1,25° gedraaid ten opzichte van RD-oost. De omtrek van BAG-pand `1708100000027883` beslaat 260,28 m². De AHN4-terreinpunten rond de kerk geven een mediaan maaiveld van 6,70 m NAP. De nok ligt rond 17,22 m NAP en het hoogste AHN4-punt op de dakruiter ligt op 21,982 m NAP. De top van de modelspits ligt op 23,69 m NAP. De AHN5- en AHN6-uitsneden leveren hier geen bruikbare rasterwaarden. De AHN4-opname, 3D BAG en foto's dekken samen de vorm van het gebouw. [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

Het langsdak bestaat uit vier vlakken die de knikken boven de zijbeuken vormen. Drie aanvullende dakvlakken sluiten het koor. De steunberen en geprofileerde voet, klokkenkamer en spits van de dakruiter zijn als afzonderlijke bouwdelen gemodelleerd. Vier schuine aanzichten zijn vergeleken met de PDOK-gebouwgeometrie uit de kaart, archiefbeelden en exterieurfoto’s. De PDOK-mesh heeft hier een plat dak. [Schuine bronfoto’s](https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Paasloo)), [RCE-archiefbeeld van het koor](https://commons.wikimedia.org/wiki/File:Overzicht_zuidoostgevel_-_Paasloo_-_20350494_-_RCE.jpg), [Westgevel en dakruiter](https://commons.wikimedia.org/wiki/File:Paasloo_-_Hervormde_kerk_-030.JPG).

De precieze positie van de knikken, de profielmaten van de dakruiter en steunberen, de top van de spits boven de laatste AHN4-retour en de diepte van de vensters zijn geschat uit de hoogteprofielen en gevelbeelden. Galmgaten en vensters zijn uitgewerkt als blinde nissen. Galmlamellen, roeden, muurankers en windvanen vervallen op deze schaal.

Het STL-model op 1:1000 meet 26,7 × 12,1 × 17,7 mm en begint met een vlakke basis op Z = 0 mm. De generator controleert dat de mesh één gesloten volume vormt en dat er buiten de bodemplaat geen steunvereisende vlakken voorkomen.

```powershell
node scripts/generate-hervormde-kerk-paasloo.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.81340/6.01298/200/1x1/0).

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
