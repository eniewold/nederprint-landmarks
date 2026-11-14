# Jacobuskerk (Winterswijk)

De rooms-katholieke Jacobuskerk staat aan de Misterstraat 8 in Winterswijk en is een gemeentelijk monument. H.J. Wennekers ontwierp de driebeukige hallenkerk, die in 1867-1869 werd gebouwd. De toren aan de straatkant is van G. te Riele: hij werd in 1901 voltooid en kreeg in 1911 zijn huidige spits. In 1950-1953 werd de kerk naar plannen van B.J. Koldewey uitgebreid met een dwarsschip en een priesterkoor, na de oorlogsschade van een bom naast de kerk. Alles samen is één BAG-pand. De pastorie ten zuiden van de toren is een eigen pand en hoort niet bij dit model.

## Bestanden

- `jacobuskerk-winterswijk.glb`: één node `building:kerk`, meters, Y omhoog.
- `jacobuskerk-winterswijk.json`: catalogusitem.
- `jacobuskerk-winterswijk-1-1000.stl` en `jacobuskerk-winterswijk-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op de as van het schip, 15 m achter de voorgevel naast de toren. Dat is RD 246454,60, 443429,10 op NAP +35,4, het laagste maaiveld rond de kerk (AHN dtm_05m bij koor en sacristie +35,35 tot +35,7; 3D BAG +35,35). Het terrein loopt op naar de straatkant: voor de toren en de voorhal ligt het op +36,9 tot +37,2. De voorzijde staat daardoor tot 1,5 m in het terrein. De voet loopt 0,4 m onder de oorsprong door en `groundOffsetMetres` is -0,15. Dertien `groundSamplePoints` liggen 0,7 tot 0,9 m buiten de gevels:

- voor het ingangsfront van de toren en voor de voorhal;
- langs beide zijden van het schip;
- voor de doopkapel en de lessenaar aan de noordoostkant;
- voor beide kopgevels van het dwarsschip;
- bij de lessenaar langs het koor, de sacristie, beide hoeken van het koor en de apsis.

De X-as loopt langs de as van het schip: 117,6 graden in RD, de richting van de BAG-langsgevels en van de nok in AHN en 3D BAG. -X wijst naar de toren (zuidzuidoost), +X naar het koor (noordnoordwest) en +Y naar het westzuidwesten.

## Onderdelen

- **Schip en koor**: één hallenkerk van 16,6 m breed (BAG) onder één zadeldak met helling 0,95 (43,5 graden; 3D BAG 0,952). De nok ligt op NAP +57,0 (3D BAG en AHN 56,9 tot 57,1) en de goot op +49,1, met 0,3 m overstek en een onderkant van 45 graden. Boven het koor eindigt het dak in een schild van 48 graden (3D BAG). De voorgevel naast de toren staat 0,3 m boven het dak.
- **Steunberen**: 0,9 m breed, 1,05 m uit de gevel tot +42,2 en 0,6 m tot +47,4, met een schuine kap. Ze staan tussen de traveeën (BAG), twee aan de noordoostkant en vier aan de zuidwestkant. Op de hoeken van de kopgevels van het dwarsschip staan er ook.
- **Dakkapellen**: twee op elk dakschild van het schip, 1,1 m breed met een puntdakje van 45 graden.
- **Toren**:
  - een onderbouw van 5,6 bij 7,4 m (BAG) met een vooruitspringend ingangsfront tot +43,4 en diagonale hoeksteunberen;
  - een middengeleding tot +57,7 met drie blinde lisenenvelden;
  - een schuine versnijding naar de klokkenverdieping van 5,4 m in het vierkant tot +67,3 (AHN: voet van de spits +67,1 tot +67,5), met hoeksteunberen en een galmgat op elke zijde;
  - een kraag van 0,45 m en een uitgebogen spitsvoet;
  - een achtzijdige naald met overhoekse aanzetten tot +87,8 (AHN-DSM 85,9 op 0,5 m; 55 m met kruis volgens Wikipedia).
- **Voorhal** ten zuidwesten van de toren (BAG, 3D BAG): een zadeldak met de nok op +44,1 en helling 1,4 (54 graden), goten +40,5. In de voorgevel zitten drie bogen van 2,3 m.
- **Doopkapel** tegen de noordoostgevel van het schip (BAG): een driezijdige sluiting met goot +40,6 en een schilddakje van 45 graden tot +43,2 (3D BAG 43,1). In elke sluitingszijde zit een lancetje.
- **Dwarsschip van 1950-1953**: 13,35 m breed en 24,3 m lang (BAG), onder een schilddak. De nok ligt op +58,9 (3D BAG 58,9, AHN 58,9 tot 59,1), de helling is 1,11 op de zijden en 1,27 op de kopse schilden, en de goot ligt op +51,5. In elke kopgevel zitten twee paren lancetvensters.
- **Apsis**: halfrond met een straal van 3,5 m en een muur tot +49,2. Ze heeft een eigen lager dak: de nok op +52,35 komt uit het schild van het koor, en een halve kegel loopt naar de goot (3D BAG 49,2 tot 52,5).
- **Sacristie** ten noordoosten van het koor (BAG, 3D BAG): een zadeldak met de nok op +43,6 en helling 0,76, goten +41,0, met een schild aan de noordoostkant.
- **Lessenaars** (BAG, 3D BAG): langs het vijfde travee aan beide kanten en langs het koor aan de zuidwestkant, met goten rond +40,3 tot +40,5.
- **Vensters, deuren en bogen** (blinde nissen van 0,3 tot 0,8 m; ronde bogen als spitsboog benaderd zodat de bovenkant printbaar blijft):
  - Schip: één spitsboogvenster van 1,4 m per travee, korter boven de doopkapel en de lessenaars.
  - Koor: vensters boven de sacristie en boven de lessenaar, en drie in de apsis.
  - Toren: het portaal in het ingangsfront.

## Vervangen panden

- `0294100000379299`: schip, toren, voorhal, doopkapel, dwarsschip, koor, apsis, sacristie en lessenaars.

De pastorie (`0294100000392982`) blijft als PDOK-pand naast de toren staan. In de controle-export staat ze als gewoon pand, zonder kolom of wand boven het AHN.

## Geschat en weggelaten

**Geschat:**

- De geledingen van de toren (+43,4 en +57,7) en de vorm van de spitsvoet en de naald, uit foto's (2009-2023). Alleen de voet van de spits en de nok zijn in het AHN gemeten.
- De hoogte van de spits: +87,8, uit de AHN-piek en de 55 m met kruis.
- De plaats en maten van de vensters, het portaal, de bogen van de voorhal, de lisenenvelden en de dakkapellen, uit foto's en de luchtfoto.
- De hoogtes van de versnijdingen van de steunberen.

**Weggelaten:**

- het kruis en de windwijzer op de spits;
- de wijzerplaten;
- de drie kleine boogvensters in de voorgevel van het schip;
- de galmborden en het maaswerk;
- de zuiltjes van de voorhal (die is als drie diepe nissen gemodelleerd, niet als open hal);
- de dakgoten en regenpijpen.

Al deze onderdelen zijn kleiner dan 0,9 m of horen bij een open overspanning die niet zonder steun te printen is. Van de noordwestkant (koor en apsis) zijn geen goede foto's gevonden. Daar volgt het model de 3D BAG en het AHN, en de vensters zijn geschat.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt. Met de landmarks aan valt ook het pand van de Doopsgezinde kerk in dezelfde uitsnede weg, maar dat vervangt dat andere landmarkmodel.
- De voet ligt binnen de muren mediaan 1,08 m onder het PDOK-maaiveld (min 0,21, max 2,02). De hoge waarden liggen aan de straatkant, omdat het terrein over de lengte van de kerk ongeveer 1,5 m stijgt.

## Bronnen

- Wikipedia, Jacobuskerk (Winterswijk): <https://nl.wikipedia.org/wiki/Jacobuskerk_(Winterswijk)>
- Reliwiki, Winterswijk, Misterstraat 20 - Jacobus (bouwgeschiedenis, architecten): <https://reliwiki.nl/index.php/Winterswijk,_Misterstraat_20_-_Jacobus>
- Wikimedia Commons (foto's 1983-2023): <https://commons.wikimedia.org/wiki/Category:Jacobuskerk_(Winterswijk)>
- OpenStreetMap: <https://www.openstreetmap.org/way/47305839>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0294100000379299>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
