# Sint-Cunibertuskerk Wahlwiller

De romaanse zaalkerk aan de Oude Baan in Wahlwiller werd in de zeventiende eeuw verhoogd en uitgebreid. Het monumentenregister dateert het koor op 1643 en de westtoren op 1645 of later. Het register noemt een kooruitbreiding in 1936. Kerkgebouwen in Limburg dateert de twee dwarse armen in 1938 en de sacristie in 1860. De kerk is rijksmonument 41953. [Monumentenregister](https://www.monumenten.nl/monument/41953) · [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/wahlwiller/cunibertus) · [Kerk Wahlwiller](https://www.kerk-wahlwiller.nl/)

## Plaats en opbouw

Het model vervangt BAG-pand `NL.IMBAG.Pand.1729100001033522`. De oorsprong ligt op RD (193770, 313535). De lokale X-as loopt van de westelijke narthex naar het oostkoor, onder 3,028° ten opzichte van RD-oost. Nabijgelegen panden, waaronder het woonhuis naast het koor, blijven als zelfstandige objecten op de kaart. [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1729100001033522)

De generator assembleert vlakken voor de doorlopende schipkap, de westelijke narthex, beide lage okselaanbouwen, de parallelle kappen van de dwarsbeukarmen met hun middenpartij, en de lagere kap boven het rechte koor. De vierkante westtoren heeft vier galmgaten en een met de romp verbonden leien spits. De westgevel heeft een oculus boven drie rondbogen. De toegangsdeur zit aan de zuidkant van de narthex. De dwarsbeukarmen hebben elk twee spitsboogvensters en getrapte steunberen. Het rechte koor heeft een drievoudig spitsboogvenster in de oostgevel. [Westgevel](https://www.kerkgebouwen-in-limburg.nl/files/11676/w239/westzijde.jpg) · [Westtoren en zuidgevel](https://commons.wikimedia.org/wiki/File:WahlwillerKerk.jpg) · [Noordarm](https://www.kerkgebouwen-in-limburg.nl/files/11677/h239/kerk-noord2.jpg) · [Oostgevel](https://www.kerkgebouwen-in-limburg.nl/files/38982/w239/s5035373.jpg)

De laagste terreinhoogte langs de gemeten gevelvoet komt in AHN overeen met ongeveer +112,24 m NAP. De nok van het schip ligt op +125,53 m, het dwarse dak rond +121,49 m en de koornok op +120,31 m. De torenkroonlijst ligt rond +128,81 m. Het hoogste AHN-punt op de spits ligt rond +134,33 m. De top van de leien kap is op +134,62 m geschat op basis van de gemeten helling en de foto’s. De onderbouw loopt 0,55 m onder het plaatsingspeil. [3DBAG-dakvlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1729100001033522) · [AHN](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0)

## Geschat en vereenvoudigd

De precieze breedtes, hoogtes en diepte van de vensters, portaalbogen, galmgaten, steunbeertrappen en de schoorsteenkoppen zijn uit foto’s benaderd. Boogkappen en uitstekende lijsten hebben afgeschuinde ondervlakken. De geïntegreerde spits loopt voor de print uit op een topvlak van 0,63 m. Kruisen, galmlamellen, raamroeden, metselwerk en kleine gevelornamenten zijn wegens hun afmetingen weggelaten. Een extra raam bij de westelijke noordwand en een dakluik zijn zichtbaar op de historische RCE-opname. Recentere foto’s met beperkt zicht bevestigen hun huidige vorm onvoldoende. [Historisch noordaanzicht](https://commons.wikimedia.org/wiki/File:Noordgevel_-_Wahlwiller_-_20248981_-_RCE.jpg) · [Noordoostaanzicht](https://www.kerkgebouwen-in-limburg.nl/files/38983/w239/s5035374.jpg)

## Controle

[Bekijk de kerk op de kaart](http://127.0.0.1:3000/kaart/rd/193769.70/313535.09/1:380/1x1/0.43)

Vier schuine kijkrichtingen zijn gerenderd met dezelfde camera per fotobron en beide geometrieën. De PDOK-reconstructie bevat 448 driehoeken voor dit pand en stopt bij de toren ongeveer 5 m onder de gemodelleerde kapspits. De nieuwe versie herstelt de spits, verfijnt de kapovergangen en toont de vensters, het portaal en de getrapte steunberen. De historische noordfoto snijdt de torenspits af. In het oostzuidoostelijke beeld bedekken bomen en omliggende bebouwing een deel van de flank. [Oostzuidoostelijk aanzicht](https://www.kerkgebouwen-in-limburg.nl/files/11632/h239/08-wahlwiller-b.jpg)

Voor 630 geselecteerde AHN-punten binnen de zes lage dakdelen varieert de mediane absolute afwijking per dakdeel van 0,04 tot 0,08 m. De 15 geselecteerde meetpunten op de smalle spits geven een mediane absolute afwijking van 0,56 m. Hier is de contour ook op het fotomateriaal afgestemd.

Bij 1:1000 meet de lokale STL circa 30,93 × 21,22 × 22,94 mm. De STL op 1:100 meet circa 309,33 × 212,23 × 229,35 mm. GLB en STL’s bestaan elk uit één gesloten volume met 3.682 driehoeken. De objectieve controle op overhang boven 45° vond geen overschrijdingen boven het grondvlak. De V2- en V3-controles produceerden op beide schalen 0 mm³ steun. De generator produceerde bij een tweede run byte-identieke GLB, manifest en beide STL’s.

## Reproductie

Voer dit uit vanuit de hoofdmap van `nederprint-landmarks`.

```sh
node scripts/generate-sint-cunibertuskerk-wittem.mjs
```

Kaartlaag aan en uit vergeleken. Proefexport 1:1000 van 100 × 100 mm met V3 op 45° bevat de gehele kerk inclusief de spitstop, zonder eigen steunobject. Bambu Studio met een nozzle van 0,4 mm, lagen van 0,2 mm en steun uit gaf 115 lagen tot 23,0 mm zonder waarschuwingen. [Controlekaart](http://127.0.0.1:3000/kaart/rd/193769.70/313535.09/1:380/1x1/0.43)
