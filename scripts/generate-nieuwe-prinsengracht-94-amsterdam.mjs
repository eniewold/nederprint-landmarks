// Nieuwe Prinsengracht 94 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181197",
  origin: [122462.03,486316.46],
  groundHeight: 43.912,
  groundSamplePoints: [[-2.389,8.146],[-3.595,7.796],[-1.183,8.496],[-2.682,9.155]],
  groundNapM: 0.922,
  parts: [
  {
    vertices: [
      [4.416,-6.139,-0.55],
      [-0.407,-7.553,-0.55],
      [-4.429,6.152,-0.55],
      [0.396,7.551,-0.55],
      [-0.407,-7.553,15.939],
      [4.416,-6.139,15.993],
      [0.396,7.551,16.383],
      [-4.429,6.152,16.329],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.399,7.549],[-4.425,6.15]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.56,0.72],[4.64,6.72,0.58],[7.62,9.7,0.58],[10.6,12.68,0.58],[13.58,15.65,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.29,
    sill: true,
    ledge: 4.08,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-94-amsterdam",
  name: "Nieuwe Prinsengracht 94",
  description: "De gevel aan de waterzijde is circa 5,02 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02521/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
