// Admiralengracht 194 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012127168",
  origin: [118877.97,487265.79],
  groundHeight: 43.462,
  groundSamplePoints: [[-6.499,-1.164],[-6.768,0.337],[-6.229,-2.665],[-7.532,-1.35]],
  groundNapM: 0.472,
  parts: [
  {
    vertices: [
      [-5.708,2.068,-0.55],
      [4.627,3.926,-0.55],
      [5.705,-2.079,-0.55],
      [-4.631,-3.935,-0.55],
      [4.627,3.926,14.918],
      [-5.708,2.068,14.978],
      [5.705,-2.079,14.954],
      [-4.631,-3.935,15.014],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-5.709,2.076],[-4.631,-3.927]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.82,0.72],[4.01,5.83,0.65],[6.84,8.65,0.65],[9.66,11.48,0.65],[12.49,14.3,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.94,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-194-amsterdam",
  name: "Admiralengracht 194",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00094/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
