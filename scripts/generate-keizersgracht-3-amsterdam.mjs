// Keizersgracht 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168206",
  origin: [121151.38,488057.79],
  groundHeight: 44.198,
  groundSamplePoints: [[-5.248,2.899],[-5.74,2.014],[-4.757,3.784],[-6.166,3.409]],
  groundNapM: 1.208,
  parts: [
  {
    vertices: [
      [-5.049,0.468,-0.55],
      [-3.083,4.009,-0.55],
      [5.844,-1.181,-0.55],
      [5.038,-2.603,-0.55],
      [3.415,-1.684,-0.55],
      [2.251,-3.738,-0.55],
      [-0.589,-2.102,-0.55],
      [2.31,0.873,-0.55],
      [-5.049,0.468,12.03],
      [-0.589,-2.102,9.403],
      [-0.589,-2.102,11.921],
      [0.569,0.549,9.37],
      [0.569,0.549,11.915],
      [-3.083,4.009,12.014],
      [3.415,-1.684,9.324],
      [5.038,-2.603,9.296],
      [5.844,-1.181,9.274],
      [2.251,-3.738,9.354],
      [2.31,0.873,9.335],
      [2.31,0.873,11.882],
    ],
    faces: [
      [6,0,1],
      [4,2,3],
      [4,5,6],
      [6,1,7],
      [2,4,7],
      [4,6,7],
      [9,0,6],
      [9,10,8],
      [0,9,8],
      [11,12,9],
      [10,9,12],
      [13,1,0],
      [0,8,13],
      [15,4,3],
      [4,15,14],
      [2,16,3],
      [15,3,16],
      [17,6,5],
      [6,17,9],
      [4,14,5],
      [17,5,14],
      [19,11,18],
      [11,19,12],
      [1,13,18],
      [18,7,1],
      [19,18,13],
      [7,18,16],
      [16,2,7],
      [8,10,12],
      [19,13,12],
      [8,12,13],
      [14,15,16],
      [9,17,14],
      [18,11,14],
      [14,16,18],
      [9,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.085,4.014],[-5.051,0.473]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.48,0.72],[4.56,6.31,0.58],[7.21,8.96,0.58],[9.86,11.61,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.97,
    sill: true,
    ledge: 3.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-3-amsterdam",
  name: "Keizersgracht 3",
  description: "De gevel aan de waterzijde is circa 4,05 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01771/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
