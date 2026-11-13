# Grutte tsjerke (Kollumersweach)

Kruiskerk aan de Foarwei 97 in Kollumersweach, gebouwd als gereformeerde kerk (eerste steen 26 mei 1925, volgens de Friese Wikipedia naar ontwerp van Ane Nauta) en nu in gebruik bij de Protestantse Gemeente als Grutte tsjerke. Aan de zuidkant staat het verenigingsgebouw De Boei uit 1960, in 2008 verbouwd. Het model wordt gegenereerd door `scripts/generate-grutte-tsjerke-kollumersweach.mjs`.

## Bestanden

- `grutte-tsjerke-kollumersweach.glb`: één node `building:kerk`, meters, Y omhoog.
- `grutte-tsjerke-kollumersweach.json`: catalogusitem.
- `grutte-tsjerke-kollumersweach-1-100.stl` en `grutte-tsjerke-kollumersweach-1-1000.stl`: los te printen, Z omhoog, in millimeters.

## Oorsprong en oriëntatie

Oorsprong RD 201444,35 / 586474,30, in de kruising van de nokken. De x-as loopt langs de dwarsnok naar het oosten (RD-hoek -1,35°), de y-as langs de langsnok naar de noordgevel aan de Foarwei. z = 0 ligt op NAP +2,3 m, het maaiveld rond de kerk. `groundSamplePoints` liggen 0,5 tot 1 m buiten de gevels van kerk en De Boei; `groundOffsetMetres` is -0,3.

## Onderdelen

- Kruis van een langsarm (12,9 m breed, 22,9 m lang) en een dwarsarm (13,45 m breed, 19,4 m lang) met zadeldaken van 48,5°, nok NAP +16,57 m, goten NAP +9,3 m (langsarm en zuidzijde dwarsarm) en +8,55 m (noordzijde dwarsarm).
- Dakruiter op de kruising: vierkant van 1,6 m tot NAP +18,25 m met een vierzijdige naaldspits tot NAP +20,9 m.
- Gevelportaal voor de noordgevel (5,05 bij 2,2 m, nok NAP +8,1 m) met de ingang.
- Platte hoekstukken (NAP +8,7 m) tussen de noordarm en de dwarsarmen, met deur en vensters.
- Noordgevel en beide dwarsgevels: vijf rondboogvensters onder een boog, smalle vensters op de begane grond en een venstertje in de top; zuidgevel met blinde boog van vijf panelen en twee smalle vensters.
- Tweelaags tussenlid voor de zuidgevel (NAP +7,0 m), lage aanbouw in de zuidoosthoek (NAP +5,0 m), platte gangen en zalen (NAP +5,1 tot +5,8 m) en De Boei met zadeldak langs de straat (nok NAP +9,33 m, helling 28,5°), vijf grote vensters in de oostgevel en een luifel boven de ingang.

Vensters, deuren en panelen zijn blinde nissen van 0,35 tot 0,5 m diep met een spitse bovenkant van 45°, zodat alles zonder steun print op 1:1000.

## Geschat en weggelaten

- Geschat uit foto's: maten van dakruiter en spits, vensterindeling en -hoogtes, de luifel van De Boei (positie en uitkraging) en de westgevel (gespiegeld van de oostgevel, er is geen foto van).
- Weggelaten: dakoverstek, witte boeidelen en gootbakken (kleiner dan 0,9 m), de windwijzer op de spits, de schoorsteen naast de zuidgevel (staat op een foto uit 1990, niet meer in AHN of luchtfoto) en het schuurtje uit 2024 tegen de westkant (eigen BAG-pand).

## Controle

Eén gesloten solid (genus 0), steunvrij printbaar op 1:1000 (volumetoename onder 3 %). In een 1:1000-export vervangt het model het PDOK-pand en ligt de voet gemiddeld 0,48 m onder het PDOK-maaiveld (min 0,34, max 0,66).

## Bronnen

- [Grifformearde tsjerke (Kollumersweach), Friese Wikipedia](https://fy.wikipedia.org/wiki/Grifformearde_tsjerke_(Kollumersweach))
- [OpenStreetMap, way 275180265](https://www.openstreetmap.org/way/275180265)
- Wikimedia Commons: [Kollumersweach, Grifformearde tsjerke](https://commons.wikimedia.org/wiki/File:Kollumersweach,_Grifformearde_tsjerke.jpg), [Kollumerzwaag, de Gereformeerde kerk (2013)](https://commons.wikimedia.org/wiki/File:Kollumerzwaag,_de_Gereformeerde_kerk_foto5_2013-08-25_15.22.jpg), [Religieus Erfgoed (1990)](https://commons.wikimedia.org/wiki/File:Gereformeerde_Kerk_in_Kollumerzwaag_-_Religieus_Erfgoed,_24-04-1990,_signatuur_63359.jpg)
- [Monumenten in Nederland: Fryslân, Kollumerzwaag](https://dbnl.org/tekst/sten009monu06_01/sten009monu06_01_0097.php)
- [3D BAG, pand 0079100000364313](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0079100000364313)
- AHN dsm_05m en dtm_05m via [PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0), PDOK-luchtfoto en BAG.
