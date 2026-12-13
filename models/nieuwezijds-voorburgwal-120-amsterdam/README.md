# Candida (Amsterdam)

De twee straatgevels hebben verschillende hoogtes. De hoek met het trappenhuis loopt langs de glasstroken omhoog tot boven de terugliggende dakvolumes.

## Plaats en opbouw

Het model vervangt `NL.IMBAG.Pand.0363100012168537`. Het nulpunt is RD (121257.68, 487605.98) op maaiveld (circa NAP 0.477 m). De generator werkt in lokale gevelassen en draait de geometrie 52° om de verticale as. Na export wijst X naar het oosten en Y naar het noorden. De meetpunten voor de kaart zijn behouden. Het hoogste punt ligt op 41.28 m boven het lokale peil. De voet steekt 0,55 m in de ondergrond.

## Aannames en weggelaten onderdelen

De glazen traptoren en de strookramen zijn opgedeeld in printbare vakken. De ronde aansluitingen zijn vereenvoudigd. De gedeelde zijmuren blijven grotendeels blind. Glas, raamroeden, opschriften en interieur zijn niet afzonderlijk uitgevoerd. Raamdiepten en de profilering van de lijsten zijn geschat voor schaal 1:1000. De schuine dagkanten beperken de overhang.

## Bestanden en controle

Voer `node scripts/generate-nieuwezijds-voorburgwal-120-amsterdam.mjs` uit vanuit de hoofdmap. De generator gebruikt de lokale bouwstenen uit `amsterdam-gevels.mjs` en `efteling-kit.mjs`. De invoer bestaat uit vaste maten. De uitvoer is offline reproduceerbaar.

- [Kaartmodel](nieuwezijds-voorburgwal-120-amsterdam.glb), [catalogus en bronlinks](nieuwezijds-voorburgwal-120-amsterdam.json) en [printbestand](nieuwezijds-voorburgwal-120-amsterdam-1-1000.stl).
- Op schaal 1:1000 meet de STL 28,7 × 26,4 × 41,8 mm. De geometrie telt 4246 driehoeken en vormt één gesloten volume met genus 0. Manifold geeft `NoError`.
- De grondcontour is op de luchtfoto gecontroleerd. De vier schuine aanzichten zijn vergeleken met het vorige landmark en de PDOK-reconstructie. De straatbeelden tonen de bereikbare gevels.
- Beide exports zijn gecontroleerd op gesloten randen en overhang tot 45° ten opzichte van de verticale as. Twee runs leverden bytegelijke bestanden. Bambu Studio heeft de STL gesneden.

## Bronnen

Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De reconstructie gebruikt de BAG-contour, het AHN voor de hoogtes en de PDOK-luchtfoto voor de dakvormen. Panoramafoto’s van de gemeente Amsterdam dienden als visuele referentie.
