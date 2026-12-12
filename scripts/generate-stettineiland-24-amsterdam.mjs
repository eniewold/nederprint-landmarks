// Stettineiland 24 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247671",
  origin: [120373.23,489636.73],
  groundHeight: 43.744,
  groundSamplePoints: [[-4.659,-0.275],[1.097,4.547]],
  groundNapM: 0.754,
  parts: [
  {
    vertices: [
      [-5.399,2.722,-0.55],
      [-1.722,5.812,-0.55],
      [5.412,-2.704,-0.55],
      [1.707,-5.802,-0.55],
      [-3.518,0.466,-0.55],
      [0.137,3.592,-0.55],
      [2.807,0.405,-0.55],
      [-0.896,-2.68,-0.55],
      [0.137,3.592,6.871],
      [-1.722,5.812,7.077],
      [2.807,0.405,12.571],
      [0.137,3.592,8.884],
      [-5.399,2.722,7.123],
      [-3.518,0.466,6.914],
      [-3.518,0.466,8.942],
      [1.707,-5.802,8.843],
      [5.412,-2.704,8.847],
      [-0.896,-2.68,12.574],
    ],
    faces: [
      [0,1,5],
      [3,6,2],
      [6,3,7],
      [4,0,5],
      [4,6,7],
      [6,4,5],
      [1,9,8],
      [8,5,1],
      [8,11,10],
      [6,5,8],
      [8,10,6],
      [13,0,4],
      [0,13,12],
      [13,14,11],
      [11,8,13],
      [0,12,9],
      [9,1,0],
      [15,3,2],
      [2,16,15],
      [6,10,16],
      [16,2,6],
      [15,7,3],
      [7,15,17],
      [13,4,7],
      [13,17,14],
      [17,13,7],
      [13,8,12],
      [9,12,8],
      [16,10,15],
      [17,15,10],
      [10,11,14],
      [14,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.707,-5.804],[5.412,-2.707]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.88,0.72],[4.07,5.86,0.65],[6.87,8.65,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.29,
    sill: false,
    ledge: 3.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-24-amsterdam",
  name: "Stettineiland 24",
  description: "De gevel aan de waterzijde is circa 4,83 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/04/24/TMX7316010203-000277/pano_0001_001307/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
