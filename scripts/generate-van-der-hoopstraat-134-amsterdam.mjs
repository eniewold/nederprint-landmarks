// Van der Hoopstraat 134 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164746",
  origin: [119804.23,488606.51],
  groundHeight: 43.428,
  groundSamplePoints: [[-3.826,-0.523],[-3.034,-3.871],[-4.618,2.826],[-4.848,-0.765]],
  groundNapM: 0.438,
  parts: [
  {
    vertices: [
      [-0.927,-6.909,-0.55],
      [-4.097,6.484,-0.55],
      [-0.514,7.527,-0.55],
      [0.263,4.062,-0.55],
      [1.632,4.441,-0.55],
      [4.379,-5.434,-0.55],
      [-3.22,2.781,-0.55],
      [0.24,4.162,-0.55],
      [4.379,-5.434,15.494],
      [1.632,4.441,15.382],
      [0.263,4.062,15.372],
      [-4.097,6.484,4.685],
      [-3.22,2.781,4.599],
      [0.24,4.162,15.371],
      [0.24,4.162,3.598],
      [-3.22,2.781,15.351],
      [-0.927,-6.909,15.457],
      [-0.514,7.527,3.665],
    ],
    faces: [
      [7,1,2],
      [3,4,5],
      [3,0,6],
      [1,7,6],
      [0,3,5],
      [6,7,3],
      [4,9,5],
      [8,5,9],
      [3,10,4],
      [9,4,10],
      [12,1,6],
      [1,12,11],
      [12,15,13],
      [13,14,12],
      [16,0,5],
      [5,8,16],
      [14,13,10],
      [3,7,14],
      [14,10,3],
      [12,6,0],
      [12,16,15],
      [16,12,0],
      [1,11,17],
      [17,2,1],
      [2,17,14],
      [14,7,2],
      [10,13,15],
      [8,9,10],
      [15,16,10],
      [8,10,16],
      [11,12,14],
      [14,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.097,6.485],[-0.928,-6.909]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.91,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.55,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "van-der-hoopstraat-134-amsterdam",
  name: "Van der Hoopstraat 134",
  description: "De gevel aan de waterzijde is circa 13,76 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02994/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
