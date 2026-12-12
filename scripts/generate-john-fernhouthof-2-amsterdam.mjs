// John Fernhouthof 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246416",
  origin: [128386.12,485707.93],
  groundHeight: 44.198,
  groundSamplePoints: [[-5.123,-0.046],[0.687,-5.02]],
  groundNapM: 1.208,
  parts: [
  {
    vertices: [
      [2.584,6.681,-0.55],
      [6.303,3.418,-0.55],
      [-2.538,-6.65,-0.55],
      [-6.339,-3.481,-0.55],
      [-5.966,-3.793,-0.55],
      [-5.526,-2.555,-0.55],
      [-3.234,0.055,-0.55],
      [0.576,-3.104,-0.55],
      [2.584,6.681,12.119],
      [-3.234,0.055,11.652],
      [-3.234,0.055,12.25],
      [0.576,-3.104,11.665],
      [0.576,-3.104,12.448],
      [-2.538,-6.65,11.661],
      [6.303,3.418,12.103],
      [-5.526,-2.555,2.682],
      [-6.339,-3.481,2.835],
      [-5.966,-3.793,2.83],
      [-5.526,-2.555,11.65],
      [-5.966,-3.793,11.65],
      [-4.715,-2.357,11.651],
      [-4.715,-2.357,2.593],
    ],
    faces: [
      [7,0,1],
      [5,2,4],
      [5,4,3],
      [7,5,6],
      [0,7,6],
      [2,5,7],
      [9,0,6],
      [9,10,8],
      [0,9,8],
      [10,9,11],
      [11,12,10],
      [7,11,13],
      [13,2,7],
      [0,8,1],
      [14,1,8],
      [15,5,3],
      [3,16,15],
      [17,3,4],
      [3,17,16],
      [1,14,11],
      [11,7,1],
      [12,11,14],
      [15,6,5],
      [15,18,9],
      [6,15,9],
      [17,4,2],
      [17,13,19],
      [13,17,2],
      [20,21,17],
      [17,19,20],
      [20,15,21],
      [15,20,18],
      [8,10,12],
      [12,14,8],
      [13,11,20],
      [20,19,13],
      [9,18,20],
      [9,20,11],
      [16,17,15],
      [21,15,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.34,-3.477],[-2.538,-6.646]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.72,0.72],[3.91,5.59,0.65],[6.6,8.28,0.65],[9.29,10.97,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.61,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-2-amsterdam",
  name: "John Fernhouthof 2",
  description: "De gevel aan de waterzijde is circa 4,95 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000559/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
