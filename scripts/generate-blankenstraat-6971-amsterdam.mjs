// Blankenstraat 69–71 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185495",
  origin: [123770.04,486915.49],
  groundHeight: 44.077,
  groundSamplePoints: [[4.019,-3.988],[4.753,-3.262],[3.285,-4.714],[4.757,-4.734]],
  groundNapM: 1.087,
  parts: [
  {
    vertices: [
      [1.601,-4.479,-0.55],
      [-4.785,2.016,-0.55],
      [-3.26,3.53,-0.55],
      [-2.479,2.735,-0.55],
      [-1.073,4.131,-0.55],
      [4.537,-1.574,-0.55],
      [-2.562,2.82,-0.55],
      [1.83,1.178,-0.55],
      [-1.192,-1.639,-0.55],
      [-4.18,1.4,-0.55],
      [-1.073,4.131,12.591],
      [-2.479,2.735,12.673],
      [-3.26,3.53,12.608],
      [-4.785,2.016,12.558],
      [-1.192,-1.639,16.743],
      [1.601,-4.479,13.046],
      [-4.18,1.4,12.511],
      [4.537,-1.574,13.119],
      [1.83,1.178,16.702],
      [-2.562,2.82,12.554],
    ],
    faces: [
      [9,2,6],
      [3,4,7],
      [7,5,0],
      [3,9,6],
      [2,9,1],
      [8,7,0],
      [9,3,8],
      [7,8,3],
      [3,11,10],
      [10,4,3],
      [1,13,2],
      [12,2,13],
      [15,8,0],
      [8,15,14],
      [16,9,8],
      [8,14,16],
      [15,0,5],
      [5,17,15],
      [4,10,7],
      [18,7,10],
      [7,18,17],
      [17,5,7],
      [16,1,9],
      [1,16,13],
      [2,12,19],
      [19,6,2],
      [6,19,3],
      [11,3,19],
      [14,15,18],
      [17,18,15],
      [12,13,16],
      [16,19,12],
      [18,10,11],
      [16,14,11],
      [11,19,16],
      [18,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.601,-4.481],[4.537,-1.576]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.69,0.72],[4.77,6.87,0.58],[7.77,9.87,0.58],[10.77,12.87,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.51,
    sill: true,
    ledge: 4.21,
  },
];

await canalBuilding(survey, facades, {
  slug: "blankenstraat-6971-amsterdam",
  name: "Blankenstraat 69–71 (Amsterdam)",
  description: "Blankenstraat 69–71 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00073/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002951?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
