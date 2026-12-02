# Heilig Hartkerk in Vught

Driebeukige parochiekerk aan het Loeffplein 1. De huidige kerk werd tussen 1923 en 1924 gebouwd naar ontwerp van Jos Donders. De brede fronttoren en voorgevel dateren uit de herbouw van 1954. [Vughts Museum](https://www.vughtsmuseum.nl/2024/11/07/depotschatje-10-honderd-jaar-heilig-hartkerk/) · [Brabants Historisch Informatie Centrum](https://www.bhic.nl/ontdekken/verhalen/de-h-hartkerk-in-vught) · [Parochie Heilige Edith Stein](https://sites.google.com/view/parochieheiligeedithstein001/parochiekerken/h-hartkerk)

## Model

- `heilig-hartkerk-vught.glb` gebruikt meters, Y omhoog en de node `building:kerk`. De lokale +X-as volgt het schip vanuit de toren naar het koor op −55,55° vanaf RD-Oost. De RD-oorsprong ligt op (148057, 407231) en het plaatsingsniveau is NAP +6,94 m.
- `heilig-hartkerk-vught.json` bevat de plaatsing, dertien grondmonsters en het te vervangen BAG-pand `0865100000003209`. Schip, toren, zijbeuken en koor liggen binnen dit pand. De pastorie is het afzonderlijke BAG-pand `0865100000003210`.
- `heilig-hartkerk-vught-1-1000.stl` is uit hetzelfde gesloten volume geëxporteerd. De STL meet 56,62 × 30,77 × 35,22 mm op 1:1000 en begint op Z = 0 mm.

Maak de bestanden opnieuw met `node scripts/generate-heilig-hartkerk-vught.mjs` vanuit de hoofdmap van deze repository. Optioneel kan `--scale 2000` een STL op 1:2000 genereren.

## Bronnen en keuzes

De voet volgt de BAG-contour. De AHN-profielen, BAG-3D-dakvlakken en luchtfoto bepalen de opbouw van het schip, de twee zijbeuken met lessenaarsdaken, het hogere koor, de lagere koorsluiting en het schilddak op de fronttoren. De nokken van het schip en het koor liggen op NAP +27,18 en +28,51 m. BAG-3D geeft voor de torennok NAP +41,66 m. De hoogste nabijgelegen AHN-cel ligt op NAP +41,42 m. Voor de nok is het snijpunt van de BAG-3D-dakvlakken gebruikt. Steigers die op de luchtfoto rond de daken zichtbaar zijn, behoren niet tot de kerk. [BAG-3D](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0865100000003209) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

Uit foto's zijn de breedtes en plaatsing van de vijf galmbogen bovenaan de voorgevel, de galmnisparen aan weerszijden, het roosvenster, de drie portalen en regelmatige schipvensters geschat. Het kleine koorbouwdeel met schilddak is bepaald met dakvlakken en luchtfoto. De bomen onttrekken de achterkant grotendeels aan het zicht. De vensterverdeling daar is vereenvoudigd. Het ijzerwerk in het roosvenster, de klokwijzers en de kleine dakdetails zijn vanwege de schaal weggelaten. [Schuine foto's](https://www.breda-en-omgeving.nl/fotos-vught-deel-1.htm) · [Schuine archieffoto](https://www.bhic.nl/ontdekken/verhalen/de-h-hartkerk-in-vught)

## Controle

Vier schuine weergaven zijn vergeleken met de PDOK-gebouwtegel. Schuine foto's tonen de fronttoren en delen van de zijgevels. Voor de koordaken is de luchtfoto gebruikt. De mesh vormt één volume met 5.470 driehoeken, een vlakke grondzijde en geen ondervlakken waarvoor de geometriecontrole bij 45° steun rapporteert.

[Controlekaart](http://localhost:3000/kaart/51.65389/5.28687/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.65389/5.28687/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 5470 driehoeken zonder steungroepen.
