# Sint-Dionysius of Heikese Kerk (Tilburg)

Sint-Dionysius of Heikese Kerk in Tilburg met middeleeuwse westtoren, drie evenwijdige kappen, westkapellen en driezijdig gesloten koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0855100000630824`. De terugvalhoogte voor het maaiveld is NAP +15,091 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-dionysius-of-heikese-kerk-tilburg.mjs`.

## Bouwvorm en bronnen

De toren bestaat uit een getrapte onderbouw, galmgeleding en een ingesnoerde spits met lantaarn. Foto’s onderbouwen de kapellen aan weerszijden van het westfront. De drie evenwijdige kappen, de traveeën van de noordzijde en de lage delen rond de driezijdige koorsluiting volgen de 3D BAG en luchtfoto. De gotische details zijn als gesloten reliëf uitgevoerd. De hoogste bruikbare AHN-cel ligt op NAP +71,61 m. De modeltop is afgeleid uit de meting en de aanzichten. De modeltop ligt op NAP +72,43 m, 57,34 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 34389](https://monumentenregister.cultureelerfgoed.nl/monumenten/34389)
- [Heemkundekring Tilburg, bouwhistorie](https://www.monumententilburg.nl/monumenten/heikese-kerk/)
- [Open Monumentendag, Heikese Kerk](https://www.openmonumentendag.nl/monument/heikese-kerk/)
- [Info in Tilburg, straatbeeld](https://www.infointilburg.com/en/location/heikese-kerk)
- [Rijksmonumenten.nl, buitenaanzichten](https://rijksmonumenten.nl/monument/34389/sint-dionysiuskerk-of-heikese-kerk/tilburg/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0855100000630824), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 480 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
