// Nieuwe Achtergracht 93 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181093",
  origin: [122454.68,486239.11],
  groundHeight: 43.822,
  groundSamplePoints: [[2.071,-6.851],[3.409,-6.448],[0.732,-7.255],[2.374,-7.857]],
  groundNapM: 0.832,
  parts: [
  {
    vertices: [
      [4.354,-4.75,-0.55],
      [-0.999,-6.364,-0.55],
      [-4.355,4.746,-0.55],
      [0.999,6.362,-0.55],
      [4.107,-3.928,-0.55],
      [-0.602,-6.244,-0.55],
      [-3.482,5.01,-0.55],
      [-1.315,5.664,-0.55],
      [-4.355,4.746,14.156],
      [-0.999,-6.364,13.98],
      [0.999,6.362,16.311],
      [-1.315,5.664,17.833],
      [-3.482,5.01,16.321],
      [-0.602,-6.244,14.965],
      [-0.602,-6.244,14.599],
      [-0.676,-6.099,14.9],
      [4.354,-4.75,14.713],
      [4.107,-3.928,16.33],
      [4.107,-3.928,16.289],
      [4.008,-3.945,16.351],
      [1.609,-3.847,17.782],
      [-0.339,-5.251,16.259],
    ],
    faces: [
      [5,4,0],
      [5,1,2],
      [5,7,4],
      [4,7,3],
      [6,5,2],
      [7,5,6],
      [9,2,1],
      [2,9,8],
      [7,11,10],
      [10,3,7],
      [2,8,6],
      [12,6,8],
      [6,12,7],
      [11,7,12],
      [14,15,13],
      [14,5,0],
      [0,16,14],
      [18,19,17],
      [3,10,18],
      [18,4,3],
      [18,17,16],
      [0,4,16],
      [18,16,4],
      [9,1,5],
      [14,13,9],
      [9,5,14],
      [12,21,20],
      [20,11,12],
      [20,19,10],
      [10,11,20],
      [18,10,19],
      [16,17,19],
      [19,20,21],
      [21,15,14],
      [14,16,19],
      [19,21,14],
      [9,13,15],
      [8,21,12],
      [21,8,9],
      [21,9,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.996,-6.366],[4.358,-4.752]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.38,0.72],[4.46,6.4,0.58],[7.3,9.24,0.58],[10.14,12.08,0.58],[12.98,14.92,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.56,
    sill: true,
    ledge: 3.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-achtergracht-93-amsterdam",
  name: "Nieuwe Achtergracht 93",
  description: "De gevel aan de waterzijde is circa 5,59 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02332/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
