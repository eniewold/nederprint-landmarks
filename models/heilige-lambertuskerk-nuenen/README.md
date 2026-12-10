# Heilige Lambertuskerk (Nederwetten)

Heilige Lambertuskerk in Nederwetten, met een zuidelijke vierledige toren, eenbeukig schip, dwarsschip, driezijdige apsis en lage oostelijke aanbouw.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0820100000004020`. De terugvalhoogte voor het maaiveld is NAP +15,090 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-heilige-lambertuskerk-nuenen.mjs`.

## Bouwvorm en bronnen

Rijksmonument 512455 is de huidige Lambertuskerk aan de Hoekstraat in Nederwetten. De laagbouw aan de oostzijde, de koorsluiting en de afzonderlijke kappen volgen de huidige BAG, LoD2.2 en de luchtfoto. De voorgevel op pagina 7 van de gemeentelijke Kerkenvisie bevestigt de bekroning boven de twee galmgaten en de pinakels naast de ingang. De RCE beschrijft de vensterverdeling en de steunberen. Details van de beperkt zichtbare aansluiting zijn op printschaal vereenvoudigd. De gebruikte AHN5-meting op de toren of dakruiter ligt op NAP +51,88 m. De modeltop ligt op NAP +52,54 m, 37,45 m boven de terugvalhoogte van het maaiveld. Fijne spitsbekroningen zijn verbreed tot minimaal 0,9 mm op schaal 1:1000.

- [Rijksmonumentenregister 512455](https://monumentenregister.cultureelerfgoed.nl/monumenten/512455)
- [BHIC, de Lambertuskerk in Nederwetten](https://beta.bhic.nl/verhalen/de-h-lambertuskerk-in-nederwetten)
- [Gemeente Nuenen, Kerkenvisie en foto van de voorgevel](https://zoek.officielebekendmakingen.nl/gmb-2024-427976.pdf#page=7)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0820100000004020), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
