// Peter Wotkehof 19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239026",
  origin: [128279.83,485737.74],
  groundHeight: 42.969,
  groundSamplePoints: [[-4.389,-1.143],[0.625,4.435]],
  groundNapM: -0.021,
  parts: [
  {
    vertices: [
      [5.376,-1.535,-0.55],
      [2.141,-5.082,-0.55],
      [-5.378,1.516,-0.55],
      [-2.145,5.066,-0.55],
      [3.633,-0.004,-0.55],
      [0.598,-3.727,-0.55],
      [-2.145,5.066,13.459],
      [-5.378,1.516,13.596],
      [3.633,-0.004,13.367],
      [3.633,-0.004,9.364],
      [0.598,-3.727,8.795],
      [2.141,-5.082,7.064],
      [0.598,-3.727,13.5],
      [5.376,-1.535,7.41],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [5,2,4],
      [0,5,4],
      [6,3,2],
      [2,7,6],
      [3,6,9],
      [9,4,3],
      [8,9,6],
      [11,5,1],
      [5,11,10],
      [10,2,5],
      [10,12,7],
      [2,10,7],
      [0,13,11],
      [11,1,0],
      [9,8,12],
      [12,10,9],
      [4,9,13],
      [13,0,4],
      [6,7,8],
      [12,8,7],
      [10,11,13],
      [13,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.146,5.071],[-5.378,1.521]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,2.8,0.72],[3.99,5.51,0.65],[6.35,7.87,0.65],[9.04,10.56,0.65],[11.57,13.08,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.44,
    sill: false,
    ledge: 3.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-wotkehof-19-amsterdam",
  name: "Peter Wotkehof 19",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000546/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
