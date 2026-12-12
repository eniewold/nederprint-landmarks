// Ruysdaelkade 61 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157729",
  origin: [120929.39,485617.17],
  groundHeight: 43.542,
  groundSamplePoints: [[-5.23,0.316],[-5.367,-1.98],[-5.093,2.612],[-6.278,0.378]],
  groundNapM: 0.552,
  parts: [
  {
    vertices: [
      [3.608,-4.835,-0.55],
      [-4.156,-4.372,-0.55],
      [-3.609,4.81,-0.55],
      [4.155,4.345,-0.55],
      [0.339,4.575,-0.55],
      [0.484,4.566,-0.55],
      [-0.112,-4.613,-0.55],
      [-3.86,0.601,-0.55],
      [-0.112,-4.613,14.159],
      [3.608,-4.835,10.988],
      [-3.609,4.81,14.269],
      [-3.86,0.601,11.082],
      [0.339,4.575,14.092],
      [4.155,4.345,11.073],
      [-4.156,-4.372,11.078],
      [0.484,4.566,14.202],
    ],
    faces: [
      [5,3,0],
      [6,1,7],
      [7,2,4],
      [6,5,0],
      [5,6,7],
      [5,7,4],
      [9,6,0],
      [6,9,8],
      [11,2,7],
      [2,11,10],
      [2,10,12],
      [12,4,2],
      [3,13,9],
      [9,0,3],
      [14,7,1],
      [7,14,11],
      [5,15,13],
      [13,3,5],
      [14,1,6],
      [6,8,14],
      [4,12,5],
      [15,5,12],
      [10,11,12],
      [8,9,15],
      [13,15,9],
      [14,8,11],
      [12,11,15],
      [8,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.608,4.827],[-4.156,-4.356]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.57,4.21,0.72],[4.97,7.3,0.58],[8.2,10.52,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.44,
    sill: true,
    ledge: 4.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-61-amsterdam",
  name: "Ruysdaelkade 61",
  description: "De gevel aan de waterzijde is circa 9,2 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-04_05-35-54_03549/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
