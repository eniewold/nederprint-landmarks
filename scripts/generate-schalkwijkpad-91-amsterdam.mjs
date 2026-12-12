// Schalkwijkpad 91 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012077074",
  origin: [127173.0,478544.08],
  groundHeight: 41.588,
  groundSamplePoints: [[0.349,6.615],[-0.774,6.674],[1.473,6.555],[0.405,7.663]],
  groundNapM: -1.402,
  parts: [
  {
    vertices: [
      [-1.968,5.386,-0.55],
      [2.525,5.146,-0.55],
      [1.964,-5.392,-0.55],
      [-2.527,-5.156,-0.55],
      [-1.968,5.386,11.435],
      [2.525,5.146,11.457],
      [1.964,-5.392,11.43],
      [-2.527,-5.156,11.408],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,4,1],
      [5,1,4],
      [1,5,6],
      [6,2,1],
      [7,0,3],
      [0,7,4],
      [7,3,2],
      [2,6,7],
      [5,4,6],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.524,5.147],[-1.969,5.386]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.67,0.72],[3.86,5.48,0.65],[6.49,8.12,0.65],[9.13,10.76,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.4,
    sill: false,
    ledge: 3.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "schalkwijkpad-91-amsterdam",
  name: "Schalkwijkpad 91",
  description: "De gevel aan de waterzijde is circa 4,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_08-17-10_00691/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
