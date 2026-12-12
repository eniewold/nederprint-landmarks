// Zwanebloemlaan 114–116 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012140842",
  origin: [128135.93,485302.67],
  groundHeight: 43.932,
  groundSamplePoints: [[5.325,6.074],[4.205,7.057],[6.444,5.091],[6.018,6.863]],
  groundNapM: 0.942,
  parts: [
  {
    vertices: [
      [-2.202,-7.021,-0.55],
      [-6.681,-3.09,-0.55],
      [2.195,7.022,-0.55],
      [6.673,3.089,-0.55],
      [-2.588,1.574,-0.55],
      [3.079,6.247,-0.55],
      [2.254,-1.945,-0.55],
      [-1.694,0.925,13.503],
      [-1.694,0.925,9.155],
      [3.079,6.247,9.114],
      [3.079,6.247,10.013],
      [2.195,7.022,11.73],
      [-1.694,0.925,6.261],
      [2.254,-1.945,6.296],
      [2.254,-1.945,9.15],
      [6.673,3.089,9.112],
      [-6.681,-3.09,6.204],
      [-2.202,-7.021,6.242],
      [-2.588,1.574,11.757],
      [-2.588,1.574,6.253],
    ],
    faces: [
      [4,6,0],
      [0,1,4],
      [4,2,5],
      [6,5,3],
      [6,4,5],
      [9,10,7],
      [7,8,9],
      [2,11,9],
      [9,5,2],
      [10,9,11],
      [8,12,13],
      [13,14,8],
      [5,9,15],
      [15,3,5],
      [16,1,0],
      [0,17,16],
      [8,19,12],
      [8,7,18],
      [19,8,18],
      [19,2,4],
      [19,18,11],
      [2,19,11],
      [16,4,1],
      [4,16,19],
      [3,15,13],
      [13,6,3],
      [14,13,15],
      [6,13,17],
      [17,0,6],
      [10,18,7],
      [18,10,11],
      [9,8,14],
      [14,15,9],
      [19,16,12],
      [13,12,17],
      [17,12,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.673,3.093],[2.195,7.026]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.81,0.72],[4.0,5.71,0.65],[6.72,8.44,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.08,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-114116-amsterdam",
  name: "Zwanebloemlaan 114–116",
  description: "De gevel aan de waterzijde is circa 5,96 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00882/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
