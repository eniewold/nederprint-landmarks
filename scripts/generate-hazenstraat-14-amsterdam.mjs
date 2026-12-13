// Hazenstraat 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174536",
  origin: [120433.65,487090.17],
  groundHeight: 43.721,
  groundSamplePoints: [[-1.307,3.173],[1.324,4.339],[-3.939,2.007],[-1.733,4.133]],
  groundNapM: 0.731,
  parts: [
  {
    vertices: [
      [-6.022,-0.405,-0.55],
      [4.502,4.258,-0.55],
      [5.814,1.306,-0.55],
      [4.798,0.856,-0.55],
      [5.216,-0.083,-0.55],
      [-4.203,-4.222,-0.55],
      [5.216,-0.083,8.691],
      [4.798,0.856,8.683],
      [-4.203,-4.222,8.665],
      [4.502,4.258,8.661],
      [-6.022,-0.405,8.632],
      [5.814,1.306,8.686],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [3,7,4],
      [6,4,7],
      [8,5,4],
      [4,6,8],
      [0,10,1],
      [9,1,10],
      [1,9,2],
      [11,2,9],
      [7,3,2],
      [2,11,7],
      [10,0,5],
      [5,8,10],
      [11,9,7],
      [8,6,7],
      [10,7,9],
      [10,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.023,-0.393],[-4.204,-4.211]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.6,0.72],[5.68,7.96,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.6,
    sill: true,
    ledge: 5.12,
  },
  {
    line: [[4.502,4.27],[-6.023,-0.393]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,4.6,0.558],[5.68,7.96,0.558]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hazenstraat-14-amsterdam",
  name: "Hazenstraat 14 (Amsterdam)",
  description: "Hazenstraat 14 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003353?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
