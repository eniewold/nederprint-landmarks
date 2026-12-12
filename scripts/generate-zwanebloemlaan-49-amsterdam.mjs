// Zwanebloemlaan 49 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012112260",
  origin: [128163.25,485322.51],
  groundHeight: 43.226,
  groundSamplePoints: [[6.298,7.179],[5.083,8.245],[7.513,6.114],[6.991,7.969]],
  groundNapM: 0.236,
  parts: [
  {
    vertices: [
      [7.838,4.029,-0.55],
      [-2.978,-8.303,-0.55],
      [-7.841,-4.034,-0.55],
      [2.978,8.292,-0.55],
      [-5.844,-5.786,-0.55],
      [5.741,1.638,-0.55],
      [0.853,5.871,-0.55],
      [7.838,4.029,3.91],
      [2.978,8.292,3.94],
      [0.853,5.871,3.826],
      [2.718,4.255,6.761],
      [2.718,4.255,3.815],
      [0.853,5.871,6.694],
      [-2.978,-8.303,9.956],
      [5.741,1.638,3.797],
      [5.741,1.638,9.891],
      [-5.844,-5.786,9.848],
      [-5.844,-5.786,6.789],
      [-7.841,-4.034,6.716],
      [2.718,4.255,9.778],
    ],
    faces: [
      [5,1,4],
      [4,2,6],
      [5,3,0],
      [6,5,4],
      [3,5,6],
      [3,8,7],
      [7,0,3],
      [9,3,6],
      [3,9,8],
      [9,12,11],
      [10,11,12],
      [14,15,13],
      [1,5,14],
      [14,13,1],
      [17,4,1],
      [17,13,16],
      [13,17,1],
      [0,7,14],
      [14,5,0],
      [18,2,4],
      [4,17,18],
      [19,10,17],
      [17,16,19],
      [9,6,2],
      [9,18,12],
      [18,9,2],
      [10,19,15],
      [14,11,10],
      [10,15,14],
      [16,13,15],
      [15,19,16],
      [17,10,18],
      [12,18,10],
      [8,9,11],
      [14,7,11],
      [8,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.838,4.033],[2.978,8.296]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.23,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.87,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-49-amsterdam",
  name: "Zwanebloemlaan 49",
  description: "De gevel aan de waterzijde is circa 6,46 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000073/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
