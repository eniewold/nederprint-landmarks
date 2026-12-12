// Herengracht 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175398",
  origin: [121289.02,488000.44],
  groundHeight: 43.559,
  groundSamplePoints: [[-5.21,3.267],[-5.744,2.377],[-4.675,4.157],[-6.11,3.808]],
  groundNapM: 0.569,
  parts: [
  {
    vertices: [
      [-2.982,4.347,-0.55],
      [5.188,-0.851,-0.55],
      [4.25,-2.45,-0.55],
      [3.289,-4.038,-0.55],
      [0.819,-3.1,-0.55],
      [-5.121,0.787,-0.55],
      [-3.024,4.25,-0.55],
      [4.339,-2.299,-0.55],
      [-3.929,2.756,-0.55],
      [-3.929,2.756,15.806],
      [-5.121,0.787,12.359],
      [4.25,-2.45,15.411],
      [4.339,-2.299,15.674],
      [0.819,-3.1,11.937],
      [3.289,-4.038,12.633],
      [5.188,-0.851,13.233],
      [-2.982,4.347,13.116],
      [-3.024,4.25,13.268],
    ],
    faces: [
      [4,7,2],
      [2,3,4],
      [4,5,8],
      [6,0,1],
      [7,4,1],
      [4,8,6],
      [6,1,4],
      [10,8,5],
      [8,10,9],
      [7,12,11],
      [11,2,7],
      [13,5,4],
      [5,13,10],
      [13,4,3],
      [3,14,13],
      [2,11,14],
      [14,3,2],
      [0,16,1],
      [15,1,16],
      [16,0,6],
      [6,17,16],
      [17,6,8],
      [8,9,17],
      [1,15,7],
      [12,7,15],
      [13,9,10],
      [11,13,14],
      [9,11,12],
      [13,11,9],
      [15,16,12],
      [9,12,17],
      [17,12,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.983,4.352],[-5.122,0.792]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.52,0.72],[4.15,6.34,0.65],[7.35,9.55,0.65],[10.56,12.76,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.68,
    sill: false,
    ledge: 3.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-13-amsterdam",
  name: "Herengracht 13",
  description: "De gevel aan de waterzijde is circa 4,15 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00871/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
