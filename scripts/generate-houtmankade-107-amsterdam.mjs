// Houtmankade 107 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177063",
  origin: [120739.86,488842.47],
  groundHeight: 44.277,
  groundSamplePoints: [[-6.829,2.815],[-7.425,1.37],[-6.233,4.259],[-7.8,3.215]],
  groundNapM: 1.287,
  parts: [
  {
    vertices: [
      [4.385,-5.19,-0.55],
      [-6.773,-0.586,-0.55],
      [-4.389,5.191,-0.55],
      [6.769,0.587,-0.55],
      [-2.821,4.545,-0.55],
      [-0.091,3.418,-0.55],
      [5.567,1.082,-0.55],
      [3.204,-4.703,-0.55],
      [-2.255,-2.45,-0.55],
      [-5.125,-1.266,-0.55],
      [-2.255,-2.45,16.184],
      [-2.255,-2.45,15.94],
      [3.204,-4.703,15.352],
      [-0.091,3.418,15.906],
      [-2.821,4.545,15.48],
      [4.385,-5.19,12.585],
      [6.769,0.587,12.597],
      [-4.389,5.191,13.805],
      [-6.773,-0.586,13.732],
      [-0.091,3.418,16.275],
      [-5.125,-1.266,15.493],
      [5.567,1.082,15.412],
    ],
    faces: [
      [8,5,6],
      [7,3,0],
      [6,7,8],
      [4,1,2],
      [9,5,8],
      [3,7,6],
      [1,4,9],
      [5,9,4],
      [12,8,7],
      [11,12,10],
      [8,12,11],
      [4,14,5],
      [13,5,14],
      [3,16,15],
      [15,0,3],
      [18,2,1],
      [2,18,17],
      [15,7,0],
      [7,15,12],
      [10,13,11],
      [13,10,19],
      [20,9,8],
      [8,11,20],
      [18,1,9],
      [9,20,18],
      [6,21,16],
      [16,3,6],
      [13,19,21],
      [6,5,21],
      [13,21,5],
      [2,17,4],
      [14,4,17],
      [13,14,20],
      [20,11,13],
      [12,15,16],
      [16,21,12],
      [10,12,21],
      [21,19,10],
      [18,20,14],
      [14,17,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.389,5.189],[-6.773,-0.589]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.68,0.72],[3.87,5.54,0.65],[6.55,8.23,0.65],[9.24,10.91,0.65],[11.92,13.59,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.23,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-107-amsterdam",
  name: "Houtmankade 107",
  description: "De gevel aan de waterzijde is circa 6,25 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/22/TMX7316010203-002538/pano_0000_003830/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
