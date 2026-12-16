# Amsterdam UMC – westvleugel (Amsterdam)

[Amstelveenseweg 587–593 op de devkaart](http://localhost:3000/kaart/rd/118967.14/483052.48/1:930/1x1/0?theme=thema-polder-8&base=road&size=200&z=1) · BAG `0363100012237884` · skyline

## Model

Het model is 26.65 m hoog. De oorsprong in RD New ligt op (118967.14, 483052.48). De lokale x-as maakt een hoek van -0.31° vanaf RD-oost. Het maaiveld ligt op -0.35 m NAP. De onderkant ligt 0,65 m onder dit peil. De kaart gebruikt een extra grondcorrectie van −0,10 m.

- Entree aan de Amstelveenseweg tot 5.35 m.
- Oostelijke ruggengraat tot 22.35 m.
- Dwarsvleugel met daktuin tot 25.35 m.
- Installatieopbouw tot 26.65 m.
- Verbinding met ziekenhuis tot 10.35 m.
- Kopgebouw aan de weg tot 9.35 m.

De dakpeilen zijn afgeleid van vlakke delen van het AHN-hoogtebeeld. De begrenzingen van de dakopbouwen zijn benaderd. De gevelopeningen zijn blinde nissen van 0,40 m diep met een schuine bovenzijde. De geschatte traveemaat is 5.5 m en het verdiepingsritme 4.2 m. Het aantal vensters is aangepast aan de lengte van elke gevel.

## Vereenvoudigingen

Glaspanelen, voegen en losse installaties zijn samengevoegd om smalle en vrijhangende delen te vermijden. Interieur en ondergrondse garages zijn buiten beschouwing gelaten.

## Bestanden en controle

Genereer vanuit de hoofdmap met `node scripts/generate-umc-westvleugel-amsterdam.mjs`. De invoer staat in dat script. De gedeelde constructies staan in `scripts/zuidas-kantoren.mjs`.

- `umc-westvleugel-amsterdam.json` bevat de plaatsing, de BAG-koppeling en de registratie.
- `umc-westvleugel-amsterdam.glb` bevat één gesloten gebouw met 6686 driehoeken.
- `umc-westvleugel-amsterdam-1-1000.stl` meet 49.4 × 132.3 × 27.3 mm op schaal 1∶1000.

Manifold geeft `NoError`. De onderkant van het printbestand ligt op nul. De plaatsingstest controleert de koppeling, de hoogte na plaatsing en overhang boven 45°.

## Bronnen

- [BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0) voor de pandcontour.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor het terrein en de beschikbare dakmetingen.
- [Luchtfoto via PDOK](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) als referentie voor de bouwdelen.
- [NSGI](https://www.nsgi.nl/), NLGEO2018, CC BY 4.0 voor de geoïdehoogte.
- <https://www.amsterdamumc.nl/nl/locatie-vumc/adres>
