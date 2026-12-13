# Maagdenhuis (Amsterdam)

Vijf bogen omlijsten de entree. Een fronton, doorlopende vensternissen, afzonderlijke schilddaken, schoorstenen en vier lichtstraten geven de hofzijde en het Spui elk hun eigen profiel.

## Plaats en opbouw

Het model vervangt `NL.IMBAG.Pand.0363100012167925`. Het nulpunt is RD (121152.66, 486850.68) op maaiveld (circa NAP 0.766 m). De generator werkt in lokale gevelassen en draait de geometrie -165.8° om de verticale as. Na export wijst X naar het oosten en Y naar het noorden. De meetpunten voor de kaart zijn behouden. Het hoogste punt ligt op 30.25 m boven het lokale peil. De voet steekt 0,55 m in de ondergrond.

## Aannames en weggelaten onderdelen

De stand van de schoorstenen en de schuine lichtstraten is uit het hoogtebeeld afgeleid. Het beeldhouwwerk in het fronton en het hekwerk op het plein zijn weggelaten. Glas, raamroeden, opschriften en interieur zijn niet afzonderlijk uitgevoerd. Raamdiepten en de profilering van de lijsten zijn geschat voor schaal 1:1000. De schuine dagkanten beperken de overhang.

## Bestanden en controle

Voer `node scripts/generate-spui-21-amsterdam.mjs` uit vanuit de hoofdmap. De generator gebruikt de lokale bouwstenen uit `amsterdam-gevels.mjs` en `efteling-kit.mjs`. De invoer bestaat uit vaste maten. De uitvoer is offline reproduceerbaar.

- [Kaartmodel](spui-21-amsterdam.glb), [catalogus en bronlinks](spui-21-amsterdam.json) en [printbestand](spui-21-amsterdam-1-1000.stl).
- Op schaal 1:1000 meet de STL 45,5 × 56,9 × 30,8 mm. De geometrie telt 10724 driehoeken en vormt één gesloten volume met genus 0. Manifold geeft `NoError`.
- De grondcontour is op de luchtfoto gecontroleerd. De vier schuine aanzichten zijn vergeleken met het vorige landmark en de PDOK-reconstructie. De straatbeelden tonen de bereikbare gevels.
- Beide exports zijn gecontroleerd op gesloten randen en overhang tot 45° ten opzichte van de verticale as. Twee runs leverden bytegelijke bestanden. Bambu Studio heeft de STL gesneden.

## Bronnen

Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De reconstructie gebruikt de BAG-contour, het AHN voor de hoogtes en de PDOK-luchtfoto voor de dakvormen. Panoramafoto’s van de gemeente Amsterdam dienden als visuele referentie.
