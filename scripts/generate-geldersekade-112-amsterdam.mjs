// Geldersekade 112 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182309",
  origin: [121858.68,487404.67],
  groundHeight: 44.573,
  groundSamplePoints: [[3.947,-1.761],[3.659,-2.708],[4.235,-0.815],[4.951,-2.067]],
  groundNapM: 1.583,
  parts: [
  {
    vertices: [
      [2.078,-3.258,-0.55],
      [-3.341,-0.637,-0.55],
      [-1.974,3.249,-0.55],
      [3.279,0.682,-0.55],
      [2.766,-0.999,-0.55],
      [-2.545,1.625,-0.55],
      [-2.545,1.625,10.277],
      [-3.341,-0.637,6.78],
      [-1.974,3.249,7.064],
      [2.766,-0.999,10.127],
      [3.279,0.682,6.87],
      [2.078,-3.258,6.704],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [4,1,5],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [3,10,4],
      [9,4,10],
      [2,8,10],
      [10,3,2],
      [11,1,0],
      [1,11,7],
      [4,9,11],
      [11,0,4],
      [6,9,8],
      [10,8,9],
      [11,9,6],
      [6,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.079,-3.261],[3.232,0.525]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.24,0.72],[5.32,7.24,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 7.88,
    sill: true,
    ledge: 4.76,
    top: {"center":1.98,"width":2.88,"peak":10.27,"eave":7.73,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-112-amsterdam",
  name: "Geldersekade 112",
  description: "De gevel aan de waterzijde is circa 3,96 m breed met tuitgevel. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track19_Sphere_00513/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
