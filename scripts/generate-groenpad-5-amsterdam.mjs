// Groenpad 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012136532",
  origin: [115262.8,486020.55],
  groundHeight: 42.223,
  groundSamplePoints: [[1.43,-4.468],[2.954,-3.981],[-0.094,-4.956],[1.75,-5.468]],
  groundNapM: -0.767,
  courts: 0,
  parts: [
  {
    vertices: [
      [-4.066,2.223,-0.55],
      [2.03,4.171,-0.55],
      [4.065,-2.201,-0.55],
      [-2.03,-4.151,-0.55],
      [-3.057,-0.935,-0.55],
      [3.038,1.016,-0.55],
      [-4.066,2.223,2.979],
      [-3.057,-0.935,5.22],
      [4.065,-2.201,2.917],
      [3.038,1.016,5.217],
      [2.03,4.171,2.978],
      [-2.03,-4.151,2.92],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [5,9,8],
      [8,2,5],
      [0,6,10],
      [10,1,0],
      [1,10,5],
      [9,5,10],
      [11,4,3],
      [4,11,7],
      [8,3,2],
      [3,8,11],
      [6,7,9],
      [9,10,6],
      [9,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.029,-4.158],[4.066,-2.207]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.59,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "groenpad-5-amsterdam",
  name: "Groenpad 5",
  description: "De gevel aan de waterzijde is circa 6,4 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-09_08-44-18_00431/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
