// Admiralengracht 239–245 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012099808",
  origin: [118814.14,487221.7],
  groundHeight: 43.631,
  groundSamplePoints: [[6.523,1.165],[7.139,-2.28],[5.908,4.61],[7.557,1.35]],
  groundNapM: 0.641,
  parts: [
  {
    vertices: [
      [6.425,-5.97,-0.55],
      [-3.965,-7.817,-0.55],
      [-6.414,5.966,-0.55],
      [3.963,7.811,-0.55],
      [-3.965,-7.817,12.657],
      [6.425,-5.97,12.816],
      [3.963,7.811,12.764],
      [-6.414,5.966,12.605],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[6.425,-5.963],[3.963,7.818]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.33,2.79,0.72],[3.91,5.87,0.65],[6.88,8.84,0.65],[9.85,11.81,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.73,
    sill: false,
    ledge: 3.52,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-239245-amsterdam",
  name: "Admiralengracht 239–245",
  description: "De gevel aan de waterzijde is circa 14,0 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00359/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
