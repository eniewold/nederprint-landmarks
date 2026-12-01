# Breyvinkapel (Stramproy)

De Breyvinkapel staat bij Neelestraat 7 in Stramproy-Hey. De namen Bellekapel en Kaupmankapel komen ook voor. Op het bord van Stichting Heyerkapel staat 1805 als stichtingsjaar. De BAG vermeldt bouwjaar 1815. Het model toont de bestaande kapel met de hoge spitsboogtoegang, de twee opgemetselde topgevels, het shingledak en de doorlopende tandlijsten.

## Bestanden en plaatsing

- `breyvinkapel-stramproy.glb` bevat één gesloten `building:kapel`-volume in meters.
- `breyvinkapel-stramproy.json` bevat het catalogusitem en vervangt BAG-pand `0988100000296327`.
- De binaire STL-bestanden liggen vlak op Z = 0 en zijn beschikbaar op 1:100 en 1:1000. Op 1:1000 meet het model 2,703 × 2,360 × 3,984 mm.

De RD-oorsprong is 178072, 355473. De lokale X-as volgt de nok van de achtergevel naar de voorgevel, 35,049° rechtsom vanaf RD-oost. De grondslag van 5,1975 m² meet ongeveer 2,455 × 2,117 m. De modelvoet ligt op +30,876 m NAP. De vijf terreinsamples omvatten het laagste AHN-terreinpunt in de directe omgeving (+31,3276 m NAP). Hetzelfde punt ligt op +75,932 m ellipsoïdaal in de PDOK-terreindriehoeken. Het grondanker in het model is +31,376 m NAP na hoogte-ijking aan het dak.

## Maten, schattingen en weglatingen

De BAG bepaalt de plattegrond. De twee LoD2.2-dakvlakken zijn gecontroleerd aan de hand van de zijfoto’s. De nok en de goten zijn vereffend zodat beide dakvlakken in de lengterichting één doorlopende lijn hebben. De nominale goothoogte is +33,48 m NAP en de nok van het shingledak ligt op +34,48 m NAP. De 0,5 m AHN-DSM heeft 20 geldige cellen binnen het pand. 18 cellen liggen ruim boven de dakvlakken door de boomkronen die ook op de foto’s en luchtfoto zichtbaar zijn. Eén cel ligt bij de grondrand. De overblijvende dakcel bij de achtergevel heeft een gemeten hoogte van +34,468 m NAP en het model reikt daar 0,392 m hoger doordat de vergrote tuit de rastercel overlapt.

De hoogten en diktes van de twee topgevels, de achtertuit, de tandlijsten, de plint, de drempel en de profielen van de spitsboog zijn uit foto’s geschat. De voorste steenrand komt op +34,635 m NAP, de achterste tuit op +34,86 m NAP. De buitenmaat van de spitsboog is circa 1,19 m. Aan de achterzijde bevestigen de schuine zijfoto’s de tuit en toont de interieurfoto een gesloten achterwand. De luchtfoto documenteert de positie. De gevel achter is daarom als gesloten wand gemodelleerd.

De drie ingelegde boogprofielen vormen één blinde doorgang. Het metalen hek en kruis, de losse beelden, het bord en de shingles zijn te fijn voor deze schaal. De tandlijst is weergegeven met twee doorlopende, schuin ondersteunde metselwerkbanden. De ongeveer 0,55 × 0,53 m dikke kern verbindt de achtertuit met de nok. De gemetselde plaat aan de voorzijde is over 0,075 m diepte versterkt naar het dak toe. Zo blijft de bovenkant bij 1:1000 in elke laag verbonden met de voorafgaande laag. Het model behoudt de ingemeten voetafdruk en hoogte.

## Controle

De oorspronkelijke PDOK-reconstructie bevat 22 driehoeken. Die reconstructie geeft het zadeldak weer. De opgaande topgevelranden, achtertuit, tandlijsten en de circa 1,19 m brede toegang ontbreken. Het nieuwe model bevat 452 driehoeken in één gesloten manifold met genus 0. Het dekt 100% van het BAG-pand. De dichtstbijzijnde andere BAG-voetafdruk ligt op 26,01 m. Bij vier schuine renders zijn voor-, zij- en achtergevel vergeleken met de PDOK-reconstructie. De 1:1000-STL heeft bij 45° geen te steile ondervlakken. V2 en V3 voegen in de ondersteuningssimulatie geen volume toe. Bambu Studio geeft voor beide STL-schalen een gesneden 3MF zonder waarschuwingen op een P1S met een nozzle van 0,4 mm, een laaghoogte van 0,20 mm en steun uitgeschakeld.

## Bronnen

- [Kerkgebouwen in Limburg – Breyvinkapel Stramproy-Hey](https://www.kerkgebouwen-in-limburg.nl/kerken/stramproy-hey/breyvinkapel-stramproy-hey)
- [Gemeente Weert – Monumentenbeleidsplan, inventarisnummer LB3398](https://gemeenteraad.weert.nl/Organisatie/collegeadviescommissies/Monumentenbeleidsplan-Weert-2014-aangepast-op-17-april-2019.pdf#page=83)
- [Grenslandpad – Kapel en interieur](https://home.solcon.nl/mndenharder/Grenslandpad/Grenslandpad68.htm)
- [PDOK BAG – pand 0988100000296327](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/0988100000296327)
- [3D BAG – LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0988100000296327)
- [AHN – DSM en DTM op 0,5 m](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0)
- [PDOK – actuele hoogresolutie-orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

De 3D-kaart toont het spitsboogportaal en de verhoogde topgevels met het landmark ingeschakeld. De standaard proefexport op 1:1000 bevat precies één kapelobject zonder steun binnen de uitsnede van 100 × 100 mm. [Controlekaart](http://127.0.0.1:3000/kaart/rd/178072.32/355472.83/1:380/1x1/0.26)
