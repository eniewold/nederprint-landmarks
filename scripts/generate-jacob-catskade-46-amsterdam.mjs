// Jacob Catskade 46 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164282",
  origin: [120262.11,488324.93],
  groundHeight: 43.569,
  groundSamplePoints: [[2.69,-7.012],[1.53,-7.457],[3.85,-6.567],[3.066,-7.992]],
  groundNapM: 0.579,
  parts: [
  {
    vertices: [
      [4.526,-4.861,-0.55],
      [-0.115,-6.64,-0.55],
      [-4.534,4.871,-0.55],
      [0.107,6.65,-0.55],
      [2.403,-5.675,-0.55],
      [-0.649,-5.248,-0.55],
      [4.526,-4.861,15.011],
      [0.107,6.65,14.575],
      [-0.649,-5.248,14.247],
      [-0.115,-6.64,12.608],
      [-4.534,4.871,14.592],
      [-0.649,-5.248,14.976],
      [2.403,-5.675,12.386],
      [2.403,-5.675,15.019],
    ],
    faces: [
      [5,0,4],
      [4,1,5],
      [5,2,3],
      [0,5,3],
      [3,7,0],
      [6,0,7],
      [9,5,1],
      [5,9,8],
      [8,2,5],
      [8,11,10],
      [2,8,10],
      [2,10,7],
      [7,3,2],
      [12,1,4],
      [1,12,9],
      [13,8,12],
      [8,13,11],
      [12,4,0],
      [12,6,13],
      [6,12,0],
      [8,9,12],
      [10,11,7],
      [6,7,11],
      [13,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.114,-6.642],[4.526,-4.861]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.31,3.35,0.72],[4.36,6.37,0.58],[7.27,9.28,0.58],[10.18,12.19,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.11,
    sill: true,
    ledge: 4.08,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-46-amsterdam",
  name: "Jacob Catskade 46",
  description: "De gevel aan de waterzijde is circa 4,97 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02082/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
