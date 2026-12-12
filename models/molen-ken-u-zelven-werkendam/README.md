# Korenmolen Ken U Zelven (Werkendam), 1865-1945

Verdwenen stellingmolen (korenmolen) aan de westkant van de dorpskern van Werkendam, op de plek van het huidige Molenplein. De Molendatabase noemt 1865 als bouwjaar (Omroep Brabant noemt 1848). Op 18 april 1945 is de molen door de terugtrekkende Duitse troepen opgeblazen.

De molen bestaat niet meer en staat dus niet in de BAG, de BGT, het AHN of de luchtfoto. Plaats en plattegrond komen van het kadastrale minuutplan van 1948/49 en de RAF-luchtfoto van 3 februari 1945, de opstand van drie ansichtkaarten van voor 1945. Alle hoogtes zijn daardoor schattingen; zie [Geschat](#geschat).

- GLB/JSON: één node `building:molen` in meters.
- STL op 1:1000: 13,9 × 17,2 × 34,9 mm, met steunvinnen onder de twee lage wiekpunten.
- Genereren: `node scripts/generate-molen-ken-u-zelven-werkendam.mjs`.

## Periode

`buildYear` is 1865 en `demolishedYear` 1945: het model staat alleen op de kaart en in de export als ‘Gebouwen tot een bouwjaar’ op een jaar van 1865 tot en met 1944 staat. Zonder filter, en bij 1945 of later, staat het er niet. `replacesBuildings` is leeg.

## Oorsprong en oriëntatie

Oorsprong RD (120855,7; 425040,4), in het hart van de vierkante onderbouw op maaiveld. `xAxis` [0,99305; -0,11771]: X en Y lopen langs de zijden van de onderbouw, X 6,8 graden rechtsom van RD-oost. De inrijdeur zit in de zijde richting -Y (zuidzuidwest). `groundOffsetMetres` -0,3.

De plaats komt van twee bronnen die 2 m van elkaar liggen:

- **Minuutplan 1948/49**: op perceel 267 staat de omtrek nog dun ingetekend, een vierkant van 8,1 × 8,1 m. Het hart daarvan is de oorsprong, de zijden geven de richting.
- **RAF-luchtfoto van 3 februari 1945** (0,27 m per pixel, op de BAG-panden gepast, mediane afwijking 2 m): de stellingring is als lichte boog te zien, buitenmaat 13,7 m, en het wiekenkruis als streep van 23,9 m.

Het punt van de RCE-kaart van verdwenen molens (120832; 425040) ligt 24 m westelijker en past niet op deze twee bronnen.

## Onderdelen

- **Onderbouw**: vierkant en licht taps, 8,2 m aan de voet en 7,8 m onder de stelling. Inrijdeur met rondboog (2,6 × 4,2 m) en een venster erboven als blinde nissen.
- **Stelling** op +11,2 m, doorsnee 13,7 m. De schoren zijn een dichte kraag onder 50 graden.
- **Bovenromp**: rond, 7,5 m op de stelling en 5,6 m onder de kap, tot +22,6 m. Twee stellingdeuren en vier vensters als nissen.
- **Kap** tot +26,0 m, met de askop op +24,3 m en de staart als één balk naar de stelling.
- **Wieken**: vlucht 24,8 m, in X-stand, 1 m dik en 2,4 m breed. De asrichting is die van 3 februari 1945 (westnoordwest).

## Geschat

- **Alle maten boven het maaiveld** komen van foto's. De schaal is geijkt op de stelling (13,7 m op de luchtfoto). De panoramakaart geeft de stelling op 10,8 m en de kap op 25,8 m, de foto vanuit het zuidwesten 11,8 en 27,0 m; het model houdt het midden aan. Reken op een onzekerheid van 10 %.
- **Vierkante onderbouw**: het minuutplan toont een vierkant. De foto vanuit het zuidwesten toont een voorvlak van 6,8 m en een zijvlak van 4,5 m in aanzicht; dat past op een vierkant van 8,1 m dat 33 graden gedraaid staat. De Molendatabase noemt de molen kantig, zonder het aantal zijden.
- **Vlucht**: de streep op de luchtfoto is 23,9 m, de panoramakaart geeft per roede 23,4 en 26,2 m.
- **Stand van de wieken**: op de luchtfoto staat één roede vrijwel horizontaal. Het model heeft de X-stand, omdat een horizontale wiek niet zonder steun te printen is.
- **Vensters en stellingdeuren van de bovenromp**: aantal en plaats zijn schematisch.
- **Zijden zonder foto**: de noord- en oostzijde staan op geen enkele foto. Een tweede inrijdeur tegenover de eerste is niet gemodelleerd.

## Weggelaten of vereenvoudigd

- De schuren en het molenaarshuis tegen de molen (te zien op alle foto's en op de luchtfoto).
- Het hekwerk van de wieken, de stellingleuning, de losse stellingschoren, de korte en lange schoren van de staart, de vlaggenstok en de sierlijst onder de kap (kleiner dan 0,9 m of een vrije overhang).
- De kap is een bolle vorm zonder de ingesnoerde punt van de foto's.

## Controle

De generator meldt één gesloten component met genus 1 (de staart sluit een lus tussen kap en stelling). De GLB is van drie kanten bekeken en naast de foto vanuit het zuidwesten gelegd.

## Bronnen

- [Molendatabase: Ken U Zelfe / Ken U Zelven, nr. 01201](https://www.molendatabase.nl/molens/ten-bruggencate-nr-01201): type, bouwjaar en ansichtkaarten
- Kadastraal minuutplan Werkendam, dienstjaar 1949: omtrek op perceel 267
- RAF-luchtfoto 4/1698 nr. 3080 van 3 februari 1945
- Ansichtkaarten ‘Werkendam Panorama’ en ‘Werkendam, Koren Molen’ en een foto vanuit het zuidwesten, alle van voor 1945 (collectie werkgroep Historisch Werkendam; niet in de repo)
- PDOK BAG voor het inpassen van minuutplan en luchtfoto, EPSG:28992
