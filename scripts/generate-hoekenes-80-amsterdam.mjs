// Hoekenes 80 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012131795",
  origin: [115140.47,485214.5],
  groundHeight: 42.492,
  groundSamplePoints: [[-6.581,-4.138],[-6.428,-4.619],[-6.735,-3.658],[-7.581,-4.458]],
  groundNapM: -0.498,
  parts: [
  {
    vertices: [
      [-4.137,-0.889,-0.55],
      [-4.967,1.677,-0.55],
      [4.078,4.618,-0.55],
      [4.913,2.014,-0.55],
      [4.438,1.863,-0.55],
      [5.468,-1.356,-0.55],
      [-4.988,-4.7,-0.55],
      [-5.603,-2.779,-0.55],
      [-4.154,-2.318,-0.55],
      [-4.56,-1.044,-0.55],
      [4.913,2.014,5.609],
      [4.078,4.618,5.588],
      [4.438,1.863,5.614],
      [-4.967,1.677,5.696],
      [-4.137,-0.889,5.717],
      [-4.56,-1.044,5.722],
      [-4.154,-2.318,5.732],
      [-4.988,-4.7,5.765],
      [5.468,-1.356,5.64],
      [-5.603,-2.779,5.75],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [8,5,6],
      [6,7,8],
      [8,9,0],
      [1,4,0],
      [0,5,8],
      [5,0,4],
      [2,11,3],
      [10,3,11],
      [10,4,3],
      [4,10,12],
      [13,1,0],
      [0,14,13],
      [1,13,11],
      [11,2,1],
      [9,15,14],
      [14,0,9],
      [15,9,8],
      [8,16,15],
      [18,6,5],
      [6,18,17],
      [7,19,16],
      [16,8,7],
      [4,12,5],
      [18,5,12],
      [19,7,6],
      [6,17,19],
      [14,15,16],
      [11,13,12],
      [12,10,11],
      [17,18,16],
      [16,19,17],
      [14,12,13],
      [16,18,14],
      [12,14,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.966,1.69],[-4.988,-4.688]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.56,0.72],[3.75,5.02,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.66,
    sill: false,
    ledge: 3.08,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoekenes-80-amsterdam",
  name: "Hoekenes 80",
  description: "De gevel aan de waterzijde is circa 6,38 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000291/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
