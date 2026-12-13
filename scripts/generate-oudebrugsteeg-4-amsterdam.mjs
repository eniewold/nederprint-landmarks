// Oudebrugsteeg 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178621",
  origin: [121670.12,487601.58],
  groundHeight: 45.053,
  groundSamplePoints: [[-2.508,-3.659],[-1.63,-4.226],[-3.385,-3.092],[-3.078,-4.541]],
  groundNapM: 2.063,
  parts: [
  {
    vertices: [
      [0.224,3.734,-0.55],
      [3.443,1.408,-0.55],
      [-0.019,-3.657,-0.55],
      [-3.529,-1.387,-0.55],
      [0.952,3.208,-0.55],
      [2.408,2.157,-0.55],
      [-1.722,-2.556,-0.55],
      [-3.297,-1.538,-0.55],
      [0.952,3.208,11.224],
      [0.224,3.734,13.227],
      [-3.529,-1.387,11.664],
      [-3.297,-1.538,11.05],
      [-0.019,-3.657,10.838],
      [3.443,1.408,12.124],
      [2.408,2.157,14.252],
      [-1.722,-2.556,14.192],
    ],
    faces: [
      [2,5,1],
      [5,2,6],
      [0,7,3],
      [7,0,4],
      [5,6,4],
      [7,4,6],
      [0,9,8],
      [8,4,0],
      [10,0,3],
      [0,10,9],
      [11,3,7],
      [3,11,10],
      [1,13,12],
      [12,2,1],
      [5,14,13],
      [13,1,5],
      [11,7,6],
      [6,15,11],
      [12,6,2],
      [6,12,15],
      [4,8,5],
      [14,5,8],
      [9,10,8],
      [11,8,10],
      [12,13,15],
      [14,15,13],
      [11,14,8],
      [14,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.53,-1.391],[-0.02,-3.66]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.76,0.72],[3.95,5.68,0.65],[6.69,8.41,0.65],[9.42,11.15,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.79,
    sill: false,
    ledge: 3.28,
    top: {"center":2.09,"width":3.1,"peak":16.71,"eave":11.64,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oudebrugsteeg-4-amsterdam",
  name: "Oudebrugsteeg 4 (Amsterdam)",
  description: "Oudebrugsteeg 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02749/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004769?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
