// Geldersekade 52 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182706",
  origin: [121909.97,487576.06],
  groundHeight: 44.493,
  groundSamplePoints: [[6.308,-3.559],[5.906,-4.803],[6.711,-2.315],[7.307,-3.883]],
  groundNapM: 1.503,
  parts: [
  {
    vertices: [
      [-6.161,0.993,-0.55],
      [-3.922,5.445,-0.55],
      [5.829,-0.652,-0.55],
      [4.219,-5.627,-0.55],
      [-4.999,3.305,-0.55],
      [5.027,-3.129,-0.55],
      [-3.922,5.445,12.718],
      [-4.999,3.305,16.432],
      [5.829,-0.652,12.417],
      [-6.161,0.993,12.186],
      [4.219,-5.627,12.148],
      [5.027,-3.129,16.339],
    ],
    faces: [
      [5,0,4],
      [4,1,2],
      [0,5,3],
      [4,2,5],
      [6,1,4],
      [4,7,6],
      [1,6,8],
      [8,2,1],
      [10,0,3],
      [0,10,9],
      [5,11,10],
      [10,3,5],
      [2,8,5],
      [11,5,8],
      [9,4,0],
      [4,9,7],
      [6,7,11],
      [11,8,6],
      [7,9,10],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.219,-5.631],[5.829,-0.656]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.16,0.72],[4.35,6.47,0.65],[7.48,9.6,0.65],[10.61,12.73,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.37,
    sill: false,
    ledge: 3.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-52-amsterdam",
  name: "Geldersekade 52",
  description: "De gevel aan de waterzijde is circa 5,23 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track19_Sphere_00478/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
