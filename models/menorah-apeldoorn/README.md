# Menorah (Apeldoorn)

Voormalig Minerva-theater, nu kerk Menorah, met expressionistische entree, toortspilasters en afzonderlijke platte daken van foyer, filmzaal en toneeltoren.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De X-as volgt de lengte van het gebouw.
- De catalogus vervangt BAG-pand `0200100000301664`. De terugvalhoogte voor het maaiveld is NAP 16,842 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-menorah-apeldoorn.mjs`.

## Bouwvorm en bronnen

Het voormalige Minerva-theater heeft volgens het monumentenregister drie hoofdvolumes met platte daken. De zijgevels hebben enkele lage ventilatieopeningen en deuren. De voorbouw met risaliet, toortspilasters en drie ronde bovenlichten is afgeleid uit de registerbeschrijving en een actuele foto van de gemeente. De achtergevel en de zijgeveldetaillering zijn vereenvoudigd. De dakvormen en daklichten komen uit de luchtfoto en LoD2.2. De entree heeft op printschaal samengevoegde nissen en de toortsen zijn vereenvoudigd. Hekwerk, opschriften en fijne gevelornamenten zijn weggelaten.

- [Rijksmonumentenregister 514544](https://monumentenregister.cultureelerfgoed.nl/monumenten/514544)
- [Menorah, actuele entreefoto](https://www.menorahapeldoorn.nl/paginas/overons.html)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0200100000301664), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0. De uitgeschreven bestanden zijn reproduceerbaar. De voetafdruk in RD heeft 99,11% overlap met BAG, gemeten als doorsnede gedeeld door vereniging. De kaartcontrole bevestigt plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
