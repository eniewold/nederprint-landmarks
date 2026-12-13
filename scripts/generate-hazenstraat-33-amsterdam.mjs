// Hazenstraat 33 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170201",
  origin: [120479.4,487045.81],
  groundHeight: 43.472,
  groundSamplePoints: [[-4.345,-1.874],[-3.974,-2.825],[-4.716,-0.923],[-5.323,-2.256]],
  groundNapM: 0.482,
  parts: [
  {
    vertices: [
      [-3.83,0.506,-0.55],
      [2.355,3.269,-0.55],
      [3.84,-0.535,-0.55],
      [-2.344,-3.298,-0.55],
      [-3.072,-1.434,-0.55],
      [3.061,1.461,-0.55],
      [-3.83,0.506,7.566],
      [-3.072,-1.434,11.076],
      [-2.344,-3.298,7.676],
      [2.355,3.269,7.804],
      [3.84,-0.535,7.434],
      [3.061,1.461,11.076],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [10,3,2],
      [3,10,8],
      [1,9,5],
      [11,5,9],
      [5,11,10],
      [10,2,5],
      [6,7,9],
      [11,9,7],
      [8,11,7],
      [11,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.83,0.519],[-2.345,-3.285]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.55,0.72],[5.63,7.87,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.51,
    sill: true,
    ledge: 5.07,
    top: {"center":2.04,"width":3.0,"peak":11.04,"eave":8.36,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "hazenstraat-33-amsterdam",
  name: "Hazenstraat 33 (Amsterdam)",
  description: "Hazenstraat 33 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00539/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003353?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
