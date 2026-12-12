// Lijnbaansgracht 261 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172254",
  origin: [120827.2,486188.62],
  groundHeight: 43.663,
  groundSamplePoints: [[-2.861,-3.308],[-1.245,-4.589],[-4.478,-2.028],[-3.513,-4.131]],
  groundNapM: 0.673,
  parts: [
  {
    vertices: [
      [5.122,-0.671,-0.55],
      [1.209,-4.817,-0.55],
      [-5.257,0.305,-0.55],
      [-0.83,4.944,-0.55],
      [-3.146,2.517,-0.55],
      [-2.668,3.018,-0.55],
      [1.456,2.787,-0.55],
      [3.223,-2.683,-0.55],
      [0.89,2.851,11.721],
      [0.89,2.851,9.112],
      [1.456,2.787,8.623],
      [1.456,2.787,11.607],
      [-0.83,4.944,11.789],
      [-2.668,3.018,12.471],
      [5.122,-0.671,9.178],
      [0.717,1.482,11.959],
      [0.717,1.482,10.957],
      [-3.146,2.517,13.561],
      [-5.257,0.305,8.892],
      [1.209,-4.817,9.052],
      [3.223,-2.683,13.535],
      [-1.47,2.144,12.338],
    ],
    faces: [
      [1,2,4],
      [5,3,6],
      [6,0,7],
      [7,1,4],
      [4,5,6],
      [6,7,4],
      [11,9,10],
      [9,11,8],
      [3,12,10],
      [10,6,3],
      [11,10,12],
      [12,3,5],
      [5,13,12],
      [6,10,0],
      [14,0,10],
      [9,8,16],
      [15,16,8],
      [13,5,4],
      [4,17,13],
      [18,4,2],
      [4,18,17],
      [7,20,19],
      [19,1,7],
      [0,14,7],
      [20,7,14],
      [18,2,1],
      [1,19,18],
      [16,15,21],
      [10,9,16],
      [20,14,16],
      [13,17,21],
      [10,16,14],
      [20,21,17],
      [20,16,21],
      [17,19,20],
      [19,17,18],
      [12,13,21],
      [8,11,12],
      [21,15,8],
      [8,12,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.256,0.311],[1.21,-4.811]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.02,0.72],[4.21,6.13,0.65],[7.14,9.06,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.7,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-261-amsterdam",
  name: "Lijnbaansgracht 261",
  description: "De gevel aan de waterzijde is circa 8,25 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01494/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
