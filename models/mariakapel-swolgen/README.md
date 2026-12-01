# Mariakapel aan de Donkstraat in Swolgen

Gerardus Aerts van de Erckenshof liet de bakstenen kapel aan de huidige Donkstraat 9 in 1834 bouwen. Dat staat op de gevelplaquette en in de bouwbeschrijving. De BAG vermeldt 1900. [Kerkgebouwen in Limburg en foto van de plaquette](https://www.kerkgebouwen-in-limburg.nl/kerken/swolgen/mariakapel-swolgen)

De kapel heeft een open korfboog, een pannenzadeldak tussen twee gemetselde tuitgevels en een eenvoudige rechte achterwand. De echte webshoptegel geeft een gesloten rechthoekig gebouw met twee dakvlakken. Het landmark voegt een diepe, zelfdragende korfboognis, de voordrempel en beide gemetselde uiteinden toe. De losstaande kruisoverkapping, het interieur en de pannentextuur zijn buiten het model gehouden. De twee tuitkoppen meten aan het printuiteinde ongeveer 0,65 × 0,63 mm op 1:1000. Voor de afdruk zijn ze breder gemaakt dan op de foto’s. [Exterieur en interieur](https://www.kerkgebouwen-in-limburg.nl/kerken/swolgen/mariakapel-swolgen)

## Ligging en maatcontrole

- Oorsprong RD `[205475.22, 389772.64]`. Lokale X-as 179,1443° vanaf RD-oost, vanaf de oostelijke ingang naar de westgevel. De oriëntatie volgt de gemeten nok, de ligging van het pad en de zichtlijn van de gevelbeelden richting de achterliggende boerderij.
- De catalogus vervangt uitsluitend `NL.IMBAG.Pand.1507100000240222`. Het oude sterk overlappende BAG-pand `1507100000008931` heeft de status gesloopt. Het model dekt 100,00% van 5,086 m² BAG en overlapt geen ander actief gebouw. De circa 0,568 m² buiten BAG bestaat uit gootlijsten, uiteinden van de tuitgevels en de drempel. [BAG](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items)
- De ondergrens van vijf terreinankers ligt op +18,3126 m NAP en in de actuele webshoptegel op +62,751982 m ellipsoïdaal. De fundering loopt 0,50 m onder het ankerpeil door.
- De twee gemeten pannendakvlakken komen uit LoD2.2 en kruisen in een nok rond +21,30 m NAP. De gemetselde tuitkoppen zijn op +21,68 m voor en +21,66 m achter geschat, aan de hand van de foto’s. De huidige webshoptegel eindigt geijkt op +21,338 m NAP.
- Veertien van de twintig AHN-cellen liggen hoger dan de plausibele gemetselde top en vallen in boomkronen. Van de zes resterende cellen valt het model op vijf binnen 1 m en de webshoptegel op zes. De gemiddelde absolute fout op die zes bedraagt respectievelijk 0,400 m en 0,407 m. Het verschil in herkenbaarheid is beoordeeld op foto’s. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1507100000240222) · [AHN](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0)

## Printcontrole

| Uitvoer | Losse afmetingen | Steile vlakken bij 45° | V2 | V3 met 5 mm brug |
|---|---:|---:|---:|---:|
| STL 1:1000 | 2,650 × 2,258 × 3,867 mm | 0 | 0 mm³ | 0 mm³ |
| STL 1:100 | 26,50 × 22,58 × 38,67 mm | 0 | 0 mm³ | 0 mm³ |

Beide schalen bevatten één gesloten volume. De afzonderlijke V2- en V3-simulaties gebruiken de RD-plaatsingsrotatie en een vlakke grondreferentie. Bambu Studio met een P1S-profiel, een nozzle van 0,4 mm en een laaghoogte van 0,2 mm geeft op 1:1000 negentien lagen tot 3,8 mm, zonder waarschuwing of ondersteuning.

## Bestanden reproduceren

```powershell
node scripts/generate-mariakapel-swolgen.mjs
```

De 3D-kaart toont beide verhoogde topgevels met het landmark ingeschakeld. De standaard proefexport op 1:1000 bevat precies één kapelobject zonder steun binnen de uitsnede van 100 × 100 mm. Bambu Studio maakte 19 lagen zonder steun of waarschuwing. [Controlekaart](http://127.0.0.1:3000/kaart/rd/205475.19/389772.98/1:380/1x1/0.57)
