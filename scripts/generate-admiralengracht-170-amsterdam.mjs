// Admiralengracht 170 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012102945",
  origin: [118904.96,487114.3],
  groundHeight: 43.695,
  groundSamplePoints: [[-6.436,-1.071],[-6.153,-2.669],[-6.719,0.527],[-7.47,-1.254]],
  groundNapM: 0.705,
  parts: [
  {
    vertices: [
      [-5.672,2.354,-0.55],
      [4.546,4.167,-0.55],
      [5.513,-2.597,-0.55],
      [-4.539,-4.038,-0.55],
      [4.546,4.167,12.818],
      [-5.672,2.354,12.808],
      [5.513,-2.597,12.828],
      [-4.539,-4.038,12.818],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-5.673,2.36],[-4.54,-4.031]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.01,0.72],[4.2,6.17,0.65],[7.18,9.15,0.65],[10.16,12.13,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.77,
    sill: false,
    ledge: 3.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-170-amsterdam",
  name: "Admiralengracht 170",
  description: "De gevel aan de waterzijde is circa 6,49 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track68_Sphere_00009/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
