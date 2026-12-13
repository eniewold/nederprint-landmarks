// Heiligeweg 53 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175813",
  origin: [121153.15,486732.04],
  groundHeight: 44.497,
  groundSamplePoints: [[-2.005,3.667],[-2.867,3.234],[-1.142,4.099],[-2.476,4.605]],
  groundNapM: 1.507,
  parts: [
  {
    vertices: [
      [0.327,3.33,-0.55],
      [3.129,-1.492,-0.55],
      [-0.335,-3.351,-0.55],
      [-3.123,1.6,-0.55],
      [0.235,3.266,-0.55],
      [1.331,-2.458,-0.55],
      [-1.697,2.308,-0.55],
      [-1.697,2.308,10.693],
      [-3.123,1.6,7.655],
      [0.235,3.266,7.528],
      [-0.335,-3.351,7.364],
      [0.327,3.33,7.362],
      [3.129,-1.492,7.971],
      [1.331,-2.458,10.978],
    ],
    faces: [
      [6,2,3],
      [5,4,1],
      [4,0,1],
      [2,6,5],
      [4,5,6],
      [3,8,6],
      [7,6,8],
      [6,7,9],
      [9,4,6],
      [10,3,2],
      [3,10,8],
      [4,9,11],
      [11,0,4],
      [0,11,1],
      [12,1,11],
      [12,5,1],
      [5,12,13],
      [10,2,5],
      [5,13,10],
      [9,7,12],
      [12,11,9],
      [13,12,7],
      [8,13,7],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.325,3.325],[-3.124,1.595]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.58,0.72],[5.66,7.92,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.56,
    sill: true,
    ledge: 5.1,
    top: {"center":1.93,"width":2.78,"peak":10.95,"eave":8.41,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "heiligeweg-53-amsterdam",
  name: "Heiligeweg 53 (Amsterdam)",
  description: "Heiligeweg 53 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track02_Sphere_00204/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003360?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
