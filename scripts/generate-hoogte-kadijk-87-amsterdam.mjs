// Hoogte Kadijk 87 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180508",
  origin: [123003.32,486866.61],
  groundHeight: 44.687,
  groundSamplePoints: [[3.989,6.622],[2.984,7.228],[4.995,6.015],[4.531,7.521]],
  groundNapM: 1.697,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-3.2742,-5.4872,13.6175],
      [5.2522,4.2645,10.3543],
      [3.2551,5.4688,13.6117],
      [3.2551,5.4688,-0.55],
      [5.2522,4.2645,-0.55],
      [-3.2742,-5.4872,-0.55],
      [-5.3532,-4.2352,10.2297],
      [-5.3532,-4.2352,-0.55],
      [-1.3349,-6.6626,10.448],
      [-1.3349,-6.6626,-0.55],
      [1.2346,6.6912,10.3207],
      [1.2346,6.6912,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [8,1,0],
      [5,4,9],
      [2,10,6],
      [7,11,3],
      [4,3,1],
      [1,3,2],
      [7,5,6],
      [6,5,0],
      [5,9,0],
      [0,9,8],
      [9,4,8],
      [8,4,1],
      [3,11,2],
      [2,11,10],
      [11,7,10],
      [10,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.306,-4.249],[-1.284,-6.673]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.75,0.507],[4.38,6.76,0.507],[7.77,10.14,0.507]],
    depth: 0.41,
    arch: 0,
    crown: 11.06,
    sill: false,
    ledge: 3.99,
    top: {"center":2.35,"width":3.62,"peak":14.17,"eave":10.91,"form":"tuit","depth":0.17},
  },
  {
    line: [[5.303,4.253],[1.281,6.678]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.58,0.507],[3.77,5.32,0.507],[6.33,7.87,0.507],[8.88,10.43,0.507]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-87-amsterdam",
  name: "Hoogte Kadijk 87 (Amsterdam)",
  description: "Hoogte Kadijk 87 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_00641/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003592?volgnummer=2"],
});
