# Sint Theresiakerk (Boxtel)

De kerk van Lennisheuvel werd gebouwd in 1925 en ingezegend in 1926. De straatgevel met roosvenster, de zijtoren en de lage kapel vormen het herkenbare front. Het kerkgebouw is een zaalkerk. De dwarsbeuk en de vieringtoren bleven onderdeel van het oorspronkelijke ontwerp.

## Bestanden en plaatsing

- `sint-theresiakerk-boxtel.glb` bevat één gesloten gebouwvolume in meters, met Y omhoog.
- `sint-theresiakerk-boxtel.json` plaatst het model in RD en vervangt BAG-pand `0757100001441908`. De pastorie is een afzonderlijk BAG-pand en blijft op de kaart zichtbaar.
- `sint-theresiakerk-boxtel-1-1000.stl` is de binaire printversie in millimeters, met Z omhoog.

De lokale oorsprong ligt bij RD [150007, 398158] op maaiveld. De lengteas ligt 16,55° rechtsom van RD-oost en wijst naar de straatgevel. Het lokale grondvlak ligt op z = 0. De terreinhoogte wordt in de directe omgeving van de kerk bemonsterd.

Voer vanuit deze repo `node scripts/generate-sint-theresiakerk-boxtel.mjs` uit om de bestanden te reproduceren.

## Opbouw en maten

- Schip van vijf traveeën onder twee doorlopende dakvlakken, met afgeschuinde steunberen, spitsboogvensters en twee kleine lessenaardakkapellen.
- Lager koor met zadeldak, een platte achterbouw, de lage sacristie aan de pastoriezijde en de vijfzijdige Theresiakapel met omlopend schilddak.
- Straatportaal onder zadeldak met treden en een verdiept deurveld. De gevel heeft een verdiept roosvenster en twee kleine zijvensters.
- Zijtoren met een paar galmgaten en een klok per gevel. Het vierzijdige tentdak heeft een knik bij de voet.

BAG geeft de contouren. De nok van het schip ligt op NAP +24,52 m en die van het koor op NAP +19,77 m. Die maten volgen uit de 3D BAG-vlakken en zijn gecontroleerd tegen AHN-dwarsprofielen. De hoogste rastercel op de torenspits ligt op NAP +34,70 m. Het model trekt de door AHN gemeten dakvlakken door naar een spits op NAP +35,39 m. De torenkraag, dakknik, vensters, steunberen, dakkapellen, treden en het portaal zijn uit fotoverhoudingen geschat. Het fijnere maaswerk, metselwerk, de smalle gevelbekroning, de windhaan, uurwerkdetails en ijzeren hekken vallen onder de printmaat. De vensters en het portaal zijn uitgevoerd als blinde reliëfs met afgeschuinde bovenzijden.

## Geometriecontrole

De generator controleert dat de kerk uit één gesloten manifold bestaat en controleert het model op naar beneden gerichte vlakken boven de grens van 45°. De STL meet ongeveer 33,8 × 23,8 × 26,6 mm op 1:1000.

De kerk is in vier schuine aanzichten vergeleken met de PDOK-gebouwtegel en het fotomateriaal. De kaart toont de pastorie als afzonderlijk pand. De kaartpreview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De previewgeometrie was bytegelijk met en zonder opvulling en bevat geen steunonderdelen.

## Bronnen

- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3D BAG-pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0757100001441908) voor contour en dakvlakken.
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor hoogtes, omhullende van de toren en dakdetails.
- [Gemeentelijke inventaris BOX-103, gepubliceerd door Heemkunde Boxtel](https://heemkundeboxtel.nl/wp-content/uploads/m0087_omschrijving_fotoos.pdf) voor de beschrijving en de historische en kleurenfoto’s op pagina 3 en 4. De inventaris noemt de fotografen niet.
- [Dorpssite Lennisheuvel](https://www.lennisheuvel.nl/kerk) voor de bouwgeschiedenis en inzegening.

- [Schuine luchtfoto van Lennisheuvel in Brabants Centrum](https://www.brabantscentrum.nl/economie/economie/50486/drie-zonneparken-bij-lennisheuvel) voor de torenzijde en het koor, foto van Albert Stolwijk, gepubliceerd op 15 juni 2023.
