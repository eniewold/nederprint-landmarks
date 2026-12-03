# Sint-Jozefkerk in Enschede

De Sint-Jozefkerk aan Oldenzaalsestraat 115 is een neogotische driebeukige basiliek uit 1893–1894. Joseph Cuypers en Jan Stuyt ontwierpen de kerk. Rijksmonument 510630 omvat ook het zevenzijdige koor, de lagere zijbeuken, de doopkapel, de Mariakapel en de aanbouwen bij het koor. Het model vervangt BAG-pand `0153100000205918` met een grondvlak van 1.407,62 m². [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/510630), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0153100000205918).

De RD-oorsprong is [258275, 471790]. De lokale x-as loopt van de straatgerichte toren naar het koor, onder 157,74° ten opzichte van RD-oost. Het mediane maaiveld langs de buitengevels ligt op 42,85 m NAP. De nok van het schip ligt op circa 69,25 m NAP en die van de vijfhoekige doopkapel rond 52,6 m NAP. De hoogste bruikbare terugkeer op de slanke hoofdspits ligt in AHN6 op 101,39 m NAP en in AHN4 op 114,10 m NAP. De erfgoedgids noemt een torenhoogte van circa 77 m. De modelspits eindigt op 119,30 m NAP, 76,45 m boven het lokale maaiveld. [AHN](https://www.ahn.nl/), [Erfgoedgids Enschede](https://cultureelerfgoedenschede.nl/wp-content/uploads/2024/09/Bijlage-1b_-Samengevoegde-factsheets-religieus-erfgoed.pdf#page=10).

Het schip en koor sluiten aan op de lagere zijbeuken, kapellen en afzonderlijke aanbouwen. Schuine beelden bevestigen de achtkantige lantaarn, vier zeskantige hoektorentjes, de torentrap, de bekroning rond de vier klokplaten, de dakruiter en het ritme van de luchtbogen. De vier schuine modelaanzichten zijn vergeleken met de PDOK-gebouwgeometrie uit de kaart, de PDOK-luchtfoto en historische en actuele schuine exterieurfoto’s. De PDOK-gebouwgeometrie toont de toren met een open onderbroken bovenzijde. [RCE-beeldmateriaal](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/510630), [Historische luchtfoto en kerkgeschiedenis](https://cultureelerfgoedenschede.nl/basiliek-st-josef/), [Schuin torenbeeld](https://www.uitinenschede.nl/locaties/sint-josephkerk), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

De top van de hoofdspits boven de AHN-terugkeer en de top van de dakruiter op 83,05 m NAP zijn afgeleid uit de bronfoto’s. De hoogten en profielen van de hoektorentjes, kleinere dakdetails en achterste bijgebouwen zijn deels geschat, evenals de precieze positie en diepte van een aantal gevelopeningen. De luchtbogen gaan aan de onderzijde over in de daken van de zijbeuken voor een draagkrachtige afdruk. Gevelopeningen zijn blind en fijn metaalwerk, venstertraceringen en lamellen zijn weggelaten.

De STL op 1:1000 meet 68,9 × 30,1 × 77,2 mm en begint met een vlakke basis op Z = 0 mm. De generator controleert dat de mesh één gesloten volume zonder tunnels vormt en dat er buiten de bodemplaat geen steunvereisende vlakken voorkomen.

```powershell
node scripts/generate-sint-jozef-enschede.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.22450/6.89874/200/1x1/0).

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
