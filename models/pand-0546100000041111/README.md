# Museumgebouw aan het Van der Werfpark (Leiden)

Dit model omvat het hele BAG-pand `NL.IMBAG.Pand.0546100000041111`. De lange
straatgevel ligt aan de zuidkant. Achter de steile kappen staat een bredere
hal met twee gebogen lichtkappen aan het park. De bebouwing rondom het park
dient als oriëntatie. De overige BAG-panden en het terrein blijven op de kaart
staan.

De BAG vermeldt bouwjaar 1905 en bijeenkomstfunctie. De naam is beschrijvend.
De keuze voor de presentatiecategorie `museum` is een interpretatie van het
gebouw op deze plek. De aangeleverde gegevens noemen geen huidige gebruiker.

## Bestanden en generatie

- `pand-0546100000041111.glb` bevat één node `building:museumgebouw-van-der-werfpark` in meters, met Y omhoog.
- `pand-0546100000041111.json` bevat de plaatsing, maten en bronverwijzingen.
- `pand-0546100000041111-1-1000.stl` is de binaire printversie in millimeters, met Z omhoog en een vlakke onderzijde.

Vanuit de hoofdmap zijn beide uitvoermappen als volgt te maken.

```sh
node scripts/generate-pand-0546100000041111.mjs
node scripts/generate-pand-0546100000041111.mjs --out reproduce
```

De generator gebruikt de bouwstenen en `writeLandmark` uit `scripts/efteling-kit.mjs`.
Alle maten en de RD-punten staan in het script. Genereren vereist geen netwerk.

## Plaats en peilen

De oorsprong ligt onder de centrale lichtstraat op RD (93 663,50 m, 463 369,64 m)
in EPSG:28992. De lokale X-as volgt de noordgevel en de lange nokken, 2,39°
noordelijk van oost. De Y-as wijst loodrecht daarop naar het park.
De generator snijdt de bouwmassa's af op de BAG-buitenring, inclusief de
afgeronde zuidwesthoek en de verspringingen bij de ingang.

De 3D BAG geeft 0,649 m +NAP voor het maaiveld. Acht punten op straat en aan
de parkzijde liggen in het AHN-DTM tussen 0,62 en 0,79 m +NAP. Het rekenpeil
is 0,65 m +NAP. Met 0,30 m inbedding komt de onderzijde op rekenpeil
0,35 m +NAP. De kaart bemonstert het lokale terrein op de acht punten.

| Bouwdeel | Modelpeil in m +NAP | Herleiding |
| --- | ---: | --- |
| Ronde hoektoren | 24,14 | BAG-boog en DSM-piek rond 24 m. De knik in de spits is geschat. |
| Steile vierzijdige torenkap | 26,86 | Korte nok tussen de 3D BAG-nok van 26,60 m en DSM-punten tot circa 27 m. |
| Westelijke langskap | 21,21 | Asymmetrisch profiel met een knik aan de hofzijde op 17,40 m. |
| Middenpartij | 24,04 / 24,17 / 22,72 | Schilddak met dwarsnok naar de straat en kortere achtertop volgens de dakvlakken. |
| Lage oostvleugel en eindpaviljoen | 16,72 / 20,46 | Zadeldak, vlakke strook en steile schilden met dwarskap aan de kop. |
| Tussenbouw | 6,83 tot 16,27 | Smalle overkapping, lager plat en hogere aansluiting op de parkhal. |
| Parkhal | 12,93 / 17,86 / 20,65 | Lage westbeuk, hoofddak en twee gebogen kappen met verdiepte middenstrook. |

De parkhal meet ongeveer 64,31 bij 25,31 m. De profielen van de lichtkappen
volgen dwarsmetingen in het DSM. De luchtfoto toont de scheiding tussen beide
kappen en de vier dwarsstroken. De dakvormen zijn opgebouwd uit doorlopende
vlakken, convexe omhulsels en een omwentelingsprofiel voor de hoektoren.

## Benaderingen en weggelaten onderdelen

