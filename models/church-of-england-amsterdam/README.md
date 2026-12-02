# Christ Church aan de Groenburgwal in Amsterdam

Christ Church (Church of England) aan Groenburgwal 42 is rijksmonument 1269. De voormalige lakenhal en de bebouwing aan de gracht zijn in 1827 onder stadsarchitect J. Jansen verbouwd voor de Engelse Episcopale Gemeente. De BAG vermeldt 1829 als administratief bouwjaar. In dat jaar bouwde L. van den Brink ook het orgel. De neogotische grachtgevel met vier pinakels staat voor een aansluitende, smalle kerkzaal.

## Maten, oriëntatie en bronnen

- De actieve kerkcontour is BAG `0363100012171165`. De panden `0363100012171157` en `0363100012177717` delen een muur met de kerk en behouden hun eigen kaartmodellen. De modelvoet dekt 99,75% van de kerkcontour. Van de modelvoet ligt 99,28% binnen die contour. De vereenvoudigde aansluitingen overlappen samen circa 0,02 m² van de twee aangrenzende panden.
- De RD-oorsprong ligt op (121658, 486861). De lokale +X-as wijst van de Groenburgwal naar het binnenhof (+151,179164° vanaf RD-X). De vijftien geldige AHN-DTM-monsters langs de kade en rond de achterzaal liggen tussen NAP +0,529 en +0,755 m, met een mediaan NAP +0,697 m. De modelvoet ligt op NAP +0,45 m (`groundOffsetMetres: -0.25`).
- AHN-DSM en 3D BAG plaatsen de achterste zaalnok rond NAP +15,05 m, de voorste kap rond NAP +13,40 m, de lage dakvelden langs de gevel rond NAP +8 m en een smalle kapopbouw aan de tuinzijde rond NAP +10,75 m.
- **Geschat.** De vier pinakels, het bekroningspunt, penantlijsten, spitsboogvensters en het verdiepte portaal volgen de opstandtekening en straatfoto’s. Het AHN dekt de smalle pinakeltoppen onvoldoende. De hoogste pinakel is op basis van de gevelbreedte en de verhoudingen in de opstand en foto’s geschat op NAP +15,24 m. De binnentuinvensters en twee penanten zijn vereenvoudigd naar de ontwerptekening en de binnenhoffoto. Fijn maaswerk, het metalen kruis en kleine dakornamenten zijn weggelaten.

## Bestanden en controle

Genereer met `node scripts/generate-church-of-england-amsterdam.mjs` vanuit de landmarkrepo. De GLB is in meters met Y omhoog en node `building:kerk`. De STL op 1:1000 meet 27,59 × 11,23 × 14,79 mm. Het geheel is één gesloten manifold (genus 0, 1126 driehoeken). De generator stopt zodra `downFaces` een neerwaarts vlak boven de vlakke voet vindt.

De vergelijking uit noordoost, zuidoost, zuidwest en noordwest met de PDOK-weergave en bronbeelden controleerde de pinakels en de inspringende ingang aan de gracht, de aansluitingen op de buurpercelen, de twee kapprofielen en de tuinzijde. [Controlekaart](http://localhost:3000/kaart/52.36861/4.89760/200/1x1/0)

- [PDOK BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0) · [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012171165) · [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/1269) · [RCE-kennisbank](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/1269) · [Stadsherstel, inclusief gevel- en ontwerptekening en foto’s](https://stadsherstel.nl/monumenten/groenburgwal-42-christchurch/)
- [Schuine straatfoto’s op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:English_Episcopal_Church_(Amsterdam))

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.36861/4.89760/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 1126 driehoeken zonder steungroepen.
