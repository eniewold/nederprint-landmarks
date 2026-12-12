// Seranggracht 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012109104",
  origin: [124045.81,487872.2],
  groundHeight: 43.356,
  groundSamplePoints: [[6.331,-2.731],[6.126,-3.434],[6.536,-2.028],[7.339,-3.025]],
  groundNapM: 0.366,
  parts: [
  {
    vertices: [
      [-6.133,-0.618,-0.55],
      [-4.856,3.759,-0.55],
      [6.479,0.45,-0.55],
      [6.022,-1.114,-0.55],
      [5.445,-0.947,-0.55],
      [4.626,-3.759,-0.55],
      [-6.133,-0.618,15.986],
      [4.626,-3.759,15.937],
      [5.445,-0.947,15.952],
      [6.022,-1.114,15.95],
      [6.479,0.45,15.958],
      [-4.856,3.759,16.01],
      [1.435,-2.476,15.954],
      [1.435,-2.476,13.084],
      [-0.973,-1.843,13.073],
      [-0.973,-1.843,15.965],
      [1.223,0.033,15.97],
      [1.223,0.033,13.176],
      [-0.319,0.265,15.976],
      [-0.319,0.265,13.162],
    ],
    faces: [
      [4,0,1],
      [4,2,3],
      [0,4,5],
      [2,4,1],
      [7,0,5],
      [0,7,6],
      [9,4,3],
      [4,9,8],
      [2,10,9],
      [9,3,2],
      [6,1,0],
      [1,6,11],
      [4,8,7],
      [7,5,4],
      [1,11,10],
      [10,2,1],
      [14,15,12],
      [12,13,14],
      [12,17,13],
      [17,12,16],
      [18,19,17],
      [17,16,18],
      [19,18,15],
      [15,14,19],
      [8,9,10],
      [11,6,18],
      [15,18,6],
      [8,10,16],
      [15,6,7],
      [11,18,16],
      [12,15,7],
      [11,16,10],
      [12,7,8],
      [8,16,12],
      [13,17,14],
      [19,14,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.636,-3.721],[5.89,0.58]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.02,0.72],[4.21,6.21,0.65],[7.22,9.23,0.65],[10.24,12.25,0.65],[13.26,15.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.9,
    sill: false,
    ledge: 3.54,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "seranggracht-14-amsterdam",
  name: "Seranggracht 14",
  description: "De gevel aan de waterzijde is circa 4,48 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02982/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
