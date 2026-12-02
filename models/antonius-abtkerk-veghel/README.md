# Antonius Abtkerk in Eerde

De driebeukige neogotische kerk aan de Esdonkstraat 2 ligt in de dorpskern Eerde, binnen de BAG-woonplaats Veghel. De kerk is ontworpen door Henri van Tulder en werd in december 1872 ingezegend. Het BAG vermeldt 1874. De parochie beschrijft dat in dat jaar twee klokken in de toren zijn geplaatst. De in 1944 beschadigde toren kreeg bij het naoorlogse herstel zijn huidige spits. De kerk is een gemeentelijk monument. De restauratie en herbestemming van 2025 brachten onder andere het kindcentrum en een behouden kapel. [Parochiegeschiedenis](https://franciscusparochiemeierijstad.nl/algemeen/geschiedenis/h-antonius-abt-eerde/) · [Dossier gemeentelijk monument](https://meierijstad.bestuurlijkeinformatie.nl/Document/View/f40ec131-7ea8-4971-af72-10f73c676acb#page=3) · [Gerealiseerde verbouwing](https://la-architecten.nl/project/herbestemming-religieus-erfgoed-antonius-abtkerk-eerde)

## Modelbestanden

- `antonius-abtkerk-veghel.glb` gebruikt meters, Y omhoog en de node `building:kerk`. De lokale +X-as volgt de hoofdnok van toren naar koor op 39,04° vanaf RD-Oost. De RD-oorsprong ligt op (162638, 401810) op NAP +10,79 m.
- `antonius-abtkerk-veghel.json` bevat de plaatsing, veertien terreinmonsters rond de kerk en het te vervangen kerk-BAG-pand `0860100000802495`. Het aangrenzende kindcentrum en het pand bij het kooreinde hebben ieder een eigen BAG-nummer.
- `antonius-abtkerk-veghel-1-1000.stl` is hetzelfde gesloten volume op 1:1000, met bodem op Z = 0 mm.

Genereer de bestanden vanuit deze repository met `node scripts/generate-antonius-abtkerk-veghel.mjs`. De optie `--scale 2000` maakt een STL op 1:2000.

## Bronnen en keuzes

De voetafdruk komt uit BAG en de PDOK-luchtfoto. AHN en de dakvlakken van 3D BAG geven de hoofdnok op NAP +31,68 m, de hellingen van het koor en de zijbeuken en het hoogteverloop van de toren tot aan de voet van de spits. De hoogste bruikbare cel op de onderste dakvlakken van de spits ligt op NAP +44,10 m. De top op NAP +56,75 m is geschat aan de hand van de frontale foto's en de gemeten torengeleding. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0860100000802495) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [AHN4-kaartblad 45GZ1](https://basisdata.nl/hwh-ahn/ahn4/03a_DSM_0.5m/R_45GZ1.zip) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

Uit foto's zijn het portaal, de gekoppelde spitsboognissen, de galmgaten, de steunberen, de torenlijsten en de dakkapellen geschat. Het glasvlak bij het koor en de aansluiting van de lage verbinding zijn vereenvoudigd. Het 1:1000-model gebruikt gesloten, afgeschuinde nissen. Het fijne maaswerk, het uurwerk en de torenhaan zijn weggelaten. [Schuine foto's na de restauratie](https://la-architecten.nl/project/herbestemming-religieus-erfgoed-antonius-abtkerk-eerde) · [Dakfoto’s en luchtbeelden](https://www.lei-import.nl/herbestemming-kerk-eerde/) · [Frontfoto en bouwgeschiedenis](https://www.eerdeopdekaart.nl/historie/1872-kerk)

## Controle

Vier schuine modelaanzichten zijn vergeleken met de PDOK-gebouwtegel en referentiefoto's. De gesloten STL meet 46,12 × 18,26 × 46,46 mm op 1:1000, bestaat uit één volume met 2.618 driehoeken en heeft volgens de 45°-geometriecontrole geen ondervlakken die om steun vragen.

[Controlekaart](http://localhost:3000/kaart/51.60511/5.49744/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.60511/5.49744/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 2618 driehoeken zonder steungroepen. De school en het noordoostelijke buurvolume blijven afzonderlijke gebouwen.
