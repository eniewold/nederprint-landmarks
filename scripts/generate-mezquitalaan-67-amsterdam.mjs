// Mezquitalaan 67 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012136319",
  origin: [117162.76,486894.45],
  groundHeight: 42.258,
  groundSamplePoints: [[-4.618,0.415],[-5.355,-2.373],[-3.881,3.204],[-5.633,0.683]],
  groundNapM: -0.732,
  parts: [
  {
    vertices: [
      [-2.669,2.985,-0.55],
      [-2.553,2.955,-0.55],
      [-1.838,5.659,-0.55],
      [4.849,3.909,-0.55],
      [4.702,3.353,-0.55],
      [4.595,3.332,-0.55],
      [2.629,-4.107,-0.55],
      [-4.785,-5.496,-0.55],
      [-2.987,1.315,-0.55],
      [-3.103,1.345,-0.55],
      [4.849,3.909,11.094],
      [-1.838,5.659,11.218],
      [-2.553,2.955,11.214],
      [-2.669,2.985,11.216],
      [4.702,3.353,11.093],
      [-3.103,1.345,11.213],
      [-2.987,1.315,11.211],
      [4.595,3.332,11.095],
      [-4.785,-5.496,11.199],
      [2.629,-4.107,11.082],
    ],
    faces: [
      [5,2,3],
      [3,4,5],
      [8,6,7],
      [8,9,0],
      [2,5,1],
      [6,8,5],
      [8,0,1],
      [1,5,8],
      [2,11,10],
      [10,3,2],
      [0,13,12],
      [12,1,0],
      [12,2,1],
      [2,12,11],
      [3,10,14],
      [14,4,3],
      [15,0,9],
      [0,15,13],
      [16,9,8],
      [9,16,15],
      [14,5,4],
      [5,14,17],
      [18,8,7],
      [8,18,16],
      [19,7,6],
      [7,19,18],
      [5,17,19],
      [19,6,5],
      [16,18,19],
      [13,15,16],
      [10,11,17],
      [17,14,10],
      [16,19,17],
      [12,13,16],
      [12,17,11],
      [12,16,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.839,5.648],[-4.786,-5.507]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.61,0.72],[3.8,5.36,0.65],[6.37,7.94,0.65],[8.95,10.52,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.16,
    sill: false,
    ledge: 3.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "mezquitalaan-67-amsterdam",
  name: "Mezquitalaan 67",
  description: "De gevel aan de waterzijde is circa 11,54 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00932/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
