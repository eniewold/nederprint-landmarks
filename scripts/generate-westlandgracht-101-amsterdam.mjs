// Westlandgracht 101 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012109477",
  origin: [118141.24,485093.32],
  groundHeight: 43.639,
  groundSamplePoints: [[-7.115,-0.029],[-7.109,-1.681],[-7.12,1.623],[-8.164,-0.033]],
  groundNapM: 0.649,
  parts: [
  {
    vertices: [
      [5.786,-3.297,-0.55],
      [-5.749,-3.337,-0.55],
      [-5.771,3.271,-0.55],
      [5.761,3.311,-0.55],
      [1.505,3.296,-0.55],
      [1.726,-3.311,-0.55],
      [-2.947,3.281,-0.55],
      [-2.941,-3.327,-0.55],
      [1.505,3.296,14.91],
      [1.505,3.296,12.469],
      [-2.947,3.281,17.011],
      [5.761,3.311,12.358],
      [-5.771,3.271,12.832],
      [-5.749,-3.337,12.837],
      [-2.941,-3.327,16.99],
      [5.786,-3.297,12.341],
      [1.726,-3.311,14.788],
      [1.726,-3.311,12.446],
    ],
    faces: [
      [3,5,4],
      [5,3,0],
      [6,7,2],
      [7,1,2],
      [7,4,5],
      [4,7,6],
      [6,10,9],
      [9,4,6],
      [8,9,10],
      [4,9,11],
      [11,3,4],
      [12,2,1],
      [1,13,12],
      [13,1,7],
      [7,14,13],
      [3,11,15],
      [15,0,3],
      [9,8,16],
      [16,17,9],
      [17,7,5],
      [17,16,14],
      [7,17,14],
      [2,12,6],
      [10,6,12],
      [15,5,0],
      [5,15,17],
      [14,10,12],
      [12,13,14],
      [16,8,14],
      [10,14,8],
      [11,9,17],
      [17,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.776,3.279],[-5.753,-3.328]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.21,0.72],[4.4,6.57,0.65],[7.58,9.75,0.65],[10.76,12.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.57,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "westlandgracht-101-amsterdam",
  name: "Westlandgracht 101",
  description: "De gevel aan de waterzijde is circa 6,61 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_09_07_51_00547/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
