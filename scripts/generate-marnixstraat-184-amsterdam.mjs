// Marnixstraat 184 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170810",
  origin: [120160.91,487223.68],
  groundHeight: 44.39,
  groundSamplePoints: [[8.32,3.53],[8.888,2.195],[7.751,4.865],[9.286,3.941]],
  groundNapM: 1.4,
  parts: [
  {
    vertices: [
      [5.942,5.66,-0.55],
      [8.216,0.318,-0.55],
      [-5.931,-5.689,-0.55],
      [-8.205,-0.345,-0.55],
      [7.212,-0.108,-0.55],
      [4.996,5.258,-0.55],
      [8.216,0.318,14.735],
      [5.942,5.66,14.848],
      [4.996,5.258,17.285],
      [4.996,5.258,17.647],
      [-8.205,-0.345,17.255],
      [-5.931,-5.689,17.288],
      [7.212,-0.108,17.317],
      [7.212,-0.108,17.678],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [5,8,7],
      [7,0,5],
      [3,10,5],
      [8,5,10],
      [9,8,10],
      [10,3,2],
      [2,11,10],
      [11,2,4],
      [12,13,11],
      [11,4,12],
      [8,9,12],
      [13,12,9],
      [6,4,1],
      [4,6,12],
      [10,11,13],
      [13,9,10],
      [7,8,6],
      [12,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.214,0.331],[5.941,5.672]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.48,0.72],[4.56,6.58,0.58],[7.48,9.49,0.58],[10.39,12.41,0.58],[13.31,15.32,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.96,
    sill: true,
    ledge: 4.0,
    top: {"center":2.9,"width":4.72,"peak":18.35,"eave":15.81,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-184-amsterdam",
  name: "Marnixstraat 184",
  description: "De gevel aan de waterzijde is circa 5,8 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track02_Sphere_00114/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
