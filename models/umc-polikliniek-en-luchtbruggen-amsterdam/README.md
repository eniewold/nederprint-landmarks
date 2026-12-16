# Amsterdam UMC – polikliniek en luchtbruggen (Amsterdam)

[De Boelelaan 1118 op de devkaart](http://localhost:3000/kaart/rd/119020.46/483237.69/1:1290/1x1/0?theme=thema-polder-8&base=road&size=200&z=1) · BAG `0363100012135478` · skyline

## Model

Het model is 28.82 m hoog. De oorsprong in RD New ligt op (119020.46, 483237.69). De lokale x-as maakt een hoek van -0.25° vanaf RD-oost. Het maaiveld ligt op -0.82 m NAP. De onderkant ligt 0,65 m onder dit peil. De kaart gebruikt een extra grondcorrectie van −0,10 m.

- Entree en poliklinieken tot 14.82 m.
- Noordelijke kop tot 17.82 m.
- Westvleugel noord tot 27.82 m.
- Westvleugel zuid tot 27.82 m.
- Lange middentravee tot 28.82 m.
- Zuidelijke travee tot 27.82 m.
- Verhoogde hal tot 22.82 m.
- Noordwestelijke dakvleugel tot 20.82 m.
- Zuidwestelijke dakvleugel tot 18.82 m.
- Binnenhof met lichtkap tot 17.82 m.
- Glasrib tot 19.32 m.
- Twee luchtbruggen tot 12.72 m.
- Ronde langsliggers tot 15.82 m.
- Dwarsrib tot 14.22 m.

De dakpeilen zijn afgeleid van vlakke delen van het AHN-hoogtebeeld. De begrenzingen van de dakopbouwen zijn benaderd. De gevelopeningen zijn blinde nissen van 0,40 m diep met een schuine bovenzijde. De geschatte traveemaat is 4.7 m en het verdiepingsritme 3.81 m. Het aantal vensters is aangepast aan de lengte van elke gevel.

## Vereenvoudigingen

Glaspanelen, voegen en losse installaties zijn samengevoegd om smalle en vrijhangende delen te vermijden. Interieur en ondergrondse garages zijn buiten beschouwing gelaten. De luchtbruggen hebben een afgeschuinde onderkant en verdikte ondersteuningen voor de print. De uitsparingen geven de weg schematisch weer. De pijlers en bogen blijven glad. De buitenzijden van beide loopgangen hebben boven de bogen een enkele rij van tien gestileerde glasvlakken, onderbroken bij de dwarsribben.

## Bestanden en controle

Genereer vanuit de hoofdmap met `node scripts/generate-umc-polikliniek-en-luchtbruggen-amsterdam.mjs`. De invoer staat in dat script. De gedeelde constructies staan in `scripts/zuidas-kantoren.mjs`.

- `umc-polikliniek-en-luchtbruggen-amsterdam.json` bevat de plaatsing, de BAG-koppeling en de registratie.
- `umc-polikliniek-en-luchtbruggen-amsterdam.glb` bevat één gesloten gebouw met 15862 driehoeken.
- `umc-polikliniek-en-luchtbruggen-amsterdam-1-1000.stl` meet 135.6 × 183.6 × 29.5 mm op schaal 1∶1000.

Manifold geeft `NoError`. De onderkant van het printbestand ligt op nul. De plaatsingstest controleert de koppeling, de hoogte na plaatsing en overhang boven 45°.

## Bronnen

- [BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0) voor de pandcontour.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor het terrein en de beschikbare dakmetingen.
- [Luchtfoto via PDOK](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) als referentie voor de bouwdelen.
- [NSGI](https://www.nsgi.nl/), NLGEO2018, CC BY 4.0 voor de geoïdehoogte.
- <https://www.amsterdamumc.nl/nl/locatie-vumc/adres>
