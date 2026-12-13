// Passeerdersstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173824",
  origin: [120591.3,486801.9],
  groundHeight: 43.34,
  groundSamplePoints: [[-2.239,4.476],[-4.193,3.532],[-0.286,5.42],[-2.697,5.421]],
  groundNapM: 0.35,
  parts: [
  {
    vertices: [
      [5.439,-1.495,-0.55],
      [-2.111,-5.146,-0.55],
      [-5.559,1.356,-0.55],
      [2.255,5.133,-0.55],
      [2.428,4.774,-0.55],
      [5.108,-1.656,-0.55],
      [2.255,5.133,11.159],
      [-5.559,1.356,11.156],
      [-2.111,-5.146,11.093],
      [5.108,-1.656,11.096],
      [1.7,4.474,13.525],
      [1.7,4.474,11.156],
      [5.108,-1.656,13.506],
      [2.428,4.774,11.156],
      [5.439,-1.495,13.517],
      [2.428,4.774,13.548],
    ],
    faces: [
      [2,3,4],
      [4,0,5],
      [4,1,2],
      [1,4,5],
      [2,7,3],
      [6,3,7],
      [8,1,5],
      [5,9,8],
      [12,11,9],
      [11,12,10],
      [8,2,1],
      [2,8,7],
      [3,6,13],
      [13,4,3],
      [13,15,14],
      [0,4,13],
      [13,14,0],
      [9,5,0],
      [9,14,12],
      [14,9,0],
      [11,10,13],
      [15,13,10],
      [8,9,11],
      [11,13,6],
      [7,8,11],
      [11,6,7],
      [12,14,15],
      [15,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.111,-5.131],[5.439,-1.48]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.58,0.624],[3.77,5.31,0.624],[6.32,7.87,0.624],[8.88,10.42,0.624]],
    depth: 0.41,
    arch: 0,
    crown: 11.06,
    sill: false,
    ledge: 3.1,
  },
  {
    line: [[2.255,5.149],[-5.559,1.372]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.6,0.638],[3.79,5.34,0.638],[6.35,7.91,0.638],[8.92,10.47,0.638]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "passeerdersstraat-2-amsterdam",
  name: "Passeerdersstraat 2 (Amsterdam)",
  description: "Passeerdersstraat 2 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00304/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004814?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
