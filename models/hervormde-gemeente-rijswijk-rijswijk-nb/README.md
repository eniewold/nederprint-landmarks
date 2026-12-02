# Hervormde kerk · Rijswijk (NB)

De Hervormde kerk aan Maasdijk 27 is een gemeentelijk monument in Altena. De neoclassicistische zaalkerk dateert uit het begin van de 19e eeuw. Kerkzaal, consistorie en toren werden in 1854 aangepast. Na een uitbreiding in 1953 kreeg het gebouw tussen 1999 en 2001 de huidige aanbouw met koperen tongewelf, naar ontwerp van Anne Duizer. De BAG vermeldt bouwjaar 1900. Beide gebouwdelen vallen binnen BAG-pand `0874100000009255`. [Kerkenpaspoort gemeente Altena, p. 45](https://open.gemeentealtena.nl/fileadmin/Altena_bestanden/woo/Actief_openbare_informatie/Onderzoeken/Altena_KerkenPaspoort_klein.pdf#page=45), [Hervormde Gemeente Rijswijk](https://www.hervormdrijswijknb.nl/wie-zijn-wij/kerkgebouw/meer-informatie), [Anne Duizer Architect](https://duizer.nl/portfolio/hervormde-kerk-rijswijk/)

## Metingen en vorm

| Gegeven | Waarde |
| --- | --- |
| RD-oorsprong | 130088 / 423479 |
| Oriëntatie | Lokale +X loopt langs de historische kerkzaal naar het noordoosten, 28,65° tegen de klok in vanaf RD-oost |
| Buitenwerks | 25,35 × 24,68 × 22,52 m |
| Geldige AHN-terreinmonsters | 1,929–5,790 m NAP, mediaan 5,046 m NAP |
| Referentievlak en terrein-offset | 1,90 m NAP en −3,15 m terrein-offset |
| Nok historische zaal | Circa 15,17 m NAP |
| Koperen tongewelf | Hoogste betrouwbare dakpunten circa 12,89 m NAP, model 12,91 m NAP |
| Modern plat dak en laag aanbouwdeel | Circa 8,9 en 5,0 m NAP |
| Klokkenlantaarn en spits | AHN-cellen tot circa 22,05 m NAP, geschatte kapspits 24,42 m NAP |

De inbedding in de Maasdijk verklaart de hoogteverschillen langs de gevels. Het vlakke basispeil ligt aan de lage zijde. De oude zaal heeft een zadeldak, een voorgevel met fronton en spitsboogvensters en een vierkante klokkenlantaarn. Het koper van de nieuwe tonkap is weergegeven als een reeks raakvlakken aan het gemeten dwarsprofiel. De schuine buitengrenzen en platte daken van de lagere modernbouw volgen BAG en AHN.

De bouwdelen, dakvormen en dakhoogtes komen uit de BAG, 3DBAG en AHN. Het bovenste deel van de spits, het fronton, de raam- en deurmaten en de moderne glaspuien zijn uit schuine foto's geschat. De lantaarn krijgt blinde galmnissen voor de print. Dunne glasroeden, lamellen, hekwerk en windvaan zijn op deze schaal weggelaten.

## Genereren en controleren

```sh
node scripts/generate-hervormde-gemeente-rijswijk-rijswijk-nb.mjs
```

Vier aanzichten van de definitieve geometrie zijn vergeleken met apptegels van de PDOK 3D Basisvoorziening, schuine foto's en de luchtfoto. De GLB gebruikt meters en de STL is op 1:1000 direct in millimeters bruikbaar. De generator bevestigt één gesloten volume met genus nul, 938 driehoeken en geen neerwaartse vlakken die steun nodig hebben. Een rastercontrole op 0,10 m laat zien dat de modelvoet ongeveer 99,9% van de BAG-contour dekt. Controleer op de kaart de vierkante klokkenlantaarn, de gebogen koperen kap naast de historische zaal en de lage moderne gevel aan de buitendijkse zijde. [Controlekaart](http://localhost:3000/kaart/51.79940/5.02605/200/1x1/0)

## Bronnen

- BAG-contour en vlakmaten. [3DBAG 0874100000009255](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0874100000009255)
- Terrein, dak- en torenpeilen en dakvormen op luchtfoto. [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK luchtfoto WMS](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- Actuele voorgevel, zijgevel van de zaal en voor- en achtergevel van de modernbouw. [Wikimedia Commons, juni 2024](https://commons.wikimedia.org/wiki/File:Rijswijk_GM_Maasdijk_27_Hervormde_kerk_03062024.jpg), [Hervormde Gemeente Rijswijk](https://www.hervormdrijswijknb.nl/wie-zijn-wij/kerkgebouw/meer-informatie), [Kees Wittenbols](https://breda-en-omgeving.nl/fotos-rijswijk.htm)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.79940/5.02605/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 938 driehoeken zonder steungroepen.De kerk en de aangebouwde Almzaal sluiten op de kaart aan op het talud van de Maasdijk.
