# Emmakerk (Raamsdonksveer)

Emmakerk in Raamsdonksveer met neogotisch schip, drie driezijdige sluitingen en een westtorentje met achtkante spits.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0779100000000602`. De terugvalhoogte voor het maaiveld is NAP +1,290 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-emmakerk-raamsdonksveer.mjs`.

## Bouwvorm en bronnen

De westgevel, de vierkante gemetselde torenonderbouw en de achtkante lantaarn volgen de monumentbeschrijving en twee foto’s vanaf de Emmastraat. De drie driezijdige sluitingen en lage aansluitingen aan de achterzijde volgen 3D BAG en de luchtfoto. De opgenomen bouwdelen blijven binnen de BAG-contour van de kerk. De open lantaarn is als reliëf uitgevoerd. De hoogste bruikbare AHN-cel bij de torenspits ligt op NAP +25,27 m. De modeltop is geschat op basis van de beschikbare hoogtemetingen en aanzichten. De modeltop ligt op NAP +26,06 m, 24,77 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 520053](https://monumentenregister.cultureelerfgoed.nl/monumenten/520053)
- [Protestantse Gemeente Geertruidenberg, kerkgeschiedenis](https://www.pkngeertruidenberg.nl/emmakerk)
- [Wikimedia Commons, straatfoto’s](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Raamsdonksveer))
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0779100000000602), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 208 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
