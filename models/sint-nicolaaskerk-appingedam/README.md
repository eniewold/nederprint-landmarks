# Sint-Nicolaaskerk (Appingedam)

Voormalige rooms-katholieke kerk aan de Solwerderstraat 45: een neogotische zaalkerk uit 1900-1901 naar ontwerp van G.A. Ebbers en A.J. van Schaik, sinds 1999 in gebruik als restaurant De Basiliek. De BAG noemt 1760 als bouwjaar; dat hoort bij een eerdere kerk op deze plek.

## Bestanden

- `sint-nicolaaskerk-appingedam.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-nicolaaskerk-appingedam.json`: catalogusitem.
- `sint-nicolaaskerk-appingedam-1-100.stl` en `sint-nicolaaskerk-appingedam-1-1000.stl`: printbestanden in mm, Z omhoog.
- Generator: `scripts/generate-sint-nicolaaskerk-appingedam.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op de nok halverwege het schip (RD 253061,26, 593808,45). +X loopt langs de nok van de voorgevel (zuid) naar het koor (noord), 101,8 graden linksom vanaf RD-oost, gemeten langs beide langsgevels van de BAG-contour. z = 0 ligt op NAP +1,15 m: het laagste maaiveldpunt van de `groundSamplePoints` (NAP +1,55 m) min de `groundOffsetMetres` van 0,4 m. Het maaiveld daalt van NAP +2,3 m aan de straat naar NAP +1,3 m achter het koor; daarom staan er geen maaiveldpunten achter het koor.

## Onderdelen

- Schip van 7,86 m breed onder een zadeldak van 58 graden: goot NAP +8,45 m, nok NAP +14,66 m (3D BAG en AHN), met een overstek op een kraag van 45 graden.
- Voorgevel als stenen topgevel 0,4 m boven het dakvlak, met een spitsboogvenster en een tweelichtvenster aan weerszijden van het portaal, een hoekpijler aan de westkant en een strook met hoekpijler tot NAP +8,5 m aan de oostkant.
- Ingangsportaal van 3,1 m breed met diagonale steunberen, een spitsboogdeur en een steile wimperg tot de goothoogte.
- Toren: een vierkante schacht van 2,1 m die uit het portaal oprijst, boven de nok achtkant, een achtkante klokkenverdieping met een galmgat per zijde (NAP +15,7 tot +17,6 m) en een achtkante naaldspits tot NAP +21,4 m.
- Dwarsarmen van 5,1 m breed met een eigen zadeldak (nok NAP +12,6 m), topgevels met een hoog spitsboogvenster en vensters in de zijmuren.
- Vijfzijdig gesloten koor (halve tienhoek) onder een schilddak dat in de nok van het schip uitloopt, met drie tweelichtvensters en steunberen op de hoeken.
- Sacristie tegen de oostkant van het koor met een zadeldak (nok NAP +8,2 m), schoorsteen en twee kleine spitsboognissen in de noordgevel.
- Steunberen tussen de traveeën van de langsgevels, met een afzaat van 45 graden.

## Geschat en weggelaten

Geschat uit foto's: de breedte van de torenschacht, de hoogte van de klokkenverdieping, de spitshoogte (het AHN ziet de naald niet; de top is afgeleid uit de AHN-hoogtes rond de spitsvoet en de verhoudingen op foto's), de wimperg van het portaal, en de plaats en maat van de vensters. De vensters in de langsgevels en het koor zijn blinde nissen van 0,35 m. Weggelaten: het kruis met windvaan op de spits, het beeld van Sint-Nicolaas boven het portaal, de topstukken op de gevels en de pinakels op de portaalberen (kleiner dan 0,9 m), en de lage aanbouwen tussen de kerk en de pastorie (andere BAG-panden).

## Controle

Eén gesloten solid (genus 0); op 1:1000 zonder steunconstructie printbaar (opvulling bij 45 graden overhang +0,01 % volume). In de proefexport op 1:1000 ligt de voet mediaan 0,74 m onder het PDOK-maaiveld binnen de muren (min 0,25, max 1,16 m aan de straatkant) en is het PDOK-pand weg.

## Bronnen

- Monumenten in Nederland, Groningen (Rijksdienst voor het Cultureel Erfgoed): https://www.dbnl.org/tekst/sten009monu04_01/sten009monu04_01_0009.php
- BAG-pand 0003100000119902 (PDOK BAG-WFS) en 3D BAG (LoD2.2): https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0003100000119902
- AHN dsm_05m en dtm_05m (PDOK AHN-WCS).
- Foto's op Wikimedia Commons: `Building in Appingedam 06.JPG`, `Appingedam - Sint-Nicolaaskerk - achterzijde.jpg`, `Appingedam - Solwerderstraat 45-47.jpg`, `Appingedam 028.JPG`.
- OpenStreetMap: https://www.openstreetmap.org/way/114656637
- [Controle op de kaart](http://localhost:3000/kaart/53.32170/6.85883/200/1x1/0).
