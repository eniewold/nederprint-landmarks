# Sint-Luciakerk (Ravenstein)

Sint-Luciakerk in Ravenstein met afgesnoten hoeken, een barok mansardedak, twee klokvormige lantaarnkappen en lage aanbouwen naast het koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0828100001486274`. De terugvalhoogte voor het maaiveld is NAP +9,001 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-luciakerk-ravenstein.mjs`.

## Bouwvorm en bronnen

Het bijna vierkante schip met afgesnoten hoeken, het achtkante mansardedak en de klokvormige lantaarnkappen volgen de monumentbeschrijving en aanzichten vanaf twee zijden. De aanbouwen langs het koor volgen de BAG-contour en de hoogteverschillen in 3D BAG. Foto’s bevestigen de bouwmassa’s aan de koorzijde. Ondergevels en open lantaarns zijn voor schaal 1:1000 vereenvoudigd. De hoogste bruikbare AHN-cel bij de torenlantaarn ligt op NAP +38,54 m. De modeltop is geschat op basis van de beschikbare hoogtemetingen en aanzichten. De modeltop ligt op NAP +39,46 m, 30,46 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 32337](https://monumentenregister.cultureelerfgoed.nl/monumenten/32337)
- [LuciaKerk, bouwhistorie](https://luciakerk.nl/historie-herbestemming/)
- [Arena Lokaal, aanzicht vanaf de Marktstraat](https://www.arenalokaal.nl/nieuws/ravenstein/47261/beslag-loterijfonds-op-sint-luciakerk-in-ravenstein)
- [Arena Lokaal, zijaanzicht van het schip](https://www.arenalokaal.nl/nieuws/nieuws/40830/st-luciakerk-ravenstein-van-gebedshuis-tot-multifunctioneel-centrum)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0828100001486274), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 256 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
