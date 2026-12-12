// Hoekenes 56 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012136872",
  origin: [115102.69,485347.74],
  groundHeight: 42.352,
  groundSamplePoints: [[-6.584,-4.155],[-6.741,-3.671],[-6.428,-4.64],[-7.584,-4.478]],
  groundNapM: -0.638,
  parts: [
  {
    vertices: [
      [-4.118,-0.902,-0.55],
      [-4.952,1.698,-0.55],
      [4.089,4.617,-0.55],
      [4.925,2.019,-0.55],
      [4.451,1.867,-0.55],
      [5.486,-1.35,-0.55],
      [-4.988,-4.723,-0.55],
      [-5.613,-2.785,-0.55],
      [-4.163,-2.323,-0.55],
      [-4.568,-1.047,-0.55],
      [-5.613,-2.785,5.73],
      [4.451,1.867,5.73],
      [4.925,2.019,5.73],
      [-4.988,-4.723,5.723],
      [-4.952,1.698,5.744],
      [-4.118,-0.902,5.734],
      [4.089,4.617,5.74],
      [5.486,-1.35,5.718],
      [-4.568,-1.047,5.734],
      [-4.163,-2.323,5.729],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [8,5,6],
      [6,7,8],
      [8,9,0],
      [1,4,0],
      [0,5,8],
      [5,0,4],
      [13,7,6],
      [7,13,10],
      [15,1,0],
      [1,15,14],
      [1,14,16],
      [16,2,1],
      [17,6,5],
      [6,17,13],
      [11,4,3],
      [3,12,11],
      [4,11,17],
      [17,5,4],
      [2,16,12],
      [12,3,2],
      [9,18,15],
      [15,0,9],
      [19,9,8],
      [9,19,18],
      [7,10,19],
      [19,8,7],
      [15,18,19],
      [16,14,11],
      [11,12,16],
      [13,17,19],
      [19,10,13],
      [15,11,14],
      [19,17,15],
      [11,15,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.951,1.709],[-4.987,-4.71]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.57,0.72],[3.76,5.05,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.69,
    sill: false,
    ledge: 3.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoekenes-56-amsterdam",
  name: "Hoekenes 56",
  description: "De gevel aan de waterzijde is circa 6,42 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000305/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
