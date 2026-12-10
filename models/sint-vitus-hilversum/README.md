# Sint Vitus (Hilversum)

Oud-katholieke Sint Vitus aan het Melkpad met neobarok zuilenfront, achtzijdige vieringkoepel, sacristie en aangebouwde pastorie.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt de BAG-panden `0402100001493261` en `0402100001522895`. De terugvalhoogte voor het maaiveld is NAP +7,815 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-vitus-hilversum.mjs`.

## Bouwvorm en bronnen

Dit is de oud-katholieke kerk aan het Melkpad. De noordelijke sacristie met lessenaarsdak en het gekoppelde pastoriepand volgen BAG en de monumentbeschrijving. De koepel bestaat uit een achthoekige tamboer, dwarsribben en een lantaarn. De pastorie is als deel van hetzelfde gesloten model opgenomen. De hoogste gemeten AHN-cel ligt op NAP +37,298 m. De modeltop ligt op NAP +37,940 m. De modelhoogte boven het BAG-maaiveld bedraagt 30,13 m.

Kapiteelvarianten, beeldhouwwerk, kleine dakdetails en fijne raamdelen zijn voor de schaal vereenvoudigd. De klokkenstoel op het terrein is een afzonderlijk object.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0402100001493261)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/522722)
- [RCE, kerk aan het Melkpad](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/522722)
- [Rijksmonumentenregister, pastorie](https://monumentenregister.cultureelerfgoed.nl/monumenten/522723)
- [Dudok Architectuur Centrum, zuilenfront en koepel](https://www.dudokarchitectuurcentrum.nl/andere-werken/oud-katholieke-kerk-st-vitus-1889-p-a-weeldenburg/)
- [Historische Kring Albertus Perk, zijgevels en transept](https://albertusperk.nl/eigenperk-artikelen/1989.4%20St%20Vitus%20Melkpad.pdf#page=7)
- [3D BAG-gebouwgegevens van de pastorie](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0402100001522895)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de gecombineerde BAG-contour van kerk en pastorie. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 253 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm, een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
