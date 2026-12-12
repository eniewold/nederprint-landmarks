// Seranggracht 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012152239",
  origin: [124077.43,487876.81],
  groundHeight: 43.647,
  groundSamplePoints: [[-6.686,1.94],[-6.999,0.863],[-6.372,3.017],[-7.694,2.234]],
  groundNapM: 0.657,
  parts: [
  {
    vertices: [
      [-4.761,3.717,-0.55],
      [6.026,0.584,-0.55],
      [4.773,-3.726,-0.55],
      [-6.016,-0.591,-0.55],
      [-0.236,-2.271,-0.55],
      [0.198,2.277,-0.55],
      [0.198,2.277,12.743],
      [-4.761,3.717,13.03],
      [6.026,0.584,15.634],
      [0.198,2.277,15.614],
      [-6.016,-0.591,12.957],
      [-0.236,-2.271,12.623],
      [4.773,-3.726,15.668],
      [-0.033,1.569,12.732],
      [-0.033,1.569,15.62],
      [0.977,0.949,12.664],
      [0.977,0.949,15.626],
      [-0.236,-2.271,15.65],
    ],
    faces: [
      [5,4,3],
      [3,0,5],
      [4,1,2],
      [1,4,5],
      [0,7,6],
      [6,5,0],
      [6,9,8],
      [1,5,6],
      [6,8,1],
      [11,3,4],
      [3,11,10],
      [1,8,2],
      [12,2,8],
      [10,0,3],
      [0,10,7],
      [14,6,13],
      [6,14,9],
      [16,13,15],
      [13,16,14],
      [11,4,2],
      [11,12,17],
      [12,11,2],
      [17,15,11],
      [15,17,16],
      [7,10,13],
      [13,6,7],
      [11,15,13],
      [11,13,10],
      [9,14,16],
      [12,8,16],
      [16,17,12],
      [9,16,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.762,3.717],[-6.017,-0.592]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.05,0.72],[4.24,6.24,0.65],[7.25,9.26,0.65],[10.27,12.28,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.92,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "seranggracht-5-amsterdam",
  name: "Seranggracht 5",
  description: "De gevel aan de waterzijde is circa 4,49 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02984/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
