# Johannes De Doperkerk (Nieuw-Vossemeer)

Johannes de Doperkerk in Nieuw-Vossemeer met hoge oostelijke toren, breed dwarsschip, veelhoekig koor en de lagere ruimten aan de koorzijde.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0851100000013410`. De terugvalhoogte voor het maaiveld is NAP +0,765 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-johannes-de-doperkerk-nieuw-vossemeer.mjs`.

## Bouwvorm en bronnen

Het vooraanzicht van de RCE en de gevelbeelden van de verlichtingsrestauratie tonen het gelaagde torenfront met hoge naaldspits. De tegenoverliggende zijde en de aansluiting van de lagere ruimtes volgen 3D BAG en PDOK-luchtfoto. Fijne vensterdetails op minder goed zichtbare gevels zijn vereenvoudigd. De gebruikte AHN5-meting op de toren of dakruiter ligt op NAP +48,30 m. De modeltop ligt op NAP +48,94 m, 48,17 m boven de terugvalhoogte van het maaiveld. Fijne spitsbekroningen zijn verbreed tot minimaal 0,9 mm op schaal 1:1000.

- [Rijksmonumentenregister 519481](https://monumentenregister.cultureelerfgoed.nl/monumenten/519481)
- [RCE Kennisbank, Johannes de Doperkerk aan de Achterstraat](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/519481)
- [Livingprojects, torenfront](https://livingprojects.nl/nieuws/kerk-verlichten-7-tips/)
- [Kijk op Steenbergen, 150 jaar kerkgeschiedenis](https://www.kijkopsteenbergen.nl/nieuws/algemeen/35088/joannes-de-doperkerk-viert-150-jarig-bestaan)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0851100000013410), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
