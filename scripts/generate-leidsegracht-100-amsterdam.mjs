// Leidsegracht 100 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168784",
  origin: [120525.57,486553.97],
  groundHeight: 44.075,
  groundSamplePoints: [[3.777,-6.49],[4.54,-6.044],[3.015,-6.936],[4.307,-7.396]],
  groundNapM: 1.085,
  parts: [
  {
    vertices: [
      [1.571,-6.218,-0.55],
      [-4.701,4.404,-0.55],
      [-1.55,6.158,-0.55],
      [1.307,1.297,-0.55],
      [1.394,1.347,-0.55],
      [4.622,-4.436,-0.55],
      [0.259,3.081,-0.55],
      [-2.541,0.745,-0.55],
      [1.571,-6.218,11.362],
      [4.622,-4.436,11.331],
      [1.394,1.347,11.38],
      [1.307,1.297,11.381],
      [-2.149,1.057,11.42],
      [-2.149,1.057,9.0],
      [-2.541,0.745,9.023],
      [-2.541,0.745,11.424],
      [-2.526,1.601,11.426],
      [-2.526,1.601,8.994],
      [-4.701,4.404,8.973],
      [0.259,3.081,8.858],
      [-1.55,6.158,8.815],
      [0.259,3.081,11.397],
    ],
    faces: [
      [3,4,5],
      [3,0,7],
      [6,1,2],
      [7,6,3],
      [0,3,5],
      [1,6,7],
      [9,0,5],
      [0,9,8],
      [4,10,9],
      [9,5,4],
      [3,11,10],
      [10,4,3],
      [14,15,12],
      [12,13,14],
      [16,17,13],
      [13,12,16],
      [14,7,0],
      [14,8,15],
      [8,14,0],
      [18,1,7],
      [7,14,18],
      [2,20,6],
      [19,6,20],
      [1,18,20],
      [20,2,1],
      [17,16,21],
      [21,19,17],
      [19,21,11],
      [3,6,19],
      [19,11,3],
      [14,13,17],
      [19,20,17],
      [18,14,17],
      [18,17,20],
      [9,10,11],
      [12,15,11],
      [21,16,12],
      [9,11,8],
      [8,11,15],
      [21,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.571,-6.216],[4.621,-4.433]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.84,0.72],[4.92,7.2,0.58],[8.1,10.38,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.3,
    sill: true,
    ledge: 4.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsegracht-100-amsterdam",
  name: "Leidsegracht 100",
  description: "De gevel aan de waterzijde is circa 3,53 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_0939_Track06_Sphere_00762/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
