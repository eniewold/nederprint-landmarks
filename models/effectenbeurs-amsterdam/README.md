# Effectenbeurs (Amsterdam)

De effectenbeurs van Jos Cuypers aan Beursplein 5–9, met de
Van Gendt-uitbreiding aan de Beursstraat en Warmoesstraat. Het
model omvat rijksmonument 518417 en vervangt BAG-pand
`NL.IMBAG.Pand.0363100012165051`. De twee aangrenzende panden
aan de noordkant hebben eigen BAG-nummers en blijven zichtbaar.

## Bestanden en plaatsing

- `effectenbeurs-amsterdam.glb` bevat één gesloten gebouwonderdeel, in
  meters met Y omhoog.
- `effectenbeurs-amsterdam.json` plaatst het noordelijke uiteinde van de
  Beurspleingevel op RD `[121558.207, 487519.102]`. Lokaal wijst +X langs
  die gevel richting Papenbrugsteeg en +Y richting Warmoesstraat.
  Z = 0 ligt circa op NAP +1,30 m. Vier punten vóór de gevel gaven in
  de PDOK-terreintegel 44,10 tot 44,28 m ellipsoïdische hoogte.
- `effectenbeurs-amsterdam-1-1000.stl` is de losse print in millimeters,
  circa 94,7 × 42,6 × 39,5 mm, met de onderkant op Z = 0.

Genereer de bestanden met `node scripts/generate-effectenbeurs-amsterdam.mjs`.

## Bouw en bronnen

PDOK BAG en BGT geven de buitencontour. De as volgt de gevel en
de langsnok. De afzonderlijke nokken, gevelhoogtes en opbouwen
zijn uit de actuele luchtfoto en het AHN-DSM op 0,5 m afgeleid.
De BAG-binnenring ligt onder de lagere daken aan de noordkant.
Het dak is daar als gesloten volume gemodelleerd.

- **Beursplein en Beursstraat.** De asymmetrische voorgevel heeft een
  driehoekig fronton met ondiep timpaanreliëf, het balkon, hoge
  vensterassen, twee rijen dakkapellen en vijf torentjes in het frontdak.
  De middentoren reikt tot 39 m boven straatniveau. De latere Van
  Gendt-vleugel heeft een lager zadeldak met schoorstenen.
- **Beursplein en Papenbrugsteeg.** Het hoekpaviljoen draagt zijn eigen
  schilddak en torentje. De gevel volgt de teruglopende rooilijn van de
  steeg en heeft een driehoekig erkerreliëf en lagere zijvleugel.
- **Papenbrugsteeg en Warmoesstraat.** De hoge glazen beurszaalkap heeft
  twee doorlopende dakvlakken. Daarachter staan de lagere achtergevel en
  de erkerpartijen op schuine consoles.
- **Warmoesstraat en Beursstraat.** De verschillende hoogtes van de
  aansluiting, de overdekte lichthoven en de opbouwen tussen het frontdak
  en de beurszaalkap blijven leesbaar.

De gevelindeling en maten van afzonderlijke vensters en lijsten zijn
uit foto's geschat. De kleinste galmsleuven, het kruiswerk, vlaggenmast
en windvaan, dakinstallaties onder circa 0,9 m en de gedetailleerde
beeldhouwkunst zijn weggelaten of als reliëf vereenvoudigd. De glaskappen
zijn gesloten om het model op schaal 1:1000 te kunnen printen.

## Controle

- Eén gesloten manifold met status `NoError`, genus 0 en 12.226
  driehoeken. De STL heeft geen vrijliggende neerwaartse vlakken
  steiler dan 45°.
- Op 14.080 geldige AHN-punten binnen het gebouw is de mediane absolute
  hoogteafwijking 0,97 m. Circa 77% valt binnen 2 m.
- De GLB is vanuit vier hoeken met three.js naast de PDOK-gebouwtegel
  bekeken. De plaatsingstest controleert het BAG-nummer, de middentoren,
  het uiterste punt richting Warmoesstraat en de overhang.
- Preview en 3MF op 1:1000 zijn gegenereerd met echt PDOK-terrein,
  met de landmarkoptie aan en uit. De lokale kaart-API serveert de GLB.

## Referenties

- [Rijksmonumentenregister, monument 518417](https://monumentenregister.cultureelerfgoed.nl/monumenten/518417)
- [Amsterdam Monumentenstad, Effectenbeurs](https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6840)
- [Amsterdam op de kaart, beeldarchief Beursplein 5–9](https://amsterdamopdekaart.nl/1850-1940/Beursplein/Effectenbeurs)
- [Wikimedia Commons, Beursplein 5](https://commons.wikimedia.org/wiki/Category:Beursplein_5,_Amsterdam)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [BGT](https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand),
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) en [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [3D BAG, pand 0363100012165051](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012165051)
