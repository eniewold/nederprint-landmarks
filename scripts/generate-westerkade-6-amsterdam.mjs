// Westerkade 6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168168",
  origin: [120347.94,487780.22],
  groundHeight: 43.865,
  groundSamplePoints: [[4.109,-1.671],[5.381,1.528],[2.837,-4.87],[5.085,-2.059]],
  groundNapM: 0.875,
  parts: [
  {
    vertices: [
      [-0.303,7.557,-0.55],
      [5.402,5.215,-0.55],
      [5.374,5.143,-0.55],
      [5.281,4.936,-0.55],
      [2.713,-1.548,-0.55],
      [2.64,-1.515,-0.55],
      [1.983,-3.032,-0.55],
      [2.076,-3.149,-0.55],
      [0.313,-7.581,-0.55],
      [-5.383,-5.234,-0.55],
      [5.402,5.215,12.973],
      [-0.303,7.557,17.686],
      [5.374,5.143,12.972],
      [-5.383,-5.234,17.609],
      [5.281,4.936,12.979],
      [2.713,-1.548,12.935],
      [2.64,-1.515,12.996],
      [1.983,-3.032,13.025],
      [0.313,-7.581,12.902],
      [2.076,-3.149,12.926],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [6,7,8],
      [5,9,0],
      [1,3,0],
      [9,5,6],
      [9,6,8],
      [5,0,3],
      [0,11,10],
      [10,1,0],
      [1,10,12],
      [12,2,1],
      [13,0,9],
      [0,13,11],
      [2,12,3],
      [14,3,12],
      [3,14,15],
      [15,4,3],
      [15,5,4],
      [5,15,16],
      [5,16,6],
      [17,6,16],
      [18,9,8],
      [9,18,13],
      [6,17,19],
      [19,7,6],
      [7,19,18],
      [18,8,7],
      [11,13,16],
      [12,10,14],
      [16,15,14],
      [18,19,17],
      [11,14,10],
      [17,16,13],
      [18,17,13],
      [14,11,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.31,-7.57],[5.399,5.226]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.74,3.82,0.72],[4.42,6.47,0.58],[7.37,9.42,0.58],[10.32,12.36,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.28,
    sill: true,
    ledge: 4.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerkade-6-amsterdam",
  name: "Westerkade 6",
  description: "De gevel aan de waterzijde is circa 13,77 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track15_Sphere_00024/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
