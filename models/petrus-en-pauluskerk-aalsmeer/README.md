# Petrus en Pauluskerk in Aalsmeer-Oost

De oud-katholieke zaalkerk aan Oosteinderweg 394 is in 1860–1861 gebouwd op de plek van een eerdere schuilkerk. De parochie vermeldt de ingebruikname in augustus 1861. Het complex bestaat uit de kerk, de pastorie op nummer 392 en het kerkhof. De pastorie deelt een muur met de kerk, heeft een afzonderlijk BAG-pand en blijft zichtbaar als bestaand kaartgebouw.

## Maten, oriëntatie en bronnen

- De actieve kerkcontour is BAG `0358100021571530`. Daarbinnen vallen ook de geveltoren en de lage zuidwestelijke dienstruimte. De afzonderlijke pastorie is BAG `0358100021571548`. De modelvoet dekt 99,97% van de kerkcontour. Van de modelvoet ligt 99,44% binnen die contour. De vereenvoudigde gedeelde muur overlapt de pastoriecontour over 0,10 m².
- De RD-oorsprong ligt op (114990, 477593). De lokale +X-as volgt de hoofdnok van de ingang naar de achterzijde (−62,025270° vanaf RD-X). De veertien geldige AHN-DTM-monsters rondom de gevels liggen tussen NAP −0,419 en −0,041 m, met een mediaan NAP −0,268 m. De modelvoet ligt op NAP −0,50 m (`groundOffsetMetres: -0.23`).
- AHN-DSM en 3D BAG plaatsen de kerknok rond NAP +11,35 m, de langszijden van de kap rond NAP +7,4–7,8 m en het enkelhellende dak van de dienstruimte op NAP +2,3–2,8 m. De waarde NAP +15,12 m uit AHN ligt bij de voet van de smalle torenspits.
- **Geschat.** De AHN heeft geen bruikbare metingen aan het bovenste deel van de spits. De leien naald eindigt in het model op NAP +18,88 m, geschat aan de hand van de verhouding tussen de naald en het klokkenhuis in foto’s van de parochie, RCE en Visit Aalsmeer. Gevelkroon, uurwerknissen aan voorzijde en pastoriezijde, galmgaten, blinde rondbogen en de twee grote rondbogen van de voorgevel zijn vereenvoudigd. De buitenopnamen tonen vooral de voorgevel en de aansluiting op de pastorie. De zijvensters zijn afgeleid uit de zichtbare rondbogen op de foto van de kerkzaal en schematisch verdeeld over de zijgevels. Het ijzeren kruis op de spits en het fijne venstermaaswerk zijn weggelaten.

## Bestanden en controle

Genereer met `node scripts/generate-petrus-en-pauluskerk-aalsmeer.mjs` vanuit de landmarkrepo. De GLB is in meters met Y omhoog en node `building:kerk`. De STL op 1:1000 meet 24,79 × 12,36 × 19,38 mm. Het geheel is één gesloten manifold (genus 0, 864 driehoeken). De generator stopt zodra `downFaces` een neerwaarts vlak boven de vlakke voet vindt.

De vergelijking uit noordoost, zuidoost, zuidwest en noordwest met de PDOK-weergave en de bronbeelden controleerde de plaats van de geveltoren, de achtergevel en lage aanbouw, de lengte van de zaal en de rondbogen aan de voorzijde. [Controlekaart](http://localhost:3000/kaart/52.28488/4.80084/200/1x1/0)

- [PDOK BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0) · [3D BAG kerk](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0358100021571530) · [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Contactgegevens parochie](https://aalsmeer.oudkatholiek.nl/contact/) · [Geschiedenis parochie](https://aalsmeer.oudkatholiek.nl/over-ons/geschiedenis/) · [Foto’s van de parochie](https://aalsmeer.oudkatholiek.nl/verhuur/) · [Bouwhistorische inventaris](https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0007.php)
- [Foto-archief Rijksdienst voor het Cultureel Erfgoed](https://commons.wikimedia.org/wiki/Category:Oud-Katholieke_Kerk_Aalsmeer) · [Visit Aalsmeer](https://www.visitaalsmeer.nl/locatie/oud-katholieke-kerk/)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.28488/4.80084/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 864 driehoeken zonder steungroepen. De aangrenzende pastorie is een afzonderlijk BAG-pand.
