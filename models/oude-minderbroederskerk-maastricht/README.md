# Oude Minderbroederskerk (Maastricht)

Mergelstenen kloosterkerk van de franciscanen aan de Sint Pieterstraat in het Jekerkwartier, ook Eerste Franciscanerkerk genoemd: Maasgotiek, begonnen omstreeks 1300, koor omstreeks 1300-1310. Na 1639 arsenaal en kazerne, sinds de restauratie van 1876-1885 archief en sinds 1996 studiezaal van het Regionaal Historisch Centrum Limburg. Een torenloze bedelordekerk: driebeukig schip van zes traveeën, in het verlengde van de noordbeuk de voormalige sacristie en van de zuidbeuk de Sterre-der-Zeekapel (aan de buitenkant samen acht traveeën), koor van vier traveeën met een vijfzijdige sluiting. BAG, 3D BAG (LoD2.2) en AHN bepalen ligging en hoofdvorm: maaiveld circa NAP +47,6 m, nok NAP +74,0 m, goot van de hoofdbeuk NAP +66,0 m, zijbeukdaken NAP +59,4 tot +56,4 m.

## Bestanden

- `oude-minderbroederskerk-maastricht.glb`: één node `building:kerk`, meters, Y omhoog.
- `oude-minderbroederskerk-maastricht.json`: catalogusitem met oorsprong, as, `groundSamplePoints` en `replacesBuildings`.
- `oude-minderbroederskerk-maastricht-1-1000.stl` en `oude-minderbroederskerk-maastricht-1-100.stl`: printbestanden in mm, Z omhoog.

## Oorsprong en oriëntatie

Oorsprong midden op de kerkas op maaiveld, 29,3 m achter de westgevel (RD 176540,05 / 317392,67). +X loopt langs de nok naar het koor (oost), 3,7 graden linksom van RD-oost, gemeten met een vlakfit op het AHN-DSM; +Y wijst naar het noorden. Het model staat 0,3 m in het maaiveld (`groundOffsetMetres`) op tien `groundSamplePoints` langs de Sint Pieterstraat, Achter de Minderbroeders, de koorkop en de zuidkant; de vlakke onderkant ligt op -1,4 m, omdat het koor aan de zuidkant in een circa 1 m lagere binnenhof staat en anders boven het PDOK-terrein zou zweven.

## Onderdelen

- Hoofdbeuk en koor onder één leien zadeldak: muren 11,2 m uit elkaar, nok 26,4 m, dakhelling 57 graden, loopgoot op 18,4 m; vier dakkapellen met spits per dakschild.
- Koorsluiting als halve tienhoek (straal 5,58 m, past op de BAG-contour) met een eigen dakvlak per zijde, vijf hoge vensternissen en steunberen op de hoeken; twee vrije koortraveeën met vensters en steunberen aan beide kanten.
- Zijbeuken met lessenaarsdak van 11,8 m tegen de lichtbeuk naar 9,4 m (noord) en 8,8 m (zuid) aan de buitenmuur, inclusief sacristie en Mariakapel; spitsboognissen in de zijbeukmuren en de lichtbeuk.
- Negen steunberen per zijde op 5,31 m: aan de noordkant diepe beren tot op straat met plint, afzaat, buitenpinakel tot 13,0 m en pijler tot 15,1 m, beide met een zadelkapje; aan de zuidkant staan pijler en pinakel op het zijbeukdak. Achttien luchtbogen met een open doorgang (onderkant 47 graden).
- Westgevel met vooruitspringende onderbouw tot 6,5 m, hoeksteunberen langs de hoofdbeuk, grote spitsboognis, deur, gevelvensternis en pinakel op de geveltop (27,4 m); de westmuren van de zijbeuken volgen de lessenaarsdaken.
- Plint met afzaat langs de noordbeuk.

## Geschat en weggelaten

- Geschat uit foto's: de diepte en afzaten van de steunberen, de hoogte van de pinakelkapjes, de vorm van de luchtbogen onder het DSM-profiel, maten en hoogtes van vensters, deur en dakkapellen, en de koorsteunberen (hoogte uit het DSM, vorm uit foto's).
- De zuidelijke zijbeukmuur loopt zoals in de BAG iets scheef (0,4 m over de lengte); de nis in de zuidwesthoek volgt de BAG.
- Weggelaten (kleiner dan 0,9 m): maaswerk, smalle lichtspleten in de westmuren van de zijbeuken, waterlijsten, regenpijpen, kruis op het koor en de spitsjes op de dakkapellen. Aangrenzende kloostervleugels, glazen gangen en de Commandantswoning zijn eigen BAG-panden en blijven PDOK.

## Controle

- Eén gesloten solid (genus 18: de doorgangen onder de luchtbogen); printbaar op 1:1000 zonder steun (volumetoename door de overhangopvulling onder 3 %).
- Export op 1:1000: het PDOK-pand 0935100000020868 verdwijnt (59 naar 58 PDOK-gebouwen); de voet (z = 0) ligt mediaan 0,49 m in het PDOK-maaiveld, onder het koor ligt het PDOK-terrein tot 0,69 m lager, wat de onderkant op -1,4 m opvangt.
- [Controle op de kaart](http://localhost:3000/kaart/50.84597/5.69302/200/1x1/0).

## Bronnen

- [Wikipedia: Oude Minderbroedersklooster (Maastricht)](https://nl.wikipedia.org/wiki/Oude_Minderbroedersklooster_(Maastricht))
- [Wikimedia Commons: Eerste Franciscanerkerk (Maastricht)](https://commons.wikimedia.org/wiki/Category:Eerste_Franciscanerkerk_(Maastricht)) (foto's alleen bekeken, niet opgenomen)
- [3D BAG pand 0935100000020868](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000020868)
- PDOK BAG-WFS, AHN-WCS (dsm_05m, dtm_05m) en luchtfoto.
