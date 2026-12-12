// IJburglaan 702 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012126727",
  origin: [128074.85,485488.87],
  groundHeight: 46.282,
  groundSamplePoints: [[-4.034,-4.591],[-2.98,-5.516],[-5.087,-3.665],[-4.727,-5.379]],
  groundNapM: 3.292,
  parts: [
  {
    vertices: [
      [1.031,5.42,-0.55],
      [5.247,1.717,-0.55],
      [-1.034,-5.432,-0.55],
      [-5.25,-1.728,-0.55],
      [-3.147,0.665,-0.55],
      [1.053,-3.056,-0.55],
      [-4.835,-2.093,-0.55],
      [1.031,5.42,12.527],
      [-3.147,0.665,12.422],
      [-2.735,0.3,13.312],
      [-2.735,0.3,12.419],
      [-3.147,0.665,12.921],
      [-5.25,-1.728,12.959],
      [5.247,1.717,12.501],
      [-4.835,-2.093,9.558],
      [-4.835,-2.093,13.351],
      [-1.034,-5.432,9.549],
      [-2.735,0.3,9.562],
      [1.053,-3.056,9.553],
      [1.053,-3.056,12.396],
    ],
    faces: [
      [4,0,1],
      [5,2,6],
      [6,3,4],
      [4,1,5],
      [5,6,4],
      [8,0,4],
      [0,8,7],
      [8,11,10],
      [9,10,11],
      [8,4,3],
      [8,12,11],
      [12,8,3],
      [0,7,13],
      [13,1,0],
      [14,3,6],
      [14,15,12],
      [3,14,12],
      [16,6,2],
      [6,16,14],
      [10,9,15],
      [14,17,10],
      [10,15,14],
      [5,18,16],
      [16,2,5],
      [19,17,18],
      [17,19,10],
      [1,13,18],
      [18,5,1],
      [19,18,13],
      [11,12,9],
      [15,9,12],
      [14,16,18],
      [18,17,14],
      [7,8,10],
      [19,13,10],
      [7,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.25,-1.725],[-1.035,-5.428]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.96,0.72],[4.15,6.0,0.65],[7.01,8.87,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.51,
    sill: false,
    ledge: 3.48,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-702-amsterdam",
  name: "IJburglaan 702",
  description: "De gevel aan de waterzijde is circa 5,61 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000509/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
