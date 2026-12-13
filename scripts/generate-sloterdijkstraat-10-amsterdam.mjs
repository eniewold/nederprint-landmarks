// Sloterdijkstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173222",
  origin: [120775.36,488777.71],
  groundHeight: 44.391,
  groundSamplePoints: [[-0.297,-5.142],[-1.167,-5.08],[0.573,-5.204],[-0.372,-6.189]],
  groundNapM: 1.401,
  parts: [
  {
    vertices: [
      [1.541,-3.917,-0.55],
      [-1.939,-3.669,-0.55],
      [-1.52,3.941,-0.55],
      [1.919,3.691,-0.55],
      [-1.939,-3.669,8.87],
      [1.541,-3.917,8.799],
      [1.919,3.691,8.995],
      [-1.52,3.941,9.065],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.94,-3.671],[1.539,-3.92]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.72,0.72],[3.91,5.52,0.65],[6.53,8.15,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.79,
    sill: false,
    ledge: 3.24,
  },
  {
    line: [[1.919,3.689],[-1.521,3.939]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.78,0.72],[3.97,5.64,0.65],[6.65,8.33,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "sloterdijkstraat-10-amsterdam",
  name: "Sloterdijkstraat 10 (Amsterdam)",
  description: "Sloterdijkstraat 10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00984/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004954?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
