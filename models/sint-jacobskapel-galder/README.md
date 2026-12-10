# Sint-Jacobskapel (Galder)

Sint-Jacobskapel in Galder met middeleeuwse westtoren, laag zadeldak en een driezijdig gesloten koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1723100000009674`. De terugvalhoogte voor het maaiveld is NAP +4,986 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-jacobskapel-galder.mjs`.

## Bouwvorm en bronnen

De maaiveldhoogte en de vorm van het pannendak zijn gebaseerd op LoD2.2 en de AHN-cellen op de dakvlakken. Hogere afzonderlijke treffers boven de kapel volgen de boomkronen. De torengeledingen en zichtbare vensters volgen de dorpsfoto’s. De twee vensters op de minder goed zichtbare noordzijde volgen het bouwhistorisch onderzoek; hun fijne detaillering is vereenvoudigd. De hoogste AHN5-meting op de spits ligt op NAP +20,55 m. De modeltop ligt op NAP +21,03 m, 16,04 m boven de terugvalhoogte van het maaiveld. De spits eindigt op minstens 0,9 mm breedte op schaal 1:1000.

- [Rijksmonumentenregister 30500](https://monumentenregister.cultureelerfgoed.nl/monumenten/30500)
- [Buurtschap Galder-Strijbeek, gevelbeelden](https://galder-strijbeek.nl/Galder-Strijbeek/Bezienswaardigheden)
- [Jaarboek De Oranjeboom, bouwhistorisch onderzoek](https://deoranjeboom.nl/wp-content/uploads/2015/02/Jb-26-1973-04.pdf#page=19)
- [Erfgoed Brabant, Sint-Jacobskapel](https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/sint-jacobskapel/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1723100000009674), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, met een brim van 3 mm voor bedhechting. Een fysieke proefprint is nog niet uitgevoerd.
