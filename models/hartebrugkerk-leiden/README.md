# Hartebrugkerk (Leiden)

Classicistische zaalkerk aan de Haarlemmerstraat 110. Het model toont het verhoogde ionische portiek met vier zuilen en drie entrees, de lange kap, de halfronde koorsluiting en de vierkante torenschacht met een achtkantige lantaarn, koepel en kruis.

## Bestanden en plaatsing

- `hartebrugkerk-leiden.glb` gebruikt echte meters en één gesloten node, `building:kerk`.
- `hartebrugkerk-leiden.json` plaatst het model op RD (93666,25, 463963,25) onder de toren. Lokale +X wijst 15,1° ten noorden van oost en +Y loopt naar het koor. Het referentiemaaiveld ligt op NAP +1,15 m. De fundering loopt 0,55 m onder dat niveau. De kaart bemonstert het straatpeil voor de voorgevel.
- `hartebrugkerk-leiden-1-1000.stl` is 27,4 × 59,2 × 41,2 mm, ligt vlak op het printbed en bevat één gesloten volume. Opnieuw genereren met `node scripts/generate-hartebrugkerk-leiden.mjs`.

## Maten en vereenvoudiging

De BAG-contour van pand 0546100000059225 en de PDOK-luchtfoto bepalen de kerkbreedte, de positie van het portiek, de omtrek van de nevenruimten en de ronde koorsluiting. Het AHN-DSM bepaalt het dakprofiel en de torenomtrek. Verspreide lege cellen, onder meer bij het koor, zijn overbrugd door doorlopende dakvlakken te fitten op de geldige cellen en de contour met de luchtfoto te vergelijken. De nok ligt rond NAP +26,0 m. De hoogste retour op de toren is NAP +41,76 m.

De verhoudingen van het portiek, de gevelnissen, kroonlijsten, galmgaten, pinakels en de koepel zijn uit foto’s geschat. De zuilen blijven achteraan met de gevel verbonden en de kroonlijsten en kruisarmen hebben schuine onderkanten voor de print. De tekst en het timpaanreliëf, het fijne kapiteelwerk, roeden en lamellen zijn weggelaten.

## Controle

Vier schuine aanzichten zijn vergeleken met de PDOK-reconstructie en met gevel-, achter- en luchtfoto’s. De kaart gebruikt het landmarkmodel voor BAG-pand 0546100000059225. De preview van 130 × 130 mm op 1:1000 bevat de hele kerk. De preview en het printbestand zijn identiek met en zonder automatische ondersteuning. De export maakte geen extra steungroepen aan.

## Bronnen

- [Rijksmonumentenregister 24717](https://monumentenregister.cultureelerfgoed.nl/monumenten/24717)
- [BAG- en 3D BAG-gegevens van het pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000059225)
- [PDOK luchtfoto](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok) en [AHN](https://www.ahn.nl/ahn-viewer)
- [Gevel- en achteraanzichten op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Hartebrugkerk)
