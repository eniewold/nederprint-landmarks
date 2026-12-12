// Ruysdaelkade 41 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164799",
  origin: [120937.44,485711.58],
  groundHeight: 43.44,
  groundSamplePoints: [[-7.927,0.464],[-7.818,2.035],[-8.037,-1.106],[-8.975,0.537]],
  groundNapM: 0.45,
  parts: [
  {
    vertices: [
      [6.392,-3.522,-0.55],
      [-6.801,-2.788,-0.55],
      [-6.673,-0.411,-0.55],
      [-6.572,-0.415,-0.55],
      [-6.361,3.493,-0.55],
      [6.742,2.765,-0.55],
      [-6.463,1.609,-0.55],
      [-6.734,-1.561,-0.55],
      [-5.812,-0.532,17.673],
      [-5.812,-0.532,16.887],
      [-6.734,-1.561,14.777],
      [-6.734,-1.561,17.656],
      [-6.801,-2.788,17.644],
      [-6.463,1.609,17.688],
      [-6.463,1.609,15.106],
      [-5.437,1.193,17.612],
      [-5.437,1.193,17.692],
      [-6.572,-0.415,15.05],
      [6.392,-3.522,17.745],
      [6.742,2.765,17.807],
      [-6.361,3.493,17.706],
      [-6.673,-0.411,14.809],
    ],
    faces: [
      [6,4,5],
      [7,0,1],
      [7,2,3],
      [3,6,5],
      [3,0,7],
      [0,3,5],
      [11,9,10],
      [9,11,8],
      [10,7,1],
      [10,12,11],
      [12,10,1],
      [13,14,15],
      [15,16,13],
      [17,6,3],
      [6,17,14],
      [5,19,18],
      [18,0,5],
      [4,20,5],
      [19,5,20],
      [2,21,3],
      [17,3,21],
      [12,1,0],
      [0,18,12],
      [10,2,7],
      [2,10,21],
      [8,15,9],
      [15,8,16],
      [14,4,6],
      [14,13,20],
      [4,14,20],
      [9,15,14],
      [17,21,10],
      [9,14,17],
      [17,10,9],
      [18,19,16],
      [11,12,8],
      [20,13,16],
      [18,8,12],
      [20,16,19],
      [16,8,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.361,3.511],[-6.8,-2.771]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.77,0.65],[6.78,8.57,0.65],[9.58,11.37,0.65],[12.38,14.18,0.65],[15.19,16.98,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 17.62,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-41-amsterdam",
  name: "Ruysdaelkade 41",
  description: "De gevel aan de waterzijde is circa 6,3 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-04_05-35-54_04598/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
