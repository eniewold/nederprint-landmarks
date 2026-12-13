// Taksteeg 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175670",
  origin: [121242.61,486938.11],
  groundHeight: 44.021,
  groundSamplePoints: [[-0.216,-5.185],[0.965,-5.224],[-1.396,-5.145],[-0.251,-6.234]],
  groundNapM: 1.031,
  parts: [
  {
    vertices: [
      [-2.251,3.867,-0.55],
      [2.567,3.718,-0.55],
      [2.187,-3.926,-0.55],
      [-2.534,-3.768,-0.55],
      [-0.01,3.799,-0.55],
      [0.025,-3.853,-0.55],
      [-0.01,3.799,14.449],
      [-2.251,3.867,10.847],
      [2.567,3.718,9.939],
      [-2.534,-3.768,10.353],
      [0.025,-3.853,14.466],
      [2.187,-3.926,10.682],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [4,5,3],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [1,8,2],
      [11,2,8],
      [9,0,3],
      [0,9,7],
      [11,5,2],
      [5,11,10],
      [7,9,10],
      [10,6,7],
      [8,6,11],
      [10,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.532,-3.757],[2.19,-3.914]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.2,0.511],[5.28,7.63,0.511],[8.53,10.89,0.511]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.53,
    sill: true,
    ledge: 4.72,
    top: {"center":2.36,"width":3.64,"peak":14.23,"eave":11.38,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "taksteeg-6-amsterdam",
  name: "Taksteeg 6 (Amsterdam)",
  description: "Taksteeg 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/21/TMX7316010203-001658/pano_0000_002674/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005074?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
