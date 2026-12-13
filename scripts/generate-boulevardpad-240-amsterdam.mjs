// Boulevardpad 2–40 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181510",
  origin: [123388.68,486882.56],
  groundHeight: 45.103,
  groundSamplePoints: [[5.226,5.19],[13.46,-3.094],[-3.008,13.474],[5.971,5.931]],
  groundNapM: 2.113,
  parts: [
  {
    vertices: [
      [12.205,-20.811,-0.55],
      [-20.733,12.323,-0.55],
      [-12.203,20.805,-0.55],
      [13.085,-4.633,-0.55],
      [16.546,-8.133,-0.55],
      [20.733,-12.331,-0.55],
      [16.546,-8.133,11.499],
      [-11.835,20.434,-0.55],
      [-19.953,11.537,-0.55],
      [13.085,-4.633,11.497],
      [-11.835,20.434,11.481],
      [-19.953,11.537,12.943],
      [-19.953,11.537,11.471],
      [-11.835,20.434,12.914],
      [-20.733,12.323,12.937],
      [-12.203,20.805,12.911],
      [20.733,-12.331,11.502],
      [12.205,-20.811,11.491],
    ],
    faces: [
      [0,3,4],
      [4,5,0],
      [7,8,1],
      [1,2,7],
      [8,3,0],
      [3,8,7],
      [7,10,3],
      [9,3,10],
      [10,13,12],
      [11,12,13],
      [12,1,8],
      [12,11,14],
      [1,12,14],
      [3,9,4],
      [6,4,9],
      [2,15,10],
      [10,7,2],
      [13,10,15],
      [4,6,5],
      [16,5,6],
      [1,14,15],
      [15,2,1],
      [12,8,0],
      [0,17,12],
      [17,0,5],
      [5,16,17],
      [11,13,14],
      [15,14,13],
      [10,12,9],
      [6,9,17],
      [17,16,6],
      [12,17,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[20.737,-12.329],[-12.2,20.806]],
    margin: 0.44,
    bays: 16,
    entrance: 8,
    storeys: [[0.53,2.68,0.672],[3.87,5.51,0.65],[6.52,8.16,0.65],[9.17,10.8,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.44,
    sill: false,
    ledge: 3.2,
  },
  {
    line: [[-20.73,12.324],[12.208,-20.81]],
    margin: 0.44,
    bays: 16,
    entrance: -1,
    storeys: [[0.53,2.68,0.672],[3.87,5.5,0.65],[6.51,8.15,0.65],[9.16,10.79,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "boulevardpad-240-amsterdam",
  name: "Boulevardpad 2–40 (Amsterdam)",
  description: "Boulevardpad 2–40 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 16 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01272/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005803?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
