// IJburglaan 712 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012088989",
  origin: [128095.86,485470.41],
  groundHeight: 46.303,
  groundSamplePoints: [[-4.035,-4.59],[-5.085,-3.668],[-2.985,-5.513],[-4.728,-5.379]],
  groundNapM: 3.313,
  parts: [
  {
    vertices: [
      [-1.044,-5.425,-0.55],
      [-5.243,-1.735,-0.55],
      [1.039,5.415,-0.55],
      [5.237,1.725,-0.55],
      [0.986,-3.115,-0.55],
      [-3.068,0.742,-0.55],
      [-3.068,0.742,12.366],
      [-3.068,0.742,9.561],
      [0.986,-3.115,9.559],
      [0.986,-3.115,12.352],
      [-5.243,-1.735,9.495],
      [1.039,5.415,12.494],
      [5.237,1.725,12.485],
      [-1.044,-5.425,9.498],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [5,4,1],
      [9,7,8],
      [7,9,6],
      [10,5,1],
      [5,10,7],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [2,11,12],
      [12,3,2],
      [10,1,0],
      [0,13,10],
      [4,8,13],
      [13,0,4],
      [6,9,12],
      [12,11,6],
      [7,10,8],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.244,-1.731],[-1.044,-5.421]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.94,0.72],[4.13,5.97,0.65],[6.98,8.83,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.47,
    sill: false,
    ledge: 3.46,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-712-amsterdam",
  name: "IJburglaan 712",
  description: "De gevel aan de waterzijde is circa 5,59 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000506/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
