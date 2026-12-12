// Stadhouderskade 65 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012145946",
  origin: [121091.86,485706.25],
  groundHeight: 43.517,
  groundSamplePoints: [[3.932,6.867],[2.502,7.677],[5.363,6.058],[4.449,7.781]],
  groundNapM: 0.527,
  parts: [
  {
    vertices: [
      [0.406,7.293,-0.55],
      [6.127,4.056,-0.55],
      [-0.225,-7.287,-0.55],
      [-6.227,-3.973,-0.55],
      [-0.047,6.524,-0.55],
      [4.574,4.935,-0.55],
      [-2.66,-5.943,-0.55],
      [4.574,4.935,15.738],
      [0.406,7.293,15.585],
      [6.127,4.056,19.025],
      [4.574,4.935,18.938],
      [-0.225,-7.287,18.91],
      [-0.047,6.524,15.913],
      [-6.227,-3.973,15.369],
      [-2.66,-5.943,18.775],
      [-0.047,6.524,16.616],
      [0.673,6.176,16.581],
      [2.669,2.867,18.883],
      [2.168,3.16,18.854],
    ],
    faces: [
      [4,0,5],
      [5,1,2],
      [4,6,3],
      [6,4,5],
      [6,5,2],
      [0,8,5],
      [7,5,8],
      [7,10,9],
      [1,5,7],
      [7,9,1],
      [1,9,11],
      [11,2,1],
      [13,4,3],
      [4,13,12],
      [13,3,6],
      [6,14,13],
      [14,6,2],
      [2,11,14],
      [8,0,4],
      [12,15,8],
      [8,4,12],
      [15,12,16],
      [10,7,17],
      [16,18,17],
      [8,15,16],
      [17,7,16],
      [8,16,7],
      [12,13,18],
      [18,16,12],
      [14,18,13],
      [9,10,17],
      [14,11,17],
      [17,18,14],
      [9,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.128,4.074],[0.407,7.311]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,4.15,0.72],[5.23,7.97,0.58],[8.87,11.61,0.58],[12.51,15.25,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.17,
    sill: true,
    ledge: 4.95,
  },
];

await canalBuilding(survey, facades, {
  slug: "stadhouderskade-65-amsterdam",
  name: "Stadhouderskade 65",
  description: "De gevel aan de waterzijde is circa 6,57 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_00862/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
