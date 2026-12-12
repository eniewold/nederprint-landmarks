// Lijnbaansgracht 46 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173180",
  origin: [120497.3,488054.58],
  groundHeight: 43.485,
  groundSamplePoints: [[-8.954,-0.626],[-9.624,-2.282],[-8.284,1.031],[-9.928,-0.232]],
  groundNapM: 0.495,
  parts: [
  {
    vertices: [
      [-6.364,2.183,-0.55],
      [7.076,4.363,-0.55],
      [7.571,2.688,-0.55],
      [7.414,2.642,-0.55],
      [8.459,-0.872,-0.55],
      [8.583,-0.836,-0.55],
      [8.719,-1.311,-0.55],
      [1.49,-2.73,-0.55],
      [-9.042,-4.444,-0.55],
      [7.104,-1.627,-0.55],
      [5.469,4.102,-0.55],
      [1.49,-2.73,12.517],
      [7.104,-1.627,12.35],
      [-6.364,2.183,12.746],
      [-9.042,-4.444,12.829],
      [7.414,2.642,9.773],
      [7.571,2.688,9.483],
      [7.076,4.363,9.525],
      [5.469,4.102,12.395],
      [8.719,-1.311,9.441],
      [8.583,-0.836,9.445],
      [8.459,-0.872,9.673],
    ],
    faces: [
      [0,7,8],
      [9,3,4],
      [3,1,2],
      [4,5,6],
      [10,7,0],
      [1,3,10],
      [9,4,6],
      [3,9,10],
      [7,10,9],
      [12,7,9],
      [7,12,11],
      [13,0,8],
      [8,14,13],
      [11,8,7],
      [8,11,14],
      [16,3,2],
      [3,16,15],
      [10,18,17],
      [17,1,10],
      [5,20,19],
      [19,6,5],
      [1,17,16],
      [16,2,1],
      [3,15,21],
      [21,4,3],
      [4,21,20],
      [20,5,4],
      [0,13,18],
      [18,10,0],
      [19,9,6],
      [9,19,12],
      [11,12,18],
      [13,14,11],
      [11,18,13],
      [17,18,15],
      [15,16,17],
      [19,20,21],
      [12,15,18],
      [12,19,21],
      [21,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.363,2.182],[-9.042,-4.445]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.44,0.72],[4.52,6.44,0.58],[7.34,9.25,0.58],[10.15,12.07,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.71,
    sill: true,
    ledge: 3.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-46-amsterdam",
  name: "Lijnbaansgracht 46",
  description: "De gevel aan de waterzijde is circa 7,15 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00249/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
