// Geldersekade 68 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182370",
  origin: [121898.0,487534.13],
  groundHeight: 44.602,
  groundSamplePoints: [[4.358,-2.346],[4.078,-3.118],[4.638,-1.573],[5.345,-2.704]],
  groundNapM: 1.612,
  parts: [
  {
    vertices: [
      [-3.818,0.497,-0.55],
      [-2.296,3.338,-0.55],
      [3.648,-0.338,-0.55],
      [3.598,-0.377,-0.55],
      [2.529,-3.428,-0.55],
      [3.142,-1.678,-0.55],
      [-3.156,1.732,-0.55],
      [-3.156,1.732,11.701],
      [-3.818,0.497,9.619],
      [-2.296,3.338,9.102],
      [2.529,-3.428,8.968],
      [3.142,-1.678,11.689],
      [3.598,-0.377,9.749],
      [3.648,-0.338,9.664],
    ],
    faces: [
      [5,4,0],
      [3,1,2],
      [6,5,0],
      [1,3,6],
      [5,6,3],
      [8,6,0],
      [6,8,7],
      [9,1,6],
      [6,7,9],
      [10,0,4],
      [0,10,8],
      [5,11,10],
      [10,4,5],
      [13,3,2],
      [3,13,12],
      [1,9,2],
      [13,2,9],
      [3,12,5],
      [11,5,12],
      [10,7,8],
      [7,10,11],
      [13,9,12],
      [7,11,9],
      [12,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.529,-3.431],[3.649,-0.341]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.41,0.72],[4.26,6.3,0.65],[7.09,9.12,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.04,
    sill: false,
    ledge: 3.65,
    top: {"center":1.64,"width":2.21,"peak":13.33,"eave":9.89,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-68-amsterdam",
  name: "Geldersekade 68",
  description: "De gevel aan de waterzijde is circa 3,29 m breed met tuitgevel. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track19_Sphere_00486/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
