# Sint-Bartholomeus- en Barbarakerk (Waspik)

Waterstaatskerk in Waspik met dorisch portiek, getrapte voorgevel, achtkante koepellantaarn en lage aanbouwen bij het koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0867100000001185`. De terugvalhoogte voor het maaiveld is NAP +0,815 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-bartholomeus-en-barbarakerk-waspik.mjs`.

## Bouwvorm en bronnen

De getrapte voorgevel, het driehoekige fronton en de koepellantaarn volgen de monumentbeschrijving en de straatfoto’s. De zuilen en openingen van de lantaarn zijn als gesloten reliëf gemodelleerd. Het langgerekte dak en de lage aanbouwen bij het koor volgen 3D BAG, AHN en de luchtfoto. Het grondvlak volgt bij de achterzijde de LoD2.2-GroundSurface; de bredere BAG-contour bevat hier ruimte tussen de lage bouwdelen. De hoogste bruikbare AHN-cel ligt op NAP +30,80 m. De modeltop ligt op NAP +31,23 m, 30,41 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 38340](https://monumentenregister.cultureelerfgoed.nl/monumenten/38340)
- [Wikimedia Commons, historische en recente aanzichten](https://commons.wikimedia.org/wiki/Category:Sint-Bartholomeus-_en_Barbarakerk)
- [Waalwijk Nieuws, portiek en achtkante lantaarn](https://waalwijk.nieuws.nl/nieuws/bartholomeuskerk-waspik-ontvangt-400-000-euro-subsidie)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0867100000001185), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 97,94% met de BAG-contour en 100,00% met het gemeten grondvlak van het gebouw. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 255 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
