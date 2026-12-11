# Industria en Beurspoortje (Amsterdam)

Sociëteitsgebouw van Foeke Kuipers uit 1913–1916 aan de Dam en het Rokin,
rijksmonument 518422. Dit model vervangt BAG-pand
`NL.IMBAG.Pand.0363100012165129`. De bebouwing links van de poortpijler behoort bouwkundig bij Lewenstein en is opgenomen in het afzonderlijke landmark aan Dam 17–21.

## Bestanden en plaatsing

- `industria-amsterdam.glb` bevat één gesloten gebouwonderdeel, in meters
  met Y omhoog.
- `industria-amsterdam.json` plaatst de oostelijke hoek van de Damgevel op
  RD `[121389.222, 487292.166]`. Lokaal wijst +X langs de Dam naar het Rokin
  en +Y naar de zuidzijde. Z = 0 ligt circa op NAP +1,90 m.
  Vier PDOK-terreinpunten op de Dam gaven 44,79 tot 44,94 m ellipsoïdische
  hoogte. De laagste is de terugvalhoogte.
- `industria-amsterdam-1-1000.stl` is de losse print in millimeters, circa
  30,4 × 32,2 × 40,5 mm, met de onderkant op Z = 0.

Genereer de bestanden met `node scripts/generate-industria-amsterdam.mjs`.

## Bouw en bronnen

PDOK BAG en BGT geven de buitencontour. De luchtfoto en het AHN-DSM geven
de hoofdoriëntatie, dakvoeten, nokken, de verdieping rond het daklicht en
de top van de toren. Foto's en het monumentenregister geven de indeling
van de gevels en de vorm van de erkers en de lantaarn.

- **Damzijde.** Het hoge geveldeel met rond venster, de erker onder het
  balkon en de asymmetrische toren met achtkante lantaarn zijn afzonderlijk
  gemodelleerd. Het koperen ojiefdak is opgebouwd uit schuine facetten.
- **Rokin en zuidzijde.** De verspringende gevels, de vijfhoekige
  hoekerker met kap, de dwarskap aan het Rokin en de lagere tuitgevels
  aan de achterkant volgen foto's en hoogtemetingen.
- **Beurspoortje.** De twee boogopeningen uit 1916 zijn verbonden door
  een circa 5,8 m lang gewelf. De doorgang is circa 3,44 m breed. De
  boog heeft ronde aanzetten en een spitse kruin zodat hij op schaal
  1:1000 open blijft zonder printsteun. De straatvloer onder de boog
  blijft onderdeel van het PDOK-terrein.

De maten van afzonderlijke vensters en de profilering van erkers,
lijsten en de poort zijn uit foto's vereenvoudigd. Tegelpatronen,
smeedwerk en opschriften zijn weggelaten. De hoofdingang op de Dam
is een blinde nis. Alleen het Beurspoortje loopt door het model heen.

## Controle

- Eén gesloten printvolume met status `NoError`, genus 0
  en 5.736 driehoeken. De STL heeft geen vrijliggende neerwaartse
  vlakken steiler dan 45°.
- De twee afzonderlijke modellen delen dezelfde as, terreinmonsters
  en het peil. De aansluiting ligt op lokale x = 7,62 m en houdt
  ongeveer 1 m metselwerk aan de linkerzijde van de boog.
- De GLB is vanuit vier hoeken met three.js naast de PDOK-gebouwtegel
  bekeken. De plaatsingstest controleert het BAG-nummer, de positie van de
  toren en het open volume van het poortje vóór en na printondersteuning.
- Preview en 3MF op 1:1000 zijn gegenereerd met echt PDOK-terrein,
  met de landmarkoptie aan en uit. De lokale kaart-API serveert de GLB.

## Referenties

- [Rijksmonumentenregister, monument 518422](https://monumentenregister.cultureelerfgoed.nl/monumenten/518422)
- [Amsterdam Monumentenstad, Industria](https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6843)
- [Amsterdam op de kaart, gebouw Industria](https://amsterdamopdekaart.nl/1850-1940/Dam/Gebouw_Industria)
- [Arcam, Industrieele Groote Club](https://arcam.nl/architectuur-gids/industrieele-groote-club/)
- [Wikimedia Commons, Beurspoortje](https://commons.wikimedia.org/wiki/Category:Beurspoortje,_Amsterdam)
- [Koninklijke Industrieele Groote Club, foto vanuit het Beurspoortje](https://www.igc.nl/en/home)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [BGT](https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand),
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) en [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [3D BAG, pand 0363100012165129](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012165129)
