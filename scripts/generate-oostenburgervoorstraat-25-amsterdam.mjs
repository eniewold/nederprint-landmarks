// Oostenburgervoorstraat 25 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012245792",
  origin: [123325.4,486931.95],
  groundHeight: 44.894,
  groundSamplePoints: [[4.8,2.251],[5.544,2.992],[3.525,3.53],[4.269,4.272]],
  groundNapM: 1.904,
  parts: [
  {
    vertices: [
      [-5.128,-0.341,-0.55],
      [-1.941,3.175,-0.55],
      [0.02,5.147,-0.55],
      [5.119,0.029,-0.55],
      [-0.056,-5.087,-0.55],
      [-4.042,-1.097,-0.55],
      [-4.207,-1.258,-0.55],
      [2.449,-2.611,-0.55],
      [-2.165,-2.976,-0.55],
      [-1.941,3.175,9.307],
      [-5.128,-0.341,9.264],
      [-4.207,-1.258,9.272],
      [-4.042,-1.097,9.274],
      [-2.165,-2.976,6.208],
      [-0.056,-5.087,6.354],
      [-2.165,-2.976,9.29],
      [1.525,-2.028,6.271],
      [1.525,-2.028,9.333],
      [0.02,5.147,9.333],
      [5.119,0.029,9.378],
      [2.449,-2.611,9.342],
      [2.449,-2.611,6.321],
    ],
    faces: [
      [3,1,2],
      [1,3,7],
      [7,4,8],
      [5,6,0],
      [8,1,7],
      [1,8,5],
      [1,5,0],
      [10,1,0],
      [1,10,9],
      [10,0,6],
      [6,11,10],
      [11,6,5],
      [5,12,11],
      [13,8,4],
      [4,14,13],
      [15,13,16],
      [16,17,15],
      [9,2,1],
      [2,9,18],
      [13,5,8],
      [13,15,12],
      [5,13,12],
      [2,18,3],
      [19,3,18],
      [21,7,3],
      [21,19,20],
      [19,21,3],
      [21,4,7],
      [4,21,14],
      [17,16,21],
      [21,20,17],
      [13,14,16],
      [21,16,14],
      [12,15,9],
      [10,11,12],
      [18,9,17],
      [20,19,17],
      [10,12,9],
      [18,17,19],
      [17,9,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.019,5.136],[-5.128,-0.352]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.87,0.72],[4.06,5.82,0.65],[6.83,8.6,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.24,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "oostenburgervoorstraat-25-amsterdam",
  name: "Oostenburgervoorstraat 25",
  description: "De gevel aan de waterzijde is circa 7,52 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001982/pano_0000_000813/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
