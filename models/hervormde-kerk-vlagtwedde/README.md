# Hervormde Kerk (Vlagtwedde)

Middeleeuwse zaalkerk aan de Kerkstraat 1, rijksmonument 37466: een schip van vijf traveeën uit de late 13e eeuw, in de eerste helft van de 16e eeuw verlengd met een driezijdig gesloten koor, buiten sinds 1933 witgepleisterd, met een bakstenen westtoren uit 1856. Het bouwjaar 1884 in de BAG klopt niet met het register. Het model is één gesloten solid (node `building:kerk`) dat zonder steun print op 1:1000.

## Bestanden

- `hervormde-kerk-vlagtwedde.glb` en `hervormde-kerk-vlagtwedde.json` (catalogus), gemaakt met `node scripts/generate-hervormde-kerk-vlagtwedde.mjs`.
- Printbestanden: `hervormde-kerk-vlagtwedde-1-1000.stl` en `hervormde-kerk-vlagtwedde-1-100.stl`.

## Oorsprong en oriëntatie

Oorsprong midden in het schip op maaiveld (RD 270430,71 / 561589,24), X langs de nok van de toren (west) naar het koor (oost) onder 11,3° in RD, Y naar het noorden. Hoogtes in het model zijn NAP − 4,9 m (maaiveld bij het koor; bij de toren ligt het 0,2 m hoger); de bodem steekt 0,3 m onder maaiveld en `groundOffsetMetres` is −0,3. Tien `groundSamplePoints` liggen 0,6–0,9 m buiten de zuid- en noordgevel, voor de toren en voor het koor.

## Onderdelen

- Schip van 29,8 × 8,5 m met driezijdige sluiting tot 31,75 m (BAG). Zadeldak met nok op NAP 17,73 m, iets ten zuiden van het midden (AHN-vlakfit, 3D BAG): zuidvlak 50,0°, noordvlak 47,4° tot de bakgoot op NAP 12,65 m; schilden van 57° boven de sluiting. Overstek van 0,6 m met een schuine onderkant; de westgevel is een puntgevel zonder overstek.
- Steunberen uit de BAG-contour: twee aan de zuidzijde en één aan de noordzijde van het schip, vier diagonale op de hoeken van de sluiting (met versnijding en schuine kap), en twee brede, schuin oplopende hoeksteunberen aan de westgevel.
- Vensters als blinde spitsboognissen: vier smalle in het oude schip, twee bredere en twee grote koorvensters aan de zuidzijde, vergelijkbaar aan de noordzijde, en drie in de sluiting.
- Westtoren (4,0 × 4,3 m): onderbouw met versnijding op NAP 9,85 m, ingang met bovenlicht, gekoppelde vensters en galmgaten als nissen, gepleisterde fries en kroonlijst tot NAP 18,2 m en een vierzijdige leien spits met uitzwenkende voet tot NAP 23,7 m (AHN-piek, 3D BAG 23,77 m).
- Moderne achtkante aanbouw aan de noordzijde (BAG) met tentdak (goot NAP 8,7 m, top NAP 9,8 m) en een gang met plat dak (NAP 7,8 m) naar het schip.

## Geschat en weggelaten

- Geschat uit foto's: de hoogtes van de versnijding, de vensters en galmgaten van de toren, de fries; de plaats en maat van de vensters (de noordgevel naar het voorbeeld van de zuidgevel, daar is geen recente foto van); de hoogte van de versnijdingen van de steunberen.
- Weggelaten (kleiner dan 0,9 m of te dun): de gebogen luifel boven de torendeur, de wijzerplaten, de windwijzer en makelaar op de spits, de consoles onder de goot en de regenpijpen.

## Controle

Catalogus- en printtest met `supportedSolid` (volumetoename onder 3 %, doorsneden), en een 1:1000-export met en zonder landmarks vanuit vier kijkrichtingen naast de PDOK-reconstructie: het PDOK-pand verdwijnt, de voet ligt mediaan 0,75 m onder het PDOK-maaiveld (min 0,41 m). [Controle op de kaart](http://localhost:3000/kaart/53.02888/7.10783/200/1x1/0).

## Bronnen

- BAG-pand 0048100000004433 (PDOK BAG-WFS) en 3D BAG LoD2.2.
- AHN `dsm_05m` en `dtm_05m` via de PDOK-WCS; PDOK-luchtfoto.
- [Rijksmonumentenregister 37466](https://monumentenregister.cultureelerfgoed.nl/monumenten/37466), [Reliwiki](https://www.reliwiki.nl/index.php/Vlagtwedde,_Kerkstraat_1_-_Hervormde_Kerk), [Wikipedia](https://nl.wikipedia.org/wiki/Kerk_van_Vlagtwedde) en foto's op [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Vlagtwedde)).
