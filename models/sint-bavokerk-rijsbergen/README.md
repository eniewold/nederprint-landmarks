# Sint-Bavokerk in Rijsbergen

Neogotische kerk aan de Sint Bavostraat 12. Volgens de parochie werd het huidige gebouw gebouwd tussen 1915 en 1918. De gemeentelijke monumentenlijst vermeldt de kerk onder 0879WN037. De modelvorm volgt het gebouw zoals het er staat. In september 2026 presenteerde Stichting Behoud Bavokerk een mogelijke herbestemming.

## Model

- `sint-bavokerk-rijsbergen.glb` gebruikt meters, Y omhoog en de node `building:kerk`. De lokale +X-as volgt het schip vanuit het koor naar de voorgevel op 124,27° vanaf RD-Oost. De RD-oorsprong ligt op (107288, 391972) en het plaatsingsniveau is NAP +7,82 m.
- `sint-bavokerk-rijsbergen.json` bevat de plaatsing, negen terreinmonsters rond de kerk en het ene te vervangen BAG-pand `0879100000002668`. De pandgrens omvat beide torens en de aangebouwde volumes.
- `sint-bavokerk-rijsbergen-1-1000.stl` is uit hetzelfde gesloten volume geëxporteerd. De STL meet 50,55 × 38,29 × 55,28 mm op 1:1000 en begint op Z = 0 mm.

Maak de bestanden opnieuw met `node scripts/generate-sint-bavokerk-rijsbergen.mjs` vanuit de hoofdmap van deze repository. Optioneel kan `--scale 2000` een STL op 1:2000 genereren.

## Bronnen en keuzes

De actuele BAG-omtrek bepaalt de voet. De AHN-profielen en 3D BAG-dakvlakken bepalen de hoofdassen en de hellende vlakken van het schip, dwarsschip, de zijbeuken met lagere dwarskappen en de veelhoekige koorsluiting. De nok van het schip ligt op NAP +30,57 m, de hoogste AHN-cel van de hoofdspits op NAP +62,40 m en die van de kleinere flankeerspits op NAP +31,14 m. De 3D BAG heeft voor de grote toren een vrijwel vlak bovenvlak tot NAP +41,52 m. De achtkantige hoofdspits is daarom gereconstrueerd uit de AHN-omhullende en bronfoto's. [BAG-3D](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0879100000002668) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

Uit de schuine foto's zijn de steunberen, het portaal, de nissen in de muren, de galmnisgroepen, de gemetselde hoeken en uurwerkomrandingen van de toren geschat. Uit metingen en foto's samen volgen de knik en precieze breedtes van de achtkantige hoofdspits en de kleinere flankeerspits. Venstermaaswerk, uurwerkwijzers, leien, torenkruisen en kleine dakopeningen zijn voor de schaal weggelaten. [Schuine bronfoto's](https://commons.wikimedia.org/wiki/Category:Sint_Bavo_(Rijsbergen)) · [Parochie Christus Koning](https://christuskoningzundert.nl/ontstaan-van/) · [Gemeentelijke monumentenlijst](https://www.zundert.nl/fileadmin/Zundert/Documenten/Monumenten/Monumentenlijst_Zundert_2023.pdf) · [Stichting Behoud Bavokerk](https://rijsbergendigitaal.nl/events/behoud-bavokerk-rijsbergen/)

## Controle

Vier schuine weergaven zijn vergeleken met de PDOK-gebouwtegel en referentiefoto's. De galerijnissen en vensters zijn blind uitgevoerd. De gesloten mesh vormt één volume met 2.922 driehoeken, een vlakke grondzijde en geen ondervlakken waarvoor de geometriecontrole bij 45° steun rapporteert.

[Controlekaart](http://localhost:3000/kaart/51.51470/4.69982/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.51470/4.69982/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 2922 driehoeken zonder steungroepen.
