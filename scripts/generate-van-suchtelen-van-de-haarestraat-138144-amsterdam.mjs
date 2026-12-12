// Van Suchtelen van de Haarestraat 138–144 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012141258",
  origin: [115037.59,485697.27],
  groundHeight: 42.001,
  groundSamplePoints: [[-6.122,-1.963],[-7.463,2.212],[-4.781,-6.139],[-7.122,-2.284]],
  groundNapM: -0.989,
  parts: [
  {
    vertices: [
      [2.011,9.847,-0.55],
      [4.35,2.562,-0.55],
      [5.207,2.838,-0.55],
      [6.026,0.285,-0.55],
      [5.169,0.012,-0.55],
      [7.378,-6.872,-0.55],
      [-2.155,-9.914,-0.55],
      [-7.459,6.601,-0.55],
      [-7.332,6.642,-0.55],
      [-7.392,6.828,-0.55],
      [-2.155,-9.914,14.614],
      [7.378,-6.872,14.507],
      [5.169,0.012,14.513],
      [6.026,0.285,14.503],
      [5.207,2.838,14.506],
      [2.011,9.847,14.522],
      [-7.392,6.828,14.628],
      [4.35,2.562,14.515],
      [-7.332,6.642,14.628],
      [-7.459,6.601,14.629],
    ],
    faces: [
      [4,2,3],
      [4,5,6],
      [6,7,8],
      [8,9,0],
      [2,4,1],
      [1,6,8],
      [8,0,1],
      [6,1,4],
      [11,6,5],
      [6,11,10],
      [4,12,11],
      [11,5,4],
      [13,4,3],
      [4,13,12],
      [2,14,13],
      [13,3,2],
      [9,16,15],
      [15,0,9],
      [1,17,14],
      [14,2,1],
      [16,9,8],
      [8,18,16],
      [7,19,18],
      [18,8,7],
      [10,7,6],
      [7,10,19],
      [0,15,17],
      [17,1,0],
      [13,14,12],
      [10,11,12],
      [18,19,10],
      [15,16,18],
      [17,12,14],
      [18,10,17],
      [17,15,18],
      [12,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.519,6.8],[-2.155,-9.901]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.75,0.72],[3.94,5.68,0.65],[6.69,8.43,0.65],[9.44,11.18,0.65],[12.19,13.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.57,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "van-suchtelen-van-de-haarestraat-138144-amsterdam",
  name: "Van Suchtelen van de Haarestraat 138–144",
  description: "De gevel aan de waterzijde is circa 17,54 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/04/13/TMX7316010203-002089/pano_0000_002406/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
