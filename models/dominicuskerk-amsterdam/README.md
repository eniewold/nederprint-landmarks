# Dominicuskerk (Amsterdam)

Dominicuskerk aan de Spuistraat met breed schip, lage zijbeuken, pinakels en de onvoltooide zeszijdige westtoren.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0363100012171033`. De terugvalhoogte voor het maaiveld is NAP +0,274 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-dominicuskerk-amsterdam.mjs`.

## Bouwvorm en bronnen

De foto’s tonen de onvoltooide toren met platte bovenzijde, de ronde hoektoren en de reeksen muuropeningen en pinakels aan de straat. De 3D BAG en de luchtfoto ondersteunen de lange kap, de lagere zijkappen en het rechte kooreinde. De scheidingsmuur aan de ingebouwde zijde volgt de gemeten hoofdvorm. Fijn gevelwerk daar is vereenvoudigd. De hoogste bruikbare AHN-cel ligt op NAP +30,74 m. De modeltop ligt op NAP +31,02 m, 30,75 m boven de terugvalhoogte van het maaiveld.

De smalle balustrades, roedeverdelingen en beelden zijn op schaal 1:1000 weggelaten. Pinakels zijn als gesloten vormen uitgevoerd.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012171033)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister 5621](https://monumentenregister.cultureelerfgoed.nl/monumenten/5621)
- [Amsterdam op de kaart, foto’s en Cuypers’ geveltekening](https://amsterdamopdekaart.nl/1850-1940/Spuistraat/Dominicuskerk)
- [RCE Kennisbank, straatbeeld](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/5621)
- [Amsterdam Monumentenstad, bouwgeschiedenis en Spuistraat](https://amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6020)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 258 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
