// Marnixstraat 240 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170730",
  origin: [120217.75,487090.45],
  groundHeight: 44.906,
  groundSamplePoints: [[8.168,3.456],[8.65,2.335],[7.686,4.577],[9.133,3.871]],
  groundNapM: 1.916,
  parts: [
  {
    vertices: [
      [5.966,5.152,-0.55],
      [7.894,0.668,-0.55],
      [-5.968,-5.179,-0.55],
      [-7.891,-0.692,-0.55],
      [7.894,0.668,16.622],
      [5.966,5.152,16.414],
      [-5.968,-5.179,16.772],
      [-7.891,-0.692,16.563],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [4,2,1],
      [2,4,6],
      [3,7,5],
      [5,0,3],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.892,0.681],[5.964,5.165]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.59,0.72],[4.67,6.78,0.58],[7.68,9.78,0.58],[10.68,12.78,0.58],[13.68,15.78,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.42,
    sill: true,
    ledge: 4.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-240-amsterdam",
  name: "Marnixstraat 240",
  description: "De gevel aan de waterzijde is circa 4,88 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track02_Sphere_00144/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