- De noordrand van de westelijke straatvleugel ligt in de 3D BAG rond lokale
  Y = −22,4 m. Tot aan de BAG-grens bij −19,23 m toont het DSM grotendeels
  maaiveld. Een lage, 0,97 m dikke voet behoudt daar de BAG-contour.
- De luchtfoto en de dakgegevens tonen de positie van de hoofdvormen. Er zijn
  geen schuine gevelbeelden meegeleverd. De zes verspringende westelijke vakken
  volgen de BAG. Elders zijn traveematen, verdiepingen, dagkanten, boogvormen,
  pilasters en de precieze plaats van deuren een ontwerpbenadering. Dit geldt
  ook voor de verdeling van de vensters aan de koppen, de hoven en het park.
- De ingang is uitgewerkt met dubbele deuren, bovenlicht en een drieling in
  de geveltop. De portalen en vensters zijn blinde nissen tot 0,41 m diep.
  De gegevens onderbouwen geen open doorgang dwars door het gebouw.
  De grote inspringing van het oosthof blijft open.
- De dakkapellen en drie schoorstenen zijn vereenvoudigd en plaatselijk
  verbreed. Op het westelijke plat zijn de opbouw en een verdieping in het
  dak opgenomen. Losse leidingen, dunne glasroeden, goten, dakbeslag en kleine
  losse installaties zijn samengevoegd of weggelaten voor de print. De
  bouwwerken zijn massief. Er is geen interieur gemodelleerd.

## Controle

- De GLB is schuin vanuit het zuidoosten, zuidwesten, noordoosten en noordwesten
  bekeken. De massa's en nokken zijn vergeleken met de meegeleverde luchtfoto,
  het DSM en de lokale 3D BAG-geometrie. De gevelinvulling is daarbij niet
  fotografisch te verifiëren.
- De vlakke STL-voet meet 3 220,40 m² op ware grootte. Terugprojectie van
  de omtrek naar RD gaf op de geteste punten in beide richtingen minder dan
  0,1 mm verschil met de BAG-lijn. Boven de voet springen de lijsten iets uit.
- Eén verbonden solid, `NoError`, genus 0, 19 708 driehoeken. GLB en STL
  hebben na asomzetting dezelfde driehoeken. Iedere STL-rand komt tweemaal
  met tegengestelde richting voor. Er zijn geen driehoeken met nul oppervlak.
- Op 1:1000 meet de print 98,85 × 50,08 × 26,51 mm. De grootste overhang
  buiten het grondvlak is 38,75° ten opzichte van de verticaal. De smalste
  schoorsteenschacht is 1,14 mm breed. Kleinere kozijnranden liggen in de
  massieve gevel. Een geometrische doorsnedecontrole om de 0,10 mm gaf op
  alle 265 hoogten gesloten contouren. Er is geen fysieke proefprint gemaakt.
- De twee generaties zijn per GLB, JSON en STL byte voor byte vergeleken.

## Bronnen

Alle URL's zijn overgenomen uit het meegeleverde `bronnen.json`.

- [Kadaster via PDOK, BAG-panden](https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=93563.5,463269.64,93763.5,463469.64,EPSG:28992) voor de RD-contour, het bouwjaar en de omliggende panden.
- [PDOK, AHN-DTM](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=93563.5,463269.64,93763.5,463469.64&WIDTH=400&HEIGHT=400) voor het maaiveld op een raster van 0,5 m.
- [PDOK, AHN-DSM](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=93563.5,463269.64,93763.5,463469.64&WIDTH=400&HEIGHT=400) voor het oppervlak op een raster van 0,5 m.
- [PDOK, Actueel Ortho HR](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=93563.5,463269.64,93763.5,463469.64&WIDTH=1250&HEIGHT=1250&FORMAT=image/png) voor de dakindeling en de omgeving. De aangeleverde uitsnede beslaat 200 m bij 1 250 pixels per zijde.
- [3D BAG, CityJSON van dit pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000041111) voor de LoD2.2-dakvlakken, gevelgrenzen en het maaiveld.
