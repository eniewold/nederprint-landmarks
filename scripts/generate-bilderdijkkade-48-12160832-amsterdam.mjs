// Bilderdijkkade 48 · pand 160832 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160832",
  origin: [119701.71,486890.76],
  groundHeight: 44.513,
  groundSamplePoints: [[8.062,3.284],[8.65,1.86],[7.475,4.709],[9.033,3.685]],
  groundNapM: 1.523,
  parts: [
  {
    vertices: [
      [-8.003,0.062,-0.55],
      [5.641,5.617,-0.55],
      [7.992,-0.082,-0.55],
      [-2.439,-4.312,-0.55],
      [-5.73,-5.534,-0.55],
      [6.892,-0.528,-0.55],
      [6.425,3.716,-0.55],
      [-8.003,0.062,15.771],
      [-5.73,-5.534,15.8],
      [-2.439,-4.312,15.869],
      [6.425,3.716,13.479],
      [6.425,3.716,16.071],
      [5.382,3.361,16.049],
      [5.641,5.617,16.061],
      [7.992,-0.082,13.297],
      [6.892,-0.528,16.067],
    ],
    faces: [
      [0,3,4],
      [3,1,6],
      [5,6,2],
      [3,6,5],
      [1,3,0],
      [7,0,4],
      [4,8,7],
      [8,4,3],
      [3,9,8],
      [10,11,12],
      [0,7,1],
      [13,1,7],
      [6,10,14],
      [14,2,6],
      [14,5,2],
      [5,14,15],
      [1,13,10],
      [10,6,1],
      [11,10,13],
      [9,3,5],
      [5,15,9],
      [10,12,14],
      [15,14,12],
      [7,8,9],
      [11,13,12],
      [9,15,12],
      [7,12,13],
      [7,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.99,-0.08],[5.639,5.619]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.17,0.72],[4.36,6.78,0.65],[7.79,10.2,0.65],[11.21,13.63,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.55,
    sill: false,
    ledge: 3.97,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-48-12160832-amsterdam",
  name: "Bilderdijkkade 48 · pand 160832",
  description: "De gevel aan de waterzijde is circa 6,16 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00933/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
