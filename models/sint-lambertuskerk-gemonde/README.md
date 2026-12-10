# Sint-Lambertuskerk (Gemonde)

Neogotische Sint-Lambertuskerk in Gemonde, met westtoren onder een ingesnoerde spits, driebeukig schip en veelhoekig koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0845100000011856`. De terugvalhoogte voor het maaiveld is NAP +6,767 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-lambertuskerk-gemonde.mjs`.

## Bouwvorm en bronnen

De AHN5-cellen rond de dakvoet geven circa NAP +34 m. De waarden lopen op via de onderste dakvlakken naar een groep centrale treffers rond NAP +40–44 m. Het begin van de ingesnoerde spits ligt op circa NAP +34,6 m, passend bij het zijaanzicht en de aflezing rond de dakvoet. De lagere zijbeuken, koorafsluiting en aangebouwde sacristie volgen de luchtfoto en LoD2.2. De hoogste AHN5-meting op de spits ligt op NAP +44,47 m. De modeltop ligt op NAP +44,95 m, 38,18 m boven de terugvalhoogte van het maaiveld. De spits eindigt op minstens 0,9 mm breedte op schaal 1:1000.

- [Rijksmonumentenregister 519910](https://monumentenregister.cultureelerfgoed.nl/monumenten/519910)
- [RCE-beschrijving van het kerkcomplex](https://kennis.cultureelerfgoed.nl/index.php/Complexen/519908)
- [Brabants Centrum, zijaanzicht bij het eeuwfeest](https://www.brabantscentrum.nl/gemonde/gemonde/56240/eeuwfeest-sint-lambertuskerk-eindigt-met-viering-vol-roomse-l)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0845100000011856), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
