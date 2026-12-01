# Onze-Lieve-Vrouw Onbevlekt Ontvangenkerk (Ospel)

Pierre Cuypers ontwierp de driebeukige kruisbasiliek aan de Onze Lieve
Vrouwestraat. De bouw dateert uit 1866–1867. Het Rijksmonumentenregister
vermeldt 1868. De opgeblazen westtoren werd in 1954 gereconstrueerd. De
transeptarmen kregen in 1962–1963 lagere verlengingen.

## Bestanden

| Bestand | Inhoud |
| --- | --- |
| `onze-lieve-vrouw-onbevlekt-ontvangenkerk-ospel.glb` | Eén node `building:kerk` in meters, Y omhoog volgens glTF |
| `onze-lieve-vrouw-onbevlekt-ontvangenkerk-ospel.json` | Catalogusitem met RD-oorsprong, oriëntatie, hoofdmaten en bronnen |
| `onze-lieve-vrouw-onbevlekt-ontvangenkerk-ospel-1-1000.stl` | Gesloten geometrie in millimeters, 45,46 × 33,84 × 47,84 mm, Z omhoog |

Reproduceer de uitvoer met
`node scripts/generate-onze-lieve-vrouw-onbevlekt-ontvangenkerk-ospel.mjs`.

## Oorsprong en oriëntatie

De oorsprong op RD (182698, 367724) ligt bij de viering op referentiehoogte
NAP +31,80 m. +X volgt de schipnok naar het koor, 8,72° tegen de klok in
vanaf RD-oost. +Y staat haaks daarop naar het noorden. De modelvoet loopt
0,5 m onder dit referentievlak door. Vier meetpunten rondom de kerk sturen
de plaatsing op het landschap. Het model vervangt BAG-pand
`NL.IMBAG.Pand.0946100000212534`.

## Bouwvorm

- De lichtbeuk en de hoge transeptarmen komen onder steile zadeldaken
  samen. Hun nokken liggen rond +18,4 m. De twee lagere zijbeuken hebben
  lessenaarsdaken. Elke verlengde dwarsarm heeft een eigen schilddak en
  een ingangspartij.
- Het koor heeft drie sluitingsvlakken onder een afgeschilde kap en twee
  rechthoekige zijkapellen. Twee lagere volumes met een eigen zadeldak
  en een lage verbindingsgang sluiten het gebouw af aan het kerkhof.
- De westtoren telt vier geledingen met kroonlijsten op oplopende
  ondervlakken. De leien dakvoet ligt op +26,76 m. De achtkantige
  hoofdspits reikt tot +47,34 m. De vier hoekspitsen en de zuidelijke
  traptoren hebben eigen dakvlakken.
- In de westtoren zijn het portaal, het roosvenster, de lancettrits en
  de galmnissen met wijzerplaten zichtbaar. De zijbeuken hebben
  spaarbogen met drie vensterbanen. De rozen in de transepten, de
  lancetten rond het koor en de lisenen zijn als gevelreliëf gevormd.

## Geschat en weggelaten

BAG, AHN en 3D BAG bepalen de plattegrond, hoofdas, hoofdvlakken, nokken,
goten en het profiel van de hoofdspits. De maten en posities van de
torengeledingen, hoekspitsen, traptoren, portalen, vensternissen, rozen,
wijzerplaten en lisenen zijn uit foto's geschat. De bakstenen kroonlijsten
zijn vormgegeven als printbare schuine kragen.

De dunne metalen kruis- en haanbekroning, maaswerk en vlakke of smalle
ornamenten vallen onder de detailgrens van circa 0,9 m. De hoofdspits eindigt
bij de gemeten leien top op NAP +79,14 m. De hoogste rastertreffer op de
metalen bekroning ligt op NAP +82,51 m.

## Controle

- De voetafdruk dekt 99,86% van het BAG-grondvlak. Van 3.407 geldige
  AHN-cellen op 0,5 m ligt 79,78% binnen 1 m en 85,71% binnen 2 m.
  Van de 104 geldige punten langs de leien hoofdspits ligt 99,04%
  binnen 1 m. De dichtstbijzijnde andere BAG-contour ligt op 12,23 m.
- Manifold geeft `NoError`, genus 0 en één verbonden volume met 8.698
  driehoeken. Het STL-volume is 11,85 cm³. Bij 45° voegt de
  printberekening 0,01894% volume toe. De kerk kan op 1:1000 als één
  geheel worden geprint.
- De vier schuine vergelijkingen tonen aan de westzijde de volledige
  toren met portaal, roos en galmnissen, aan de zuidzijde de traptoren
  en de verlengde dwarsarm met vensters, aan de koorzijde de
  zijkapellen en de lancetten, en aan de noordzijde de andere
  dwarsarm, roos en zijbeuktraveeën. In de noordwestelijke luchtfoto
  bedekken bomen een deel van het muurwerk.
- De kaart toont met de landmarkschakelaar het nieuwe model of de
  oorspronkelijke gebouwtegel. De uitsnede van 100 × 100 m bevat op
  1:1000 de volledige kerk, de traptoren en de aanbouwen.

## Bronnen

- Beschrijving van de kruisbasiliek en de toren. [Rijksmonument 30320](https://monumentenregister.cultureelerfgoed.nl/monumenten/30320)
- Bouwgeschiedenis en naoorlogse uitbreidingen. [Parochie Ospel](https://parochieospel.nl/historie/)
- Foto's van westtoren, transept, koor en de aansluitende volumes. [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:O.L.Vrouw_Onbevlekt_Ontvangenkerk_(Ospel)) · [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/ospel/ol-vrouw-onbevlekt-ontvangen)
- Grondplan, hoogte, actuele dakvormen en LoD2.2-vlakken. [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&request=GetCapabilities) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0?service=WCS&request=GetCapabilities) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&request=GetCapabilities) · [3D BAG, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0946100000212534)
