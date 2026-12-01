# Sint-Gertrudiskerk (Oirlo)

De kerk aan de Hoofdstraat heeft een laatgotisch koor uit de vijftiende
eeuw. Het schip van architect Jules Kayser kwam in 1951 in gebruik. De
westtoren en doopkapel zijn daarna voltooid. Het model toont de huidige
kerk met het koor naast de as van het schip en twee verschillende zijbeuken.

## Bestanden

| Bestand | Inhoud |
| --- | --- |
| `sint-gertrudiskerk-oirlo.glb` | GLB in meters met één node `building:kerk` en de glTF-as Y omhoog |
| `sint-gertrudiskerk-oirlo.json` | Catalogusitem met RD-oorsprong, oriëntatie, hoofdmaten en bronnen |
| `sint-gertrudiskerk-oirlo-1-1000.stl` | Eén gesloten printvolume van 39,97 × 23,71 × 40,70 mm, Z omhoog |

Reproduceer de uitvoer met `node scripts/generate-sint-gertrudiskerk-oirlo.mjs`.

## Oorsprong en oriëntatie

De oorsprong op RD (200098, 391521) ligt ter hoogte van NAP +23,99 m. De
lokale +X-as volgt de schipnok naar het oosten, 12,96° tegen de klok in
vanaf RD-oost. +Y staat haaks daarop naar het noorden. De voet loopt
0,5 m onder dit referentievlak door. Vier punten rond de kerk sturen de
maaiveldplaatsing in de kaart en export.

Het model vervangt BAG-pand `NL.IMBAG.Pand.0984100000407908`, dat de
kerk, toren en aanbouwen omvat. De dichtstbijzijnde andere BAG-contour
ligt op 12,05 m van de kerk.

## Bouwvorm

- De westtoren heeft twee geledingen met schuine kroonlijsten, op drie
  gevels elk drie lange galmnissen en een ingesnoerde spits die van vier
  naar acht dakvlakken overgaat. De spits reikt tot 40,20 m boven
  maaiveld. Drie ondiepe wijzerplaten zijn zichtbaar op de leivlakken.
- De ingang zit onder de toren. Aan de zuidkant zit de afgeschuinde
  traptoren en aan de noordwestkant staat de vierkante doopkapel met twee
  karakteristieke vensternissen en een vierzijdige spits.
- Het schip heeft een 50° zadeldak met de nok op +19,69 m, vier
  dakkapellen, een schoorsteen en een angelusklokkenmuur met tentdak boven
  de oostgevel. De lage zuidbeuk en de hoge noordbeuk hebben elk één
  lessenaarsdak. Beide zijden hebben hun eigen raamritme en steunberen.
- Het koor heeft een driezijdige sluiting, steunberen, spitsboognissen en
  een afgeschild dak met de nok op +17,56 m. Aan de zuidkant staat de
  sacristie onder een eigen zadeldak naast de tweede zuidelijke toegang.

## Geschat en weggelaten

De gevelnissen, sleutelgatvormige doopkapelvensters, kroonlijsten,
wijzerplaten, steunberen, traptoren, de knik in de naaldspits en de
details van het portaal zijn uit foto's en contouren geschat. Het
AHN lokaliseert de vier dakkapellen en de klokmuur. De positie en
hoogte van de hoofddakschoorsteen zijn uit de oostfoto geschat. De
voorgestelde plek valt in een AHN-gat en bij de schaduw van de toren
op de luchtfoto.

De opening van de klokmuur is een blinde nis met 0,93 mm rugdikte op
printschaal. De metalen bekroning, maaswerk, smalle raamroeden,
leuningen en de kleine sacristieschoorsteen vallen onder de
detailgrens. Het portaalbeeld is als nis aangeduid.

## Controle

- De voetafdruk dekt 99,62% van het BAG-grondvlak. Van 2.218 geldige
  AHN-cellen op 0,5 m ligt 84,40% binnen 1 m en 92,43% binnen 2 m.
  De spitstop reikt tot NAP +64,19 m, tegenover +64,53 m in het raster.
  De klokmuur reikt tot +46,49 m, tegenover +46,51 m in het raster.
- Manifold geeft `NoError`, genus 0 en één verbonden volume van
  2.374 driehoeken. De STL heeft een volume van 9,21 cm³. Bij 45°
  voegt de printberekening 0,0154% volume toe in ondiepe nissen.
- Tegenover PDOK zijn aan de westzijde de naaldspits, galmnissen,
  ingang, doopkapel en traptoren zichtbaar. De zuidzijde toont de
  lage zijbeuk, hoge biforen en dakkapellen. Aan de koorzijde zijn
  de klokmuur, afzonderlijke steunberen, koorvensters en het
  zadeldak van de sacristie leesbaar. Aan de noordzijde zijn de
  hoge zijbeuk, kapelvensters en dubbele raamgroepen te zien.
- In het schuine kaartaanzicht staat de kerk op het maaiveld. De
  preview-export bevat het hele model in een uitsnede van
  100 × 100 m op 1:1000. De volledige spits bereikt 42,70 mm
  vanaf de onderzijde van de plaat.

## Bronnen

- Het Rijksmonumentenregister beschrijft het beschermde koor. [Monument 37225](https://monumentenregister.cultureelerfgoed.nl/monumenten/37225)
- Bouwgeschiedenis, naoorlogse bouwdelen en recente gevelbeelden. [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/oirlo/gertrudis)
- Schuine beelden van het huidige gebouw, waaronder de RCE-foto's van Paul van Galen uit 1992. [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Gertrudiskerk_(Oirlo))
- Contouren, maaiveld, hoogte en dakvlakken. [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&request=GetCapabilities) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0?service=WCS&request=GetCapabilities) · [Luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&request=GetCapabilities) · [3D BAG LoD2.2, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0984100000407908)
