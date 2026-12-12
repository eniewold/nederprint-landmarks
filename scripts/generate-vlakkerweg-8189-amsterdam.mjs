// Vlakkerweg 81–89 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012105778",
  origin: [121824.46,490865.86],
  groundHeight: 44.766,
  groundSamplePoints: [[4.471,5.716],[1.624,7.943],[5.117,6.544],[2.27,8.77]],
  groundNapM: 1.776,
  parts: [
  {
    vertices: [
      [-2.057,9.101,-0.55],
      [9.33,0.195,-0.55],
      [2.556,-8.467,-0.55],
      [-0.592,-6.008,-0.55],
      [-1.434,-7.057,-0.55],
      [-1.669,-7.345,-0.55],
      [-6.711,-3.415,-0.55],
      [-5.636,-2.076,-0.55],
      [-8.833,0.437,-0.55],
      [9.33,0.195,8.31],
      [-2.057,9.101,8.312],
      [-8.833,0.437,8.333],
      [-5.636,-2.076,8.333],
      [-6.711,-3.415,8.336],
      [-0.592,-6.008,8.332],
      [2.556,-8.467,8.332],
      [-1.434,-7.057,8.335],
      [-1.669,-7.345,8.335],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [4,6,7],
      [7,8,0],
      [7,1,3],
      [4,7,3],
      [1,7,0],
      [0,10,9],
      [9,1,0],
      [10,0,8],
      [8,11,10],
      [11,8,7],
      [7,12,11],
      [12,7,6],
      [6,13,12],
      [14,3,2],
      [2,15,14],
      [3,14,4],
      [16,4,14],
      [1,9,2],
      [15,2,9],
      [17,6,5],
      [6,17,13],
      [4,16,17],
      [17,5,4],
      [12,13,16],
      [10,11,12],
      [15,9,14],
      [17,16,13],
      [10,12,9],
      [14,9,12],
      [16,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.333,0.2],[-2.055,9.106]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.81,2.82,0.72],[3.95,5.39,0.65],[6.47,7.91,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.27,
    sill: false,
    ledge: 3.06,
  },
];

await canalBuilding(survey, facades, {
  slug: "vlakkerweg-8189-amsterdam",
  name: "Vlakkerweg 81–89",
  description: "De gevel aan de waterzijde is circa 14,46 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_00747/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
