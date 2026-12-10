# Nederlands Hervormde Kerk (Veghel)

Nederlands Hervormde Kerk aan de Hoofdstraat in Veghel, het Lodewijkskerkje, met langwerpig achtkantige zaal, portaal en dakruiter.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0860100001910090`. De terugvalhoogte voor het maaiveld is NAP +9,573 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-nederlands-hervormde-kerk-veghel.mjs`.

## Bouwvorm en bronnen

De langwerpig achtkantige zaal, het portaal en de dakruiter volgen historische foto’s en de monumentbeschrijving. Het geregistreerde BAG-pand staat sinds 18 augustus 2023 op `Verbouwing pand`. Het BAG-grondvlak van circa 224,81 m² omvat de vergunde uitbreidingsruimte. Op de PDOK-luchtfoto’s van 2024, 2025 en het vroege voorjaar van 2026 is daar nog geen gebouw zichtbaar. Het model geeft de aanwezige kerk weer op het LoD2.2-grondvlak van circa 130,17 m². De hoogste bruikbare AHN-cel ligt op NAP +28,32 m. De modeltop is afgeleid uit de meting en de aanzichten. De modeltop ligt op NAP +29,04 m, 19,47 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 37036](https://monumentenregister.cultureelerfgoed.nl/monumenten/37036)
- [Bezoek Meierijstad, Lodewijkskerkje](https://www.bezoekmeierijstad.nl/locaties-overzicht/21913232/lodewijks-kerkje)
- [PDOK, luchtfoto’s uit 2026](https://www.pdok.nl/-/hoge-resolutie-luchtfoto-2026-nu-beschikbaar-bij-pdok)
- [Gemeentelijke bekendmaking over de vergunning uit 2023](https://lokaalnieuwsmeierijstad.nl/gemeentebladgemeente-meierijstad-te-verlenen-omgevingsvergunning-aanbouwen-aan-het-bestaande-kerkje-hoofdstraat-53-5461jd-veghel/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0860100001910090), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het gemeten grondvlak van de bestaande kerk en 57,85% met de gehele BAG-contour inclusief uitbreidingsruimte. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 164 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. De slicertest gebruikt een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.
