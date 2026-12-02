# Sint-Antoniuskerk in Valkenswaard

De kerk aan de Eindhovenseweg 73 werd in 1920–1921 gebouwd naar ontwerp van F.J. Wolters en staat als gemeentelijk monument geregistreerd. De kerk werd in 2015 aan de eredienst onttrokken. Sinds de voltooiing van de verbouwing in 2023 bevat het pand achttien woningen en de behouden kapel. Het model toont de gerealiseerde toestand met woonterrassen aan de zuidkant. [Brabants Historisch Informatie Centrum](https://www.bhic.nl/ontdekken/verhalen/antonius-van-paduakerk-in-valkenswaard) · [Gemeentelijk monumentenregister](https://www.valkenswaard.nl/_flysystem/media/register-beschermde-gemeentelijke-monumenten.pdf#page=265) · [Uitgevoerd plan](https://cravastgoed.nl/projecten/transformatie-antonius-van-paduakerk-valkenswaard)

## Modelbestanden

- `sint-antoniuskerk-valkenswaard.glb` gebruikt meters, Y omhoog en de node `building:kerk`. De lokale +X-as volgt de hoofdnok naar de Eindhovenseweg op −12,52° vanaf RD-Oost. De RD-oorsprong ligt op (160060, 373958) op NAP +25,03 m.
- `sint-antoniuskerk-valkenswaard.json` bevat de plaatsing, zestien terreinmonsters rond het gebouw en het te vervangen BAG-pand `0858100000002960`. De monumentale kerk, de kapel en de nieuwe woonvolumes vallen in hetzelfde BAG-pand.
- `sint-antoniuskerk-valkenswaard-1-1000.stl` is hetzelfde gesloten volume op 1:1000, met bodem op Z = 0 mm.

Genereer de bestanden vanuit deze repository met `node scripts/generate-sint-antoniuskerk-valkenswaard.mjs`. De optie `--scale 2000` maakt een STL op 1:2000.

## Bronnen en keuzes

De voetafdruk komt uit BAG en de PDOK-luchtfoto. AHN en de dakvlakken van 3D BAG geven de hoofdnok op NAP +43,93 m en de kapelnok op ongeveer NAP +35,05 m. De zuidgevelterrassen volgen de vier gemeten platte vloeren met de hoogste trede op NAP +37,96 m. De luchtfoto toont de paneelstroken en de plaats van de dakramen. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0858100000002960) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

Uit foto's zijn het portaal, het ronde gevelvenster, de spitsboogvensters, de kloknis, de profielen van de gemetselde schouders en de maatvoering van de balkonopeningen geschat. De hoogste gemetselde gevelbekroning is geschat op NAP +44,57 m. De 1:1000-versie gebruikt ondiepe, afgeschuinde venster-, klok- en balkonnissen. Fijne kozijnen, balustrades, meubilair en het dunne kapelkruis zijn weggelaten. [Schuine foto's van de gerealiseerde verbouwing](https://cravastgoed.nl/projecten/transformatie-antonius-van-paduakerk-valkenswaard) · [Bouwbedrijf Huybregts Relou](https://huybregts-relou.nl/projecten/transformatie-de-antonius-valkenswaard)

## Controle

Vier schuine modelaanzichten zijn vergeleken met de PDOK-gebouwtegel en referentiefoto's. De gesloten STL meet 40,97 × 32,92 × 20,04 mm op 1:1000, bestaat uit één volume met 2.134 driehoeken en heeft volgens de 45°-geometriecontrole geen ondervlakken die om steun vragen.

[Controlekaart](http://localhost:3000/kaart/51.35483/5.45983/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.35483/5.45983/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 2134 driehoeken zonder steungroepen.Het model toont de verbouwde kerk met woonterrassen zoals uitgevoerd in 2023.
