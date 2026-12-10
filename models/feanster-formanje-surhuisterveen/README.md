# Feanster Formanje (Surhuisterveen)

Doopsgezinde zaalkerk met driezijdige sluiting en dakruiter, verbonden met de pastorie en zuidelijke achterbouw.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De X-as wijst naar het oosten in RD.
- De catalogus vervangt BAG-pand `0059100000824341`. De terugvalhoogte voor het maaiveld is NAP 1,253 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-feanster-formanje-surhuisterveen.mjs`.

## Bouwvorm en bronnen

De kerk en de verbonden pastorie vallen samen binnen de begrenzing van het BAG-pand. De zuidelijke vleugel is ingepast op de actuele luchtfoto en de beide 3D BAG-dakvlakken. De gevelindeling aan de minder zichtbare achterzijde en de hoogte van de dakruiter zijn vereenvoudigd of geschat. De dakruiter is massief uitgevoerd. De open galerij, windvaan en fijne raamtracering zijn op deze schaal niet afzonderlijk uitgewerkt.

- [Rijksmonumentenregister, kerk 7049](https://monumentenregister.cultureelerfgoed.nl/monumenten/7049)
- [Rijksmonumentenregister, pastorie 502209](https://monumentenregister.cultureelerfgoed.nl/monumenten/502209)
- [Wikimedia Commons, historische gevelbeelden](https://commons.wikimedia.org/wiki/Category:Doopsgezinde_kerk,_Surhuisterveen)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0059100000824341), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0. De uitgeschreven bestanden zijn reproduceerbaar. De voetafdruk in RD heeft 100,00% overlap met BAG, gemeten als doorsnede gedeeld door vereniging. De kaartcontrole bevestigt plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
