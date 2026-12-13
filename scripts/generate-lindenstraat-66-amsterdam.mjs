// Lindenstraat 66 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173711",
  origin: [120723.24,488078.97],
  groundHeight: 43.691,
  groundSamplePoints: [[-2.12,7.197],[-3.271,6.857],[-0.969,7.536],[-2.417,8.204]],
  groundNapM: 0.701,
  parts: [
  {
    vertices: [
      [-4.04,5.235,-0.55],
      [0.565,6.594,-0.55],
      [4.043,-5.204,-0.55],
      [-0.56,-6.562,-0.55],
      [0.565,6.594,11.582],
      [-4.04,5.235,11.521],
      [4.043,-5.204,11.591],
      [-0.56,-6.562,11.53],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.561,-6.575],[4.043,-5.217]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.69,0.52],[3.88,5.54,0.52],[6.55,8.2,0.52],[9.21,10.86,0.52]],
    depth: 0.41,
    arch: 0,
    crown: 11.5,
    sill: false,
    ledge: 3.21,
  },
  {
    line: [[0.564,6.581],[-4.04,5.223]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.69,0.52],[3.88,5.53,0.52],[6.54,8.19,0.52],[9.2,10.85,0.52]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindenstraat-66-amsterdam",
  name: "Lindenstraat 66 (Amsterdam)",
  description: "Lindenstraat 66 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00080/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004185?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
