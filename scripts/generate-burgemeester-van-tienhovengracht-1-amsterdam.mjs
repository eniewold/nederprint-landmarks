// Burgemeester Van Tienhovengracht 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012148759",
  origin: [117263.9,487759.67],
  groundHeight: 43.36,
  groundSamplePoints: [[1.448,5.389],[2.638,5.076],[1.716,6.405],[2.905,6.091]],
  groundNapM: 0.37,
  parts: [
  {
    vertices: [
      [-1.554,-3.787,-0.55],
      [-1.67,-4.233,-0.55],
      [-3.314,-3.799,-0.55],
      [-3.197,-3.355,-0.55],
      [-3.39,-3.303,-0.55],
      [-1.274,4.722,-0.55],
      [3.484,3.468,-0.55],
      [1.368,-4.558,-0.55],
      [2.46,-0.417,-0.55],
      [-2.298,0.839,-0.55],
      [-3.197,-3.355,5.741],
      [-3.314,-3.799,5.496],
      [-1.67,-4.233,5.5],
      [-1.554,-3.787,5.745],
      [3.484,3.468,5.836],
      [-1.274,4.722,5.827],
      [1.368,-4.558,5.751],
      [-2.298,0.839,8.02],
      [-3.39,-3.303,5.741],
      [2.46,-0.417,8.03],
    ],
    faces: [
      [0,8,7],
      [0,1,2],
      [3,4,9],
      [9,5,6],
      [9,0,3],
      [0,2,3],
      [8,9,6],
      [0,9,8],
      [11,3,2],
      [3,11,10],
      [0,13,12],
      [12,1,0],
      [11,2,1],
      [1,12,11],
      [5,15,6],
      [14,6,15],
      [13,0,7],
      [7,16,13],
      [18,9,4],
      [9,18,17],
      [18,4,3],
      [3,10,18],
      [15,5,9],
      [9,17,15],
      [6,14,8],
      [19,8,14],
      [8,19,16],
      [16,7,8],
      [15,17,14],
      [19,14,17],
      [11,12,13],
      [17,18,10],
      [16,19,13],
      [10,11,13],
      [17,13,19],
      [17,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.483,3.457],[-1.275,4.711]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.77,0.72],[3.96,5.44,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.08,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "burgemeester-van-tienhovengracht-1-amsterdam",
  name: "Burgemeester Van Tienhovengracht 1",
  description: "De gevel aan de waterzijde is circa 4,92 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_12-13-00_00906/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
