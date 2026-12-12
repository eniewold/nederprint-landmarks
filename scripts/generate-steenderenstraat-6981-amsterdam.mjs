// Steenderenstraat 69–81 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012061257",
  origin: [127399.07,478556.22],
  groundHeight: 41.795,
  groundSamplePoints: [[-8.27,-0.001],[-8.269,3.884],[-8.27,-3.886],[-9.32,-0.001]],
  groundNapM: -1.195,
  parts: [
  {
    vertices: [
      [-6.921,-7.772,-0.55],
      [-6.918,7.769,-0.55],
      [6.394,7.767,-0.55],
      [6.394,5.1,-0.55],
      [7.183,5.098,-0.55],
      [7.178,-5.378,-0.55],
      [6.339,-5.378,-0.55],
      [6.339,-7.777,-0.55],
      [6.394,5.1,11.122],
      [6.394,7.767,11.123],
      [7.183,5.098,11.122],
      [-6.918,7.769,11.123],
      [-6.921,-7.772,11.116],
      [6.339,-5.378,11.118],
      [7.178,-5.378,11.118],
      [6.339,-7.777,11.117],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [6,7,0],
      [1,3,0],
      [3,5,6],
      [6,0,3],
      [2,9,8],
      [8,3,2],
      [3,8,10],
      [10,4,3],
      [12,1,0],
      [1,12,11],
      [1,11,9],
      [9,2,1],
      [13,6,5],
      [5,14,13],
      [12,0,7],
      [7,15,12],
      [4,10,14],
      [14,5,4],
      [6,13,15],
      [15,7,6],
      [11,12,8],
      [8,9,11],
      [14,10,8],
      [15,13,12],
      [14,8,13],
      [13,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.394,7.767],[-6.918,7.769]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.59,0.72],[3.78,5.33,0.65],[6.34,7.88,0.65],[8.89,10.44,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.08,
    sill: false,
    ledge: 3.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "steenderenstraat-6981-amsterdam",
  name: "Steenderenstraat 69–81",
  description: "De gevel aan de waterzijde is circa 13,31 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_08-17-10_01063/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
