# Prins Hendrikkade 47 (Amsterdam)

Het lage ingesloten huis bij het Victoria Hotel. Twee winkelpuien, een verhoogde entree en drie diepe ramen in de houten bovenpui. De hotelwand erachter is afzonderlijk gemodelleerd.

## Plaats en opbouw

- Het model vervangt BAG-pand `0363100012177705`. De oorsprong in RD is
  `[121685.93, 487818.42]` links aan de voorgevel, gezien vanaf Prins Hendrikkade. De lokale X-as
  volgt de gevel naar het noordwesten, de Y-as loopt het pand in.
- De voorgevel is circa 6.14 m breed. Straathoogte bij de voorgevel circa
  45.21 m ellipsoïdaal. De voet steekt 0,50 m in het terrein.
- Voor de maatvoering zijn de BAG-contour, de PDOK-luchtfoto en de
  LoD2.2-dakvlakken in een lokaal stelsel gebruikt en vergeleken met AHN. De smalle stroken van de hoger gelegen hotelwand in de bron zijn uit de dakvorm gehaald.
  De raamverdeling, het gevelreliëf en de hoogte van decoratieve onderdelen
  zijn geschat aan de hand van foto's. De straatingangen zijn blinde nissen.
  Kleine ornamenten, belettering, losse hekwerken en dunne roeden zijn
  vereenvoudigd of weggelaten om het model op 1:1000 te kunnen printen.

## Bestanden en controle

- `prins-hendrikkade-47-amsterdam.glb` in meters met Y omhoog.
- `prins-hendrikkade-47-amsterdam.json` voor de plaatsing op de kaart.
- `prins-hendrikkade-47-amsterdam-1-1000.stl` in millimeters met Z omhoog.
- Manifold controleert één samenhangend volume (NoError, 316 driehoeken).
  De print meet circa 6.2 × 4.4 × 5.5 mm.
- Genereer alle modelbestanden met `node scripts/generate-prins-hendrikkade-47-amsterdam.mjs`.

## Bronnen

- [© 3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  [Bronpand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012177705),
  lokaal uitgelijnd, getrianguleerd en bewerkt voor de print.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Straatfoto Amsterdam, gevelreeks aan het Damrak](https://www.straatfoto-amsterdam.nl/d/damrak.htm).
- [MforAmsterdam, Damrak](https://mforamsterdam.com/nl/damrak/).
- [Amsterdam Monumentenstad, Victoria Hotel](https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6844).
- De straatbeelden zijn alleen als kijkreferentie gebruikt. Het auteursrecht berust bij de fotografen.
