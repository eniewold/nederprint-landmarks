# Kapel O.L.Vrouw van Altijddurende Bijstand (Wijnandsrade)

Mariakapel bij Vink 9 in buurtschap Vink, gemeente Beekdaelen. Buurtbewoners stichtten de kapel in 1930. Het oorspronkelijke kapelletje werd al vroeg het voorportaal van de grotere natuurstenen kapel erachter. Het hoofdgebouw heeft een vierzijdige lage tentkap. Het portaal heeft een eigen steil zadeldak met een bordes en drie treden. De oost- en westgevel hebben elk twee hoge rondboogvensters. Het ooggetuigenverslag uit 2007 en Kerkgebouwen in Limburg bevestigen 1930. Het bouwjaar 1900 in de BAG is als administratieve bronwaarde beschouwd.

## Ligging en maatvoering

- RD-oorsprong `[188937, 323735]`. De lokale +X-as volgt de portaalnok naar de zuidelijke ingang, op −89,65° vanaf RD-oost. Slug `kapel-olvrouw-van-altijddurende-bijstand-wijnandsrade`. Vervangt uitsluitend `NL.IMBAG.Pand.0951100000002579`.
- De vijf terreinankers zijn vergeleken met AHN-DTM en het echte app-terrein. De laagste hoogte is +115,3980 m NAP respectievelijk +161,0584 m ellipsoïdaal. De onderkant ligt 0,43 m onder dit plaatsingspeil. De tentkap reikt tot +119,56 m NAP, de portaalnok tot +118,61 m NAP. De tentkap is uit vier dakvlakken opgebouwd, de portaalnok en traptreden zijn uit foto’s en hoogtemetingen geschat.
- De modelprojectie dekt 100% van 22,975 m² BAG, tegenover 95,858% voor app-PDOK. Ongeveer 8,188 m² buiten de BAG-grens komt uit het bordes, de lage voorste treden en overstekken. Er is geen overlap met andere BAG-panden. De dichtstbijzijnde buur ligt 15,19 m van het model.
- Van 88 DSM-cellen liggen er 43 boven +119,90 m NAP. Die hoge retouren corresponderen met lindebladeren en takken boven de kapel. Op de 31 bruikbare cellen van het hoofdvolume vallen beide modellen binnen 1 m. De gemiddelde absolute hoogteafwijking is 0,195 m voor het maatmodel en 0,227 m voor app-PDOK. Op alle 45 gedeelde cellen onder de hoogtefilter is dit 0,435 m en 0,351 m. De afwijking rond het voorportaal komt deels van muur- en tredecellen naast de geprononceerde dakkanten. De scherpe portaalnok en de ingangsopening volgen de schuine foto’s.
- De achtergevel is als blind gemodelleerd. Op buitenfoto’s is deze deels verscholen achter bomen. Interieurfoto’s van de altaarwand, BAG en luchtfoto ondersteunen de gesloten hoofdvorm. De diepere gedrukte portaalnis is voor steunvrij printen beperkt tot 0,87 m van de werkelijke portiekdiepte van circa 2,05 m. Het dunne hek, het metalen nokkruisje, de tekst boven de deur, glasroeden en losse plantenpotten zijn op deze schaal weggelaten.

## Printcontrole en reproductie

| Uitvoer | Afmeting of functie |
| --- | --- |
| `kapel-olvrouw-van-altijddurende-bijstand-wijnandsrade.glb` | Eén gesloten volume, 478 driehoeken, metermaat |
| `kapel-olvrouw-van-altijddurende-bijstand-wijnandsrade.json` | Plaatsing, terreinankers, BAG-vervanging en bronnen |
| `kapel-olvrouw-van-altijddurende-bijstand-wijnandsrade-1-1000.stl` | 8,314 × 4,837 × 4,592 mm |
| `kapel-olvrouw-van-altijddurende-bijstand-wijnandsrade-1-100.stl` | 83,143 × 48,375 × 45,920 mm |

De GLB en beide STL’s hebben nul neerwaartse facetten steiler dan 45° boven de bodem. V2 en V3 berekenen op beide schalen 0 mm³ steun bij 45° en 5 mm bruglimiet, inclusief de kaartrotatie. De tweede uitvoering van de generator reproduceerde alle vier de SHA-256-hashes.

```powershell
node scripts/generate-kapel-olvrouw-van-altijddurende-bijstand-wijnandsrade.mjs --out draft-models
```

## Bronnen

- [Heemkundevereniging Vrienden van Wijnandsrade, De Mariakapel op de Vink](https://vriendenvanwijnandsrade.nl/kapellen-en-kruizen/) en [interview met Gerda Mennens-L’Ortye, p. 56](https://vriendenvanwijnandsrade.nl/wp-content/uploads/2025/02/bulletin39.pdf#page=56)
- [Kerkgebouwen in Limburg, architectuur en buitenfoto’s](https://www.kerkgebouwen-in-limburg.nl/kerken/vink-wijnandsrade/kapel-olvrouw-van-altijddurende-bijstand-vink)
- [Wikimedia Commons, schuine voor- en zijfoto’s](https://commons.wikimedia.org/wiki/Category:Onze-Lieve-Vrouw-van-Altijddurende-Bijstandkapel_(Vink))
- [Fotoarchief Chris Willems, foto’s 31](https://wegkruisen-chriswillems.nl/Beekdaelen%20Wijnandsrade.htm)
- [Kadaster BAG](https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0951100000002579), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0951100000002579), [AHN](https://www.ahn.nl/dataroom) en [PDOK-luchtfotodata](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok)

Kaartlaag aan en uit vergeleken. Proefexport 1:1000 van 100 × 100 mm met V3 op 45° bevat de volledige kapel en zijn dakpunt, zonder eigen steunobject. Bambu Studio met een nozzle van 0,4 mm, lagen van 0,2 mm en steun uit gaf 23 lagen tot 4,6 mm zonder waarschuwingen. [Controlekaart](http://127.0.0.1:3000/kaart/rd/188936.70/323735.20/1:380/1x1/0.38)
