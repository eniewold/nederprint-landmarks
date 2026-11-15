# Sterrepleinkerk (Maastricht)

Voormalige Gereformeerde kerk aan het Sterreplein in de buurt Sint Maartenspoort, ontworpen door Johannes Kortlang en in 1926 in gebruik genomen; sinds 1990 woning-atelier en verhuurde zaal, gemeentelijk monument. Bakstenen zaalkerk in traditionalistische stijl met een hoog zadeldak en een gedrongen toren met ingesnoerde spits die in de topgevel aan het Sterreplein is opgenomen. BAG, 3D BAG (LoD2.2) en AHN bepalen ligging en hoofdvorm: maaiveld circa NAP +48,05 m, nok van het schip NAP +61,92 m, goot NAP +53,8 m, top van de spits circa NAP +71,05 m (zonder windwijzer).

## Bestanden

- `sterrepleinkerk-maastricht.glb`: één node `building:kerk`, meters, Y omhoog.
- `sterrepleinkerk-maastricht.json`: catalogusitem met oorsprong, as, `groundSamplePoints` en `replacesBuildings`.
- `sterrepleinkerk-maastricht-1-1000.stl` en `sterrepleinkerk-maastricht-1-100.stl`: printbestanden in mm, Z omhoog.

## Oorsprong en oriëntatie

Oorsprong midden in het schip op maaiveld (RD 177029,20 / 318139,70). +X loopt langs de kerkas naar de toren en de voorgevel aan het Sterreplein (oostnoordoost), 22,55 graden linksom van RD-oost, gemeten aan de BAG-gevels en de nok; +Y wijst naar het noordnoordwesten. De bodem steekt 0,3 m onder maaiveld; `groundOffsetMetres` is -0,45 omdat het PDOK-maaiveld onder het pand met -0,3 maar 0,40 m boven de voet lag.

## Onderdelen

- Schip van 19,1 x 12,3 m, goot 5,75 m en nok 13,87 m (dakhelling 53 graden, 3D BAG en AHN), met een overstekende goot (onderkant onder 45 graden), twee dakkapellen op elk dakvlak en een schoorsteen op de westgevel.
- Topgevel aan het Sterreplein, 0,38 m boven het dak opgemetseld, met roosvenster (1,9 m), twee lancetvensters, een gemetselde portaalomlijsting voor de hoofdingang en een lancet in het torendeel.
- Toren van 4,1 x 4,1 m, voorzijde gelijk met de topgevel, muurkroon 14,85 m, galmgaten op de oost-, noord- en zuidzijde; vierzijdige spits met overstekende goot op 15,15 m, ingesnoerde voet tot 16,35 m en een rechte naald tot 23,0 m.
- In elke zijgevel vijf paren lancetvensters als blinde nissen.
- Tussendeel aan de westkant (11,2 m breed) met lager zadeldak (goot 4,85 m, nok 12,35 m) en een opgemetselde westgevel; westvleugel (10,0 x 4,9 m) met schilddak van 37 graden (goot 4,15 m, nok 7,95 m) en rechthoekige vensters.

## Geschat en weggelaten

- Geschat uit foto's: de hoogte van de muurkroon en de spitsvoet van de toren (het AHN geeft alleen de top, 22,5 m boven maaiveld in de hoogste 0,5 m-cel), de top van de spits, de plaats en maat van de dakkapellen, de schoorsteen, de portaalomlijsting, de hoogtes van vensters en galmgaten en de vensters van tussendeel en westvleugel.
- Weggelaten (kleiner dan 0,9 m of vlak in het dak of de gevel): de windwijzer en de bol, de dakkapelletjes in de spits, de dakramen, de trapjes in de gevelranden, de kleine vensters naast de ingang, de siersteentjes in de gevels, het tuinhek en de bordestreden.

## Controle

- Eén gesloten solid (genus 0); printbaar op 1:1000 zonder steun (volumetoename door de overhangopvulling onder 3 %).
- Export op 1:1000: het PDOK-pand 0935100000023103 verdwijnt, de voet ligt mediaan 0,55 m in het PDOK-maaiveld (min 0,46, max 0,62).
- [Controle op de kaart](http://localhost:3000/kaart/50.85266/5.69997/200/1x1/0).

## Bronnen

- [Wikipedia: Sterrepleinkerk](https://nl.wikipedia.org/wiki/Sterrepleinkerk)
- [Wikidata Q16761553](https://www.wikidata.org/wiki/Q16761553)
- [OpenStreetMap way 276450361](https://www.openstreetmap.org/way/276450361)
- [Wikimedia Commons: Sterrepleinkerk (Maastricht)](https://commons.wikimedia.org/wiki/Category:Sterrepleinkerk_(Maastricht)) (foto's alleen bekeken, niet opgenomen)
- [3D BAG pand 0935100000023103](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000023103)
- PDOK BAG-WFS, AHN-WCS (dsm_05m, dtm_05m) en luchtfoto.
