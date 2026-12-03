# Kleine of Onze-Lieve-Vrouwekerk in Steenwijk

De Kleine Kerk staat aan Vrouwenstraat 5 in Steenwijk en is rijksmonument 34599. De laatgotische kerk werd in 1477 herbouwd. Het gebouw heeft een middenschip met lagere zijbeuken, een enkelvoudig driezijdig gesloten koor en een dakruiter boven de westgevel. Het kerk-BAG-pand `1708100000009988` beslaat 675,33 m², inclusief de lage zuidelijke aanbouw. De voet van het model volgt de grens met het afzonderlijke achterpand `1708100000009899` en is gecontroleerd op overlap met omringende BAG-panden. [Monumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/34599), [Kleine Kerk Steenwijk](https://www.kleinekerk-steenwijk.nl/), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1708100000009988).

De RD-oorsprong is [204300, 533551]. De lokale x-as loopt van westgevel naar koor en is 8,92° gedraaid ten opzichte van RD-oost. Het mediane maaiveld rond de kerk ligt op 7,08 m NAP. De nok van het middenschip ligt op circa 28,53 m NAP. Het hoogste AHN6-punt op de dakruiter meet 38,171 m NAP. De modelspits eindigt op 38,83 m NAP. [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

De kappen van het schip, de twee zijbeuken, het driezijdige koor en de lage zuidelijke aanbouw zijn opgebouwd uit dakvlakken. Steunberen, de gemetselde schacht, de klokkenstoel en de ingesnoerde spits zijn als afzonderlijke delen gemodelleerd. Vier schuine aanzichten zijn vergeleken met de PDOK-gebouwgeometrie uit de kaart, archiefbeelden, exterieurfoto’s en de PDOK-luchtfoto. De PDOK-mesh mist de dakruiter. De beschikbare bronnen tonen de noordelijke gevel slechts beperkt. De dakvorm aan die zijde volgt de luchtfoto, BAG en het AHN. [RCE-detail van de dakruiter](https://commons.wikimedia.org/wiki/File:Dakruiter,_reproductie_van_foto_-_Steenwijk_-_20205563_-_RCE.jpg), [RCE-archiefbeeld van de zuidwestgevel](https://commons.wikimedia.org/wiki/File:Overzicht_zuidwestgevel_-_Steenwijk_-_20350468_-_RCE.jpg), [Exterieurfoto’s](https://commons.wikimedia.org/wiki/Category:Kleine_of_Onze-Lieve-Vrouwekerk_(Steenwijk)).

De exacte vorm en hoogte van de dakruiter boven het hoogste AHN6-punt, de positie van de vensters en steunberen aan de noordzijde, de profielmaten van geveldetails en de nisdieptes zijn geschat uit de hoogteprofielen en gevelbeelden. De open klokkenstoel, vensters en portalen zijn vereenvoudigd tot blinde nissen. Klokken, roeden, maaswerk en windvaan vervallen op deze schaal.

Het STL-model op 1:1000 meet 42,5 × 29,0 × 32,5 mm en begint met een vlakke basis op Z = 0 mm. De generator controleert dat de mesh één gesloten volume vormt en dat er buiten de bodemplaat geen steunvereisende vlakken voorkomen.

```powershell
node scripts/generate-kleine-of-onze-lieve-vrouwekerk-steenwijk.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.78700/6.11798/200/1x1/0).

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
