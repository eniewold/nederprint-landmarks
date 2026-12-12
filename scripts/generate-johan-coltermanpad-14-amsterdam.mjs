// Johan Coltermanpad 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239328",
  origin: [115346.88,488172.05],
  groundHeight: 42.315,
  groundSamplePoints: [[-0.135,7.61],[-1.558,7.584],[1.287,7.636],[-0.154,8.66]],
  groundNapM: -0.675,
  parts: [
  {
    vertices: [
      [2.738,6.317,-0.55],
      [2.957,-6.204,-0.55],
      [-2.741,-6.315,-0.55],
      [-2.953,6.213,-0.55],
      [2.913,-3.696,-0.55],
      [-2.784,-3.757,-0.55],
      [2.878,-1.715,-0.55],
      [-2.826,-1.243,-0.55],
      [-2.741,-6.315,3.137],
      [2.957,-6.204,3.118],
      [2.913,-3.696,3.082],
      [2.738,6.317,8.882],
      [-2.953,6.213,8.902],
      [-2.826,-1.243,5.949],
      [-2.784,-3.757,3.1],
      [-2.784,-3.757,6.006],
      [-2.826,-1.243,8.868],
      [-0.26,-0.57,8.862],
      [-0.26,-0.57,5.953],
      [2.878,-1.715,6.003],
      [2.878,-1.715,8.846],
      [2.913,-3.696,6.048],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [7,3,0],
      [4,5,6],
      [6,7,0],
      [7,6,5],
      [9,2,1],
      [2,9,8],
      [4,10,1],
      [9,1,10],
      [3,12,11],
      [11,0,3],
      [14,7,5],
      [14,15,13],
      [7,14,13],
      [13,3,7],
      [13,16,12],
      [3,13,12],
      [17,18,19],
      [19,20,17],
      [14,5,2],
      [2,8,14],
      [15,14,10],
      [10,21,15],
      [6,19,10],
      [10,4,6],
      [21,10,19],
      [17,13,18],
      [13,17,16],
      [0,11,19],
      [19,6,0],
      [20,19,11],
      [8,9,10],
      [10,14,8],
      [21,19,18],
      [13,15,18],
      [21,18,15],
      [12,16,17],
      [20,11,17],
      [12,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.734,6.312],[-2.956,6.209]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.73,0.72],[3.92,5.56,0.65],[6.57,8.2,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.84,
    sill: false,
    ledge: 3.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "johan-coltermanpad-14-amsterdam",
  name: "Johan Coltermanpad 14",
  description: "De gevel aan de waterzijde is circa 5,69 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/20/TMX7316010203-001883/pano_0001_003854/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
