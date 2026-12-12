// De Rijpgracht 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012073793",
  origin: [119240.2,487831.06],
  groundHeight: 43.852,
  groundSamplePoints: [[-1.42,6.472],[-2.927,6.141],[0.088,6.804],[-1.645,7.498]],
  groundNapM: 0.862,
  parts: [
  {
    vertices: [
      [-4.145,4.484,-0.55],
      [1.884,5.808,-0.55],
      [4.152,-4.505,-0.55],
      [-1.877,-5.831,-0.55],
      [3.238,-0.346,-0.55],
      [-2.863,-1.347,-0.55],
      [-3.543,1.744,-0.55],
      [2.471,3.141,-0.55],
      [-4.145,4.484,13.479],
      [-3.543,1.744,17.146],
      [1.884,5.808,13.543],
      [2.471,3.141,17.115],
      [-1.877,-5.831,12.488],
      [4.152,-4.505,12.5],
      [-2.863,-1.347,12.636],
      [-2.863,-1.347,14.956],
      [3.238,-0.346,14.644],
      [3.238,-0.346,12.637],
    ],
    faces: [
      [7,0,1],
      [5,4,3],
      [4,2,3],
      [0,7,6],
      [4,5,7],
      [6,7,5],
      [8,0,6],
      [6,9,8],
      [0,8,1],
      [10,1,8],
      [1,10,7],
      [11,7,10],
      [12,3,2],
      [2,13,12],
      [12,5,3],
      [5,12,14],
      [14,6,5],
      [14,15,9],
      [6,14,9],
      [7,11,17],
      [17,4,7],
      [16,17,11],
      [4,17,13],
      [13,2,4],
      [16,14,17],
      [14,16,15],
      [8,9,10],
      [11,10,9],
      [11,9,15],
      [15,16,11],
      [12,13,17],
      [17,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.885,5.817],[-4.145,4.491]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.66,0.72],[3.85,5.51,0.65],[6.52,8.17,0.65],[9.18,10.83,0.65],[11.84,13.49,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.13,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-rijpgracht-13-amsterdam",
  name: "De Rijpgracht 13",
  description: "De gevel aan de waterzijde is circa 6,17 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_07_41_39_00758/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
