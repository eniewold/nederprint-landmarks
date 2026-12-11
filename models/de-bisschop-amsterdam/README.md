# De Bisschop (Amsterdam)

Het voormalige bijkantoor van de Incassobank aan Dam 2–2A werd in
1933 gebouwd naar ontwerp van Jan Gratama. Het gemeentelijk monument
210010 ligt op de hoek van de Dam en het Damrak, aan de Valkensteeg.
Het landmark vervangt BAG-pand `NL.IMBAG.Pand.0363100012253910`.

## Bestanden en plaatsing

- `de-bisschop-amsterdam.glb` bevat één gesloten gebouwonderdeel
  in meters met Y omhoog.
- `de-bisschop-amsterdam.json` plaatst het begin van de Damgevel op
  RD `[121338.396, 487393.463]`. +X loopt langs de Dam richting het
  Damrak en +Y wijst naar de Valkensteeg. Z = 0 ligt circa op
  NAP +1,80 m. De vier PDOK-terreinpunten liggen tussen 44,63 en
  44,82 m ellipsoïdische hoogte.
- `de-bisschop-amsterdam-1-1000.stl` is de losse print in
  millimeters, circa 17,2 × 19,5 × 29,5 mm, met de voet op Z = 0.

Genereer de bestanden met
`node scripts/generate-de-bisschop-amsterdam.mjs`.

## Geometrie

De BAG- en BGT-contouren bepalen de rooilijnen en de afgeronde
hoek. De kruisende kappen, de lagere vleugel en de terugliggende
bouwdelen volgen de luchtfoto, het 0,5 m AHN-DSM en 3D BAG. De
gevelindeling volgt foto's van de Dam en het Damrak.

- **Damzijde.** Tuitgevel, ronde opening, granieten onderpui en
  een reliëf voor de historische Sint-Nicolaassteen bij het buurpand.
- **Damrak.** Het vensterritme, de kroonlijst en drie dakkapellen
  lopen langs het hoge hoekvolume. De lagere vleugel heeft een
  eigen tuitgevel bij de Valkensteeg.
- **Valkensteeg.** De gevel volgt de schuine rooilijn en de lagere
  kap blijft zichtbaar naast de dwarskap en achterbouwen.

De gevelsteen is verkleind tot omlijsting, mijter, mantel en staf.
De fijne vensterroeden, afzonderlijke pannen en winkelbelettering
zijn op schaal 1:1000 vereenvoudigd of weggelaten.

## Controle

- Eén gesloten manifold met 4.420 driehoeken. Het model heeft geen
  vrijliggende neerwaartse vlakken voorbij de 45-gradengrens.
- Op 803 geldige AHN-monsterpunten binnen de BAG-contour is de
  mediane absolute hoogteafwijking 0,30 m. Circa 90% valt binnen 2 m.
- De GLB is vanuit vier hoeken naast het PDOK-pand bekeken.
  De plaatsingstest controleert het BAG-nummer, de hoge tuitgevel
  aan de Dam en de lagere geveltop aan het Damrak.
- Preview en 3MF op 1:1000 zijn gegenereerd met echt PDOK-terrein,
  met de landmarkoptie aan en uit. De lokale kaart-API serveert de GLB.

## Referenties

- [Amsterdam Monumentenstad, De Bisschop](https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=7039)
- [Amsterdam op de kaart, Dam 2–2A](https://amsterdamopdekaart.nl/1850-1940/Dam/2-2A)
- [Wikimedia Commons, De Bisschop](https://commons.wikimedia.org/wiki/Category:De_Bisschop_(Amsterdam))
- [Foto van de gevelsteen](https://www.sinterklaasmijnhobby.nl/sint-nicolaas-amsterdam/cafe-de-bisschop)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [BGT](https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand),
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) en [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [3D BAG, pand 0363100012253910](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012253910)
