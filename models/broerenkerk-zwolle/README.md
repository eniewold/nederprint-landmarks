# Broerenkerk in Zwolle

De Broerenkerk staat aan Achter de Broeren 1 in Zwolle en is rijksmonument 41549. De laatgotische kloosterkerk werd omstreeks 1500 gebouwd en in 1512 gewijd. De hogere noordbeuk heeft een driezijdig gesloten koor. De lagere zuidbeuk heeft een rechte oostwand. Aan de noordzijde ligt een restant van de kloostergang. Sinds de herbestemming in 2013 is de kerk in gebruik als boekhandel. De twee nieuwe topgevels aan de zuidkant verwijzen naar verdwenen aangebouwde huisjes. [Monumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/41549), [Zwols erfgoed](https://www.zwolle.nl/erfgoed/broerenkerk), [Rijksdienst voor het Cultureel Erfgoed](https://www.cultureelerfgoed.nl/site/binaries/site-content/collections/documents/2013/01/01/tijdschrift-van-de-rijksdienst-voor-het-cultureel-erfgoed-september-2013/rce-tijdschrift-3-2013.pdf#page=19), [Herbestemming](https://www.herbestemming.nl/projecten/broerenkerk-zwolle), [Betrokken aannemer](https://www.trebbe.nl/project/broerenkerk/).

De RD-oorsprong is [203077, 503144]. De lokale x-as loopt van de westgevels naar het koor en is −2,82° gedraaid ten opzichte van RD-oost. De kerk en voormalige kloostergang vormen BAG-pand `0193100000040274` (1.171,82 m²). De aanbouw uit 2013 vormt BAG-pand `0193100000068279` (110,04 m²). Deze twee panden vormen samen het model. De voet is gecontroleerd op overlap met het afzonderlijke kloosterpand `0193100000040273`. [3D BAG-kerk](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0193100000040274), [3D BAG-aanbouw](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0193100000068279), [Monumentenregister voormalig klooster](https://monumentenregister.cultureelerfgoed.nl/monumenten/41538).

Het mediane maaiveld rond de kerk ligt op 2,50 m NAP. De nok van de noordbeuk ligt op circa 28,25 m NAP, de nok van de zuidbeuk op 25,30 m NAP. Het hoogste AHN6-punt bij de bekroning van het koor meet 30,991 m NAP. De twee evenwijdige kappen, de driezijdige koorsluiting, de kloostergang en de aanbouw zijn opgebouwd uit dakvlakken. Steunberen en de driehoekige topgevels zijn afzonderlijk gemodelleerd. Vier schuine aanzichten zijn vergeleken met de PDOK-gebouwgeometrie uit de kaart, archiefbeelden en exterieurfoto’s. [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0), [Exterieurfoto’s](https://commons.wikimedia.org/wiki/Category:Broerenkerk_(Zwolle)).

De exacte vorm van de aansluitende kloostergang, de steunbeerprofielen, de dagkanten van vensters en portalen en de positie van kleine gevelopeningen in de aanbouw zijn geschat uit de hoogteprofielen en gevelbeelden. Portalen en vensters zijn als blinde nissen uitgevoerd. Roeden, maaswerk en de metalen windvaan op het koor vervallen op deze schaal.

Het STL-model op 1:1000 meet 67,9 × 29,0 × 26,6 mm en begint met een vlakke basis op Z = 0 mm. De generator controleert dat de mesh één gesloten volume vormt en dat er buiten de bodemplaat geen steunvereisende vlakken voorkomen.

```powershell
node scripts/generate-broerenkerk-zwolle.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.51386/6.09544/200/1x1/0).

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
