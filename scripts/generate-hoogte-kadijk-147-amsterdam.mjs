// Hoogte Kadijk 147 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170270",
  origin: [123154.38,486776.17],
  groundHeight: 45.61,
  groundSamplePoints: [[-5.036,2.938],[-6.121,1.079],[-3.951,4.798],[-5.943,3.468]],
  groundNapM: 2.62,
  parts: [
  {
    vertices: [
      [-1.479,5.844,-0.55],
      [6.035,1.46,-0.55],
      [1.697,-5.977,-0.55],
      [-6.043,-1.462,-0.55],
      [-1.763,5.874,-0.55],
      [-1.539,5.747,-0.55],
      [2.192,3.703,-0.55],
      [-2.12,-3.751,-0.55],
      [1.697,-5.977,3.518],
      [6.035,1.46,3.454],
      [2.192,3.703,6.451],
      [-2.12,-3.751,6.495],
      [-1.763,5.874,3.244],
      [-6.043,-1.462,3.265],
      [-1.539,5.747,3.427],
      [-1.479,5.844,3.429],
    ],
    faces: [
      [3,4,5],
      [5,0,6],
      [7,1,2],
      [5,7,3],
      [7,5,6],
      [1,7,6],
      [1,9,2],
      [8,2,9],
      [6,10,9],
      [9,1,6],
      [8,7,2],
      [7,8,11],
      [12,4,3],
      [3,13,12],
      [4,12,5],
      [14,5,12],
      [13,3,7],
      [7,11,13],
      [14,0,5],
      [0,14,15],
      [0,15,6],
      [10,6,15],
      [9,10,11],
      [11,8,9],
      [13,11,14],
      [14,12,13],
      [10,15,14],
      [10,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.7,5.977],[-6.04,-1.461]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.95,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: 3.59,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-147-amsterdam",
  name: "Hoogte Kadijk 147",
  description: "De gevel aan de waterzijde is circa 8,61 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_00608/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
