# Gashouder Westergas (Amsterdam)

De ronde Gashouder uit 1902 behoort tot de voormalige Westergasfabriek en is
opgenomen als podium. Het model omvat BAG-pand `0363100012236081` met zijn
aanbouwen. De twee ronde bassins ten zuiden van het pand en de andere
fabrieksgebouwen vallen buiten de modelcontour.

## Bestanden en plaatsing

- `pand-0363100012236081.glb` bevat één gesloten gebouwmesh in meters, met Y
  omhoog. De catalogusplaatsing staat in `pand-0363100012236081.json`.
- `pand-0363100012236081-1-1000.stl` is de binaire printversie in millimeters
  met vlakke voet en Z omhoog. De buitenmaat is 74,8 × 70,9 × 16,8 mm.

De oorsprong ligt in het hart van de ronde wand op RD
(119717,900, 488902,650), met lokaal X naar RD-oost en Y naar RD-noord.
De aangeleverde BAG-ring vormt de voet. De vier maaiveldpunten liggen bij
het pand. Voor het afleiden van de relatieve modelhoogtes is 1,07 m NAP
gebruikt, passend bij het AHN-maaiveld op de omliggende paden. Het hoofddak
ligt rond 16,72 m NAP.

## Opbouw en vereenvoudigingen

- Aan noord-, oost-, zuid- en westzijde volgt de hoofdwand de reeks BAG-penanten.
  De blinde kozijnnissen tussen de penanten zijn een schematische invulling.
  Hun aantallen volgen de herkenbare traveeën in de contour. Positie in de hoogte,
  breedte en bovenvorm zijn geschat. De diepte is 0,38 m met een oplopende
  bovennegge.
- De westelijke en zuidwestelijke dienstvleugels hebben afzonderlijke vrijwel
  vlakke dakvlakken rond 6,7 m NAP. De aansluitingen volgen de inspringingen
  van de BAG-contour. De lage gevelnissen geven de schaal van dienstopeningen
  aan en hebben geschatte afmetingen.
- Aan de zuidoostzijde volgt het dubbele lage entreevolume de afgeronde
  plattegrond. De twee gefacetteerde tonkappen benaderen het profiel uit
  AHN-DSM en 3DBAG, met kruinen rond 7,8 m NAP. De geschatte doorgangen
  zijn blinde nissen.
- Op het hoofddak zijn de ronde rand, grotere dakdoorvoeren en verdiepte
  installatievakken aan de omtrek uitgewerkt. In het DSM en de orthofoto is
  geen vrijstaande toren op dit pand herkenbaar. Klein beslag, roosters,
  hekwerk en kozijnroeden zijn wegens de schaal weggelaten. De kraan,
  losse containers of overkappingen buiten de BAG-contour en begroeiing
  behoren tot de omgeving en zijn weggelaten.

## Controles

De vier schuine GLB-aanzichten (NO, NW, ZW en ZO) zijn geïnspecteerd. De
voetcontour is op de PDOK-luchtfoto gelegd. De maximale gemeten afwijking
bij BAG-hoekpunten is 0,135 m door vereenvoudiging van korte segmenten.
De aangeleverde 3DBAG LoD2.2 en AHN zijn gebruikt voor de vergelijking
van de dakmassa's. De bronset bevat geen schuine gevelbeelden voor een
directe vergelijking van de geveldetails.

Manifold geeft `NoError`, één component en genus 0. De STL heeft 4.398
driehoeken en iedere driehoeksrand komt tweemaal voor. Boven het vlakke
grondvlak is de grootste gemeten neerwaartse helling 35,0° ten opzichte
van verticaal. De dragende massa's zijn massief en de nissen zijn blind.
De controle is geometrisch uitgevoerd.

## Bronnen

- PDOK BAG WFS (`bag.json`), exacte RD-ring, penanten, aansluitingen en
  bouwjaar. [BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0)
- PDOK RGB-orthofoto (`luchtfoto.png`), dakrand, dakdetails en oriëntatie van
  de aanbouwen. [PDOK Luchtfoto RGB](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- PDOK AHN WCS (`dtm.tif` en `dsm.tif`), maaiveld en hoogteprofielen op
  0,5 m. [AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- 3DBAG by tudelft3d and 3DGI (CC BY 4.0), LoD2.2-dakvlakken en
  hoogtecontrole. [CityJSON van het pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012236081)

De catalogus bevat de vijf volledige bron-URL's uit `bronnen.json`.
