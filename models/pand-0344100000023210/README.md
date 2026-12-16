# Woon- en kantoorcomplex met binnenhoven (Utrecht)

Het BAG-pand uit 1996 heeft een woon-, kantoor- en industriefunctie. De naam is beschrijvend. De categorie `architectuur` verwijst naar de gekromde gevel, de drie hoven en de verbindingen tussen de vleugels.

## Bestanden en plaatsing

- `pand-0344100000023210.json` bevat de catalogusgegevens en vervangt alleen `NL.IMBAG.Pand.0344100000023210`.
- `pand-0344100000023210.glb` bevat één node `building:Hofcomplex` in meters met Y omhoog.
- `pand-0344100000023210-1-1000.stl` is de binaire printversie in millimeters met Z omhoog.

De zuidhoek ligt op RD (136407,993 m, 455385,617 m). X volgt de lange gevel onder 29,1° ten noorden van oost. Y wijst naar het noordwesten. De buitenring en alle drie binnenringen komen uit de BAG. De maat langs de gebouwassen is 77,04 × 44,05 m.

Het maaiveld varieert langs het pand. Voor de vlakke voet is 2,49 m NAP uit 3D BAG aangehouden. De vier monsterpunten liggen langs de lage delen van de lange gevels waar het DTM circa 2,4–2,8 m NAP geeft. De kaart laat de voet 0,25 m in het terrein zakken.

## Bouw en vereenvoudigingen

De luchtfoto is in de richting van de gevels bekeken en vergeleken met AHN-profielen en de dakvlakken van 3D BAG LoD2.2. Alle volgende peilen zijn in meters NAP.

- De lange noordwestgevel volgt de gebogen BAG-insnijding. Aan de zuidoostkant staan de twee grootste installatieblokken met toppen op 23,84 en 23,98. Het platte hoofddak ligt op 22,39. De buitenste dakrand is vereenvoudigd tot een doorlopende terugstand op 19,49. Aan de zuidwestkop is die terugstand breder.
- De korte zuidwestvleugel draagt negen schuine paneelrijen. De andere velden lopen langs de lange gevels en dwars over de noordoostvleugel. Panelen zijn samengevoegd tot massieve, licht hellende stroken. Hun hoogte en onderlinge afstand zijn aangepast voor leesbaarheid. De vijf ventilatoren zijn als reliëf op één sokkel weergegeven.
- De hofkern op 11,79 heeft lagere aansluitingen op 10,59. Het dwarsdeel naar het noordoosten daalt van 8,29 via 7,59 naar 6,91. De smalle strook op circa 18,91 in het DSM en de luchtfoto is als loopgang geïnterpreteerd. De BAG laat de hof eronder vrij. De spitse onderzijde is een printoplossing. De werkelijke onderbouw is vanuit de lucht niet vast te stellen.
- De bronnen bevatten geen schuine gevelbeelden. De vijf vensterrijen, ingangen en indeling van de hofgevels zijn geschat. De blinde nissen zijn circa 0,34–0,40 m diep met schuine bovendorpels. De noordoostkop volgt het regelmatige ritme van de BAG-punten. De terugliggende dakverdieping is vlak gehouden.

Fijne kozijnen, roosters, losse paneelframes en dakleidingen zijn weggelaten vanwege de printschaal. Kleine of onduidelijke dakobjecten aan de noordoostrand zijn niet afzonderlijk herkenbaar in de hoogtedata en zijn buiten de hoofdgroepen weggelaten. De open hoven bevatten geen bestrating, bomen of terrein.

## Controle

Genereer vanuit de projectmap met `node scripts/generate-pand-0344100000023210.mjs` en herhaal met `--out reproduce`. GLB, JSON en STL waren per bestand bytegelijk.

De GLB is vanuit vier schuine richtingen bekeken. Alle BAG-hoekpunten liggen binnen 0,001 m van de teruggeplaatste STL-voet. Manifold meldt `NoError`, één deel, genus 4 en 9.948 driehoeken. De STL meet 77,04 × 44,05 × 21,49 mm. Elke driehoeksrand heeft precies één tegengesteld gerichte tegenhanger. Geen ontaarde driehoeken of overhang boven 45° buiten het grondvlak. Bij 107 horizontale doorsneden op 0,2 mm afstand sloten alle snijsegmenten aan. Dit is een geometrische controle zonder fysieke proefprint of printerspecifieke slicer.

## Meegeleverde bronnen

- [PDOK BAG – pand en gebruiksfuncties](https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=136343.73,455314.95,136543.73,455514.95,EPSG:28992)
- [PDOK AHN – DTM, 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136343.73,455314.95,136543.73,455514.95&WIDTH=400&HEIGHT=400)
- [PDOK AHN – DSM, 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136343.73,455314.95,136543.73,455514.95&WIDTH=400&HEIGHT=400)
- [PDOK – actuele orthofoto, 0,16 m per pixel](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=136343.73,455314.95,136543.73,455514.95&WIDTH=1250&HEIGHT=1250&FORMAT=image/png)
- [3D BAG – CityJSON met dakvlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000023210)
