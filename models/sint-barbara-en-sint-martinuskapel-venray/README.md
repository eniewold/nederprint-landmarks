# Sint-Barbara en Sint-Martinuskapel

Veldkapel aan de Overloonseweg bij de aansluiting met de Spurkt in Venray (51,54794° N, 5,96985° O). Jan Poels stichtte de kapel in 1920 volgens de lokale erfgoedstichting en de BAG. De gemeentelijke kapellenlijst vermeldt 1921.

## Model en ligging

- Slug `sint-barbara-en-sint-martinuskapel-venray`. Vervangt uitsluitend BAG-pand `0984100001150594`.
- RD-oorsprong `[195414.515097, 395603.186062]`, met de lokale lengteas op +63,68° van RD-oost. De ingang ligt aan de zuidwestkop. Laagste terreinanker in AHN +20,2807 m NAP, bodem 0,50 m lager. De zes bijbehorende punten zijn op het exacte PDOK-appterrein gecontroleerd. De app gebruikt de laagste gevonden terreinhoogte van +64,4771 m ellipsoïdaal.
- De BAG beslaat 7,0491 m². De modelprojectie dekt 99,999% en steekt 0,189 m² buiten die contour uit bij de dakranden, kopgevelschouders en lage drempel. De dichtstbijzijnde BAG-buur ligt ruim 32 m verder.
- De beide dakvlakken volgen de BAG / 3D BAG-omtrek en gemeten nok rond +23,49 m NAP, met de op foto zichtbare verhoogde kopgevels en terugliggende flanken. De gemodelleerde stenen kruissokkel bereikt +23,89 m NAP. Die maat is afgeleid uit de verhouding op de voorgevelbeelden. De noordwestflank en het onderste deel van de achterwand zijn geïnterpreteerd uit plattegrond, zichtbare daklijn en luchtfoto. Er zijn geen onafhankelijke schuine achterfoto’s gevonden.
- De 22 driehoeken van het exacte app-PDOK-volume vatten het zadeldak, maar missen dubbele spitsboog, hoeklisenen en opgehoogde stenen koppen. Daarom is er ondanks het kleine profiel een eigen model. Bij 21 van de 28 AHN-DSM-rastercellen liggen de hoogtes boven +24,1 m NAP door vermoedelijke bomen. Op zes gedeelde cellen onder die grens vallen beide modellen binnen 1 m van de meting. De afwijking gemiddeld in absolute waarde is 0,35 m voor het maatmodel en 0,44 m voor PDOK. De cellen zijn onvoldoende voor afzonderlijke controle van alle dakdetails.
- Het portaal is als diepe, dubbele blinde uitsparing gevormd en heeft een naar binnen aflopende bovenzijde voor de print. De stenen top is licht verdikt. Het fijn uitgevoerde metalen kruis en hekwerk, steenvoegen, losse erfobjecten en begroeiing staan buiten het model.

## Bestanden en printcontrole

| Bestand | Afmeting of functie |
| --- | --- |
| `sint-barbara-en-sint-martinuskapel-venray.glb` | Z-hoogte van -0,50 tot +3,6093 m in lokaal modelstelsel |
| `sint-barbara-en-sint-martinuskapel-venray.json` | Plaatsing, terreinankers en BAG-vervanging |
| `sint-barbara-en-sint-martinuskapel-venray-1-1000.stl` | 3,240 × 2,310 × 4,109 mm |
| `sint-barbara-en-sint-martinuskapel-venray-1-100.stl` | 32,402 × 23,100 × 41,093 mm |

Alle drie de meshbestanden tellen 394 driehoeken en vormen één gesloten volume. Bij toetsing op 45° zijn er geen steile ondervlakken boven het bodemvlak. Simulaties met algoritmen V2 en V3 geven op beide schalen 0 mm³ steun bij 45° en 5 mm bruglimiet, ook met de hoek van de kaart. Herbouw met de generator reproduceerde de SHA-256 van elk van de vier bestanden.

## Bronnen

- [Stichting Kruisen en Kapellen Venray, inventarisnummer 58 en overzichtsfoto](https://kruisenenkapellenvenray.nl/directory/st-martinus-en-barbarakapel-overloonseweg-spurkt-venray/)
- [Gemeente Venray, bijlage 6 kapellen](https://repository.officiele-overheidspublicaties.nl/externebijlagen/exb-2018-19899/1/bijlage/exb-2018-19899.pdf#page=1)
- [Wikimedia Commons, schuine bronfoto vanaf de weg](https://commons.wikimedia.org/wiki/File:Veldkapel,_Overloonseweg-Spurkt_(Venray).jpg)
- [Kadaster BAG](https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0984100001150594), [3D BAG](https://3dbag.nl/en/viewer?rdx=195414.52&rdy=395603.19), [AHN](https://www.ahn.nl/dataroom) en [PDOK-luchtfotodata](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok)

De proefuitsnede bevat de gehele kapel met de 3MF zonder steundelen voor het landmark. Bambu Studio maakte 21 lagen tot 4,2 mm zonder steun of waarschuwing. [Controlekaart](http://127.0.0.1:3000/kaart/rd/195414.19/395603.68/1:380/1x1/0.46)
