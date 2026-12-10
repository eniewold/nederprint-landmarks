# De Kapelberg (Roosendaal)

De Kapelberg in Roosendaal, een achthoekige Mariakapel met omlopend schilddak, achtkantige dakruiter en gemetseld toegangsportaal.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1674100001007411`. De terugvalhoogte voor het maaiveld is NAP +3,651 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-de-kapelberg-roosendaal.mjs`.

## Bouwvorm en bronnen

Het BAG-pand is 72,98 m² groot. De omlopende veelhoek met portaal volgt de contour en de gemeten dakvlakken. Voor de achtkante dakruiter en de raamverdeling zijn straatfoto’s en de gevelaanzichten bij de restauratiegeschiedenis gebruikt. De ondergevels aan de achterzijde zijn vereenvoudigd op basis van de contour en de tekeningen. Kleine openingen zijn als reliëf uitgevoerd. De hoogste bruikbare AHN-cel bij de dakruiter ligt op NAP +15,47 m. De modeltop is geschat op basis van de beschikbare hoogtemetingen en aanzichten. De modeltop ligt op NAP +16,14 m, 12,49 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 517268](https://monumentenregister.cultureelerfgoed.nl/monumenten/517268)
- [De Kapelberg, historie en restauratieaanzichten](https://kapelberg.com/)
- [InRoosendaal, voor- en zijaanzicht](https://www.inroosendaal.nl/locaties/kapelberg-2)
- [Meertens Instituut, bedevaartkapel](https://bedevaart.meertens.knaw.nl/plaats/385)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1674100001007411), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 106 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm met een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.
