// Tussen Meer 85 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012107217",
  origin: [115026.11,485727.89],
  groundHeight: 42.594,
  groundSamplePoints: [[-13.192,-4.251],[-14.714,0.519],[-14.192,-4.57],[-15.714,0.2]],
  groundNapM: -0.396,
  parts: [
  {
    vertices: [
      [14.919,-5.552,-0.55],
      [14.83,-5.581,-0.55],
      [14.882,-5.742,-0.55],
      [-8.86,-13.394,-0.55],
      [-14.949,5.688,-0.55],
      [8.849,13.356,-0.55],
      [14.919,-5.552,4.749],
      [8.849,13.356,4.739],
      [-14.949,5.688,4.738],
      [-8.86,-13.394,4.749],
      [14.882,-5.742,4.749],
      [14.83,-5.581,4.749],
      [6.77,-2.591,5.991],
      [6.77,-2.591,4.746],
      [6.749,-5.469,4.748],
      [6.749,-5.469,5.975],
      [7.853,-2.945,6.059],
      [7.853,-2.945,4.747],
      [8.066,-5.349,4.748],
      [8.066,-5.349,6.059],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [5,7,0],
      [6,0,7],
      [4,8,5],
      [7,5,8],
      [8,4,3],
      [3,9,8],
      [9,3,2],
      [2,10,9],
      [11,1,0],
      [0,6,11],
      [1,11,10],
      [10,2,1],
      [15,13,14],
      [13,15,12],
      [13,12,17],
      [16,17,12],
      [15,14,18],
      [18,19,15],
      [17,16,18],
      [19,18,16],
      [14,9,18],
      [9,14,13],
      [7,8,13],
      [11,6,17],
      [10,18,9],
      [9,13,8],
      [11,18,10],
      [7,13,17],
      [18,11,17],
      [7,17,6],
      [12,15,16],
      [19,16,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-14.95,5.7],[-8.861,-13.381]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,4.06,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.7,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-meer-85-amsterdam",
  name: "Tussen Meer 85",
  description: "De gevel aan de waterzijde is circa 20,03 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_23_10_57_25_00701/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
