# De Duif (Amsterdam)

De Duif aan de Prinsengracht met een neoclassicistische gevel, brede kruiskap, zijbeuken en lage achterbouw aan de Utrechtsedwarsstraat.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0363100012171729`. De terugvalhoogte voor het maaiveld is NAP +0,448 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-de-duif-amsterdam.mjs`.

## Bouwvorm en bronnen

De voorgevel volgt de opstand en foto’s van Stadsherstel. De afgeschuinde uiteinden van de kruisarmen, de kruising van de twee kappen, de lagere zijbeuken en de achtergebouwen volgen de 3D BAG en AHN, aangevuld met de doorsnede van Archivolt en foto’s van de achterzijde. De blind gebleven of ingebouwde zijgevelzones zijn vereenvoudigd waar rechtstreeks zicht ontbreekt. De hoogste bruikbare AHN-cel ligt op NAP +27,97 m. De modeltop ligt op NAP +28,27 m, 27,82 m boven de terugvalhoogte van het maaiveld.

Het beeldwerk, de dakbekroning en fijne geveldetaillering zijn vereenvoudigd voor schaal 1:1000.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012171729)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister 4658](https://monumentenregister.cultureelerfgoed.nl/monumenten/4658)
- [Stadsherstel, gevelopstand en foto's](https://stadsherstel.nl/monumenten/de-duif/)
- [Archivolt, bouwkundige doorsnede](https://www.archivolt.eu/files/projects/018/amsterdam-de-duif-a4_w.pdf#page=2)
- [Amsterdam op de kaart, historisch bijgebouw aan de achterzijde](https://amsterdamopdekaart.nl/1850-1940/Prinsengracht/De_Duif)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 234 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
