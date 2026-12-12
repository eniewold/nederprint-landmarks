// Seranggracht 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012100543",
  origin: [124076.18,487872.49],
  groundHeight: 43.61,
  groundSamplePoints: [[-6.693,1.94],[-7.008,0.858],[-6.378,3.023],[-7.701,2.234]],
  groundNapM: 0.62,
  parts: [
  {
    vertices: [
      [-4.766,3.729,-0.55],
      [6.023,0.594,-0.55],
      [4.764,-3.737,-0.55],
      [-6.027,-0.601,-0.55],
      [-2.521,3.076,-0.55],
      [4.524,1.029,-0.55],
      [3.042,-3.236,-0.55],
      [-3.937,-1.209,-0.55],
      [-2.521,3.076,12.758],
      [-4.766,3.729,13.046],
      [-6.027,-0.601,12.984],
      [-3.937,-1.209,12.717],
      [4.764,-3.737,12.895],
      [6.023,0.594,12.87],
      [4.524,1.029,12.911],
      [3.042,-3.236,12.941],
      [3.042,-3.236,15.84],
      [3.942,0.128,12.924],
      [3.942,0.128,15.84],
      [-3.937,-1.209,15.853],
      [4.524,1.029,15.84],
      [-2.521,3.076,15.852],
    ],
    faces: [
      [5,1,2],
      [0,7,3],
      [7,0,4],
      [6,5,2],
      [7,4,6],
      [5,6,4],
      [0,9,8],
      [8,4,0],
      [10,0,3],
      [0,10,9],
      [11,3,7],
      [3,11,10],
      [1,13,2],
      [12,2,13],
      [5,14,13],
      [13,1,5],
      [12,6,2],
      [6,12,15],
      [17,18,15],
      [16,15,18],
      [11,7,6],
      [15,16,19],
      [15,11,6],
      [11,15,19],
      [14,20,17],
      [18,17,20],
      [8,21,14],
      [5,4,8],
      [20,14,21],
      [14,5,8],
      [19,8,11],
      [8,19,21],
      [12,13,17],
      [17,15,12],
      [14,17,13],
      [18,20,21],
      [19,16,18],
      [18,21,19],
      [9,10,11],
      [11,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.767,3.728],[-6.027,-0.602]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.05,0.72],[4.24,6.25,0.65],[7.26,9.27,0.65],[10.28,12.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.93,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "seranggracht-7-amsterdam",
  name: "Seranggracht 7",
  description: "De gevel aan de waterzijde is circa 4,51 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02983/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
