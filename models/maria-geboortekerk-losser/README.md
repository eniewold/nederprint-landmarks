# Maria Geboortekerk in Losser

Neogotische kerk naar ontwerp van Alfred Tepe aan de Gronausestraat 2. Het model omvat het middenschip onder zadeldak, de twee zijbeuken onder schilddaken, het dwarsschip met twee topgevels, het driezijdig gesloten koor, de slanke achtkante toren, de sacristie, het lage tussenlid en de pastorie aan de Gronausestraat 4. De pastorie deelt het BAG-pand met de kerk.

## Bronnen

- [BAG-pand 0168100000210264](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/0168100000210264) voor voetafdruk en plaatsing. [3DBAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0168100000210264) en [AHN4 DSM/DTM](https://www.ahn.nl/) voor de nokken, goten, dakvlakken en het maaiveld.
- [Gemeentelijke monumentenbeschrijving LS0010 en LS0011](https://www.losser.nl/file/lijst-gemeentelijke-monumenten#page=27), [Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu03_01/sten009monu03_01_0066.php) en [Open Monumentendag](https://www.openmonumentendag.nl/monument/rk-kerk-maria-geboorte-en-pastorie/).
- [RCE-buitenopnamen en recente foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Maria_Geboortekerk,_Losser), de [detailfoto van de kerkelijke gemeente](https://www.rkzuidoosttwente.nl/userfiles/24/images/Parochie-Maria-Vlucht/Heilige-Maria-Geboortekerk-Losser/Heilige-Maria-Geboortekerk-kerkfotografie1.jpg) en de [foto van de pastorie door Andries Kuperus](https://www.openmonumentendag.nl/wp-content/uploads/2019/01/rk-kerk-SAM_3674_ShiftN.jpg).

## Maat en print

- De RD-as van het schip wijst naar het zuidoosten onder −59,90°. Het hoogtereferentiepunt is NAP +36,50 m. De terugvalhoogte voor de export is 79,82 m ellipsoïdisch, het laagste van 43 punten op de PDOK-terreintegels.
- Het schip bereikt NAP +59,4 m. De hoofdvlakken van de zijbeuken bereiken rond NAP +55,6 m en de grote afgeknotte kap van de pastorie rond +50,4 m. AHN levert nauwelijks meetpunten op de smalle spits. De aanzet van de spits (circa NAP +57,7 m) en de top (+70,48 m) zijn geschat uit de bekende dakhoogten, de fotoverhoudingen en 3DBAG.
- De steunberen, dakkapellen, ingangsnissen, klokschijven, lage verbindingsdaken en de trapgevels van de pastorie zijn vereenvoudigd of in maat geschat aan de hand van foto's. De dunne kruisen, windvaan en het maaswerk vallen onder de printmaat.
- De STL is één gesloten onderdeel met 5.968 driehoeken. Het voetvlak ligt op Z = 0. Het formaat is circa 75,3 × 33,1 × 34,8 mm op 1:1000. De generator controleert op neerwaartse vlakken die steun vereisen.
- De vier aanzichten zijn vergeleken met [PDOK 3D Basisvoorziening](https://www.pdok.nl/introductie/-/article/3d-basisvoorziening) en schuine bronfoto’s. De noordoostzijde toont de twee topgevels en torenspits, de zuidoostzijde de lage tussenbouw en trapgevels, de zuidwestzijde de beukvensters en portiek en de noordwestzijde de hoofdgevel met ingangsportaal. Van 4.558 bruikbare AHN-punten binnen de BAG-contour ligt 89,0% binnen 1 m van de modelhoogte. De gemiddelde absolute hoogteafwijking is 0,55 m.

[Controlekaart](http://localhost:3000/kaart/52.26311/7.00363/200/1x1/0)

Opnieuw genereren met `node scripts/generate-maria-geboortekerk-losser.mjs`.

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
