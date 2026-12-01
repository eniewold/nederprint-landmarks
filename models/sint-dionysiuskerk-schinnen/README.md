# Sint-Dionysiuskerk (Schinnen)

De Sint-Dionysiuskerk aan Deken Keulenplein 1 is rijksmonument 33329. De onderbouw van de toren en het oudste deel van het schip zijn vroeg-twaalfde-eeuws. De zijbeuken ontstonden later. J. H. Tonnaer ontwierp het neogotische transept, koor en de zijkapellen rond 1900. In 1916 vernieuwde en verhoogde W. Sprenger de bovenbouw van de toren in mergel. [Rijksmonumentenregister via Monumenten.nl](https://www.monumenten.nl/monument/33329) · [Kerkendialoog gemeente Beekdaelen](https://beekdaelen.bestuurlijkeinformatie.nl/Document/View/bf1cc17b-307e-4428-9f55-bd51e5780ca7#page=39) · [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/schinnen/dionysius)

## Plaats en model

BAG-pand `NL.IMBAG.Pand.0962100000208197` omvat de kerk, de pastorie en de dienstwoning aan Deken Keulenplein 1, 2 en 2A. De aan weerszijden van het verbindingsdeel liggende bouwdelen zijn gemodelleerd onder hetzelfde pandnummer, zodat de pastorie behouden blijft bij de vervanging. De vrijstaande keermuur van de kerkberg ligt buiten het pand. [Pastorie, rijksmonument 33331](https://www.monumenten.nl/monument/33331) · [BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) · [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0962100000208197) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)

Het RD-anker ligt op X 190224 en Y 328113. De positieve lengte-as loopt onder 20,15° van de westtoren naar het koor. Het laagste gekozen terreinanker ligt op 70,76 m NAP aan de zuidkant van de kerkberg. De modelvoet reikt een halve meter lager. De overige terreinpunten lopen op tot 74,50 m NAP bij de pastorie.

De kerk bestaat uit de driebeukige basiliek met haar lagere zijbeuken, dwarsschip, zijkapellen, driezijdig koor, bijruimtes en de toren met drie geledingen. Het hoofdmodel bevat de spitse kap van de toren tot 107,11 m NAP, de wijzerplaten, twee galmnissen per zijde, de rondboogramen, de dakkapellen, de lancetten van transept en koor en de dakruiter. De pastorie behoudt haar schilddak, twee schoorstenen en het centrale fronton. De dakvormen van de dienstwoning en lagere verbindingen volgen de opgenomen LoD2.2-dakvlakken.

## Geschat voor de afdruk

De top van de dakruiter is uit foto's geschat op 97,68 m NAP. De AHN-punten tonen vooral de voet. De bovenste torenspits volgt de aan de AHN-punten aangepaste dakhelling. De geledinglijsten, galmnissen, wijzerplaten, vensters, dakkapellen, de twee schoorstenen en het pastoriefronton zijn uit foto's op maat gebracht. Het directe zicht op delen van de lagere noordelijke bebouwing is beperkt. De toppen zijn iets afgestompt en de open lantaarn is als reliëf uitgevoerd. Fijn metaal, tracering en kerkhekken ontbreken. [Foto's van de kerk](https://commons.wikimedia.org/wiki/Category:H._Dionysiuskerk_(Schinnen)) · [Foto van de pastorie](https://commons.wikimedia.org/wiki/File:Schinnen-Deken_Keulenplein_2.JPG)

## Bestanden en controle

- De GLB is in meters met Y omhoog. De STL's liggen met de bodem op Z 0. Het formaat is circa 65,50 × 45,30 × 36,85 mm op 1:1000 en 655 × 453 × 368,5 mm op 1:100.
- Vier schuine aanzichten en een afzonderlijk beeld van de pastorie vergeleken met bronfoto's en de PDOK-reconstructie. Van 24 AHN-meetpunten op de torenspits liggen er 23 binnen 1 m, tegenover vier bij PDOK. Over het hele dak ligt 91,13% binnen 1 m, tegenover 92,66% bij PDOK. De resterende verschillen zitten vooral aan de dakranden, de torenvoet en de dakruiter. Het model dekt 99,67% van de BAG-contour en overlapt geen buren.
- De kerk met bijgebouwen vormt één gesloten volume met 6.242 driehoeken. De twee 45°-controles voegden op 1:1000 geen steun toe. Bambu Studio maakte 184 lagen met een nozzle van 0,4 mm en een laaghoogte van 0,2 mm zonder steun of waarschuwing. Ook op 1:100 vonden beide 45°-controles geen steundelen.
- Op de kaart staat de kerk op de kerkberg. Met de schakelaar voor landmarkmodellen zijn zowel de lange torenspits als de dakruiter zichtbaar. De verbonden bebouwing blijft aanwezig. [Controlekaart](http://127.0.0.1:3000/kaart/rd/190223.64/328112.76/1:380/1x1/0.39)
- De preview en 3MF bevatten het volledige kerkcomplex in een uitsnede van 100 × 100 mm op 1:1000. Het vrijstaande huisje bij het kerkhof heeft in de 3MF zijn eigen object. Er is geen afzonderlijk steunonderdeel.

## Genereren

```powershell
node scripts/generate-sint-dionysiuskerk-schinnen.mjs
```
