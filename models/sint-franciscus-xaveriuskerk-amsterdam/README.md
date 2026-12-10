# De Krijtberg (Sint-Franciscus Xaveriuskerk) (Amsterdam)

De Krijtberg aan het Singel met twee slanke torens, vier spitsboogportalen en een vijfzijdig koor met schuine kapellen.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0363100012185920`. De terugvalhoogte voor het maaiveld is NAP +0,895 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-franciscus-xaveriuskerk-amsterdam.mjs`.

## Bouwvorm en bronnen

De foto’s en Tepe’s tekeningen ondersteunen de vier portalen, gekoppelde traptorens en de schuine zijkapellen bij het koor. Bruikbare AHN-cellen meten de twee spitsen tot rond NAP +51 m. De 3D BAG levert de omtrek en de dakvlakken van het schip en de lagere vleugels. Door gaten in het AHN bij het koor is die bouwvorm aangevuld met de plattegrond, de zijopstand en het aanzicht vanaf de Leidsegracht. De hoogste bruikbare AHN-cel ligt op NAP +51,46 m. De modeltop ligt op NAP +51,98 m, 51,09 m boven de terugvalhoogte van het maaiveld.

Het fijne maaswerk, de open balustraden en de dunne bekroningen zijn vereenvoudigd op printschaal. De torens, pinakels, kapellen en afzonderlijke kapvlakken blijven herkenbaar.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012185920)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister 5399](https://monumentenregister.cultureelerfgoed.nl/monumenten/5399)
- [Amsterdam Monumentenstad, achteraanzicht en tekeningen van Tepe](https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=2382)
- [Amsterdam op de kaart, straatgevel](https://amsterdamopdekaart.nl/1850-1940/Singel/De_Krijtberg)
- [Arcam, bouwkundige beschrijving](https://arcam.nl/architectuur-gids/de-krijtberg/)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 428 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
