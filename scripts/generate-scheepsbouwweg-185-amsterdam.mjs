// Scheepsbouwweg 185 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249198",
  origin: [121836.49,491213.86],
  groundHeight: 44.158,
  groundSamplePoints: [[7.908,-2.231],[8.203,-1.17],[7.613,-3.291],[8.92,-2.512]],
  groundNapM: 1.168,
  parts: [
  {
    vertices: [
      [-5.876,4.164,-0.55],
      [-3.585,3.533,-0.55],
      [-3.659,3.267,-0.55],
      [6.825,0.37,-0.55],
      [6.681,-1.592,-0.55],
      [6.018,-3.975,-0.55],
      [-7.109,-0.299,-0.55],
      [-3.935,3.629,-0.55],
      [-4.674,-0.981,-0.55],
      [-3.585,3.533,6.937],
      [-3.935,3.629,3.648],
      [-3.935,3.629,6.933],
      [-3.659,3.267,6.934],
      [6.825,0.37,7.049],
      [6.018,-3.975,7.0],
      [6.681,-1.592,7.03],
      [-4.674,-0.981,6.883],
      [-4.674,-0.981,3.597],
      [-5.876,4.164,3.679],
      [-7.109,-0.299,3.637],
    ],
    faces: [
      [7,1,2],
      [8,3,4],
      [4,5,8],
      [2,6,0],
      [0,7,2],
      [3,8,2],
      [6,2,8],
      [10,11,9],
      [1,7,10],
      [10,9,1],
      [1,9,12],
      [12,2,1],
      [2,12,3],
      [13,3,12],
      [4,15,14],
      [14,5,4],
      [17,8,5],
      [17,14,16],
      [14,17,5],
      [3,13,15],
      [15,4,3],
      [0,18,10],
      [10,7,0],
      [17,6,8],
      [6,17,19],
      [16,10,17],
      [10,16,11],
      [19,0,6],
      [0,19,18],
      [12,9,11],
      [15,13,16],
      [16,14,15],
      [12,11,16],
      [12,16,13],
      [17,10,19],
      [18,19,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.018,-3.99],[7.197,0.252]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.21,0.72],[4.4,6.33,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.97,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-185-amsterdam",
  name: "Scheepsbouwweg 185",
  description: "De gevel aan de waterzijde is circa 4,4 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01430/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
