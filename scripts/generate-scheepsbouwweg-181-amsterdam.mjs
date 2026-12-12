// Scheepsbouwweg 181 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249196",
  origin: [121834.19,491205.33],
  groundHeight: 44.199,
  groundSamplePoints: [[8.862,-2.464],[8.568,-3.524],[9.157,-1.404],[7.851,-2.183]],
  groundNapM: 1.209,
  parts: [
  {
    vertices: [
      [-7.152,-0.254,-0.55],
      [-7.092,-0.036,-0.55],
      [-6.986,-0.068,-0.55],
      [-5.951,3.738,-0.55],
      [-6.042,3.764,-0.55],
      [-5.994,3.942,-0.55],
      [7.139,0.314,-0.55],
      [5.962,-3.925,-0.55],
      [-3.369,3.217,-0.55],
      [-4.717,-0.936,-0.55],
      [-3.369,3.217,3.556],
      [-5.994,3.942,3.611],
      [-7.092,-0.036,3.615],
      [-7.152,-0.254,3.615],
      [-6.986,-0.068,3.613],
      [-4.717,-0.936,6.839],
      [-4.717,-0.936,3.564],
      [5.962,-3.925,6.975],
      [-6.042,3.764,3.611],
      [7.139,0.314,7.025],
      [-5.951,3.738,3.609],
      [-3.369,3.217,6.891],
    ],
    faces: [
      [7,8,6],
      [8,7,9],
      [2,0,1],
      [3,4,5],
      [3,8,9],
      [0,2,9],
      [8,3,5],
      [9,2,3],
      [5,11,10],
      [10,8,5],
      [12,1,0],
      [0,13,12],
      [1,12,14],
      [14,2,1],
      [16,9,7],
      [16,17,15],
      [17,16,7],
      [11,5,4],
      [4,18,11],
      [6,19,17],
      [17,7,6],
      [16,0,9],
      [0,16,13],
      [20,4,3],
      [4,20,18],
      [15,10,16],
      [10,15,21],
      [10,21,19],
      [6,8,10],
      [10,19,6],
      [20,3,2],
      [2,14,20],
      [15,17,21],
      [19,21,17],
      [11,18,20],
      [16,10,20],
      [12,13,14],
      [11,20,10],
      [16,14,13],
      [16,20,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.961,-3.941],[7.139,0.298]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.2,0.72],[4.39,6.3,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.94,
    sill: false,
    ledge: 3.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-181-amsterdam",
  name: "Scheepsbouwweg 181",
  description: "De gevel aan de waterzijde is circa 4,4 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00378/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
