# Johanneskerk (Moarre)

De Sint-Johanneskerk aan de Tsjerkestrjitte in Moarre (Morra, gemeente Noardeast-Fryslân), oorspronkelijk gewijd aan Johannes de Evangelist. Sinds 2025 is hij van de Stichting Alde Fryske Tsjerken.

Het is een eenbeukige romanogotische kerk uit de tweede helft van de 13e eeuw. De muren hebben steunberen, spitsboogvensters en zaagtandlijsten. Het koor is driezijdig gesloten; in de literatuur heet het vijfzijdig, met de twee rechte koormuren meegeteld. Schip en koor staan onder één zadeldak dat boven het koor in drie schilden eindigt. In 1843 is de oude zadeldaktoren vervangen door een neoclassicistische houten geveltoren op de westgevel; T.A. Romein gaf daarover advies.

## Bestanden

- `johanneskerk-moarre.glb`: één node `building:kerk`, meters, Y omhoog.
- `johanneskerk-moarre.json`: catalogusitem.
- `johanneskerk-moarre-1-1000.stl` en `johanneskerk-moarre-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 201739,08, 598646,57: op de nokas, halverwege het schip, op NAP +2,2. Dat is het laagste maaiveld rond de kerk, aan de oostkant. Elders ligt het AHN-maaiveld hoger: west 2,5, noord 2,5 tot 2,8, zuid 2,7 tot 2,9.

De X-as loopt langs de as naar het koor: -9,23 graden in RD. Die richting komt uit beide langsgevels in de BAG en klopt met de nok in het AHN. +Y wijst naar het noorden.

Het model zakt 0,2 m in het maaiveld (`groundOffsetMetres` -0,2) in plaats van de gebruikelijke 0,3 m, omdat het laagste maaiveldpunt aan de oostkant ligt.

## Onderdelen

- **Schip en koor**, 26,63 × 8,22 m, uit de BAG-contour. Het koor begint op 23,78 m van de westgevel. De oostzijde is 4,06 m breed en de schuine zijden 3,46 m; het koor is symmetrisch gemaakt.
- **Zadeldak** als planvergelijkingen:
  - vlakfits in het AHN-DSM geven aan beide kanten een helling van 1,126 (48,4 graden), met een rms van 0,17 tot 0,25 m;
  - de nok ligt op NAP +12,72 en de goot op NAP +8,09;
  - de drie koorschilden hebben dezelfde helling. Het DSM daalt daar 1,19 m per m, dus de nok eindigt op 22,5 m.
- **Witte bakgoot** van 0,3 m rond schip en koor, op een kraag van 45 graden.
- **Schoorsteen** op de nok, tot NAP +13,45.
- **Steunberen** van 0,9 m breed en 1,0 m diep, tot NAP +3,6, en dan schuin terug tot de gevel op NAP +7,0:
  - op beide langsgevels op 3,1, 7,9, 15,0 en 20,0 m van de westgevel;
  - diagonaal op de vier koorhoeken.
- **Geveltoren**, 3,0 × 3,1 m, op de westgevel:
  - een gemetselde voet tot de nok;
  - een beschoten onderste geleding met een nis voor de gekoppelde galmgaten op elke zijde;
  - een kroonlijst op NAP +15,0 tot 15,3, 0,25 m uitstekend op een kraag van 45 graden;
  - de klokkenstoel van 2,4 m op een voetstuk, met een rechte nis per zijde;
  - het hoofdgestel met een ronde nis voor het uurwerk;
  - een tweede kroonlijst op NAP +18,2 tot 18,45;
  - een ingesnoerde kap tot NAP +19,4;
  - de makelaar als vierzijdige naald tot NAP +20,95. De AHN-top is 21,1, met bol en vaan.
- **Vensters en deuren als blinde nissen** van 0,4 m met een top van 45 graden; de rondbogen zijn benaderd:
  - in de zuidgevel een smal en een klein venster in de westelijke travee, dan vijf spitsboogvensters van 1,2 m;
  - in de noordgevel een groot rondboogvenster van 1,6 m in de oostelijke travee, een smal venster, de dichtgezette noordingang, twee kleine vensters en een venster in de westelijke travee;
  - in het koor een blinde boog in de zuidoostzijde en vensters in de oost- en noordoostzijde;
  - in de westgevel de spitsboogdeur met bovenlicht, twee rondboogvensters ernaast en een oculus in de topgevel.

## Geschat en weggelaten

**Geschat:**

- de hoogtes van de torengeledingen tussen de nok en de bovenste kroonlijst. Ze komen uit frontale foto's en zijn geschaald op het DSM.
- de maten en plaatsen van de vensters en de vorm van de steunberen, uit foto's en de luchtfoto.
- de steunberen aan de noordkant: die zijn gelijk aangenomen aan de zuidkant. Op de luchtfoto valt de noordkant onder de dakrand.

**Weggelaten:**

- de zaagtandlijsten, lisenen, hoekpilasters van de toren, klossen van de bakgoot en regenpijpen: minder dan 0,3 m reliëf;
- het hekwerk in de klokkenstoel: een leuning;
- de open bogen van de klokkenstoel. De stijlen zijn dunner dan 0,9 m, dus de bogen zijn als nissen gemodelleerd.
- bol, kruis en windvaan.

## Controle

Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met 45 graden overhang blijft onder 3 % volumetoename, ook per doorsnede.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand: 38 tegen 39 gebouwen. Het PDOK-maaiveld binnen de muren ligt 0,28 tot 1,10 m boven de voet, mediaan 0,85.

Het enige pand onder het model is het kerkpand. De dichtstbijzijnde buurpanden liggen 5 m of meer van de gevels.

## Bronnen

- [Sint-Johanneskerk (Morra) op Wikipedia](https://nl.wikipedia.org/wiki/Sint-Johanneskerk_(Morra))
- Foto's op Wikimedia Commons, [categorie Sint-Johanneskerk (Moarre)](https://commons.wikimedia.org/wiki/Category:Sint-Johanneskerk_(Moarre)):
  - Herf. tsjerke, Moarre.jpg
  - Tsjerke fan Moarre.jpg
  - Moarre tsjerke.JPG
  - Toren - Morra - 20364957 - RCE.jpg
  - Zuidgevel - Morra - 20160960 - RCE.jpg
  - Noordgevel - Morra - 20160957 - RCE.jpg
  - Oostgevel - Morra - 20160958 - RCE.jpg
- [OpenStreetMap way 44737847](https://www.openstreetmap.org/way/44737847)
- BAG-pand 0058100000205799 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0058100000205799)
- AHN dsm_05m en dtm_05m via PDOK, PDOK-luchtfoto
