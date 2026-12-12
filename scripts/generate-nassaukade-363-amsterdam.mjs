// Nassaukade 363 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156639",
  origin: [120307.21,486566.45],
  groundHeight: 43.43,
  groundSamplePoints: [[6.175,3.474],[5.171,4.527],[7.179,2.42],[6.936,4.198]],
  groundNapM: 0.44,
  parts: [
  {
    vertices: [
      [6.143,1.019,-0.55],
      [7.041,0.355,-0.55],
      [-4.224,-4.874,-0.55],
      [-5.969,-1.194,-0.55],
      [-6.41,-0.034,-0.55],
      [3.192,4.648,-0.55],
      [6.158,1.534,-0.55],
      [-1.772,-3.736,-0.55],
      [-5.328,0.493,-0.55],
      [-6.41,-0.034,16.708],
      [-5.969,-1.194,16.695],
      [-5.328,0.493,16.913],
      [3.192,4.648,17.397],
      [-5.328,0.493,17.668],
      [-4.224,-4.874,16.707],
      [7.041,0.355,17.254],
      [6.143,1.019,17.287],
      [6.158,1.534,17.288],
      [-4.806,-1.396,16.861],
      [-4.806,-1.396,17.644],
      [-1.772,-3.736,17.166],
      [-1.772,-3.736,17.535],
    ],
    faces: [
      [7,2,3],
      [3,4,8],
      [0,5,6],
      [0,1,7],
      [7,3,8],
      [7,5,0],
      [5,7,8],
      [10,4,3],
      [4,10,9],
      [4,9,8],
      [11,8,9],
      [11,13,12],
      [5,8,11],
      [11,12,5],
      [10,3,2],
      [2,14,10],
      [0,16,15],
      [15,1,0],
      [6,17,16],
      [16,0,6],
      [5,12,17],
      [17,6,5],
      [19,11,18],
      [11,19,13],
      [19,18,20],
      [20,21,19],
      [14,2,7],
      [7,20,14],
      [20,7,1],
      [20,15,21],
      [15,20,1],
      [9,10,11],
      [18,11,10],
      [14,20,18],
      [14,18,10],
      [13,19,21],
      [17,12,16],
      [21,15,16],
      [13,21,12],
      [21,16,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.206,0.435],[3.19,4.65]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.8,0.72],[4.88,7.14,0.58],[8.04,10.3,0.58],[11.2,13.45,0.58],[14.35,16.61,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 17.25,
    sill: true,
    ledge: 4.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-363-amsterdam",
  name: "Nassaukade 363",
  description: "De gevel aan de waterzijde is circa 5,82 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_00964/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
