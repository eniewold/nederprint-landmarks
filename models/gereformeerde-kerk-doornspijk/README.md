# Gereformeerde Kerk (Doornspijk)

De gereformeerde kerk staat aan de Zuiderzeestraatweg 84 in Doornspijk, gemeente Elburg. De kerk is in 1923 in gebruik genomen en vervangt een kleinere kerk uit 1888 op dezelfde plek. Architect is H. Onvlee. Reliwiki noemt haar een karakteristiek voorbeeld van gereformeerde kerkbouw uit het interbellum, onder invloed van Tj. Kuipers. Het is een gemeentelijk monument en hoort nu bij de PKN.

Het is een kruiskerk: het schip en het dwarsschip zijn even hoog en hebben zadeldaken met topgevels. Tegen de oosthoek staat een vierkante toren met een vierzijdige leien spits. Achter de kerk staan lagere bijgebouwen. In de BAG is het geheel één pand.

## Bestanden

- `gereformeerde-kerk-doornspijk.glb`: één node `building:kerk`, meters, Y omhoog.
- `gereformeerde-kerk-doornspijk.json`: catalogusitem.
- `gereformeerde-kerk-doornspijk-1-1000.stl` en `gereformeerde-kerk-doornspijk-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 184268,5, 492362,9. Dat is de kruising van de nokken van schip en dwarsschip, op het maaiveld op NAP +3,45. Volgens het AHN ligt het maaiveld voor en naast de kerk op NAP +3,4 tot 3,7 en achter de bijgebouwen op +3,0 tot 3,2. De catalogus heeft twaalf `groundSamplePoints` op 0,7 tot 0,9 m buiten de gevels en `groundOffsetMetres` -0,45. De onderkant van het model ligt 0,3 m onder de oorsprong.

De X-as loopt langs de nok van het schip naar de ingangsgevel (zuidoost): -42,25 graden in RD. De BAG-gevels staan op -42,1 tot -42,5 graden, de nok in de 3D BAG op -42,23. +Y wijst naar het noordoosten.

## Onderdelen

- **Schip en dwarsschip**:
  - Schip 24,6 bij 10,8 m (BAG en AHN), dwarsschip 11 bij 19,8 m.
  - Zadeldaken met helling 1,36 (53,7 graden; 3D BAG 53,6 tot 53,9 op alle acht vlakken). De nokken liggen op NAP +17,70 (3D BAG 17,65 tot 17,75) en de goten op +10,38. Waar de daken elkaar kruisen, ontstaan de kilgoten vanzelf.
  - Langs de goten kraagt een gootlijst onder 50 graden 0,25 m uit.
  - De vier topgevels steken als borstwering 0,3 m boven het dak uit.
  - Lisenen van 0,6 m breed en 0,3 m diep tussen de traveeën van het schip.
- **Ingangsgevel** (zuidoost):
  - Een rondboogdeur van 1,9 m in een bredere omlijsting.
  - Aan weerszijden drie kleine rondboogvensters.
  - Daarboven een trapsgewijze groep van zeven lancetten (5 m breed) en een klein venster in de top.
- **Dwarsschipgevels**: een trapsgewijze groep van zeven lancetten (6,2 m breed) en een klein venster in de top.
- **Zijmuren van het schip**: een paar spitsboogvensters in elk van de eerste twee traveeën vanaf het dwarsschip. De travee bij de ingangsgevel is blind.
- **Toren**:
  - 3,38 bij 3,39 m (BAG), 0,68 m voor de ingangsgevel uit.
  - Een kroonlijst op NAP +22,6 met een kraag van 0,25 m tot de voet van de spits op +23,0 (AHN 22,8 tot 23,1).
  - Een vierzijdige spits met een iets uitgezwenkte voet tot NAP +30,2 (AHN 29,7 op een raster van 0,5 m).
  - Een deur in de zuidoostgevel en halverwege een venstertweetal.
  - Per zijde drie galmgaten (NAP +14,8 tot 18,1) en een vierkante wijzerplaat onder de kroonlijst, als nissen.
- **Portalen**: lage blokken met plat dak en een schuine voorgevel met deur, in de hoeken tussen schip en dwarsschip. Het zuidwestelijke staat op NAP +7,15 (3D BAG 7,06 tot 7,19), het noordoostelijke op +7,0 (AHN).
- **Aanbouw** tegen de noordwestgevel: een schilddak van 27,5 graden met de top op NAP +11,48 tegen de gevel van het schip en goten op +8,4 (3D BAG). Een deur en een venster in de zuidwestgevel.
- **Zaal met tentdak**: 9,2 bij 9,1 m, goten op NAP +6,7, top op +11,0 (3D BAG).
- **Platte strook**: langs de noordoostkant en in de binnenhoek naast de zaal, op NAP +6,15 (3D BAG en AHN 6,1 tot 6,2). Een laag dakje op +6,6 in de hoek tussen aanbouw en dwarsschip.

## Vervangen panden

- `0230100000000496`: kerk, toren en bijgebouwen.

De buurpanden zijn gewone huizen en bedrijfspanden met een nok tot NAP +10,3 (3D BAG). Ze raken het model niet en steken niet boven het AHN uit.

## Geschat en weggelaten

**Geschat:**

- de vensters, lancetgroepen, deuren, lisenen, galmgaten en wijzerplaten: positie en maat van de Reliwiki-foto's vanuit het zuiden, zuidoosten en zuidwesten.
- de noordoostgevel van het dwarsschip en de noordoostelijke zijmuur van het schip: hier zijn geen foto's van gevonden. Ze zijn van de zuidwestkant gespiegeld.
- de bijgebouwen achter de kerk: vorm en hoogte uit de 3D BAG en het AHN. Alleen de zuidwestgevel van de aanbouw staat op een foto; de zaal en de platte strook zijn zonder openingen gemodelleerd.
- de top van de spits: het AHN mist de dunne punt tussen de rastercellen.

**Weggelaten:**

- de windhaan, de luifels boven de zijdeuren, het maaswerk, de lijsten en de pinakel op de top van de noordwestgevel: dunner dan 0,9 m of minder dan 0,3 m reliëf.
- de lage schuurtjes buiten de BAG-contour aan de noordoostkant: geen deel van het pand.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (40 naar 39 gebouwen).
- De voet van de kerk ligt mediaan 0,63 m onder het PDOK-maaiveld (min 0,24, max 1,04).

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/Doornspijk,_Zuiderzeestraatweg_84_-_Gereformeerde_Kerk>
- OpenStreetMap: <https://www.openstreetmap.org/way/282498822>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0230100000000496>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
