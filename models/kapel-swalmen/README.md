# Oberskapel in Boukoul

De witgeschilderde wegkapel aan Beneden Boukoul 22 is in 1852 gesticht door de kinderen van Jacques Obers en Hendrina Coenen. Ze staat op het pleintje bij de Graeterhofweg en is rijksmonument 34977. Het vroegere eikenhouten reliëf gaf de kapel de naam Bewening van Christus. [Rijksmonument 34977](https://www.monumenten.nl/monument/34977) · [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/boukoul/oberskapel-boukoul) · [Stichting Kruisen en Kapellen in Limburg, p. 12](https://www.kruisenenkapellenlimburg.nl/files/3849/k%26k-nummer%2B66.pdf#page=12)

De kapel is 11,50 m² groot. De echte webshoptegel geeft de rechthoekige bouwmassa, voorlisenen en een doorlopend zadeldak weer. De hogere gemetselde uiteinden aan weerszijden van het pannendak en de diepe segmentboogtoegang maken de kleine kapel herkenbaar op schaal. Het model voegt beide tuiten, de toegangsdrempel, de ruitvormige stichtingssteen en één rond zijraam per flank toe. Pannen, vlechtingen in het metselwerk, het smeedijzeren hek en de kleur van het basement zijn vereenvoudigd of weggelaten. [Bronfoto’s](https://www.kerkgebouwen-in-limburg.nl/kerken/boukoul/oberskapel-boukoul) · [RCE-opname uit 1965](https://commons.wikimedia.org/wiki/File:Wegkapel_-_Boekoel_-_20036914_-_RCE.jpg)

## Ligging en maatcontrole

- RD-oorsprong `[200973, 358649]`. De lokale X-as loopt onder −94,78° vanaf RD-oost van de ingang naar de rechte achterwand. Het laagste van vijf terreinankers ligt op +25,2679 m NAP en in de getoetste webshoptegel op +70,067634 m ellipsoïdaal. De fundering loopt 0,50 m onder het ankerpeil door. [AHN](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0)
- De catalogus vervangt uitsluitend `NL.IMBAG.Pand.0957100000302123`. De projectie dekt 99,999% van de BAG. Ongeveer 1,10 m² buiten die contour komt van de gemodelleerde afdekranden, doorlopende gootlijsten en de voordrempel. De dichtstbijzijnde andere BAG-projectie ligt op 9,03 m. [BAG](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items) · [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0957100000302123)
- De pannennok ligt rond +28,58 m NAP. De gemetselde uiteinden zijn geschat op +28,98 m aan de voorzijde en +28,87 m aan de achterzijde. De tuitkoppen zijn op modelmaat iets verdikt voor de kleinste afdruk. Het hoogste AHN-rasterpunt vlak bij de voorzijde ligt op +28,768 m NAP.
- In de 45 gemeenschappelijke AHN-cellen vallen alle modelhoogtes binnen 1 m, tegenover 44 van de 45 webshophoogtes. De gemiddelde absolute fout zakt van 0,218 m naar 0,135 m. In de 24 cellen op het centrale dakvlak zakt deze van 0,171 m naar 0,064 m.

## Afdrukcontrole

| Uitvoer | Losse afmetingen | Steile vlakken bij 45° | V2 | V3 met 5 mm brug |
|---|---:|---:|---:|---:|
| STL 1:1000 | 4,180 × 3,163 × 4,212 mm | 0 | 0 mm³ | 0 mm³ |
| STL 1:100 | 41,80 × 31,63 × 42,12 mm | 0 | 0 mm³ | 0 mm³ |

Beide bestanden vormen één gesloten volume. De afzonderlijke V2- en V3-simulaties gebruiken de RD-plaatsingsrotatie en een vlakke grondreferentie.

## Bestanden reproduceren

```powershell
node scripts/generate-kapel-swalmen.mjs
```

De 3D-kaart toont de opgaande tuiten met het landmark ingeschakeld. De standaard proefexport op 1:1000 bevat precies één kapelobject zonder steun binnen de uitsnede van 100 × 100 mm. Bambu Studio maakte 21 lagen zonder steun of waarschuwing. [Controlekaart](http://127.0.0.1:3000/kaart/rd/200973.07/358649.43/1:380/1x1/0.52)
