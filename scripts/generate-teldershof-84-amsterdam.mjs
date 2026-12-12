// Teldershof 84 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012238974",
  origin: [114970.78,488180.26],
  groundHeight: 42.627,
  groundSamplePoints: [[4.288,2.898],[5.338,2.917]],
  groundNapM: -0.363,
  parts: [
  {
    vertices: [
      [-3.092,5.577,-0.55],
      [2.891,5.69,-0.55],
      [3.1,-5.564,-0.55],
      [-2.881,-5.676,-0.55],
      [-2.986,-0.075,-0.55],
      [2.995,0.052,-0.55],
      [-3.092,5.577,6.405],
      [-2.986,-0.075,7.961],
      [-2.881,-5.676,6.308],
      [2.891,5.69,6.406],
      [2.995,0.052,7.958],
      [3.1,-5.564,6.3],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [1,9,5],
      [10,5,9],
      [11,3,2],
      [3,11,8],
      [5,10,11],
      [11,2,5],
      [6,7,10],
      [10,9,6],
      [7,8,11],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.886,5.686],[-3.096,5.573]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.98,0.72],[4.17,5.87,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.51,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "teldershof-84-amsterdam",
  name: "Teldershof 84",
  description: "De gevel aan de waterzijde is circa 5,98 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20240919_0948_Track25_Sphere_00100/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
