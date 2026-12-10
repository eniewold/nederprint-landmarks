# Oude Kerk (Zoetermeer)

Classicistische kerkzaal aan de Dorpsstraat met een vierkante toren, getrapte lantaarn en lagere zuidoostelijke aanbouw.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0637100000147658`. De terugvalhoogte voor het maaiveld is NAP -0,199 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-oude-kerk-zoetermeer.mjs`.

## Bouwvorm en bronnen

Het dak van de kerkzaal heeft een verlaagd middendeel. De zuidoostelijke aanbouw volgt de LoD2.2-dakvlakken en de luchtfoto. De houten lantaarn, vier uurwerken en kleine helm volgen AHN4, AHN5 en de gevelbeelden. De open geledingen van de lantaarn zijn als ondiepe nissen uitgevoerd. De hoogste voor het model gebruikte AHN-cel ligt op NAP +35,967 m. De modeltop ligt op NAP +36,030 m, 36,23 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn voor de afdrukschaal vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0637100000147658)
- [PDOK AHN4](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/41023)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928)
- [Oude Kerk Gemeente, kerkgebouw](https://www.oudekerkgemeente.nl/default.aspx?lIntNavId=11259)
- [Zoetermeer Actief, buitenaanzicht](https://www.zoetermeeractief.nl/nieuwshome/actueel/22407-herstart-lunchpauzeconcerten-in-oude-kerk)
- [Open Monumentendag, kerk en toren](https://www.openmonumentendag.nl/monument/oude-kerk-14/)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 304 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, zonder steunmateriaal, brim of printwaarschuwingen. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Vierkante toren, lantaarn en het verlaagde midden van het dak.
- ZO — Schuin geplaatste zuidoostelijke aanbouw.
- NO — Lagere aanbouw, oostelijke uitbouw en de hellende dakvlakken.
- NW — Classicistische ingang aan de noordzijde, uurwerken en lantaarn.
