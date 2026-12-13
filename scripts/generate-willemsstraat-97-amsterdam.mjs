// Willemsstraat 97 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169432",
  origin: [120719.33,488248.22],
  groundHeight: 43.269,
  groundSamplePoints: [[-1.017,4.424],[-2.27,4.159],[0.235,4.688],[-1.234,5.451]],
  groundNapM: 0.279,
  parts: [
  {
    vertices: [
      [3.245,-2.484,-0.55],
      [-1.731,-3.684,-0.55],
      [-3.243,2.584,-0.55],
      [1.768,3.644,-0.55],
      [2.017,2.608,-0.55],
      [-3.011,1.621,-0.55],
      [-3.011,1.621,12.979],
      [-1.731,-3.684,12.98],
      [-3.243,2.584,11.055],
      [2.017,2.608,13.07],
      [1.768,3.644,11.004],
      [3.245,-2.484,13.071],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [5,4,1],
      [6,5,1],
      [1,7,6],
      [8,2,5],
      [5,6,8],
      [3,10,4],
      [9,4,10],
      [2,8,10],
      [10,3,2],
      [7,1,0],
      [0,11,7],
      [4,9,0],
      [11,0,9],
      [6,9,10],
      [10,8,6],
      [6,7,9],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.767,3.632],[-3.244,2.574]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.82,0.557],[4.01,5.8,0.557],[6.81,8.59,0.557],[9.6,11.38,0.557]],
    depth: 0.41,
    arch: 0,
    crown: 12.02,
    sill: false,
    ledge: 3.34,
  },
  {
    line: [[-1.732,-3.696],[3.245,-2.495]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.06,0.557],[4.25,6.26,0.557],[7.27,9.29,0.557],[10.3,12.32,0.557]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-97-amsterdam",
  name: "Willemsstraat 97 (Amsterdam)",
  description: "Willemsstraat 97 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00232/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
