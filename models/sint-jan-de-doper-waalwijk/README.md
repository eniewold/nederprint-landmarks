# Sint-Jan de Doper (Waalwijk)

Neobyzantijnse kerk van Hendrik Willem Valk aan St. Jansplein 2, gebouwd in 1923–1925. Het model omvat de achthoekige centraalbouw, de twaalfzijdige hoofdkoepel, de ovale kappen boven ingangen en koor, de kleinere koepels en de afzonderlijk herkenbare zeszijdige klokkentoren.

## Bestanden en plaatsing

- De GLB is één gebouwvolume in meters. De oorsprong is RD (132880,181; 411243,772), met X naar oost en Y naar noord.
- De catalogus-JSON vervangt BAG-pand `0867100000014741`. NAP +2,274 m is de terugvalhoogte voor het maaiveld.
- De STL is op 1:1000, met een vlakke onderkant. Afmetingen 55,3 × 68,4 × 67,3 mm.
- Genereer opnieuw met `node scripts/generate-sint-jan-de-doper-waalwijk.mjs`.

## Bouwvorm en bronnen

De buitenhoogtes van hoofdkoepel en toren zijn respectievelijk 41,5 en 67 m volgens onafhankelijke bronnen. De DSM-uitsnede bevat een hoogste meting op NAP +44,05 m boven de hoofdkoepel en NAP +66,08 m bij de torenspits. De hoofdkoepel is uit twaalf dakvelden opgebouwd en de nevenkappen volgen afzonderlijke omwentelings- en lengteprofielen. Hun ligging komt uit de luchtfoto en de bruikbare DSM-metingen. Lagere koepels zijn op basis van die gegevens vereenvoudigd en plaatselijk geschat.

De toren heeft blinde wijzerplaten en galmnissen. Ingangen en daglichtopeningen zijn nissen. De losse beelden, het kruis, de haan en het fijne metsel- en koperreliëf zijn weggelaten vanwege schaal of ligging buiten de gebouwcontour.

- [Rijksmonumentenregister 444705](https://monumentenregister.cultureelerfgoed.nl/monumenten/444705)
- [Vrienden van Sint Jan, de buitenzijde](https://vriendensintjanwaalwijk.nl/hetgebouw) en [Open Monumentendag](https://www.openmonumentendag.nl/monument/rk-kerk-sint-jan-de-doper/)
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0867100000014741), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0 voor de kerk. De STL is geometrisch gecontroleerd. De RD-voetafdruk heeft 99,70% overlap met BAG, gemeten als doorsnede gedeeld door vereniging. De kaartcontrole bevestigt plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 genereert op 1:1000 G-code zonder steunmateriaal met een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. De klassieke perimetergenerator nam een waarschuwing van de standaardgenerator weg. Een fysieke proefprint is nog niet uitgevoerd.
