// Prins Hendrikkade 154 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182750",
  origin: [122296.34,487338.17],
  groundHeight: 45.517,
  groundSamplePoints: [[5.08,5.473],[4.445,6.065],[5.715,4.881],[5.796,6.242]],
  groundNapM: 2.527,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [2.8344,5.6724,11.1131],
      [-3.5912,-1.3501,11.4333],
      [-2.0092,-2.1601,14.7752],
      [-2.0092,-2.1601,-0.55],
      [-3.5912,-1.3501,-0.55],
      [2.8344,5.6724,-0.55],
      [-5.9031,-3.8626,17.9904],
      [-3.5912,-1.3501,18.1357],
      [-5.9031,-3.8626,-0.55],
      [-2.3954,-5.1683,11.2897],
      [-2.3954,-5.1683,-0.55],
      [5.3864,3.315,11.7678],
      [4.235,4.3869,14.8214],
      [4.235,4.3869,-0.55],
      [5.3864,3.315,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,7],
      [4,3,8],
      [9,2,6],
      [8,3,10],
      [9,11,12],
      [13,14,10],
      [2,9,12],
      [13,10,3],
      [0,2,12],
      [13,3,5],
      [5,4,0],
      [0,4,1],
      [4,8,1],
      [1,8,7],
      [7,8,6],
      [2,1,7],
      [8,10,6],
      [6,10,9],
      [10,14,9],
      [9,14,11],
      [14,13,11],
      [11,13,12],
      [13,5,12],
      [12,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.429,3.302],[2.889,5.67]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.5,3.38,0.72],[4.22,6.12,0.58],[7.02,8.93,0.58],[9.83,11.73,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.65,
    sill: true,
    ledge: 3.94,
    top: {"center":1.74,"width":2.39,"peak":15.5,"eave":12.5,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prins-hendrikkade-154-amsterdam",
  name: "Prins Hendrikkade 154 (Amsterdam)",
  description: "Prins Hendrikkade 154 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_04086/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004577?volgnummer=2"],
});
