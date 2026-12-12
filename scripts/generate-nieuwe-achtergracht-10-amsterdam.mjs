// Nieuwe Achtergracht 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182004",
  origin: [122167.06,486093.45],
  groundHeight: 43.584,
  groundSamplePoints: [[-2.942,8.291],[-1.94,8.602],[-3.943,7.981],[-3.253,9.294]],
  groundNapM: 0.594,
  parts: [
  {
    vertices: [
      [-4.548,6.385,-0.55],
      [-0.541,7.627,-0.55],
      [4.648,-9.125,-0.55],
      [2.48,-9.796,-0.55],
      [-0.233,-1.038,-0.55],
      [-2.078,-1.611,-0.55],
      [0.12,-2.178,-0.55],
      [2.365,-1.756,-0.55],
      [-0.541,7.627,15.187],
      [-4.548,6.385,15.204],
      [-2.078,-1.611,15.134],
      [-0.233,-1.038,15.126],
      [0.12,-2.178,12.408],
      [0.12,-2.178,15.116],
      [2.48,-9.796,12.407],
      [4.648,-9.125,12.414],
      [1.002,-3.077,15.104],
      [1.002,-3.077,12.409],
      [2.365,-1.756,12.415],
      [2.365,-1.756,15.105],
    ],
    faces: [
      [7,6,4],
      [4,5,0],
      [4,1,7],
      [7,2,3],
      [1,4,0],
      [6,7,3],
      [0,9,8],
      [8,1,0],
      [10,0,5],
      [0,10,9],
      [11,5,4],
      [5,11,10],
      [12,4,6],
      [12,13,11],
      [4,12,11],
      [14,3,2],
      [2,15,14],
      [16,17,18],
      [18,19,16],
      [7,18,15],
      [15,2,7],
      [1,8,18],
      [18,7,1],
      [19,18,8],
      [14,6,3],
      [6,14,12],
      [16,12,17],
      [12,16,13],
      [15,18,17],
      [12,14,17],
      [15,17,14],
      [9,10,11],
      [19,8,11],
      [13,16,19],
      [9,11,8],
      [11,13,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.539,7.623],[-4.545,6.381]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.17,0.72],[5.25,7.74,0.58],[8.64,11.12,0.58],[12.02,14.51,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.15,
    sill: true,
    ledge: 4.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-achtergracht-10-amsterdam",
  name: "Nieuwe Achtergracht 10",
  description: "De gevel aan de waterzijde is circa 4,19 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_00309/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
