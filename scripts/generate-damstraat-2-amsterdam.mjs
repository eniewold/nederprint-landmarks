// Damstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179140",
  origin: [121423.61,487276.41],
  groundHeight: 44.816,
  groundSamplePoints: [[1.489,2.804],[2.504,2.269],[0.474,3.339],[1.979,3.733]],
  groundNapM: 1.826,
  parts: [
  {
    vertices: [
      [-1.173,2.669,-0.55],
      [2.887,0.529,-0.55],
      [1.141,-2.702,-0.55],
      [-2.898,-0.521,-0.55],
      [0.909,1.571,-0.55],
      [2.18,0.901,-0.55],
      [-0.716,-1.7,-0.55],
      [2.18,0.901,12.381],
      [2.18,0.901,3.868],
      [2.074,0.667,4.121],
      [2.074,0.667,12.38],
      [0.822,1.396,4.022],
      [0.822,1.396,13.651],
      [-2.898,-0.521,10.441],
      [-0.716,-1.7,13.731],
      [1.141,-2.702,11.876],
      [2.887,0.529,11.679],
      [-1.173,2.669,10.524],
      [0.909,1.571,13.646],
      [0.909,1.571,3.829],
    ],
    faces: [
      [4,6,3],
      [3,0,4],
      [5,1,2],
      [5,6,4],
      [6,5,2],
      [7,8,9],
      [9,10,7],
      [11,12,10],
      [10,9,11],
      [13,3,6],
      [6,14,13],
      [1,16,2],
      [15,2,16],
      [13,0,3],
      [0,13,17],
      [8,7,16],
      [1,5,8],
      [8,16,1],
      [15,6,2],
      [6,15,14],
      [0,17,19],
      [19,4,0],
      [18,19,17],
      [4,19,5],
      [8,5,19],
      [19,18,11],
      [12,11,18],
      [10,12,14],
      [16,7,10],
      [14,15,10],
      [16,10,15],
      [9,8,11],
      [19,11,8],
      [12,18,17],
      [12,13,14],
      [13,12,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.89,0.54],[-1.17,2.68]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.25,2.86,0.72],[3.94,5.63,0.58],[6.53,8.23,0.58],[9.13,10.83,0.58]],
    depth: 0.26,
    arch: 0,
    crown: 11.75,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "damstraat-2-amsterdam",
  name: "Damstraat 2 (Amsterdam)",
  description: "Damstraat 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02274/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003189?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
