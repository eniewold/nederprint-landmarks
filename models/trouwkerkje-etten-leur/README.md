# Trouwkerkje (Etten-Leur)

Trouwkerkje aan het Van Bergenplein in Leur met rechte tuitgevels, het lage bijgebouw en de vierkante dakruiter met achthoekige lantaarn.

## Bestanden en plaatsing

- GLB in meters met één gesloten kerkvolume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0777100000129778`. De terugvalhoogte voor het maaiveld is NAP +3,220 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-trouwkerkje-etten-leur.mjs`.

## Bouwvorm en bronnen

De plein- en kopgevel zijn afgeleid van de monumentenfoto’s. De foto van de dakruiter bij het jubileum toont de overgang van de vierkante klokkenkast naar de achthoekige lantaarn met wijzerplaten. Op de luchtfoto zijn de twee laagbouwdaken te onderscheiden. De fijne balustrade en windvaan zijn vereenvoudigd voor schaal 1:1000. De hoogste lokale AHN5-meting ligt op NAP +28,58 m. De modeltop ligt op NAP +29,90 m. De spits eindigt op minstens 0,9 mm breedte op schaal 1:1000.

- [Rijksmonumentenregister 15430](https://monumentenregister.cultureelerfgoed.nl/monumenten/15430)
- [Open Monumentendag, Trouwkerkje](https://www.openmonumentendag.nl/monument/180404/)
- [Etten-Leur City App, foto en bouwgeschiedenis](https://www.etten-leurcityapp.nl/locaties/trouwkerkje-5787410b2a5ab0ce37d41342)
- [Dwalen door Brabant, gevelaanzicht](https://dwalendoorbrabant.nl/fileadmin/user_upload/persoon/sybrand_heerma_van_voss/locaties/trouwkerkje.jpg)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0777100000129778), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten kerkdeel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
