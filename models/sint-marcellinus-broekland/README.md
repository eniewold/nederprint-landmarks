# Sint Marcellinus in Broekland

De Sint-Marcellinuskerk aan Van Dongenstraat 10 is een gemeentelijk monument. Herman Kroes ontwierp de neogotische kerk in 1912. De uitbreiding met lage zijbeuken volgde in 1931. De naastgelegen pastorie heeft een eigen BAG-identificatie. Het kerkmodel omvat het lage tussenlid tot de grens van kerk-BAG-pand `0177100000204342`. [Parochie Heilig Kruis](https://parochieheiligkruis.nl/broekland-historie/), [Herbestemmingsadvies Museum Catharijneconvent](https://raalte.bestuurlijkeinformatie.nl/Document/View/70f46cbc-dd2e-4707-912e-9745fc3fcfe1), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0177100000204342).

Het BAG-oppervlak van de kerk is 688,75 m². De RD-oorsprong is [210354, 486436]. De lokale x-as loopt van de westtoren naar het driezijdig gesloten koor en is 68,61° gedraaid ten opzichte van RD-oost. Het mediane maaiveld rond het pand is 4,39 m NAP. De nokken van schip en dwarskap liggen rond 21,26 en 21,33 m NAP. Het hoogste AHN6-punt op de torenspits meet 40,97 m NAP. De modelspits eindigt op 41,03 m NAP. [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

De nieuwere lage zijbeuken, dwarskap, koor, sacristie, het achtkantige traptorentje en de lage kapellen zijn afzonderlijke bouwdelen met aansluitende dakvlakken. De steile steunberen steken boven de daken van de zijbeuken uit. Vier schuine aanzichten zijn gecontroleerd tegen de PDOK-gebouwgeometrie uit de kaart, schuine luchtfoto’s en gevelbeelden. De PDOK-mesh eindigt rond 19,85 m boven haar gebouwbasis. AHN6 en de foto’s geven de volledige toren en naaldspits. [Inspectierapport Monumentenwacht](https://raalte.bestuurlijkeinformatie.nl/Document/View/a6bb2f36-9866-440e-8126-d761af6785e1), [Luchtfoto](https://www.destentor.nl/salland/wat-moet-er-gebeuren-met-pareltje-van-broekland-twee-studenten-van-saxion-broeden-op-nieuw-leven-voor-kerk~a54a5272/179501599/), [Gevelbeelden](https://kerkfotografie.nl/heilige-marcellinus-broekland/).

Geschat zijn de exacte overgang tussen toren en spits, de detaillering van de traptoren en lage kapellen, de afmetingen en diepte van de gevelopeningen en de kleine dakkapellen. Torenuurwerk, galmgaten en sierbogen zijn vereenvoudigd tot blinde uitsparingen. Roeden, galmlamellen, windvaan en dunne ornamenten vervallen op deze schaal.

De STL op 1:1000 meet 36,3 × 24,7 × 37,5 mm en begint met een vlakke basis op Z = 0 mm. De generator controleert dat de mesh één gesloten volume zonder tunnels vormt en dat er buiten de bodemplaat geen steunvereisende vlakken voorkomen.

```powershell
node scripts/generate-sint-marcellinus-broekland.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.36302/6.19987/200/1x1/0).

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
