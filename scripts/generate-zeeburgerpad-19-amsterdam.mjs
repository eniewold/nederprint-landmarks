// Zeeburgerpad 19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180829",
  origin: [123900.33,486662.85],
  groundHeight: 43.685,
  groundSamplePoints: [[-0.129,11.622],[-3.347,11.589],[3.088,11.656]],
  groundNapM: 0.695,
  parts: [
  {
    vertices: [
      [6.53,-10.211,-0.55],
      [-6.291,-10.341,-0.55],
      [-6.55,10.215,-0.55],
      [6.32,10.349,-0.55],
      [6.378,4.608,-0.55],
      [6.426,0.0,-0.55],
      [-6.416,-0.359,-0.55],
      [-6.477,4.427,-0.55],
      [-6.477,4.427,4.791],
      [-6.477,4.427,4.219],
      [-6.416,-0.359,3.917],
      [6.426,0.0,7.141],
      [6.426,0.0,3.949],
      [-6.416,-0.359,7.159],
      [-6.291,-10.341,7.187],
      [6.32,10.349,4.06],
      [-6.55,10.215,4.056],
      [6.378,4.608,4.222],
      [6.53,-10.211,7.17],
      [6.378,4.608,4.79],
    ],
    faces: [
      [2,3,4],
      [6,5,0],
      [0,1,6],
      [4,7,2],
      [7,4,5],
      [5,6,7],
      [10,7,6],
      [9,10,8],
      [7,10,9],
      [10,13,12],
      [11,12,13],
      [10,6,1],
      [10,14,13],
      [14,10,1],
      [2,16,3],
      [15,3,16],
      [3,15,4],
      [17,4,15],
      [18,1,0],
      [1,18,14],
      [16,2,7],
      [7,9,16],
      [9,8,17],
      [19,17,8],
      [17,19,12],
      [5,4,12],
      [17,12,4],
      [12,11,18],
      [0,5,12],
      [12,18,0],
      [15,16,17],
      [9,17,16],
      [8,10,12],
      [12,19,8],
      [13,14,18],
      [18,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.319,10.339],[-6.55,10.206]],
    margin: 0.24,
    bays: 9,
    entrance: 4,
    storeys: [[0.53,3.39,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.03,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeeburgerpad-19-amsterdam",
  name: "Zeeburgerpad 19",
  description: "De gevel aan de waterzijde is circa 12,87 m breed met een uitstekende daklijst. Het model heeft 9 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000176/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
