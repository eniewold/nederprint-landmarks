# Heilige Annakerk (Rosmalen)

Heilige Annakerk in Hintham bij Rosmalen met neogotische kruisbasiliek, zijdelingse toren, roosvenster, veelhoekig koor en de in de BAG opgenomen pastorieverbinding.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0796100000273863`. De terugvalhoogte voor het maaiveld is NAP +6,245 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-heilige-annakerk-rosmalen.mjs`.

## Bouwvorm en bronnen

Het schip, het dwarsschip, de westelijke toren en het roosvenster volgen de monumentbeschrijving en het straatbeeld. Het koor, de achteraanbouwen en de verbinding met de pastorie volgen de BAG-contour, de dakvlakken uit 3D BAG en de gebruikte luchtfoto. Die bronnen tonen de aanbouwen als één BAG-pand. Het gepubliceerde verbouwingsplan voorziet in gedeeltelijke verwijdering van aanbouwen. Het model geeft de toestand weer die in de gebruikte geometrie en luchtfoto zichtbaar is. De hoogste bruikbare AHN-cel bij de torenspits ligt op NAP +42,34 m. De modeltop is geschat op basis van de beschikbare hoogtemetingen en aanzichten. De modeltop ligt op NAP +43,27 m, 37,02 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 522463](https://monumentenregister.cultureelerfgoed.nl/monumenten/522463)
- [Monumenten.nl, kerk en straatgevel](https://www.monumenten.nl/monument/522463)
- [Omgevingsvergunning herbestemming](https://zoek.officielebekendmakingen.nl/gmb-2026-30714/terinzagelegging)
- [RCE-advies over de geplande verbouwing](https://kennis.cultureelerfgoed.nl/images/rce/3/31/RCE_advies_1758401_Hintham_43%2C_5246AC_Rosmalen_522463.pdf)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0796100000273863), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 310 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
