// Zeeburgerpad 86–89 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012062709",
  origin: [124905.36,486672.72],
  groundHeight: 43.418,
  groundSamplePoints: [[-17.375,6.158],[17.266,6.468]],
  groundNapM: 0.428,
  parts: [
  {
    vertices: [
      [-16.041,12.434,-0.55],
      [15.896,12.814,-0.55],
      [15.98,-12.569,-0.55],
      [4.769,-12.626,-0.55],
      [-15.968,-12.636,-0.55],
      [15.937,0.629,-0.55],
      [15.943,-1.172,-0.55],
      [-16.002,-1.238,-0.55],
      [-16.007,0.54,-0.55],
      [-16.041,12.434,4.808],
      [-16.007,0.54,4.961],
      [15.896,12.814,4.761],
      [-15.968,-12.636,5.029],
      [4.769,-12.626,5.013],
      [15.98,-12.569,5.014],
      [-16.002,-1.238,7.197],
      [15.943,-1.172,7.182],
      [15.937,0.629,4.918],
    ],
    faces: [
      [3,6,2],
      [7,3,4],
      [3,7,8],
      [5,0,1],
      [6,3,5],
      [5,3,8],
      [0,5,8],
      [9,0,8],
      [8,10,9],
      [0,9,11],
      [11,1,0],
      [13,4,3],
      [4,13,12],
      [13,3,2],
      [2,14,13],
      [12,7,4],
      [7,12,15],
      [6,16,14],
      [14,2,6],
      [1,11,5],
      [17,5,11],
      [10,8,7],
      [7,15,10],
      [5,17,6],
      [16,6,17],
      [11,9,17],
      [10,17,9],
      [17,10,15],
      [15,16,17],
      [13,14,16],
      [15,12,13],
      [13,16,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[15.895,12.809],[-16.043,12.429]],
    margin: 0.24,
    bays: 11,
    entrance: 5,
    storeys: [[0.53,4.1,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.74,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeeburgerpad-8689-amsterdam",
  name: "Zeeburgerpad 86–89",
  description: "De gevel aan de waterzijde is circa 31,94 m breed met een uitstekende daklijst. Het model heeft 11 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000276/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
