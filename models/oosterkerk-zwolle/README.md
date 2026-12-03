# Oosterkerk (Zwolle)

De Oosterkerk aan de Bagijnesingel 17A is de eclectische Doleantiekerk uit 1888 van J.W. en C.W. Meijer (rijksmonument 41548). Het model bevat de kerkzaal, de voormalige pastorie en het aangesloten zalencentrum Bagijnehof. De kerkelijke gemeente rekent deze drie bouwdelen tot het huidige complex.

## Inmeting en modelopbouw

- RD-oorsprong `[203576, 503133]`. De lokale x-as draait 49,10° vanaf RD-oost en loopt van de voorgevel langs de kerkzaal. De grondpunten liggen buiten de drie vervangingspanden.
- Het model vervangt de BAG-panden `0193100000026109` (kerk en toren, 461,27 m²), `0193100000006722` (voormalige pastorie en aansluitingen, 190,25 m²) en `0193100000006758` (Bagijnehof, 171,79 m²). De overeenkomstige oppervlakten op het horizontale modelvlak zijn 461,03 m², 189,79 m² en 164,61 m². De voetafdruk raakt de overige nabijgelegen BAG-panden niet.
- Het maaiveld ligt op 1,67 m NAP volgens AHN6. De nok van de kerkzaal ligt op 19,02 m NAP. De hoogste AHN6-terugkaatsing is 43,511 m NAP. De modelspits eindigt op 42,64 m NAP, lokaal 40,97 m boven het maaiveld. Het hoogteverschil houdt het fijnste uiteinde van de spits printbaar.
- De omtrekken volgen de BAG en de PDOK-luchtfoto. Kappen van kerk, pastorie en zalencentrum zijn uit gemeten dakvlakken opgebouwd. De niveaus van de vierkante geveltoren zijn op de puntenwolk afgestemd. De ingesnoerde naaldspits, steunberen, rondboogvensters, galmgaten en twee ezelsrugportalen volgen de foto's.
- Geschat zijn de aansluiting tussen het lage entreevolume en het schilddak van Bagijnehof, delen van de minder goed zichtbare achtergevels, en de precieze breedtes, dieptes en posities van de geveldetails. Galmgaten en vensters zijn ondiepe nissen. De galerij van de toren is een doorlopend bouwdeel. Hekwerk en spitsornament zijn vanwege hun geringe doorsnede weggelaten.

## Controle

Vier renders vanuit NO, ZO, ZW en NW zijn vergeleken met de PDOK-reconstructie zoals geladen door de webshop en met schuine foto's. De reconstructie geeft de drie bouwvolumes en de onderbouw van de toren weer. In het model is de naaldspits uit de AHN-profielen en de foto's hersteld. De overgang naar Bagijnehof is met de luchtfoto en de gemeentefoto van de glazen entree gecontroleerd.

Het model vormt één gesloten lichaam met genus 0 en 6.196 driehoeken. De controle op neerwaartse vlakken boven de vlakke basis vond geen vlakken waarvoor steun nodig is. Op 1:1000 meet de STL circa 36,5 × 33,3 × 41,7 mm.

De generator geeft vanaf de hoofdmap van de modellenrepository dezelfde GLB, JSON en STL.

```powershell
node scripts/generate-oosterkerk-zwolle.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.51371/6.10279/200/1x1/0)

## Bronnen

- Rijksmonumentenregister, typering, architecten en bouwjaar. [Rijksmonument 41548](https://monumentenregister.cultureelerfgoed.nl/monumenten/41548)
- Gemeente Zwolle, monumentbeschrijving en bouwgeschiedenis. [Oosterkerk](https://www.zwolle.nl/erfgoed/oosterkerk)
- Protestantse Gemeente Zwolle, huidige bouwdelen en historische foto's van de gevel, bovenbouw en galmgaten. [Het kerkgebouw](https://heilige-huisjes.pknzwolle.nl/gebouwen-2/oosterkerk/het-kerkgebouw/)
- De kerkelijke gemeente, huidige foto's van Bagijnehof en de glazen ingang. [Zaalverhuur](https://adventskerk-oosterkerk.nl/oosterkerk-zaalverhuur/)
- Schuine gevelbeelden, waaronder RCE 20229899 en 20229900. [Beeldcollectie Oosterkerk Zwolle](https://commons.wikimedia.org/wiki/Category:Oosterkerk,_Zwolle)
- Pandgrenzen en referentiehoogten. [Kerk](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0193100000026109), [pastorie](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0193100000006722), [Bagijnehof](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0193100000006758), [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
