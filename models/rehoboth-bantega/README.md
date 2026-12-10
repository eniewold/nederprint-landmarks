# Rehoboth (Bantega)

Kleine zaalkerk aan de Middenweg, met een steile puntgevel, een zeshoekig zoldervenster en een lage achteraanbouw.

## Bestanden en plaatsing

- De GLB is in meters opgebouwd als één gesloten volume met de naam `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0082100000156525`. De terugvalhoogte voor het maaiveld is NAP −0,610 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-rehoboth-bantega.mjs`.

## Bouwvorm en bronnen

De langskap en de lagere bouwdelen zijn afgeleid uit de 3D BAG, AHN4 tot en met AHN6 en de luchtfoto. De dubbele entree, de boogvensters en het zeshoekige gevelvenster volgen het dorpsbeeld. De profielhoogte laat de lage verheffing op de nok terugkomen. De provinciale inventaris dateert Rehoboth op 1947. In die inventaris is 1916 het bouwjaar van de andere voormalige kerk in het dorp. De hoogste voor het model gebruikte AHN-meting ligt op NAP +7,390 m. De modeltop ligt op NAP +7,380 m, 7,99 m boven het BAG-maaiveld.

Fijne glasroeden en dunne bekroningen zijn voor de afdrukschaal vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0082100000156525)
- [PDOK AHN4](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928)
- [Bantega, dorpsinformatie Rehoboth](https://www.bantega.net/agenda/rommelmarkt)
- [Stellingwerven, dorpsbeeld en gevelfoto](https://www.stellingwerven.dds.nl/buurgebieden/bantega/bantega.html)
- [Provincie Fryslân, kerkeninventaris](https://www.fryslan.frl/_flysystem/media/Inventarisatierapport%20%27Tink%20om%20e%20tsjerken%27.pdf#page=86)

## Controle

De generator meldt `NoError` en genus 0 voor het gesloten volume. De catalogus, GLB en STL zijn byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met 3D BAG LoD2.2.

PrusaSlicer 2.9.7 met Arachne genereert 68 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. De slicer meldt geen waarschuwingen en genereert geen steunmateriaal. Een fysieke proefprint staat nog open.

- ZW — Achteraanbouw met haakse kap.
- ZO — Langskap en aansluiting van het bijgebouw.
- NO — Voorgevel met zoldervenster.
- NW — Lage achteraanbouw en zijgevel.
