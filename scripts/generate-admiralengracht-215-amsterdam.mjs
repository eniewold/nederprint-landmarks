// Admiralengracht 215 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012126463",
  origin: [118833.59,487106.17],
  groundHeight: 44.025,
  groundSamplePoints: [[7.427,-0.061],[7.591,-0.968],[7.262,0.847],[8.46,0.126]],
  groundNapM: 1.035,
  parts: [
  {
    vertices: [
      [5.77,1.507,-0.55],
      [6.427,-2.122,-0.55],
      [5.876,-2.222,-0.55],
      [5.843,-2.04,-0.55],
      [-5.549,-4.084,-0.55],
      [-6.627,1.921,-0.55],
      [-5.909,2.05,-0.55],
      [-5.892,1.951,-0.55],
      [5.873,4.062,-0.55],
      [6.3,1.602,-0.55],
      [5.876,-2.222,12.92],
      [6.427,-2.122,12.927],
      [5.843,-2.04,12.921],
      [-5.549,-4.084,12.772],
      [5.77,1.507,12.959],
      [6.3,1.602,12.966],
      [5.873,4.062,12.989],
      [-5.892,1.951,12.834],
      [-5.909,2.05,12.835],
      [-6.627,1.921,12.825],
    ],
    faces: [
      [3,1,2],
      [7,4,5],
      [5,6,7],
      [0,8,9],
      [1,3,0],
      [4,7,3],
      [8,0,7],
      [0,3,7],
      [10,2,1],
      [1,11,10],
      [10,3,2],
      [3,10,12],
      [13,4,3],
      [3,12,13],
      [14,0,9],
      [9,15,14],
      [8,16,15],
      [15,9,8],
      [7,17,8],
      [16,8,17],
      [6,18,17],
      [17,7,6],
      [13,5,4],
      [5,13,19],
      [5,19,6],
      [18,6,19],
      [0,14,11],
      [11,1,0],
      [12,10,11],
      [19,13,17],
      [17,18,19],
      [15,16,14],
      [12,11,14],
      [12,17,13],
      [17,14,16],
      [17,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.419,-2.077],[5.333,3.93]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.41,2.93,0.72],[3.95,5.95,0.65],[7.0,9.0,0.65],[9.97,11.97,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.89,
    sill: false,
    ledge: 3.56,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-215-amsterdam",
  name: "Admiralengracht 215",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00161/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
