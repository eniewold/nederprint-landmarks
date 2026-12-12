// Marnixstraat 230 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170726",
  origin: [120198.24,487136.51],
  groundHeight: 44.311,
  groundSamplePoints: [[8.149,3.532],[8.64,2.397],[7.657,4.668],[9.112,3.949]],
  groundNapM: 1.321,
  parts: [
  {
    vertices: [
      [5.928,5.254,-0.55],
      [6.911,2.985,-0.55],
      [6.929,2.698,-0.55],
      [7.09,2.572,-0.55],
      [7.894,0.713,-0.55],
      [-5.94,-5.274,-0.55],
      [-7.901,-0.735,-0.55],
      [7.077,0.359,-0.55],
      [7.09,2.572,11.638],
      [6.929,2.698,11.691],
      [7.077,0.359,13.575],
      [7.077,0.359,12.121],
      [6.929,2.698,13.595],
      [6.911,2.985,13.597],
      [5.928,5.254,13.603],
      [-7.901,-0.735,13.351],
      [7.894,0.713,11.633],
      [-5.94,-5.274,13.338],
    ],
    faces: [
      [7,3,4],
      [6,7,5],
      [2,6,0],
      [0,1,2],
      [3,7,2],
      [7,6,2],
      [2,9,8],
      [8,3,2],
      [9,12,11],
      [10,11,12],
      [1,13,9],
      [9,2,1],
      [12,9,13],
      [6,15,0],
      [14,0,15],
      [3,8,16],
      [16,4,3],
      [17,6,5],
      [6,17,15],
      [11,5,7],
      [11,10,17],
      [5,11,17],
      [0,14,13],
      [13,1,0],
      [16,7,4],
      [7,16,11],
      [17,10,15],
      [14,15,12],
      [12,13,14],
      [12,15,10],
      [8,9,11],
      [11,16,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.893,0.725],[5.927,5.267]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.2,0.72],[4.39,6.55,0.65],[7.56,9.72,0.65],[10.73,12.89,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.53,
    sill: false,
    ledge: 3.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-230-amsterdam",
  name: "Marnixstraat 230",
  description: "De gevel aan de waterzijde is circa 4,95 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track02_Sphere_00134/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
