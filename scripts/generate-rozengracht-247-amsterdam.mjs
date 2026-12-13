// Rozengracht 247 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169812",
  origin: [120129.5,487229.52],
  groundHeight: 44.678,
  groundSamplePoints: [[-2.754,7.352],[-4.212,6.819],[-1.295,7.885],[-3.114,8.338]],
  groundNapM: 1.688,
  parts: [
  {
    vertices: [
      [-5.205,5.005,-0.55],
      [0.628,7.138,-0.55],
      [5.323,-5.712,-0.55],
      [3.059,-6.539,-0.55],
      [2.661,-5.448,-0.55],
      [-0.908,-6.753,-0.55],
      [0.628,7.138,14.056],
      [-5.205,5.005,14.053],
      [-0.908,-6.753,14.075],
      [2.661,-5.448,14.077],
      [3.059,-6.539,14.079],
      [5.323,-5.712,14.08],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,1],
      [6,1,7],
      [7,0,5],
      [5,8,7],
      [8,5,4],
      [4,9,8],
      [9,4,3],
      [3,10,9],
      [10,3,2],
      [2,11,10],
      [1,6,2],
      [11,2,6],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.626,7.15],[-5.206,5.018]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.85,0.647],[4.93,7.14,0.58],[8.04,10.26,0.58],[11.16,13.37,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.01,
    sill: true,
    ledge: 4.37,
  },
  {
    line: [[-0.91,-6.74],[2.659,-5.436]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.85,0.72],[4.93,7.15,0.58],[8.05,10.27,0.58],[11.17,13.39,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-247-amsterdam",
  name: "Rozengracht 247 (Amsterdam)",
  description: "Rozengracht 247 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00385/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
