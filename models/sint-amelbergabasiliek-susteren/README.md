# Sint-Amelbergabasiliek (Susteren)

De romaanse kruisbasiliek aan het Salvatorplein was de stiftskerk van Susteren. De kern dateert uit de tweede helft van de elfde eeuw. Het huidige dubbele torenfront kreeg zijn vorm bij de ingrijpende restauratie aan het eind van de negentiende eeuw. Oorlogsschade werd in 1948 hersteld. De kerk is rijksmonument 34947 en kreeg in 2007 de status van basiliek. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/34947), [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/susteren/amelberga-basiliek)

## Bestanden

- `sint-amelbergabasiliek-susteren.glb` bevat één verbonden `building:kerk`-node in meters.
- `sint-amelbergabasiliek-susteren.json` koppelt het model aan BAG-pand `1711100000017106`.
- `sint-amelbergabasiliek-susteren-1-100.stl` en `sint-amelbergabasiliek-susteren-1-1000.stl` zijn binaire printbestanden in millimeters, met de onderste laag op Z=0.
- `scripts/generate-sint-amelbergabasiliek-susteren.mjs` bevat de maatvoering en genereert de GLB, het catalogusitem en beide STL’s.

## Positie en onderdelen

De RD-oorsprong `[187511, 341376]` ligt op het terreinanker van NAP +31,585 m. De X-as loopt langs het schip van het westwerk naar het koor onder −22,68° ten opzichte van RD-oost. De voet loopt 0,64 m onder het terreinanker. De twee vierkante westtorens hebben eigen piramidedaken en delen een lager tussenlid. De westgevel heeft een rondboogportaal, een biforium, een wijzerplaat en blindbogen. De torengeledingen hebben afzonderlijke paren galmnissen en lijsten.

De kappen bestaan uit dakvlakken op de afzonderlijke contouren van hoofdschip, zijbeuken, transept, koor, sacristie en buitenkrocht. De halfronde apsis heeft een eigen kegelvormig dak en drie rondboogvensters. Het lage kruisvormige dak van de buitenkrocht loopt door naar een middenvoorsprong aan de oostgevel. Het model bevat de zuidelijke zijingang, de steunberen tegen het transept en de twee ventilatieopstanden bij de sacristie.

## Schattingen en vereenvoudiging

BAG, 3D BAG en AHN5 leveren de plattegrond, hoofddaken en hoogten. De afzonderlijke torentoppen liggen op circa NAP +59,21 en +59,11 m. De ronding van de apsiskap, vensterposities, nisdieptes, blindbogen, wijzerplaat en uitkragingen zijn geschat uit de foto’s. De torenspitsen eindigen op een klein vlak voor de print. De fijne kruisen, windvaan en kleine dakluiken blijven onder de printmaat. De tralies, stenen voegpatronen en grafmonumenten rondom horen bij de details buiten de modelgeometrie.

## Controle

De GLB en beide STL’s zijn gesloten en hebben nul facetten boven de 45°-overhanggrens. V2 en V3 berekenen op beide schalen 0,0 mm³ steun. De modelvoet dekt 99,93% van het BAG-pand. Van 3.500 bruikbare AHN-DSM-metingen ligt 90,49% binnen 1 m en 93,69% binnen 2 m van de modelhoogten. Vier schuine fotohoeken zijn vergeleken met de rechtstreeks uit de webshop uitgelezen PDOK-reconstructie.

## Bronnen

- [Rijksmonumentenregister 34947](https://monumentenregister.cultureelerfgoed.nl/monumenten/34947) en [RCE, Het klooster van Susteren](https://www.cultureelerfgoed.nl/site/binaries/site-content/collections/documents/2021/01/01/het-klooster-van-susteren/NAR%2B73_Het%2Bklooster%2Bvan%2BSusteren.pdf#page=36).
- [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/susteren/amelberga-basiliek), [Museum ’t Stift](https://www.museumstiftsusteren.nl/de-basiliek.html) en [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Amelbergabasiliek,_Susteren).
- [BAG via PDOK](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items), [AHN](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1711100000017106) en [orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

De 3D-kaart toont beide torens en de halfronde apsis met het landmark ingeschakeld. De standaard proefexport op 1:1000 bevat precies één kerkobject zonder steun binnen de uitsnede van 100 × 100 mm. Bambu Studio maakte 141 lagen zonder steun of waarschuwing. [Controlekaart](http://127.0.0.1:3000/kaart/rd/187510.69/341376.22/1:380/1x1/0.36)
