# Burgerweeshuis (Amsterdam)

De schuine rooilijn, de afzonderlijke kappen van de hofvleugels en de vensterreeksen rond de binnenplaatsen zijn opnieuw uitgewerkt.

## Plaats en opbouw

Het model vervangt `NL.IMBAG.Pand.0363100012168198`. Het nulpunt is RD (121177.3, 487046.1) op maaiveld (circa NAP 0.766 m). De generator werkt in lokale gevelassen en draait de geometrie -115.6° om de verticale as. Na export wijst X naar het oosten en Y naar het noorden. De meetpunten voor de kaart zijn behouden. Het hoogste punt ligt op 18.32 m boven het lokale peil. De voet steekt 0,55 m in de ondergrond.

## Aannames en weggelaten onderdelen

De binnenring volgt de open binnenplaats inclusief haar smalle uitloper. De lage verbindingsstukken en de nokken boven het onregelmatige hof zijn vereenvoudigd. De poorten zijn blinde nissen. Het model geeft de bebouwing van de gebruikte meetbeelden weer en loopt niet vooruit op verbouwingen. Glas, raamroeden, opschriften en interieur zijn niet afzonderlijk uitgevoerd. Raamdiepten en de profilering van de lijsten zijn geschat voor schaal 1:1000. De schuine dagkanten beperken de overhang.

## Bestanden en controle

Voer `node scripts/generate-gedempte-begijnensloot-1-amsterdam.mjs` uit vanuit de hoofdmap. De generator gebruikt de lokale bouwstenen uit `amsterdam-gevels.mjs` en `efteling-kit.mjs`. De invoer bestaat uit vaste maten. De uitvoer is offline reproduceerbaar.

- [Kaartmodel](gedempte-begijnensloot-1-amsterdam.glb), [catalogus en bronlinks](gedempte-begijnensloot-1-amsterdam.json) en [printbestand](gedempte-begijnensloot-1-amsterdam-1-1000.stl).
- Op schaal 1:1000 meet de STL 106,1 × 82,4 × 18,9 mm. De geometrie telt 18720 driehoeken en vormt één gesloten volume met genus 1. Manifold geeft `NoError`.
- De grondcontour is op de luchtfoto gecontroleerd. De vier schuine aanzichten zijn vergeleken met het vorige landmark en de PDOK-reconstructie. De straatbeelden tonen de bereikbare gevels.
- Beide exports zijn gecontroleerd op gesloten randen en overhang tot 45° ten opzichte van de verticale as. Twee runs leverden bytegelijke bestanden. Bambu Studio heeft de STL gesneden.

## Bronnen

Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De reconstructie gebruikt de BAG-contour, het AHN voor de hoogtes en de PDOK-luchtfoto voor de dakvormen. Panoramafoto’s van de gemeente Amsterdam dienden als visuele referentie.
