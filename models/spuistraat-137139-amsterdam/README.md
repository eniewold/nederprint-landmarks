# Magna Plaza, Amsterdam

Het voormalige Hoofdpostkantoor vervangt `NL.IMBAG.Pand.0363100012167578`. Het nulpunt ligt op RD (121158.08, 487422.72). X wijst naar het oosten en Y naar het noorden. De generator bouwt in gevelassen en draait het resultaat 72,68° terug naar RD. De vier bestaande meetpunten van de 3D Basisvoorziening blijven behouden. Het lokale maaiveld ligt rond NAP −0,27 m en de voet loopt 0,55 m door in de kaart.

## Gebouw

Aan de Nieuwezijds Voorburgwal staan twee torens met elk twee open verdiepingen naast de topgevel. De spitsen reiken in dit model tot 48,28 en 46,38 m boven maaiveld. Beide vleugels hebben acht raamassen met keldervensters, drie hoge lagen met boognissen en een rij dakkapellen. De entree heeft een brede luifel en een gebogen bovenlicht.

De Raadhuisstraat loopt schuin naar de hoek met de Spuistraat. Daar staan de tweede ingang en de achtkantige torenvoet met een open lantaarn en een peervormige spits op 55,24 m. De achtergevel volgt de verspringingen langs de Spuistraat. De wand tegen het buurpand is blind. De twee langskappen, de dwarskap en drie geribde glaskappen zijn afzonderlijk opgebouwd.

## Schaal en bronnen

De grondcontour volgt de BAG. Bewerking van 3DBAG © tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De dakopbouw is gereconstrueerd met het AHN en de PDOK-luchtfoto. Panoramafoto’s van de gemeente Amsterdam dienden als referentie voor de straatgevels. Zie de [bronnen in de catalogus](spuistraat-137139-amsterdam.json).

De torenprofielen, raamverdeling op minder zichtbare plekken en ornamenten zijn benaderingen. Voor schaal 1:1000 zijn de spitsen verdikt, de luifel ingekort en de raamopeningen als nissen uitgevoerd. Met de afschuiningen onder de lijsten en in de bogen kan het model zonder steunen worden gesneden. Fijne roeden, windvanen, opschriften en het interieur zijn weggelaten.

## Genereren en controleren

Voer `node scripts/generate-spuistraat-137139-amsterdam.mjs` uit vanuit de hoofdmap. Dit schrijft offline de GLB, het catalogusbestand en `spuistraat-137139-amsterdam-1-1000.stl`. Twee runs leverden bytegelijke bestanden.

- GLB en STL vormen elk één gesloten volume met 31.092 driehoeken, zonder losse of gedeelde randen tussen volumes. Manifold geeft `NoError`. De vijf kruisende boogparen geven samen genus 15.
- Geen overhangen steiler dan 45° ten opzichte van de verticale as boven de voet. Bambu Studio heeft de STL van 56,5 × 81,1 × 55,8 mm succesvol gesneden.
- De aanzichten zijn vanuit vier richtingen vergeleken met de 3D Basisvoorziening. Het verschil in grondoppervlak met de broncontour bedraagt circa 0,05 m² bij de hoekpilasters.
