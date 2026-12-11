# Dam 8–10 (Reisbureau der Staatsspoorwegen), Amsterdam

Het voormalige Reisbureau der Staatsspoorwegen aan Dam 8–10 is ontworpen
door K.P.C. de Bazel in 1913. Het staat op de hoek van de Dam en de
Eggertstraat en is rijksmonument 854. Beide huisnummers vallen binnen
BAG-pand `NL.IMBAG.Pand.0363100012175388`, dat door dit landmark
wordt vervangen. Dam 6 blijft een afzonderlijk landmark.

## Bestanden en plaatsing

- `dam-8-10-amsterdam.glb` bevat één gesloten gebouwonderdeel in meters
  met Y omhoog.
- `dam-8-10-amsterdam.json` plaatst het linker begin van de Damgevel op
  RD `[121296.85, 487416.329]`. +X loopt langs de Dam naar Dam 6.
  De maaiveldpunten in de PDOK-terreintegel liggen tussen 45,23 en
  45,27 m ellipsoïdische hoogte. Lokaal ligt Z = 0 circa op NAP +2,37 m.
- `dam-8-10-amsterdam-1-1000.stl` is de losse print in millimeters,
  circa 8,3 × 7,0 × 24,8 mm, met de voet op Z = 0.

Genereer de bestanden met
`node scripts/generate-dam-8-10-amsterdam.mjs`.

## Geometrie

De BAG- en BGT-contouren bepalen de rooilijn en de afgeschuinde
hoek. De luchtfoto, het AHN-DSM en 3D BAG geven de ligging van de
dakvlakken en nok. De gevelopbouw volgt de monumentbeschrijving,
de ontwerptekening en foto's.

- **Damzijde.** Een natuurstenen onderpui met brede etalage, vier
  vensterregisters, geblokte lisenen en een doorlopende kroonlijst.
- **Eggertstraat.** De gevelbanden en de vensterindeling lopen om de
  hoek. De entree ligt in de smalle, afgeschuinde hoektravee.
- **Dak.** Een steile kap met twee lage dakvensters aan de Dam,
  een hoger hoekdakvenster en een dakkapel aan de Eggertstraat.

De rood-witte banden en geometrische borstweringen zijn ondiep
reliëf geworden. De kleinste ornamenten en het opschrift zijn op
1:1000 weggelaten. De achtergevel is schematisch uitgewerkt.

## Controle

- Eén gesloten manifold met 8.754 driehoeken. Het model heeft geen
  vrijliggende neerwaartse vlakken voorbij de 45-gradengrens.
- Op 123 geldige AHN-monsterpunten binnen de BAG-contour is de mediane
  absolute hoogteafwijking 0,30 m. Circa 98% valt binnen 2 m.
- De GLB is vanuit vier hoeken naast het PDOK-pand bekeken.
  De plaatsingstest controleert het eigen BAG-nummer, de hoge nok
  en de aansluiting naast Dam 6.
- Preview en 3MF op 1:1000 zijn gegenereerd met echt PDOK-terrein,
  met de landmarkoptie aan en uit. De lokale kaart-API serveert de GLB.

## Referenties

- [Rijksmonumentenregister, monument 854](https://monumentenregister.cultureelerfgoed.nl/monumenten/854)
- [Amsterdam op de kaart, Dam 8–10](https://www.amsterdamopdekaart.nl/1850-1940/Dam/8-10)
- [Amsterdam Monumentenstad, Reisbureau der Staatsspoorwegen](https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=3713)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [BGT](https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand),
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) en [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [3D BAG, pand 0363100012175388](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175388)
