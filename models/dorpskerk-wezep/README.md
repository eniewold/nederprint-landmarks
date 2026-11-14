# Dorpskerk (Wezep)

De hervormde Dorpskerk (PKN) staat aan de Stationsweg 2 in Wezep, gemeente Oldebroek, en is een gemeentelijk monument. In oorsprong is het een zaalkerkje in eclectische vormen; de eerste steen werd gelegd op 30 september 1862 (gedenksteen in de voorgevel). In 1911 kwam er achter het schip een dwars bouwvolume, zodat een T-vormige plattegrond ontstond. In 1938 volgde een aanbouw aan de achterzijde en in 2008 een platte uitbreiding met consistorie en oppasruimte. Alles samen is één BAG-pand. De pastorie ten noordoosten en de schuur achter de kerk zijn eigen panden en horen niet bij dit model.

## Bestanden

- `dorpskerk-wezep.glb`: één node `building:kerk`, meters, Y omhoog.
- `dorpskerk-wezep.json`: catalogusitem.
- `dorpskerk-wezep-1-1000.stl` en `dorpskerk-wezep-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op de as van het schip, 20 m achter de voorgevel, op RD 196185,05, 497452,51 en NAP +4,1. Volgens het AHN ligt het maaiveld aan de straatkant (zuidwest) op NAP +3,8 tot +4,0 en rondom verder op +4,1 tot +4,4. De voet loopt 0,35 m onder de oorsprong door en `groundOffsetMetres` is -0,25, zodat de voet in de export mediaan 0,44 m onder het PDOK-maaiveld ligt. De dertien `groundSamplePoints` liggen 0,7 tot 0,9 m buiten de gevels:

- twee voor de voorgevel;
- twee langs de zuidwestzijde van het schip en één naast de noordoostzijde vóór de aanbouwen;
- drie voor de straatgevel van het dwarsvolume en de aanbouw van 1938;
- twee voor de achtergevel;
- één naast de noordoostgevel van het dwarsvolume;
- twee bij de uitbreiding van 2008.

De X-as loopt langs de as van het schip: -55,6 graden in RD, de richting van de BAG-langsgevels en van de nok in AHN en 3D BAG. -X wijst naar de voorgevel (noordwest), +X naar achteren (zuidoost) en +Y naar het noordoosten.

## Onderdelen

- **Schip van 1862**: 10,7 m breed (BAG), onder een zadeldak met helling 1,0 (45 graden; AHN 0,97 tot 1,00, 3D BAG 44,5 graden). De nok ligt op NAP +15,45 (AHN 15,34 tot 15,56) en de goot op +10,1, met 0,3 m overstek en een onderkant van 45 graden.
- **Voorgevel**: de topgevel staat 0,3 m terug tussen twee witte hoekpilasters van 1,25 m. De pilasters lopen tot +11,9 en hebben een bekroning tot +12,9 (AHN 12,4). De gevel steekt 0,3 m boven het dak uit. Een witte ingangsomlijsting van 2,8 m breed staat 0,3 m voor de gevel en heeft een schuin kapje op +8,4.
- **Dakruiter**: een kast van 2,2 m in het vierkant op de top van de voorgevel tot +18,15 (AHN 18,2 tot 18,5). Daarop staan een kroonlijst met een onderkant van 45 graden en een achtzijdige naaldspits tot +22,4.
- **Lessenaar** tegen de zuidwestzijde van het schip (BAG): het dakvlak van het schip loopt door tot een goot op +7,5.
- **Aanbouwen langs de noordoostzijde** (BAG, 3D BAG): plat, op +6,8 en +5,8.
- **Dwarsvolume van 1911**: 16,3 m breed en 17,7 m lang (BAG), onder een zadeldak dwars op het schip met helling 1,335 (53 graden; AHN 1,31 en 1,36, 3D BAG 53,2 tot 53,5). De nok ligt op +21,35 (AHN 21,1 tot 21,3, 3D BAG 21,39) en de goot op +10,5. Beide topgevels staan 0,3 m boven het dak. Op de nok staat een schoorsteen tot +22,4 bij de noordoostgevel (AHN 22,07). Op de hoeken en in het midden van de straatgevel staan lisenen.
- **Aanbouw van 1938**: 5,7 m diep en even breed als het dwarsvolume, onder een afgeknot schilddak. Het dak is plat op +12,25 (3D BAG 12,21 tot 12,30) en heeft dakvlakken van 50 tot 53 graden naar goten op circa +9,0 (3D BAG 8,93 tot 9,07). Een kleine uitbouw van 0,7 m in de achtergevel ligt onder het doorlopende achterdakvlak. Op het achterdakvlak staan drie dakkapellen met een schilddakje: 1,8, 4,2 en 2,4 m breed.
- **Uitbreiding van 2008** (BAG, 3D BAG): een lage verbinding op +7,1 en de zaal met zonnepanelen op +7,64, beide met een plat dak.
- **Lisenen**: 0,9 m breed en 0,3 m uit de gevel, tussen de traveeën aan de zuidwestzijde van het schip, met een schuin kapje.
- **Vensters en deuren** (blinde nissen van 0,3 tot 0,5 m; ronde bogen als spitsboog benaderd zodat de bovenkant printbaar blijft):
  - Voorgevel: de deur met bovenlicht, twee rondboogvensters van 1,8 m en een blinde boognis in de top.
  - Dakruiter: het uurwerk als achthoek en een galmgat op elke zijkant.
  - Schip: drie rondboogvensters aan de zuidwestzijde en één aan de noordoostzijde vóór de aanbouwen; een deur in de lessenaar.
  - Straatgevel van het dwarsvolume: een spitsboogvenster van 3 m in de top en vier rondboogvensters van 1,3 m.
  - Achtergevel van 1938: een deur, een rond venster op de uitbouw, twee boogvensters en de vensters in de dakkapellen.

## Vervangen panden

- `0269100000009573`: schip, dwarsvolume, de aanbouwen van 1938 en 2008 en de lage aanbouwen langs het schip.

De pastorie (`0269100000009648`) en de schuur (`0269100000009700`) blijven als PDOK-panden staan. In de controle-export staan ze als gewone panden naast het model, zonder kolom of wand boven het AHN (pastorie: nok circa +13,2).

## Geschat en weggelaten

**Geschat:**

- De plaats en maten van de vensters, de deuren, de ingangsomlijsting, de lisenen en de dakkapellen. Ze komen uit de foto's en ansichtkaarten op Reliwiki (circa 1950, 1985, 1994 en 2007) en de luchtfoto.
- De hoogte van de naaldspits (circa 4 m boven de kroonlijst) en de vorm van de pilasterbekroningen, uit foto's.
- De bovenkant van de schoorsteen.

**Weggelaten:**

- het getrapte boogfries langs de dakranden van de voorgevel: tanden van circa 0,4 m;
- het haantje, het kruis en de wijzerplaten;
- de kleine ventilatieopeningen en zijvensters in de straatgevel van het dwarsvolume;
- de lichtkoepels en de zonnepanelen op de uitbreiding van 2008.

Al deze onderdelen zijn kleiner dan 0,9 m of hebben minder dan 0,3 m reliëf. Over de noordoostgevel van het dwarsvolume zijn geen foto's gevonden; die is gemodelleerd zonder vensters.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden geeft geen meetbaar extra volume en blijft ook in de doorsneden onder 3 %.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (39 naar 38 gebouwen).
- De voet ligt binnen de muren mediaan 0,44 m onder het PDOK-maaiveld (min 0,35, max 0,60).

## Bronnen

- Reliwiki, Wezep, Stationsweg 2 - Dorpskerk (geschiedenis, gedenkstenen, foto's en ansichtkaarten): <https://reliwiki.nl/index.php/Wezep,_Stationsweg_2_-_Dorpskerk>
- OpenStreetMap: <https://www.openstreetmap.org/way/271568491>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0269100000009573>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
