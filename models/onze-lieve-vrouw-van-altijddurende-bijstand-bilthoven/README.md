# Onze Lieve Vrouw van Altijddurende Bijstand (Bilthoven)

De rooms-katholieke kerk aan de Gregoriuslaan 8 is een gemeentelijk monument. H. Kroes & Zn. ontwierpen de kerk in de stijl van de Amsterdamse School. De bouw vond plaats in 1925–1926 en de kerk werd in mei 1926 gewijd. De parochie werd in 1923 opgericht.

## Inmeting en modelopbouw

- RD-oorsprong `[143643, 460835]`. De lokale x-as draait −66,48° vanaf RD-oost en loopt van de voorgevel naar het koor.
- Het model vervangt kerk- en torenpand `0310100000673124` van 922,63 m². De modeldoorsnede bij de basis bedekt daarvan 917,87 m² en overlapt de pastorie niet. De pastorie aan de Gregoriuslaan 6 vormt een zelfstandig pand met ID `0310100000673123`. De kerkzijde van de verbindingsgang valt binnen het gemodelleerde pand.
- De AHN6-rasters bevatten op deze plek geen hoogtewaarden. AHN5 levert de grondhoogte van 5,87 m NAP, een nokhoogte van circa 23,1 m NAP voor het schip en 22,7 m NAP voor het dwarsschip. De vieringlantaarn reikt tot circa 31,2 m NAP. De hoogste retour bij de torenbekroning is 41,853 m NAP. De eigenlijke modelkap sluit op 39,60 m NAP zonder metalen bekroning.
- De gebogen daken zijn met aaneensluitende schuine vlakken uit de gemeten dakprofielen opgebouwd. Het model bevat het schip, het dwarsschip, het veelhoekige koor, de lagere bouwdelen, het huidige voorportaal, het tentdak met achtkante vieringlantaarn en de asymmetrische klokkentoren met paddenstoeldak. De hoge boogvensterreeksen, klokvlakken en torenopeningen zijn ondiepe nissen.
- Geschat zijn de overgang tussen de gemeten torenkap en zijn uiteinde, de exacte breedtes en dieptes van de vensters, enkele dakranden en delen van de lagere aansluitingen. Het glazen voorportaal is een gesloten volume met drie lage topjes. Bekroningen, wijzers, lamellen en kleine decoratieve delen zijn wegens hun geringe doorsnede vereenvoudigd of weggelaten.

## Controle

Vier renders vanuit NO, ZO, ZW en NW zijn vergeleken met de PDOK-reconstructie zoals geladen door de webshop en met schuine gevelbeelden. De huidige voorzijde en de toren en lantaarn zijn gecontroleerd op foto's van Wendingen. De achterzijde is gecontroleerd met de actuele luchtfoto, de oorspronkelijke bouwdoorsnede en een historische opname uit de collectie van Wendingen.

Het model bestaat uit één gesloten lichaam met genus 0 en 2.776 driehoeken. De controle op neerwaartse vlakken boven de vlakke basis vond geen vlakken waarvoor steun nodig is. Op 1:1000 meet de STL circa 42,2 × 28,5 × 34,5 mm.

```powershell
node scripts/generate-onze-lieve-vrouw-van-altijddurende-bijstand-bilthoven.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.13560/5.22132/200/1x1/0)

## Bronnen

- Gemeente De Bilt, monumentenoverzicht met Gregoriuslaan 6–8. [Welstandsnota](https://www.debilt.nl/fileadmin/bestanden/Bouwen_en_wonen/Welstandsnota_2013.pdf#page=68)
- Gemeentehistorie, bouwjaar, pastorie en het latere voorportaal. [Historische Kring De Bilt](https://historischekringdebilt.nl/onze-lieve-vrouw-van-altijddurende-bijstand/), [Online Museum De Bilt](https://www.onlinemuseumdebilt.nl/onze-lieve-vrouwe-van-altijddurende-bijstand/)
- Architectuur, toren en dakdetails in foto's van Richard Keijzer en Gert-Jan Lobbes. [Wendingen](https://items.amsterdamse-school.nl/details/objects/281)
- Bouwdoorsneden en plattegrond, oorspronkelijk gemeentelijk bouwdossier BV 68/25, afbeeldingen 158–159. [De Utrechtse heuvelrug](https://www.dbnl.org/tekst/gron052utre02_01/gron052utre02_01_0005.php)
- Pandgrenzen, hoogten en luchtfoto. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0310100000673124), [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
