// Roetersstraat 16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181277",
  origin: [122523.72,486269.59],
  groundHeight: 44.415,
  groundSamplePoints: [[7.244,-1.331],[7.496,0.037],[6.992,-2.699],[8.276,-1.521]],
  groundNapM: 1.425,
  parts: [
  {
    vertices: [
      [-5.414,3.83,-0.55],
      [6.416,1.651,-0.55],
      [5.409,-3.819,-0.55],
      [-6.421,-1.642,-0.55],
      [5.812,-1.627,-0.55],
      [4.353,-3.625,-0.55],
      [-6.421,-1.642,17.103],
      [4.353,-3.625,16.998],
      [5.812,-1.627,16.977],
      [5.812,-1.627,14.613],
      [6.416,1.651,16.961],
      [4.777,-1.275,16.987],
      [-5.414,3.83,17.076],
      [5.409,-3.819,14.642],
    ],
    faces: [
      [4,2,5],
      [5,3,0],
      [0,1,4],
      [4,5,0],
      [7,3,5],
      [3,7,6],
      [1,10,9],
      [9,4,1],
      [8,9,10],
      [9,8,11],
      [0,12,10],
      [10,1,0],
      [12,0,3],
      [3,6,12],
      [4,9,2],
      [13,2,9],
      [13,5,2],
      [5,13,7],
      [8,10,11],
      [6,7,11],
      [12,11,10],
      [12,6,11],
      [9,11,7],
      [7,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.412,-3.822],[6.42,1.649]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.43,0.599],[4.51,6.48,0.58],[7.38,9.36,0.58],[10.26,12.23,0.58],[13.13,15.11,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 15.75,
    sill: true,
    ledge: 3.95,
  },
  {
    line: [[-5.41,3.827],[-6.417,-1.645]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.75,0.599],[4.83,7.05,0.58],[7.95,10.16,0.58],[11.06,13.28,0.58],[14.18,16.4,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "roetersstraat-16-amsterdam",
  name: "Roetersstraat 16 (Amsterdam)",
  description: "Roetersstraat 16 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02627/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004407?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
