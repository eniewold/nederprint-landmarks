# Nicolaaskerk (Krommenie)

De protestantse Nicolaaskerk aan Kerkplein 1 is rijksmonument 39968. De kerk gaat terug op een middeleeuwse voorganger. Na verwoesting tijdens de Tachtigjarige Oorlog is zij in 1658 herbouwd. Het langgerekte laatgotische schip eindigt in een smaller driezijdig koor. Op de gemetselde westgevel staat een vierkante houten toren. Foto’s van de restauratie in 2026 bevestigen de vorm van de toren, de galmgaten en de wijzerplaten.

## Plaats en opbouw

- RD-oorsprong `[113007, 501542]`. Positieve lokale X volgt de langsgevels naar het koor. Het referentiemaaiveld ligt circa +0,263 m NAP.
- Het model vervangt `NL.IMBAG.Pand.0479100000001740`, inclusief de ingebouwde westtoren. De voet dekt 436,33 m² van de BAG-contour van 436,65 m². Het aangrenzende raadhuis valt in zijn eigen BAG-contour `0479100000002144`.
- De lange kap bestaat uit twee gemeten hellende vlakken. De drie schilden van de koorafsluiting zijn afzonderlijk gemodelleerd. Gemetselde steunberen, de westelijke portiek, de schoorsteen en een klein daklicht maken deel uit van de mesh.
- AHN meet nabij de spits +34,79 m NAP. Het spitsuiteinde is geïnterpoleerd tot +35,01 m NAP. Het houten torenlichaam loopt tot de goot op circa +24,3 m NAP.

## Schattingen en printschaal

De lichte insnoering van de spits, de voetrand, de wijzerplaten, de dubbele galmopeningen, de vensterbogen en de afdekkingen van de steunberen zijn vereenvoudigd uit schuine foto’s. De schoorsteen en het kleine daklicht hebben geschatte afmetingen. Smalle kozijnroeden, uurwijzers en de metalen windwijzers vallen onder de schaalgrens. Steigers horen bij het restauratiewerk.

De GLB bevat één gesloten gebouwvolume. Op 1:1000 meet de STL 40,83 × 13,69 × 34,75 mm. De generator controleert de 3.724 driehoeken op gesloten geometrie en steunbehoevende vlakken.

Genereer met `node scripts/generate-nicolaaskerk-krommenie.mjs`.

## Bronnen

- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0479100000001740) voor contouren en dakvlakken.
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de hoogtes en dakovergangen.
- [Rijksmonument 39968](https://www.monumenten.nl/monument/39968) en [Historisch Genootschap Crommenie](https://www.hgc-krommenie.nl/protestante-kerk-nicolaaskerk/) voor bouwgeschiedenis en hoofdvorm.
- [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Nicolaaskerk,_Krommenie), [Open Monumentendag](https://www.openmonumentendag.nl/monument/nicolaaskerk-6/) en [Nico Koller, De Orkaan, 2026](https://www.deorkaan.nl/grote-beurt-voor-nicolaaskerk-krommenie-dak-restauratie/) voor de schuine foto’s en de huidige torenvorm.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.49996/4.76879/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
