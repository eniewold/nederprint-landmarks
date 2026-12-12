// John Fernhouthof 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246407",
  origin: [128427.14,485676.31],
  groundHeight: 43.826,
  groundSamplePoints: [[-4.258,-4.851],[-3.188,-5.791],[-5.329,-3.911],[-4.951,-5.64]],
  groundNapM: 0.836,
  parts: [
  {
    vertices: [
      [1.224,5.709,-0.55],
      [5.51,1.949,-0.55],
      [-1.226,-5.72,-0.55],
      [-5.51,-1.96,-0.55],
      [-5.225,-2.21,-0.55],
      [-5.384,-1.817,-0.55],
      [-5.384,-1.817,9.812],
      [-5.384,-1.817,9.662],
      [-5.104,-2.083,9.8],
      [-5.104,-2.083,12.806],
      [-5.51,-1.96,9.663],
      [1.224,5.709,9.922],
      [-1.226,-5.72,7.751],
      [5.51,1.949,9.951],
      [-5.225,-2.21,9.799],
      [-5.225,-2.21,9.949],
    ],
    faces: [
      [4,3,5],
      [4,0,1],
      [1,2,4],
      [0,4,5],
      [6,7,8],
      [8,9,6],
      [7,5,3],
      [3,10,7],
      [7,0,5],
      [7,6,11],
      [0,7,11],
      [1,13,2],
      [12,2,13],
      [0,11,1],
      [13,1,11],
      [10,3,4],
      [4,14,10],
      [9,8,14],
      [14,15,9],
      [14,4,2],
      [14,12,15],
      [12,14,2],
      [7,10,14],
      [14,8,7],
      [11,6,9],
      [12,13,9],
      [9,15,12],
      [11,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.51,-1.956],[-1.226,-5.716]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.02,0.72],[4.21,5.85,0.65],[6.86,8.5,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.86,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-20-amsterdam",
  name: "John Fernhouthof 20",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000565/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
