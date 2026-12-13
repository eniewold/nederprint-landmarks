// Alexanderstraat 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180651",
  origin: [123238.56,486314.54],
  groundHeight: 44.16,
  groundSamplePoints: [[-5.531,-3.681],[-4.749,-4.863],[-6.314,-2.498],[-6.407,-4.26]],
  groundNapM: 1.17,
  parts: [
  {
    vertices: [
      [-2.844,-5.302,-0.55],
      [-5.974,-0.571,-0.55],
      [2.825,5.3,-0.55],
      [5.973,0.584,-0.55],
      [4.34,-0.506,-0.55],
      [1.053,4.118,-0.55],
      [5.973,0.584,9.344],
      [2.825,5.3,8.651],
      [4.34,-0.506,15.291],
      [1.053,4.118,15.107],
      [-5.974,-0.571,13.994],
      [-2.844,-5.302,14.152],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [4,5,2],
      [0,5,4],
      [2,7,3],
      [6,3,7],
      [6,4,3],
      [4,6,8],
      [1,10,5],
      [9,5,10],
      [5,9,7],
      [7,2,5],
      [10,1,0],
      [0,11,10],
      [11,0,4],
      [4,8,11],
      [6,7,9],
      [9,8,6],
      [9,10,11],
      [11,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.97,-0.571],[-2.841,-5.301]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.86,0.608],[4.94,7.17,0.58],[8.07,10.29,0.58],[11.19,13.41,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.05,
    sill: true,
    ledge: 4.38,
  },
  {
    line: [[5.976,0.584],[2.829,5.301]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.74,0.608],[4.82,6.81,0.58],[7.71,9.7,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderstraat-8-amsterdam",
  name: "Alexanderstraat 8 (Amsterdam)",
  description: "Alexanderstraat 8 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/12/14/TMX7316010203-002857/pano_0010_000028/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002685?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
