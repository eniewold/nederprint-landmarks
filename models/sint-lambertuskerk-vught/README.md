# Sint-Lambertuskerk en Lambertustoren in Vught

Het laatgotische koor en de twee verlaagde dwarsarmen aan Helvoirtseweg 5 vormen de huidige Lambertuskerk van de Protestantse Gemeente Vught (rijksmonument 38158). Het schip is in het begin van de negentiende eeuw afgebroken. De Lambertustoren aan Helvoirtseweg 7 (rijksmonument 38159) staat sindsdien los en is eigendom van de gemeente Vught. Het model toont de huidige tussenruimte, waar het schip vroeger stond.

## Maten, oriëntatie en bronnen

- De actieve BAG-omtrekken zijn `0865100000004147` voor de kerk en `0865100000016732` voor de toren. De vereenvoudigde modelvoeten dekken respectievelijk 98,77% en 96,65% van de BAG-oppervlakken. Van de modelvoeten ligt 97,73% voor de kerk en 98,44% voor de toren binnen de bijbehorende BAG-omtrek.
- De RD-oorsprong ligt op (148850, 407980). De lokale +X-as volgt de hoofdnok naar het koor (+2,0045° vanaf RD-X). De zeventien geldige AHN-DTM-monsters rondom beide panden liggen tussen NAP +5,648 en +6,157 m, met een mediaan NAP +6,001 m. De modelvoet ligt op NAP +5,57 m (`groundOffsetMetres: -0.43`).
- AHN-DSM en 3D BAG plaatsen de kerknok rond NAP +25,49 m, de twee lagere dwarskappen rond NAP +15,05 m en de nok van de lage torenkap op NAP +44,89 m. Het AHN meet plaatselijk een hogere cel aan de rand van de toren, bij de open omloop.
- **Geschat.** De hoogten en vormen van de stenen torengeledingen, hoekberen, trapspil en waterlijsten zijn op schuine foto’s gebaseerd en op de gemeten dak- en grondvlakken aangesloten. De traveenissen, klokken, galmgaten, de dichtgezette grote boog aan de oostgevel van de toren, de spitsboogvensters en details aan de verlaagde dwarsarmen zijn vereenvoudigd voor 1:1000. Het kleurverschil tussen baksteen en tufsteen, het fijne maaswerk, het hek rond de torenbekroning en dunne ornamenten blijven buiten het model. De brede stenen kroon en de lage schildkap blijven herkenbaar.

## Bestanden en controle

Genereer met `node scripts/generate-sint-lambertuskerk-vught.mjs` vanuit de landmarkrepo. De GLB is in meters met Y omhoog en aparte nodes `building:kerk` en `building:toren`. De STL op 1:1000 houdt de werkelijke onderlinge ligging van de twee gesloten printlichamen aan. Samen meten de uitersten 50,48 × 24,75 × 39,32 mm. Het kerkgebouw heeft 1296 en de toren 2838 driehoeken. De generator stopt zodra `downFaces` een neerwaarts vlak boven de vloer vindt.

De vergelijking uit noordoost, zuidoost, zuidwest en noordwest met de PDOK-weergave en schuine bronfoto’s controleerde de open tussenruimte, de verlaging van beide dwarsarmen, de facetten van het koor en het stompe torensilhouet met de lage kap. [Controlekaart](http://localhost:3000/kaart/51.66060/5.29854/200/1x1/0)

- [PDOK BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0) · [3D BAG kerk](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0865100000004147) · [3D BAG toren](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0865100000016732) · [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [RCE kerk](https://monumentenregister.cultureelerfgoed.nl/monumenten/38158) · [RCE toren](https://monumentenregister.cultureelerfgoed.nl/monumenten/38159) · [Bouwgeschiedenis van de Protestantse Gemeente Vught](https://lambertuskerkvught.nl/monumentaal-gebouw/bouw)
- [Wikimedia Commons kerk](https://commons.wikimedia.org/wiki/Category:Sint_Lambertuskerk,_Vught) · [Wikimedia Commons toren](https://commons.wikimedia.org/wiki/Category:Sint-Lambertustoren,_Vught) · [Schuine luchtfoto van Visit Vught](https://www.visitvught.nl/locaties/505056507/sint-lambertustoren-vughtse-toren)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.66060/5.29854/200/1x1/0) toont de kerk en de vrijstaande toren op hun afzonderlijke BAG-panden. De preview van 200 × 200 mm bevat beide gebouwen. De 3MF-export bevat dezelfde kerk van 1.296 driehoeken en toren van 2.838 driehoeken in beide modi, zonder steungroepen.
