// Rapenburg 34 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181214",
  origin: [122374.28,487165.93],
  groundHeight: 44.092,
  groundSamplePoints: [[-4.911,-5.676],[-3.939,-6.453],[-5.883,-4.899],[-5.566,-6.496]],
  groundNapM: 1.102,
  parts: [
  {
    vertices: [
      [-2.124,-6.189,-0.55],
      [-5.544,-3.21,-0.55],
      [-5.682,-3.37,-0.55],
      [-6.012,-3.083,-0.55],
      [2.003,6.122,-0.55],
      [6.228,2.445,-0.55],
      [5.447,1.55,-0.55],
      [4.975,1.96,-0.55],
      [5.447,1.55,13.111],
      [6.228,2.445,13.109],
      [4.975,1.96,13.112],
      [-5.682,-3.37,13.137],
      [-5.544,-3.21,13.137],
      [-6.012,-3.083,13.137],
      [2.003,6.122,13.112],
      [-2.124,-6.189,13.134],
    ],
    faces: [
      [1,2,3],
      [7,5,6],
      [7,0,1],
      [1,3,4],
      [5,7,4],
      [7,1,4],
      [5,9,6],
      [8,6,9],
      [8,7,6],
      [7,8,10],
      [12,11,1],
      [2,1,11],
      [13,3,2],
      [2,11,13],
      [4,14,9],
      [9,5,4],
      [14,4,3],
      [3,13,14],
      [7,10,0],
      [15,0,10],
      [15,1,0],
      [1,15,12],
      [13,11,12],
      [8,9,10],
      [12,15,10],
      [14,13,12],
      [14,10,9],
      [14,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.012,-3.068],[-2.124,-6.175]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.09,0.72],[4.28,6.33,0.65],[7.34,9.39,0.65],[10.4,12.45,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.09,
    sill: false,
    ledge: 3.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "rapenburg-34-amsterdam",
  name: "Rapenburg 34",
  description: "De gevel aan de waterzijde is circa 4,98 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/06/TMX7316010203-000354/pano_0001_001230/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
