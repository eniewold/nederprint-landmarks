// Polygoongracht 28 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012064437",
  origin: [128760.67,485314.34],
  groundHeight: 43.214,
  groundSamplePoints: [[-0.182,5.706],[5.684,0.55]],
  groundNapM: 0.224,
  parts: [
  {
    vertices: [
      [-3.576,-7.951,-0.55],
      [-7.417,-4.58,-0.55],
      [3.582,7.942,-0.55],
      [7.417,4.566,-0.55],
      [7.417,4.566,11.398],
      [0.53,-3.275,-0.55],
      [-3.32,0.085,-0.55],
      [3.582,7.942,11.391],
      [-3.32,0.085,5.522],
      [-7.417,-4.58,5.399],
      [-3.32,0.085,11.39],
      [-3.576,-7.951,5.395],
      [-1.924,-1.134,5.521],
      [-1.924,-1.134,11.393],
      [0.53,-3.275,5.519],
      [-0.4,-4.0,5.496],
      [-0.4,-4.0,11.397],
      [0.37,-3.135,5.519],
      [0.37,-3.135,11.397],
      [0.53,-3.275,11.397],
    ],
    faces: [
      [2,3,5],
      [6,0,1],
      [5,6,2],
      [0,6,5],
      [2,7,3],
      [4,3,7],
      [9,6,1],
      [6,9,8],
      [8,2,6],
      [8,10,7],
      [2,8,7],
      [11,1,0],
      [1,11,9],
      [10,8,12],
      [12,13,10],
      [5,14,11],
      [11,0,5],
      [16,12,15],
      [12,16,13],
      [17,18,16],
      [16,15,17],
      [18,17,14],
      [14,19,18],
      [3,4,14],
      [14,5,3],
      [19,14,4],
      [8,9,12],
      [15,12,9],
      [14,17,15],
      [11,15,9],
      [11,14,15],
      [13,16,18],
      [7,10,13],
      [19,4,18],
      [7,13,4],
      [18,4,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.418,4.57],[3.582,7.946]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.66,0.72],[3.85,5.46,0.65],[6.47,8.09,0.65],[9.1,10.71,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.35,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "polygoongracht-28-amsterdam",
  name: "Polygoongracht 28",
  description: "De gevel aan de waterzijde is circa 5,11 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000613/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
