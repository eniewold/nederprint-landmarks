// Nieuwe Keizersgracht 63 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170436",
  origin: [122322.26,486547.03],
  groundHeight: 43.554,
  groundSamplePoints: [[2.553,-7.36],[1.164,-7.772],[3.943,-6.948],[2.852,-8.366]],
  groundNapM: 0.564,
  parts: [
  {
    vertices: [
      [-0.608,-6.876,-0.55],
      [-5.253,8.516,-0.55],
      [-2.888,8.197,-0.55],
      [-1.736,4.445,-0.55],
      [2.144,3.923,-0.55],
      [4.95,-5.227,-0.55],
      [-1.822,4.722,-0.55],
      [-3.713,3.41,-0.55],
      [-0.743,4.311,-0.55],
      [2.422,-5.976,-0.55],
      [-1.736,4.445,16.325],
      [-1.822,4.722,6.494],
      [-1.822,4.722,16.327],
      [-0.743,4.311,17.838],
      [-2.888,8.197,6.51],
      [-5.253,8.516,6.542],
      [-3.713,3.41,6.519],
      [-3.713,3.41,12.67],
      [-0.608,-6.876,12.522],
      [2.144,3.923,14.231],
      [4.95,-5.227,14.198],
      [2.422,-5.976,17.788],
    ],
    faces: [
      [9,4,5],
      [8,0,7],
      [7,1,2],
      [4,9,8],
      [0,8,9],
      [7,2,6],
      [8,7,3],
      [7,6,3],
      [11,12,10],
      [3,6,11],
      [11,10,3],
      [3,10,8],
      [13,8,10],
      [1,15,14],
      [14,2,1],
      [16,1,7],
      [1,16,15],
      [16,7,0],
      [16,18,17],
      [18,16,0],
      [8,13,19],
      [19,4,8],
      [4,19,20],
      [20,5,4],
      [18,0,9],
      [9,21,18],
      [20,9,5],
      [9,20,21],
      [2,14,11],
      [11,6,2],
      [16,17,11],
      [12,11,17],
      [19,13,20],
      [21,20,13],
      [21,17,18],
      [10,21,13],
      [17,10,12],
      [17,21,10],
      [14,15,16],
      [16,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.61,-6.89],[4.949,-5.241]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.95,0.72],[5.03,7.32,0.58],[8.22,10.5,0.58],[11.4,13.69,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.33,
    sill: true,
    ledge: 4.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-keizersgracht-63-amsterdam",
  name: "Nieuwe Keizersgracht 63",
  description: "De gevel aan de waterzijde is circa 5,8 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02832/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
