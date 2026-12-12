// Houtmankade 65 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172642",
  origin: [120800.46,489003.89],
  groundHeight: 44.101,
  groundSamplePoints: [[-7.021,2.236],[-7.454,0.875],[-6.587,3.596],[-8.021,2.555]],
  groundNapM: 1.111,
  parts: [
  {
    vertices: [
      [-4.866,4.549,-0.55],
      [6.61,0.892,-0.55],
      [4.875,-4.547,-0.55],
      [-6.601,-0.892,-0.55],
      [3.755,-4.19,-0.55],
      [0.349,-3.105,-0.55],
      [2.478,2.208,-0.55],
      [5.486,1.249,-0.55],
      [-4.866,4.549,15.808],
      [-6.601,-0.892,15.787],
      [0.349,-3.105,16.427],
      [0.349,-3.105,16.696],
      [3.755,-4.19,15.982],
      [4.875,-4.547,13.935],
      [2.478,2.208,16.769],
      [2.478,2.208,16.389],
      [6.61,0.892,13.944],
      [5.486,1.249,15.996],
      [5.164,-1.664,14.985],
      [5.164,-1.664,15.917],
      [4.372,-2.25,15.987],
      [5.073,-0.049,15.993],
    ],
    faces: [
      [5,3,0],
      [4,7,2],
      [7,1,2],
      [6,5,0],
      [7,4,6],
      [5,6,4],
      [9,0,3],
      [0,9,8],
      [9,3,5],
      [10,11,9],
      [9,5,10],
      [13,4,2],
      [4,13,12],
      [0,8,6],
      [15,6,8],
      [14,15,8],
      [15,14,11],
      [11,10,15],
      [12,5,4],
      [5,12,10],
      [7,17,16],
      [16,1,7],
      [6,15,17],
      [17,7,6],
      [18,19,20],
      [1,16,13],
      [13,2,1],
      [18,21,19],
      [8,9,11],
      [11,14,8],
      [16,17,21],
      [12,13,20],
      [18,20,13],
      [16,21,18],
      [16,18,13],
      [10,12,20],
      [17,15,21],
      [20,19,21],
      [10,20,15],
      [20,21,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.867,4.546],[-6.602,-0.895]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,4.05,0.72],[4.68,7.41,0.65],[8.42,11.16,0.65],[12.17,14.9,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.82,
    sill: false,
    ledge: 4.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-65-amsterdam",
  name: "Houtmankade 65",
  description: "De gevel aan de waterzijde is circa 5,71 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00859/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
