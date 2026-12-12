// Erich Salomonstraat 527 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012155132",
  origin: [128586.61,485470.6],
  groundHeight: 43.139,
  groundSamplePoints: [[-1.205,4.782],[-3.155,2.561]],
  groundNapM: 0.149,
  parts: [
  {
    vertices: [
      [-1.989,-6.339,-0.55],
      [-6.041,-2.776,-0.55],
      [1.761,6.109,-0.55],
      [3.229,4.82,-0.55],
      [3.698,5.355,-0.55],
      [5.506,3.766,-0.55],
      [5.037,3.232,-0.55],
      [5.816,2.548,-0.55],
      [0.429,-3.585,-0.55],
      [-2.998,0.69,-0.55],
      [5.506,3.766,10.783],
      [3.698,5.355,10.829],
      [3.229,4.82,10.829],
      [1.761,6.109,10.829],
      [5.037,3.232,10.783],
      [-1.989,-6.339,6.961],
      [0.429,-3.585,6.796],
      [-6.041,-2.776,7.141],
      [-2.998,0.69,6.933],
      [-2.998,0.69,12.734],
      [0.429,-3.585,12.701],
      [5.816,2.548,10.783],
    ],
    faces: [
      [6,7,8],
      [8,0,1],
      [3,9,2],
      [3,4,5],
      [9,8,1],
      [6,9,3],
      [3,5,6],
      [9,6,8],
      [4,11,10],
      [10,5,4],
      [12,4,3],
      [4,12,11],
      [2,13,12],
      [12,3,2],
      [5,10,14],
      [14,6,5],
      [8,16,0],
      [15,0,16],
      [15,1,0],
      [1,15,17],
      [18,2,9],
      [18,19,13],
      [2,18,13],
      [18,9,1],
      [1,17,18],
      [7,21,16],
      [16,8,7],
      [20,16,21],
      [6,14,21],
      [21,7,6],
      [20,18,16],
      [18,20,19],
      [17,15,16],
      [16,18,17],
      [12,13,19],
      [10,11,12],
      [20,21,14],
      [12,19,14],
      [14,10,12],
      [20,14,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.815,2.552],[1.76,6.113]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.41,0.72],[4.6,6.91,0.65],[7.92,10.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.87,
    sill: false,
    ledge: 3.93,
  },
];

await canalBuilding(survey, facades, {
  slug: "erich-salomonstraat-527-amsterdam",
  name: "Erich Salomonstraat 527",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000590/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
