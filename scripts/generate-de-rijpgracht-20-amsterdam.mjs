// De Rijpgracht 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012112059",
  origin: [119168.91,487890.81],
  groundHeight: 43.514,
  groundSamplePoints: [[1.348,-6.449],[-0.229,-6.794],[2.924,-6.103],[1.572,-7.474]],
  groundNapM: 0.524,
  parts: [
  {
    vertices: [
      [-4.122,4.519,-0.55],
      [1.964,5.86,-0.55],
      [4.211,-4.439,-0.55],
      [-2.095,-5.82,-0.55],
      [-3.909,3.541,-0.55],
      [3.169,0.333,-0.55],
      [-3.026,-1.014,-0.55],
      [-3.574,1.816,-0.55],
      [2.56,3.125,-0.55],
      [-2.095,-5.82,10.101],
      [4.211,-4.439,10.103],
      [-3.026,-1.014,12.879],
      [-3.909,3.541,9.435],
      [-3.574,1.816,9.476],
      [2.56,3.125,11.425],
      [2.56,3.125,9.491],
      [-3.574,1.816,11.417],
      [1.964,5.86,9.426],
      [-4.122,4.519,9.412],
      [3.169,0.333,12.875],
    ],
    faces: [
      [6,2,3],
      [4,8,7],
      [4,0,1],
      [2,6,5],
      [8,4,1],
      [7,5,6],
      [5,7,8],
      [9,3,2],
      [2,10,9],
      [9,6,3],
      [6,9,11],
      [12,4,7],
      [7,13,12],
      [13,16,15],
      [14,15,16],
      [13,7,6],
      [13,11,16],
      [11,13,6],
      [0,18,1],
      [17,1,18],
      [18,0,4],
      [4,12,18],
      [1,17,8],
      [15,8,17],
      [15,14,19],
      [5,8,15],
      [15,19,5],
      [5,19,10],
      [10,2,5],
      [12,13,15],
      [17,18,12],
      [12,15,17],
      [16,11,19],
      [19,14,16],
      [11,9,10],
      [10,19,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.094,-5.821],[4.211,-4.439]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.24,0.72],[4.43,6.57,0.65],[7.58,9.72,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.36,
    sill: false,
    ledge: 3.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-rijpgracht-20-amsterdam",
  name: "De Rijpgracht 20",
  description: "De gevel aan de waterzijde is circa 6,45 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_07_41_39_00426/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
