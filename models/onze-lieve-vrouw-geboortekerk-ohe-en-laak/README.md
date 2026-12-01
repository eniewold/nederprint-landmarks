# Onze-Lieve-Vrouw Geboortekerk (Ohé en Laak)

De kruisbasiliek aan de Kerkstraat is in 1867 gebouwd naar ontwerp van A.C.
Bolsius. De twee westkapellen dateren uit 1918. Het oksaaltorentje aan de
westgevel, de vergrote sacristie en de gang naar de pastorie dateren uit de
naoorlogse restauratie.

## Bestanden

| Bestand | Inhoud |
| --- | --- |
| `onze-lieve-vrouw-geboortekerk-ohe-en-laak.glb` | Model in meters met één node `building:kerk` en de glTF-as Y omhoog |
| `onze-lieve-vrouw-geboortekerk-ohe-en-laak.json` | Catalogusitem met georeferentie, hoofdmaten en bronnen |
| `onze-lieve-vrouw-geboortekerk-ohe-en-laak-1-1000.stl` | Gesloten model in millimeters, 35,60 × 26,02 × 30,65 mm, Z omhoog |

Reproduceer de uitvoer met `node scripts/generate-onze-lieve-vrouw-geboortekerk-ohe-en-laak.mjs`.

## Oorsprong en oriëntatie

De oorsprong op RD (186298, 347113) ligt in de kerk ter hoogte van NAP +25,92 m.
De lokale +X-as volgt de nok in de richting van het koor, 29,14° met de klok
mee vanaf RD-oost. +Y staat daar haaks op naar het noordoosten. De voet loopt
0,5 m onder dit referentievlak door. Vier meetpunten rondom de kerk sturen
de plaatsing op het terrein.

Het model vervangt BAG-pand `NL.IMBAG.Pand.1641100001079552`. De gang is
onderdeel van dit pand en volgt de BAG-grens tot aan de pastorie. De pastorie
heeft haar eigen BAG-pand `NL.IMBAG.Pand.1641100001079546`.

## Bouwvorm

- Het schip van 8,7 m breed en beide dwarsarmen hebben zadeldaken met nokken
  op +14,81 en +14,86 m. Elke zijbeuk heeft een lessenaarsdak. Lage
  westkapellen en een terugliggend portaal met twee treden bepalen de entree.
- De koortravee sluit af met een halfronde apsis onder een halve kegel. Zeven
  ondiepe nissen tekenen de dwerggalerij boven de drie koorvensters.
- De vieringtoren heeft een achtzijdige lantaarn, acht frontalen, zeven
  zichtbare ronde vensternissen en een achtzijdige spits tot +30,15 m. De twee
  wijzerplaten zijn als kleine ronde nissen in de leivlakken aangebracht.
- De sacristie omvat haar zadeldak, een lage uitbouw, de verbinding naar
  de pastorie en de verwarmingsschoorsteen. De twee ronde traptorens naast
  het koor en het westelijke oksaaltorentje hebben kegeldaken.
- De gevels hebben rozetten, lancetvensters, lisenen en steunberen. De
  betonnen schoor aan de zuidkant is reliëf met twee staanders en een
  schuine ligger tegen de gesloten dwarsarmgevel.

## Geschat en weggelaten

De posities, maten en profielen van de rozetten, vensters, wijzerplaten,
steunberen, lisenen, traptorens, frontalen en entree zijn uit de foto's
afgeleid. De zichtbare schoor is vereenvoudigd tot printbaar reliëf. De
dakhoogte van de kleine uitbouw bij de sacristie is uit de 3D BAG en foto
afgeleid. De spits eindigt op 0,94 mm breedte op printschaal.

Kruis, windhaan, maaswerk, klein siermetselwerk en smalle nokbekroningen
vallen onder de detailgrens van circa 0,9 m. De zuidoostelijke ronde
vensternis zit achter de bovenste traptoren en is weggelaten. De losse
buitenbeelden op eigen sokkels horen bij het beschermde ensemble buiten
de voetafdruk van dit kerkmodel.

## Controle

- De footprint dekt 99,51% van het BAG-grondvlak. Van 2.172 AHN-cellen op
  0,5 m ligt 85,68% binnen 1 m en 93,32% binnen 2 m. De spits reikt tot NAP
  +56,07 m, tegenover maximaal NAP +55,94 m in het raster. Alle 26
  vergeleken PDOK-cellen van de pastorie bij de gang liggen binnen 1 m van
  het AHN.
- Manifold geeft `NoError`, genus 0 en één verbonden volume met 5.194
  driehoeken. De STL heeft een volume van 6,43 cm³. Bij 45° voegt de
  printberekening 0,0122% volume toe binnen bestaande blinde gevelnissen.
  De daken, torens en schoor hebben geen externe steun nodig.
- Vergeleken met de PDOK-gebouwtegel tonen de vier aanzichten de volgende
  toevoegingen. Aan de voorzijde zijn het portaal, het roosvenster en het
  oksaaltorentje herkenbaar. Aan de zuidzijde zijn de venstertraveeën, de
  zuidschoor en de traptorens afzonderlijk zichtbaar. Aan de koorzijde zijn
  de apsisnissen, de dwerggalerij en de traptorens te onderscheiden. Aan
  de noordzijde tekenen de rozet, venstertraveeën en frontalen de gevel af. De noordwestelijke
  straatfoto toont de lichtbeuk en de noordelijke schoor deels. De
  noordelijke schoor is als compacte steunbeer vereenvoudigd.
- De kaart toont met de landmarkschakelaar het aangepaste model of de
  oorspronkelijke gebouwtegel. De uitsnede van 100 × 100 m bevat op
  1:1000 de volledige kerk met de gang. De spits bereikt 32,90 mm in de
  preview, gemeten vanaf de onderzijde van de plaat.

## Bronnen

- Rijksmonumentenregister 522190 voor bouwgeschiedenis en onderdelen. [Monument 522190](https://monumentenregister.cultureelerfgoed.nl/monumenten/522190)
- PDOK BAG voor contour, pandgrens en positie. [BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&request=GetCapabilities)
- PDOK DSM en DTM op 0,5 m en actuele luchtfoto voor hoogte, uitlijning en omgeving. [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0?service=WCS&request=GetCapabilities) · [Luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&request=GetCapabilities)
- 3D BAG LoD2.2, CC BY 4.0, voor vergelijking van de dakvlakken. [3D BAG-pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1641100001079552)
- Schuine foto's voor de gevels, de westkapellen, het koor, de spits en de betonnen schoor. [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/ohe-en-laak/ol-vrouw-geboorte) · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Oh%C3%A9_en_Laak_(Maasgouw)_kerk_zijaanzicht.JPG)
- Straatbeeld uit april 2023 ter controle van westgevel, noordelijke lichtbeuk en schoor. [Google Street View](https://www.google.com/maps/@51.1128894,5.8338005,28a,75y,135h,98t/data=!3m5!1e1!3m3!1s1ZOgjMOoxaw1frInlqP34Q!2e0!5s20230401T000000)
