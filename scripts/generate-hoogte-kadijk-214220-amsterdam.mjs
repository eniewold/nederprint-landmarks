// Hoogte Kadijk 214–220 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180619",
  origin: [123073.75,486794.99],
  groundHeight: 45.75,
  groundSamplePoints: [[3.31,5.697],[0.915,7.091],[5.705,4.303],[3.838,6.605]],
  groundNapM: 2.76,
  parts: [
  {
    vertices: [
      [-2.161,7.317,-0.55],
      [7.417,1.741,-0.55],
      [2.148,-7.312,-0.55],
      [-7.432,-1.737,-0.55],
      [7.417,1.741,10.08],
      [-2.161,7.317,10.089],
      [2.148,-7.312,10.068],
      [-7.432,-1.737,10.078],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.42,1.742],[-2.159,7.319]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.13,0.632],[4.32,6.36,0.632],[7.37,9.4,0.632]],
    depth: 0.41,
    arch: 0,
    crown: 10.04,
    sill: false,
    ledge: 3.65,
  },
  {
    line: [[-7.43,-1.735],[2.15,-7.311]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.13,0.632],[4.32,6.35,0.632],[7.36,9.39,0.632]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-214220-amsterdam",
  name: "Hoogte Kadijk 214–220 (Amsterdam)",
  description: "Hoogte Kadijk 214–220 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_00622/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003592?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
