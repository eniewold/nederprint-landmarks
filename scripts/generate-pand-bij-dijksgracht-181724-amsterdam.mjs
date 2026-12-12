// Pand bij Dijksgracht (181724) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181724",
  origin: [122762.98,487734.14],
  groundHeight: 43.74,
  groundSamplePoints: [[11.376,1.872],[10.858,4.967],[11.894,-1.223],[12.412,2.046]],
  groundNapM: 0.75,
  parts: [
  {
    vertices: [
      [9.011,7.848,-0.55],
      [11.082,-4.53,-0.55],
      [-8.999,-7.832,-0.55],
      [-10.035,-1.637,-0.55],
      [-9.834,-1.604,-0.55],
      [-10.682,2.234,-0.55],
      [-11.068,4.548,-0.55],
      [10.049,1.638,-0.55],
      [-8.999,-7.832,3.252],
      [11.082,-4.53,3.344],
      [-10.035,-1.637,7.555],
      [-9.834,-1.604,7.555],
      [9.011,7.848,3.391],
      [-11.068,4.548,3.334],
      [-10.682,2.234,4.913],
      [10.049,1.638,7.629],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [0,5,6],
      [5,0,7],
      [1,4,7],
      [5,7,4],
      [8,2,1],
      [1,9,8],
      [8,3,2],
      [3,8,10],
      [3,10,11],
      [11,4,3],
      [6,13,0],
      [12,0,13],
      [14,5,4],
      [4,11,14],
      [13,6,5],
      [5,14,13],
      [7,15,9],
      [9,1,7],
      [0,12,7],
      [15,7,12],
      [10,8,11],
      [15,11,9],
      [8,9,11],
      [14,11,15],
      [12,13,14],
      [14,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[11.08,-4.54],[9.009,7.839]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.47,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: 4.11,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-dijksgracht-181724-amsterdam",
  name: "Pand bij Dijksgracht (181724)",
  description: "De gevel aan de waterzijde is circa 12,55 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_00402/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
