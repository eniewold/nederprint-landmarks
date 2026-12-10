# Sint-Johannes Onthoofdingkerk (Soerendonk)

Sint-Johannes Onthoofdingkerk in Soerendonk met westtoren, lang schip, dwarsschip, veelhoekig koor en lage aanbouwen aan weerszijden van het koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1706100000063450`. De terugvalhoogte voor het maaiveld is NAP +28,557 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-johannes-onthoofdingkerk-soerendonk.mjs`.

## Bouwvorm en bronnen

De westtoren met vierkante klokgeleding en kleine spits volgt de vooraanzichten en de AHN-metingen rond de bekroning. De hoogte van de punt is uit de fotoverhoudingen geschat. Het schip, de twee dwarsarmen en het veelhoekige koor zijn gevormd uit de BAG-contour, gemeten dakvlakken en luchtfoto. Dat geldt ook voor de lagere aanbouwen aan weerszijden van het koor. De ondergevels van die aanbouwen zijn vereenvoudigd. De hoogste bruikbare AHN-cel bij de toren ligt rond NAP +47,94 m. De modeltop is afgeleid uit de hoogtemeting en het aanzicht. De modeltop ligt op NAP +51,06 m, 22,50 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 424832](https://monumentenregister.cultureelerfgoed.nl/monumenten/424832)
- [Open Monumentendag Cranendonck, bouwgeschiedenis](https://www.openmonumentendagcranendonck.nl/rijksmonumenten/gebouwen-rijksmonument/r-k-kerk-h-johannes-de-doper-soerendonk)
- [BHIC, vooraanzicht](https://www.bhic.nl/ontdekken/verhalen/de-johannes-onthoofdingkerk-in-soerendonk)
- [Heemkundekring Cranendonck, kerk en uitbreiding](https://heemkundekringcranendonck.nl/wp-content/uploads/2021/01/Kerk-st-Johannes-Onthoofding-Soerendonk-def.pdf)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1706100000063450), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 189 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
