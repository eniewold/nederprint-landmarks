# Amstelveenseweg 575–585 (Amsterdam)

[Amstelveenseweg 575–585 op de devkaart](http://localhost:3000/kaart/rd/118913.58/483037.74/1:650/1x1/0?theme=thema-polder-8&base=road&size=200&z=1) · BAG `0363100012081961`, `0363100012073189`, `0363100012066082`, `0363100012071744`, `0363100012115263`, `0363100012143007` · skyline

## Model

Het model is 12.81 m hoog. De oorsprong in RD New ligt op (118913.58, 483037.74). De lokale x-as maakt een hoek van 0.0° vanaf RD-oost. Het maaiveld ligt op -1.31 m NAP. De onderkant ligt 0,65 m onder dit peil. De kaart gebruikt een extra grondcorrectie van −0,10 m.

- Zes rijwoningen tot 8.71 m.
- Doorlopende kap tot 11.91 m.
- Installatieopbouw tot 12.81 m.

De dakpeilen zijn afgeleid van vlakke delen van het AHN-hoogtebeeld. De begrenzingen van de dakopbouwen zijn benaderd. De gevelopeningen zijn blinde nissen van 0,40 m diep met een schuine bovenzijde. De geschatte traveemaat is 3 m en het verdiepingsritme 3.28 m. Het aantal vensters is aangepast aan de lengte van elke gevel.

## Vereenvoudigingen

Glaspanelen, voegen en losse installaties zijn samengevoegd om smalle en vrijhangende delen te vermijden. Interieur en ondergrondse garages zijn buiten beschouwing gelaten.

## Bestanden en controle

Genereer vanuit de hoofdmap met `node scripts/generate-amstelveenseweg-575-585-amsterdam.mjs`. De invoer staat in dat script. De gedeelde constructies staan in `scripts/zuidas-kantoren.mjs`.

- `amstelveenseweg-575-585-amsterdam.json` bevat de plaatsing, de BAG-koppeling en de registratie.
- `amstelveenseweg-575-585-amsterdam.glb` bevat één gesloten gebouw met 974 driehoeken.
- `amstelveenseweg-575-585-amsterdam-1-1000.stl` meet 15.2 × 36.6 × 13.5 mm op schaal 1∶1000.

Manifold geeft `NoError`. De onderkant van het printbestand ligt op nul. De plaatsingstest controleert de koppeling, de hoogte na plaatsing en overhang boven 45°.

## Bronnen

- [BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0) voor de pandcontour.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor het terrein en de beschikbare dakmetingen.
- [Luchtfoto via PDOK](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) als referentie voor de bouwdelen.
- [NSGI](https://www.nsgi.nl/), NLGEO2018, CC BY 4.0 voor de geoïdehoogte.
