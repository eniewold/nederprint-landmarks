# Sint-Margaritakerk (Margraten)

Rooms-katholieke parochiekerk Sint-Margarita midden in Margraten (rijksmonument 34614). Van de oude kerk staan nog de mergelen toren (14e eeuw, in 1617 omkleed en voorzien van de ingesnoerde spits) en het laatgotische, driezijdig gesloten koor (15e eeuw). Het eenbeukige schip van Alphons Boosten (1922-1928) staat dwars op de oude kerkas: het oude koor is nu een kapel aan de noordoostzijde, de toren staat aan de zuidwestzijde, het nieuwe ronde koor met lage kooromgang wijst naar het noordwesten en de ingang naar het zuidoosten. De pastorie aan de zuidwestkant hoort bij hetzelfde BAG-pand en is meegemodelleerd. BAG en AHN bepalen ligging en hoofdvorm: maaiveld circa NAP +172,2 m bij de oorsprong (172,6 m bij het koor, 171,7 m voor de ingang, circa 173 m bij toren en pastorie), nok van het schip NAP +189,25 m, top van de torenspits circa NAP +200,4 m (zonder kruis).

## Bestanden

- `sint-margaritakerk-margraten.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-margaritakerk-margraten.json`: catalogusitem met oorsprong, as, `groundSamplePoints` en `replacesBuildings`.
- `sint-margaritakerk-margraten-1-1000.stl` en `sint-margaritakerk-margraten-1-100.stl`: printbestanden in mm, Z omhoog.

## Oorsprong en oriëntatie

Oorsprong midden in het schip op maaiveld (RD 185577,32 / 314576,48). +X loopt langs de as van het schip naar de ingang (zuidoost), 57,5 graden rechtsom van RD-oost, gemeten aan de gevels in de BAG en de nok in het AHN; +Y wijst naar het noordoosten (oude koor). De bodem ligt 0,55 m onder z = 0, zodat de voet ook voor de ingang, waar het terrein het laagst is, in het maaiveld staat; `groundOffsetMetres` is -0,3.

## Onderdelen

- Schip, 15,3 m breed: nok 17,25 m, dakvlakken 1,66 (59 graden) met een opgewipte voet (helling 0,9) tot de goot op 6,35 m (AHN-dwarsprofiel). Plint van kunradersteen met schuine kraag, lisenen tussen de traveeën, twee grote rondboogvensters per zijde en een kleiner venster bij het oude koor. Op de top van de voorgevel een schoorsteenachtige top en een rij galmgaten.
- Rond koor (straal 7,65 m) met lage kooromgang: muur tot 4,6 m met plint en een rij kleine vensters, omgangsdak in twee hellingen tot 10,4 m, een korte trommel tot 11,4 m en een kegel (48 segmenten) tot de nokhoogte van het schip.
- Ingangsbouw voor de voorgevel: 12,9 m breed, nok 12,0 m, dakvlakken 1,42 met opgewipte voet tot de goot op 4,5 m, vooruitspringend portaal met wimperg en deurnis, drie vensters in de topgevel en een hoekpijler.
- Paviljoen aan de voet van de toren: vierkant van 8,5 m, half in het schip, tentdak met top op 11,0 m en opgewipte voet tot 5,2 m, rij kleine vensters en een deur.
- Oud koor: 9,05 m breed, driezijdige sluiting, goot 8,34 m, nok 14,77 m loodrecht op het schip, zes steunberen met verjongd profiel en spitsboogvensters.
- Toren van 7,1 x 7,1 m tot de goot op 15,2 m, laag tentdak naar een achtkante, ingesnoerde spits (apothema 1,8 m op 16,9 m, 1,0 m op 21,0 m, top 28,4 m), twee galmgaten en een wijzerplaat per zijde.
- Pastorie: hoofdhuis met zadeldak (nok 12,45 m, goot 8,3 m) en schoorsteen, een lager achterhuis (nok 9,1 m, goot 6,0 m), vensters in twee bouwlagen en de voordeur aan het plein; een plat verbindingsdeel (3,3 m) naar kerk en toren.

## Geschat en weggelaten

- Geschat uit foto's: de spitsvorm tussen de AHN-punten (de steile leien geven gaten in het DSM; de top komt uit de hoogste 0,5 m-cel, 27,8 m boven maaiveld), de trommel tussen omgangsdak en kegel, het portaal en de hoekpijler, de plint, en de maten en hoogtes van vensters, deuren, galmgaten en steunberen. De opgewipte dakvoeten volgen het AHN-profiel als twee vlakken in plaats van een kromming.
- Weggelaten (kleiner dan 0,9 m of vlak in de gevel): de kruisen op spits, kegel en oud koor, de wijzerplaten zelf, de kleine pilasters rond de kooromgang, de traptreden voor de ingang (zitten in het PDOK-terrein), het traceerwerk en de grafmonumenten rond de kerk.

## Controle

- Eén gesloten solid (genus 0); printbaar op 1:1000 zonder steun (volumetoename door de overhangopvulling onder 3 %).
- Export op 1:1000: het PDOK-pand 0936100000002647 verdwijnt; de voet ligt mediaan 1,19 m in het PDOK-maaiveld (min 0,23, max 2,04). Het terrein loopt onder het model 1,8 m op van de ingang naar toren en pastorie, dus met een vlakke onderkant zakt de pastoriezijde dieper in.
- [Controle op de kaart](http://localhost:3000/kaart/50.82023/5.82098/200/1x1/0).

## Bronnen

- [Wikipedia: Sint-Margaritakerk (Margraten)](https://nl.wikipedia.org/wiki/Sint-Margaritakerk_(Margraten))
- [Wikidata Q2199842](https://www.wikidata.org/wiki/Q2199842)
- [OpenStreetMap way 277080277](https://www.openstreetmap.org/way/277080277)
- [Rijksmonumentenregister 34614](https://monumentenregister.cultureelerfgoed.nl/monumenten/34614)
- [Wikimedia Commons: H. Margarethakerk (Margraten)](https://commons.wikimedia.org/wiki/Category:H._Margarethakerk_(Margraten)) (foto's alleen bekeken, niet opgenomen)
- PDOK BAG-WFS, AHN-WCS (dsm_05m, dtm_05m) en luchtfoto.
