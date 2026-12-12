// Houtmankade 63 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173097",
  origin: [120802.21,489009.36],
  groundHeight: 44.089,
  groundSamplePoints: [[-7.025,2.239],[-6.586,3.616],[-7.464,0.863],[-8.026,2.558]],
  groundNapM: 1.099,
  parts: [
  {
    vertices: [
      [-4.86,4.585,-0.55],
      [6.617,0.93,-0.55],
      [4.86,-4.578,-0.55],
      [-6.616,-0.921,-0.55],
      [2.478,2.248,-0.55],
      [5.407,1.316,-0.55],
      [3.679,-4.202,-0.55],
      [0.063,-3.05,-0.55],
      [2.478,2.248,16.799],
      [2.478,2.248,16.424],
      [-4.86,4.585,15.748],
      [0.063,-3.05,16.758],
      [0.063,-3.05,16.517],
      [3.679,-4.202,16.01],
      [4.86,-4.578,14.016],
      [6.617,0.93,13.971],
      [-6.616,-0.921,15.802],
      [5.407,1.316,16.014],
    ],
    faces: [
      [6,5,1],
      [1,2,6],
      [0,7,3],
      [7,0,4],
      [5,6,4],
      [7,4,6],
      [0,10,4],
      [9,4,10],
      [8,9,10],
      [9,8,12],
      [11,12,8],
      [13,7,6],
      [7,13,12],
      [1,15,2],
      [14,2,15],
      [10,0,3],
      [3,16,10],
      [14,6,2],
      [6,14,13],
      [16,3,7],
      [12,11,16],
      [16,7,12],
      [5,17,15],
      [15,1,5],
      [4,9,17],
      [17,5,4],
      [8,10,11],
      [16,11,10],
      [14,15,13],
      [17,13,15],
      [12,13,9],
      [17,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.861,4.582],[-6.617,-0.924]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.99,0.72],[4.18,6.17,0.65],[7.18,9.16,0.65],[10.17,12.16,0.65],[13.17,15.15,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.79,
    sill: false,
    ledge: 3.51,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-63-amsterdam",
  name: "Houtmankade 63",
  description: "De gevel aan de waterzijde is circa 5,78 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00858/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
