// Seranggracht 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012090897",
  origin: [124078.69,487881.12],
  groundHeight: 43.7,
  groundSamplePoints: [[-6.689,1.948],[-6.374,3.029],[-7.004,0.866],[-7.697,2.241]],
  groundNapM: 0.71,
  parts: [
  {
    vertices: [
      [-4.763,3.735,-0.55],
      [6.023,0.6,-0.55],
      [4.766,-3.726,-0.55],
      [-6.021,-0.593,-0.55],
      [6.023,0.6,15.672],
      [-4.763,3.735,15.731],
      [4.766,-3.726,15.638],
      [-6.021,-0.593,15.697],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.763,3.734],[-6.022,-0.593]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.97,0.72],[4.16,6.12,0.65],[7.13,9.09,0.65],[10.1,12.05,0.65],[13.06,15.02,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.66,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "seranggracht-3-amsterdam",
  name: "Seranggracht 3",
  description: "De gevel aan de waterzijde is circa 4,51 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02985/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
