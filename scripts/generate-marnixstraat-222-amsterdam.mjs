// Marnixstraat 222 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168911",
  origin: [120193.07,487150.47],
  groundHeight: 44.273,
  groundSamplePoints: [[7.366,3.316],[7.875,2.14],[6.857,4.491],[8.33,3.733]],
  groundNapM: 1.283,
  parts: [
  {
    vertices: [
      [-6.77,-5.362,-0.55],
      [-5.469,0.527,-0.55],
      [5.111,5.117,-0.55],
      [7.147,0.415,-0.55],
      [-6.679,-5.571,-0.55],
      [5.768,-0.182,-0.55],
      [4.388,4.804,-0.55],
      [5.861,3.386,-0.55],
      [5.947,3.186,-0.55],
      [-5.469,0.527,13.403],
      [-6.77,-5.362,13.366],
      [-6.679,-5.571,13.368],
      [5.768,-0.182,13.637],
      [5.768,-0.182,12.701],
      [5.947,3.186,11.635],
      [5.947,3.186,13.646],
      [4.388,4.804,13.616],
      [4.388,4.804,12.226],
      [7.147,0.415,11.609],
      [5.861,3.386,11.637],
      [5.861,3.386,13.645],
      [5.111,5.117,11.653],
    ],
    faces: [
      [1,4,0],
      [5,1,6],
      [6,2,7],
      [8,3,5],
      [4,1,5],
      [6,7,8],
      [8,5,6],
      [10,1,0],
      [1,10,9],
      [10,0,4],
      [4,11,10],
      [14,15,13],
      [12,13,15],
      [13,4,5],
      [13,12,11],
      [4,13,11],
      [1,9,17],
      [17,6,1],
      [16,17,9],
      [8,14,18],
      [18,3,8],
      [18,5,3],
      [5,18,13],
      [19,20,15],
      [8,7,14],
      [19,15,14],
      [19,14,7],
      [17,16,20],
      [20,19,17],
      [6,17,21],
      [21,2,6],
      [2,21,19],
      [19,7,2],
      [18,14,13],
      [12,15,16],
      [10,11,9],
      [16,9,12],
      [20,16,15],
      [12,9,11],
      [21,17,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.146,0.428],[5.109,5.13]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,4.05,0.72],[4.77,7.45,0.65],[8.37,11.04,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.96,
    sill: false,
    ledge: 4.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-222-amsterdam",
  name: "Marnixstraat 222",
  description: "De gevel aan de waterzijde is circa 5,12 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track02_Sphere_00131/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
