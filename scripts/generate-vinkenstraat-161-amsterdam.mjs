// Vinkenstraat 161 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172126",
  origin: [120786.25,488511.22],
  groundHeight: 43.822,
  groundSamplePoints: [[4.148,4.434],[3.558,5.007],[4.739,3.861],[4.879,5.187]],
  groundNapM: 0.832,
  parts: [
  {
    vertices: [
      [-1.99,-4.574,-0.55],
      [-4.406,-2.342,-0.55],
      [2.029,4.614,-0.55],
      [4.389,2.322,-0.55],
      [-4.406,-2.342,11.085],
      [-1.99,-4.574,11.285],
      [4.389,2.322,11.116],
      [2.029,4.614,10.914],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.389,2.319],[2.027,4.611]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.6,4.06,0.72],[4.79,6.95,0.58],[7.98,10.14,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.93,
    sill: true,
    ledge: 4.51,
  },
];

await canalBuilding(survey, facades, {
  slug: "vinkenstraat-161-amsterdam",
  name: "Vinkenstraat 161 (Amsterdam)",
  description: "Vinkenstraat 161 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00432/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005294?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
