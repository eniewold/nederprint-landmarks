// Stettineiland 66 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247648",
  origin: [120471.88,489719.19],
  groundHeight: 43.821,
  groundSamplePoints: [[-4.525,-0.182],[0.955,4.437]],
  groundNapM: 0.831,
  parts: [
  {
    vertices: [
      [-5.268,2.814,-0.55],
      [-1.865,5.708,-0.55],
      [5.271,-2.824,-0.55],
      [1.844,-5.69,-0.55],
      [-3.374,0.549,-0.55],
      [-0.155,3.664,-0.55],
      [2.645,0.316,-0.55],
      [-0.78,-2.552,-0.55],
      [-5.268,2.814,6.884],
      [-3.374,0.549,6.782],
      [-0.155,3.664,8.602],
      [-0.155,3.664,6.836],
      [-3.374,0.549,8.845],
      [-0.78,-2.552,12.482],
      [1.844,-5.69,8.746],
      [-1.865,5.708,6.928],
      [2.645,0.316,12.527],
      [5.271,-2.824,8.788],
    ],
    faces: [
      [7,2,3],
      [5,4,0],
      [0,1,5],
      [2,7,6],
      [6,4,5],
      [4,6,7],
      [9,0,4],
      [0,9,8],
      [9,12,10],
      [10,11,9],
      [14,7,3],
      [7,14,13],
      [1,15,11],
      [11,5,1],
      [11,10,16],
      [6,5,11],
      [11,16,6],
      [0,8,1],
      [15,1,8],
      [14,3,2],
      [2,17,14],
      [6,16,17],
      [17,2,6],
      [9,4,7],
      [9,13,12],
      [13,9,7],
      [9,11,8],
      [15,8,11],
      [13,14,17],
      [17,16,13],
      [16,10,12],
      [12,13,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.845,-5.693],[5.272,-2.827]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.85,0.72],[4.04,5.79,0.65],[6.8,8.56,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.2,
    sill: false,
    ledge: 3.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-66-amsterdam",
  name: "Stettineiland 66",
  description: "De gevel aan de waterzijde is circa 4,47 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2018/06/21/TMX7316010203-000802/pano_0000_001034/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
