# Margarita Maria Alacoquekerk (Tilburg)

Margarita Maria Alacoquekerk aan de Ringbaan-West in Tilburg met steile schipkap, transepten, meerzijdig koor, dakruiter en de lage volumes van Villa Maria.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0855100000380757`. De terugvalhoogte voor het maaiveld is NAP +15,623 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-margarita-maria-alacoquekerk-tilburg.mjs`.

## Bouwvorm en bronnen

Het hoofdvolume volgt de gemeten steile schipkap, kruisarmen, veelhoekige kooromgang en kleine dakruiter. Foto’s van de herbestemming tot Villa Maria tonen de lage glazen aansluitingen. De 3D BAG en luchtfoto geven het grondvlak en de platte daken van beide zij-uitbouwen en de huiskamervleugel. Glaspartijen zijn als ondiep gevelreliëf uitgevoerd. De hoogste bruikbare AHN-cel bij de dakruiter ligt rond NAP +49,08 m. De modeltop is afgeleid uit de hoogtemeting en het aanzicht. De modeltop ligt op NAP +49,93 m, 34,31 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 521196](https://monumentenregister.cultureelerfgoed.nl/monumenten/521196)
- [Dag van de Architectuur Tilburg, foto’s van de glazen uitbreidingen](https://dagvandearchitectuur-tilburg.nl/margarita-maria-alacoque-kerk/)
- [Open Monumentendag, foto van de voorgevel](https://www.openmonumentendag.nl/monument/h-margarita-maria-alacoque-kerk/)
- [Heemkundekring Tilburg, bouwhistorie](https://www.monumententilburg.nl/monumenten/kerk-margarita-maria-alacoque-ringbaan-west-300/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0855100000380757), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 288 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
