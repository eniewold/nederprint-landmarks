# Sint-Georgiuskerk (Kruisland)

De neogotische kruisbasiliek aan Langeweg 2 werd in 1885–1887 gebouwd naar ontwerp van J.J. van Langelaar. De parochie dateert de sacristie in 1909, de uitbreiding met zijbeuken in 1923 en de naoorlogse herbouw in 1958–1960. Het model toont de herbouwde toren. Het oorspronkelijke bouwjaar in de BAG is 1890. [Sint-Annaparochie](https://sintannaparochie.com/h-georgius/) · [Brabants Historisch Informatie Centrum](https://beta.bhic.nl/verhalen/de-h-georgiuskerk-in-kruisland)

## Bronnen en maten

- De omtrek en oriëntatie volgen [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en de [actuele PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0). Het pand `0851100000005602` beslaat 961,66 m² volgens [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0851100000005602). De sacristie en de lage aan- en uitbouwen horen bij de kerk. Het aangrenzende voormalige klooster aan Langeweg 4 heeft een eigen BAG-registratie.
- Het maaiveld rond de kerk ligt op circa +0,85 m NAP. De nokken van het schip en de dwarsbeuken komen uit op +19,30 en +19,33 m NAP. Bij de torenspits meet het 0,5 m-raster maximaal +43,92 m NAP. De gemodelleerde spits eindigt op +43,94 m NAP. De automatische 3D BAG-reconstructie eindigt bij de toren rond +30,03 m NAP. De sacristie is circa +9,08 m NAP op de nok en +5,55 m NAP op het platte tussendak. [AHN5 DSM/DTM](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [3D BAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0851100000005602)
- De dwarsbeuken, veelhoekige koorsluiting, noordoostkapel en traptoren zijn gecontroleerd aan de hand van de gepubliceerde plattegrond op 1:500. De foto’s vanuit het oosten en zuidwesten tonen ook de voet van de spits, dubbele galmgaten, steunberen en dakkapellen. De noordoostzijde wordt deels afgedekt door de buurgebouwen. Het zuidoostelijke dakdetail is vergeleken met de luchtfoto. [Reliwiki, foto’s en plattegrond](https://reliwiki.nl/index.php/Kruisland,_Langeweg_2_-_Georgius) · [Breda en omgeving](https://www.breda-en-omgeving.nl/fotos-kruisland-deel-1.htm) · [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Gregoriuskerk_(Kruisland))

## Model en print

De RD-oorsprong is `[87000,398279]`. De lokale X-as loopt naar RD-oost langs de lengteas. De GLB-voet reikt 0,40 m onder het maaiveld en de STL-bodem ligt op 0 mm.

Dakvlakken van schip, transept, koor, zijbeuken en sacristie zijn afzonderlijk opgebouwd. De kroonlijst, uitlopende voet van de spits, traptoren en steunberen zijn zelfstandige bouwdelen in het gesloten eindvolume. Galmgaten, portaal en vensters zijn uitgevoerd als ondiepe nissen. De precieze breedtes, hoogtes en dieptes van die nissen, steunberen en dakkapellen, de afschuiningen van de spitsvoet en enkele aansluitingen van kleine daken zijn geschat uit de foto’s, het grondplan en het AHN-dakprofiel. De metalen windvaan en kruisen, wijzerplaten en fijn raamwerk vervallen op deze schaal.

Het model is uit het noordoosten, zuidoosten, zuidwesten en noordwesten gerenderd naast de PDOK-gebouwtegel en vergeleken met schuine foto’s en de luchtfoto. De STL meet 44,54 × 31,44 × 43,49 mm op 1:1000 en bevat één gesloten volume van 3154 driehoeken zonder neerwaartse vlakken steiler dan 45°.

Genereer de GLB, catalogus-JSON en binaire STL opnieuw met `node scripts/generate-sint-georgiuskerk-kruisland.mjs`.

## Kaart en export

[Controlekaart van de Sint-Georgiuskerk](http://localhost:3000/kaart/51.56936/4.40638/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.56936/4.40638/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 3154 driehoeken zonder steungroepen.
