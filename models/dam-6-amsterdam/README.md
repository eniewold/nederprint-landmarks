# Dam 6 (Amsterdam)

Klein winkelwoonhuis op de hoek van de Dam en de Nieuwendijk,
gemeentelijk monument 210012. G.W. Vixseboxse ontwierp in 1891 een
winkelpui voor het pand. Het model laat de huidige hoofdvorm zien
en vervangt BAG-pand `NL.IMBAG.Pand.0363100012175387`.

## Bestanden en plaatsing

- `dam-6-amsterdam.glb` bevat één gesloten gebouwonderdeel in meters
  met Y omhoog.
- `dam-6-amsterdam.json` plaatst het linkereinde van de Damgevel op RD
  `[121302.355, 487413.815]`. +X loopt langs de Dam naar de Nieuwendijk.
  De maaiveldpunten in de PDOK-terreintegel liggen tussen 45,26 en
  45,39 m ellipsoïdische hoogte. Lokaal ligt Z = 0 circa op NAP +2,4 m.
- `dam-6-amsterdam-1-100.stl` is de losse print in millimeters, circa
  101,3 × 79,6 × 193,4 mm, met de voet op Z = 0.

Genereer de bestanden met
`node scripts/generate-dam-6-amsterdam.mjs --scale 100`.

## Geometrie

De BAG- en BGT-contouren bepalen de rooilijnen en afgeronde hoek.
De luchtfoto, 3D BAG en het AHN-DSM geven de ligging van de
mansardekap en de nok. De gevelopbouw volgt de monumentbeschrijving
en foto's.

- **Damzijde.** Een smalle deur en brede winkelpui onder drie
  vensterassen. De middenas heeft een fronton, pilasters en een balkon.
- **Nieuwendijk.** De ronde hoekentree en de gevelbanden lopen langs
  de gebogen hoek. De bovenste verdieping heeft een lage vensterreeks
  onder de kroonlijst.
- **Dak.** Een korte mansardekap met een schoorsteen en een
  attiek die om de hoek doorloopt.

De opengewerkte attiek is als gesloten reliëf uitgevoerd. Het
ornament rond de ramen en de achtergevel zijn vereenvoudigd.

## Controle

- Eén gesloten manifold met 3.292 driehoeken. Het model voldoet
  aan de printgrens van 45 graden voor vrijliggende neerwaartse vlakken.
- Op 177 geldige AHN-monsterpunten binnen de BAG-contour is de mediane
  absolute hoogteafwijking 0,51 m. Circa 98% valt binnen 2 m.
- De GLB is vanuit vier hoeken naast het PDOK-pand bekeken.
  De plaatsingstest controleert het BAG-nummer, de dakhoogte
  en de uitsparing van de hoekentree.
- Preview en 3MF op 1:1000 zijn gegenereerd met echt PDOK-terrein,
  met de landmarkoptie aan en uit. De lokale kaart-API serveert de GLB.

## Referenties

- [Gemeente Amsterdam, monument Dam 6](https://data.amsterdam.nl/monumenten/ed3a00b6-0750-40fd-a0e4-96ac6b8dc53b)
- [Amsterdam op de kaart, Dam 6](https://www.amsterdamopdekaart.nl/1850-1940/Dam/6)
- [Wikimedia Commons, Dam 6](https://commons.wikimedia.org/wiki/Category:Dam_6,_Amsterdam)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [BGT](https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand),
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) en [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [3D BAG, pand 0363100012175387](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175387)
