# Schuilkerk (Gorinchem)

Lutherse zaalkerk Dit is in Abrahams Schoot achter de Langendijk, met schilddak, bescheiden entree en lage aanbouwen.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0512100000046818`. De terugvalhoogte voor het maaiveld is NAP +2,541 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-schuilkerk-gorinchem.mjs`.

## Bouwvorm en bronnen

De entree volgt gevelbeelden vanuit de doorgang. De kapvlakken en beide lage uitbouwen volgen de luchtfoto, AHN4 en AHN5 en LoD2.2. De afgeschermde zijgevels zijn sober gehouden. Het toegangspand aan de Langendijk blijft zelfstandig zichtbaar. De hoogste voor het model gebruikte AHN-cel ligt op NAP +12,691 m. De modeltop ligt op NAP +12,720 m, 10,18 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0512100000046818)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/16640)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Monumenten.nl, kerkzaal en ingang](https://www.monumenten.nl/monument/16640)
- [Mooi Gorinchem, zaalkerk en ligging](https://www.mooigorinchem.nl/nl/locaties/3229775804/schuilkerk)
- [De Stad Gorinchem, foto van de entree](https://www.destadgorinchem.nl/agenda/2025/4/18/goede-vrijdag-viering-1158836)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 87 lagen zonder steunmateriaal of printwaarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Schilddak en lage achterbouw.
- ZO — Entree onder de kop van de schildkap.
- NO — Entree, lage hoekaanbouw en vensters in de lange wand.
- NW — Achterbouw en doorgaand schilddak.
