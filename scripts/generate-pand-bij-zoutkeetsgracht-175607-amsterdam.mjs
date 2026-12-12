// Pand bij Zoutkeetsgracht (175607) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175607",
  origin: [121139.39,489033.6],
  groundHeight: 44.722,
  groundSamplePoints: [[-0.13,4.236],[-1.196,4.135],[0.936,4.337],[-0.229,5.281]],
  groundNapM: 1.732,
  parts: [
  {
    vertices: [
      [-2.135,2.694,-0.55],
      [2.128,3.097,-0.55],
      [1.549,-3.069,-0.55],
      [-1.568,-3.347,-0.55],
      [-1.937,0.586,-0.55],
      [0.759,2.968,-0.55],
      [1.924,0.919,-0.55],
      [-2.135,2.694,3.098],
      [-1.937,0.586,3.097],
      [-0.419,0.717,8.783],
      [-0.419,0.717,7.507],
      [-0.419,0.717,3.11],
      [-1.937,0.586,8.808],
      [-1.568,-3.347,8.862],
      [2.128,3.097,6.838],
      [0.759,2.968,3.123],
      [0.759,2.968,6.825],
      [1.549,-3.069,8.811],
      [1.924,0.919,8.744],
      [1.924,0.919,7.536],
    ],
    faces: [
      [4,0,5],
      [5,1,6],
      [4,2,3],
      [6,4,5],
      [2,4,6],
      [8,0,4],
      [0,8,7],
      [8,12,10],
      [10,11,8],
      [9,10,12],
      [8,4,3],
      [8,13,12],
      [13,8,3],
      [15,16,14],
      [1,5,15],
      [15,14,1],
      [17,3,2],
      [3,17,13],
      [16,15,11],
      [11,10,16],
      [10,9,18],
      [18,19,10],
      [1,14,6],
      [19,6,14],
      [19,18,17],
      [2,6,19],
      [19,17,2],
      [0,7,5],
      [15,5,7],
      [16,10,19],
      [19,14,16],
      [12,13,9],
      [18,9,17],
      [17,9,13],
      [8,11,7],
      [15,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.129,3.094],[-2.134,2.69]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.43,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zoutkeetsgracht-175607-amsterdam",
  name: "Pand bij Zoutkeetsgracht (175607)",
  description: "De gevel aan de waterzijde is circa 4,28 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00529/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
