# Damrak 70, Beurspassage en Amsterdam Oersoep

Het voormalige C&A-warenhuis tussen het Damrak en de Nieuwendijk kreeg
in 2016 een nieuwe gevel van RAMSA en Rijnboutt. Door het pand loopt de
Beurspassage, met het kunstwerk *Amsterdam Oersoep* van Arno Coenen,
Iris Roskam en Hans van Bentem. Het model vervangt BAG-pand
`NL.IMBAG.Pand.0363100012165746`.

## Bestanden en plaatsing

- `damrak-70-amsterdam.glb` bevat één gesloten gebouwonderdeel in meters
  met Y omhoog.
- `damrak-70-amsterdam.json` plaatst de hoek bij het Damrak op RD
  `[121439.59, 487494.63]`. Lokaal loopt +X langs het Damrak richting
  Centraal Station en +Y naar de Nieuwendijk. Z = 0 ligt circa op
  NAP +1,32 m. De vier PDOK-terreinpunten liggen tussen 44,19 en 45,14 m
  ellipsoïdische hoogte. De laagste hoogte is de terugvalwaarde.
- `damrak-70-amsterdam-1-1000.stl` is de losse print in millimeters,
  circa 65,0 × 55,7 × 39,4 mm, met de voet op Z = 0.

Genereer de bestanden met `node scripts/generate-damrak-70-amsterdam.mjs`.

## Geometrie

De BAG-contour volgt de buitenomtrek van het warenhuis. De actuele BGT
toont het voetpad tussen de twee delen van het gebouw op maaiveld.
Die ligging bepaalt de portalen en het verloop van de passage.
De dakterrassen, opbouwen en hoekopstand volgen de luchtfoto en het
0,5 m AHN-DSM. De gevelindeling is afgeleid uit architectuurfoto's.

- **Damrak.** Hoge winkelpuien, afgeschuinde venstererkers, de hoge
  hoekopstand en het portaal met een omlijsting in reliëf.
- **Nieuwendijk.** De gevel volgt de knik in de rooilijn en heeft
  langgerekte winkelramen en een tweede open portaal.
- **Beurspassage.** De versmalde binnenruimte is 4,5 m breed. Het gewelf
  heeft ronde aanzetten en een steilere kruin voor print op 1:1000.
  Zeven kleine medaillons aan de kruin volgen het ritme van de
  kroonluchters. Verdiepte wandpanelen verwijzen naar de spiegels.
  De losse kroonluchters, mozaïekpatronen en terrazzovloer zijn op deze
  schaal vereenvoudigd tot gewelf- en wandreliëf. De onderkant van de
  passage ligt open zodat het kaartterrein de vloer vormt.

## Controle

- Eén gesloten manifold met één doorgang (genus 1) en 6.020 driehoeken.
  De geometrie heeft geen vrijliggende neerwaartse vlakken steiler dan
  de printgrens van 45 graden.
- Op 10.858 geldige AHN-monsterpunten binnen de BAG-contour is de mediane
  absolute hoogteafwijking 0,22 m. Circa 76% valt binnen 2 m.
- De GLB is vanuit vier hoeken naast het PDOK-pand bekeken. De
  plaatsingstest controleert het BAG-nummer, de hoge hoekopstand en
  het doorzicht van portaal tot portaal vóór en na printondersteuning.
- Preview en 3MF op 1:1000 zijn gegenereerd met echt PDOK-terrein,
  met de landmarkoptie aan en uit. De lokale kaart-API serveert de GLB.

## Referenties

- [Rijnboutt, Beurspassage Amsterdam](https://rijnboutt.nl/project/beurspassage-amsterdam)
- [RAMSA, Damrak 70](https://www.ramsa.com/projects/project/damrak-70)
- [Arcam, De Beurspassage](https://arcam.nl/architectuur-gids/de-beurspassage-nowadays/)
- [Amsterdam Oersoep, beeldmateriaal van het kunstwerk](https://pojedime.com/amsterdam-oersoep)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [BGT-panden](https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand),
  [BGT-wegdelen](https://api.pdok.nl/lv/bgt/ogc/v1/collections/wegdeel),
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) en [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [3D BAG, pand 0363100012165746](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012165746)
