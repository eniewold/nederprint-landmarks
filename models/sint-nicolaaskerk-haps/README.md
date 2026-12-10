# Sint-Nicolaaskerk (Haps)

Neogotische Sint-Nicolaaskerk in Haps met zuidtoren, vier flankeerspitsjes, kruisbasiliek, doopkapel en dakruiter.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1684100000015559`. De terugvalhoogte voor het maaiveld is NAP +11,581 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-nicolaaskerk-haps.mjs`.

## Bouwvorm en bronnen

Open Monumentendag noemt een torenhoogte van 45 m. De hoogste AHN5-cellen vormen op de huidige spits een centrale cluster van NAP +63,8 tot +67,25 m, boven een dakvoet rond NAP +41 m. De absolute hoogten en de onderscheiden dakvlakken zijn in de kap verwerkt. Op de PDOK-luchtfoto staat steigerwerk, voor de zichtbare gevels en flankeerspitsjes zijn foto’s zonder steigers gebruikt. De onderbouw van de vieringruiter en kooromgang volgt 3D BAG en luchtfoto. De hoogste AHN5-meting op de spits ligt op NAP +67,25 m. De modeltop ligt op NAP +67,75 m, 56,17 m boven de terugvalhoogte van het maaiveld. De spits eindigt op minstens 0,9 mm breedte op schaal 1:1000.

- [Rijksmonumentenregister 517531](https://monumentenregister.cultureelerfgoed.nl/monumenten/517531)
- [Open Monumentendag, hoogteopgave en bouwvorm](https://www.openmonumentendag.nl/monument/h-nicolaaskerk-2/)
- [Parochie De Goede Herder, zuidtoren en gevels](https://www.parochiedegoedeherder-mill.nl/)
- [Foto’s van de Sint-Nicolaaskerk](https://commons.wikimedia.org/wiki/Category:Sint-Nicolaaskerk,_Haps)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1684100000015559), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
