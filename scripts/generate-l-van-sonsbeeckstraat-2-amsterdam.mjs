// L. van Sonsbeeckstraat 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012103176",
  origin: [115056.6,485898.52],
  groundHeight: 42.111,
  groundSamplePoints: [[-15.663,-2.462],[14.184,7.129]],
  groundNapM: -0.879,
  parts: [
  {
    vertices: [
      [-12.222,-8.694,-0.55],
      [-15.059,0.248,-0.55],
      [12.122,8.991,-0.55],
      [14.973,0.043,-0.55],
      [15.185,0.104,-0.55],
      [15.267,-0.183,-0.55],
      [-12.296,-9.028,-0.55],
      [-12.395,-8.743,-0.55],
      [-14.259,-2.275,-0.55],
      [12.922,6.479,-0.55],
      [-14.259,-2.275,4.686],
      [-14.259,-2.275,3.488],
      [-12.222,-8.694,4.745],
      [15.185,0.104,4.747],
      [14.973,0.043,4.747],
      [15.267,-0.183,4.75],
      [-12.296,-9.028,4.748],
      [12.122,8.991,3.419],
      [-15.059,0.248,3.418],
      [12.922,6.479,3.489],
      [12.922,6.479,4.688],
      [-12.395,-8.743,4.745],
    ],
    faces: [
      [3,4,5],
      [6,7,0],
      [9,8,1],
      [1,2,9],
      [3,5,6],
      [3,8,9],
      [0,3,6],
      [8,3,0],
      [11,8,0],
      [11,12,10],
      [12,11,0],
      [14,13,3],
      [4,3,13],
      [4,13,5],
      [15,5,13],
      [16,6,5],
      [5,15,16],
      [1,18,2],
      [17,2,18],
      [2,17,9],
      [19,9,17],
      [18,1,8],
      [8,11,18],
      [11,10,19],
      [20,19,10],
      [7,21,12],
      [12,0,7],
      [21,7,6],
      [6,16,21],
      [19,20,14],
      [3,9,19],
      [19,14,3],
      [17,18,19],
      [11,19,18],
      [15,13,14],
      [12,21,16],
      [20,10,14],
      [16,15,14],
      [12,14,10],
      [16,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[12.121,8.985],[-15.06,0.242]],
    margin: 0.24,
    bays: 10,
    entrance: 5,
    storeys: [[0.53,2.75,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.39,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "l-van-sonsbeeckstraat-2-amsterdam",
  name: "L. van Sonsbeeckstraat 2",
  description: "De gevel aan de waterzijde is circa 28,55 m breed met een uitstekende daklijst. Het model heeft 10 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000374/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
