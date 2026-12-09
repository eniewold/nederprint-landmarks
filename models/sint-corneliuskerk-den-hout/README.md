# Sint-Corneliuskerk (Den Hout)

Landmark van de neogotische kruisbasiliek aan Houtse Heuvel 12, gebouwd in 1877–1878 naar ontwerp van P. van Genk. Rijksmonument 31683.

## Bestanden en plaatsing

- `sint-corneliuskerk-den-hout.glb` bevat één gesloten gebouwvolume in meters.
- `sint-corneliuskerk-den-hout.json` plaatst het model op RD (115263, 407922). De X-as loopt ongeveer 4,3° ten noorden van oost, van westtoren naar koor. Het maaiveld uit 3D BAG (NAP +2,793 m) dient als terugvalhoogte. Het model vervangt BAG-pand `0826100000000825`.
- `sint-corneliuskerk-den-hout-1-1000.stl` is de versie op 1:1000, met vlakke onderkant. Het model meet 54,7 × 19,7 × 50,2 mm.
- Reproduceer de drie bestanden met `node scripts/generate-sint-corneliuskerk-den-hout.mjs`.

## Bouwvorm en vereenvoudiging

Het model bevat middenschip, twee lagere zijbeuken, dwarsbeuk, vijfzijdig koor, zijkapellen en de lage uitbouw achter het koor. De westtoren heeft een ingesnoerde achtkante spits en twee flankerende traptorentjes. Boven de viering staat een kleinere dakruiter. De steunberen en blinde spitsboognissen geven de gevelindeling weer op printschaal.

De nok van het schip ligt op circa NAP +22,04 m. Voor de spitsen zijn de AHN-topwaarden gebruikt, circa NAP +52,67 m voor de westtoren en +27,27 m voor de dakruiter. De diepte en vorm van de nissen en de maat van de torenlijsten zijn op printschaal vereenvoudigd. Fijn metselreliëf, traceringen, leien, kruis en windvaan zijn weggelaten. Het losse Heilig Hartbeeld vóór de kerk is een afzonderlijk monument.

## Controle

- De generator geeft `NoError` voor de GLB-node en STL, met één samenhangend volume en genus 0.
- De RD-voetafdruk heeft 98,69% overlap met de BAG-contour, gemeten als doorsnede gedeeld door vereniging.
- Nederprint laadt de GLB in de opgegeven kaartuitsnede, herkent het te vervangen BAG-pand en groepeert het model bij de kerken. De overhangcontrole bij 45° slaagt.
- Vier schuine modelaanzichten zijn gecontroleerd tegen de fotoreeks, de luchtfoto en de beschikbare hoogtegegevens. Details van de zuidgevel blijven deels geschat omdat een vrijstaand zuidelijk zijaanzicht ontbreekt. De STL is geometrisch gecontroleerd. Een proefprint of slicercontrole is nog niet uitgevoerd.

## Bronnen

- [Rijksmonumentenregister 31683](https://monumentenregister.cultureelerfgoed.nl/monumenten/31683)
- [3D BAG LoD2.2 en maaiveld](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0826100000000825)
- [PDOK BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0) en [AHN hoogtegegevens](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) en [Wikimedia Commons exterieurfoto’s](https://commons.wikimedia.org/wiki/Category:Exterior_of_Corneliuskerk_(Den_Hout))
