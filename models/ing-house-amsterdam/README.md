# ING House (Amsterdam)

[Amstelveenseweg 500 op de devkaart](http://localhost:3000/kaart/rd/118742.27/483382.17/1:970/1x1/0?theme=thema-polder-8&base=road&size=200&z=1) · BAG `0363100012068127` · skyline

## Model

Het model is 49.76 m hoog. De oorsprong in RD New ligt op (118742.27, 483382.17). De lokale x-as maakt een hoek van 4.5° vanaf RD-oost. Het maaiveld ligt op 1.24 m NAP. De onderkant ligt 0,65 m onder dit peil. De kaart gebruikt een extra grondcorrectie van −0,10 m.

- Oplopende neus tot 35.76 m.
- Hoge achterbouw tot 47.16 m.
- Technische kroon tot 48.76 m.
- Installatieopbouw tot 49.76 m.
- Open, afgeschuinde portalen in twee richtingen onder de oplopende neus.

De dakpeilen zijn afgeleid van vlakke delen van het AHN-hoogtebeeld. De begrenzingen van de dakopbouwen zijn benaderd. De gevelopeningen zijn blinde nissen van 0,40 m diep met een schuine bovenzijde. De geschatte traveemaat is 6.65 m en het verdiepingsritme 3.82 m. Het aantal vensters is aangepast aan de lengte van elke gevel.

## Vereenvoudigingen

Glaspanelen, voegen en losse installaties zijn samengevoegd om smalle en vrijhangende delen te vermijden. Interieur en ondergrondse garages zijn buiten beschouwing gelaten. De stalen poten zijn verdikt tot afgeschuinde draagportalen om het dek zonder steunmateriaal te kunnen printen.

## Bestanden en controle

Genereer vanuit de hoofdmap met `node scripts/generate-ing-house-amsterdam.mjs`. De invoer staat in dat script. De gedeelde constructies staan in `scripts/zuidas-kantoren.mjs`.

- `ing-house-amsterdam.json` bevat de plaatsing, de BAG-koppeling en de registratie.
- `ing-house-amsterdam.glb` bevat één gesloten gebouw met 6032 driehoeken.
- `ing-house-amsterdam-1-1000.stl` meet 138.1 × 27.7 × 50.4 mm op schaal 1∶1000.

Manifold geeft `NoError`. De onderkant van het printbestand ligt op nul. De plaatsingstest controleert de koppeling, de hoogte na plaatsing en overhang boven 45°.

## Bronnen

- [BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0) voor de pandcontour.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor het terrein en de beschikbare dakmetingen.
- [Luchtfoto via PDOK](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) als referentie voor de bouwdelen.
- [NSGI](https://www.nsgi.nl/), NLGEO2018, CC BY 4.0 voor de geoïdehoogte.
