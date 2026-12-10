# Koninkrijkszaal van Jehovah’s Getuigen (Meppel)

Koninkrijkszaal aan het Jufferenpad, met het zadeldak van villa Avondrood boven de lage bakstenen aanbouw.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0119100000000943`. De terugvalhoogte voor het maaiveld is NAP +1,375 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-koninkrijkszaal-jehova-s-getuigen-meppel.mjs`.

## Bouwvorm en bronnen

De Meppeler kerkenvisie toont de entree in de lage aanbouw en de oorspronkelijke dienstwoning met zijramen en dakkapel. Het zadeldak, de dakkapel en het platte dak volgen LoD2.2 en AHN4 en AHN6. De gevelindeling is naar de foto’s geschematiseerd. Het afzonderlijke gebouw naast de zaal heeft een ander BAG-nummer. De hoogste voor het model gebruikte AHN-cel ligt op NAP +11,171 m. De modeltop ligt op NAP +11,170 m, 9,79 m boven het BAG-maaiveld.

De fijne decoratieve houtdelen, de naamplaat en het hekwerk zijn op deze schaal weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0119100000000943)
- [PDOK AHN4](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928)
- [Het Oversticht, Meppeler kerkenvisie met twee gevelbeelden](https://api1.ibabs.eu/publicdownload.aspx?id=8da4ec12-0a85-43cc-822f-67fc2120fbde&site=Meppel#page=31)
- [Ontdek Meppel, adres en gebouwnaam](https://ontdekmeppel.nl/leven-in-meppel/kerk-zingeving/koninkrijkszaal-van-jehovahs-getuigen/523/)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 83 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, zonder steunmateriaal, brim of printwaarschuwingen. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — De platte aanbouw naast het zadeldak en de dakkapel van de villa.
- ZO — Oostelijke kopgevel van de villa en de lange gevel met dakkapel.
- NO — De platte zijzalen en de overgang naar het dak van het woonhuis.
- NW — Aanbouw met de straatentree en hoge verticale vensterstroken.
