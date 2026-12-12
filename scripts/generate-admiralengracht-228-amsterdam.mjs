// Admiralengracht 228 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012099572",
  origin: [118854.95,487394.78],
  groundHeight: 43.524,
  groundSamplePoints: [[-6.668,-1.195],[-6.391,-2.735],[-6.945,0.346],[-7.701,-1.38]],
  groundNapM: 0.534,
  parts: [
  {
    vertices: [
      [5.895,-2.125,-0.55],
      [-4.784,-4.044,-0.55],
      [-5.892,2.117,-0.55],
      [4.787,4.036,-0.55],
      [1.212,3.394,-0.55],
      [3.618,-2.534,-0.55],
      [-3.178,2.606,-0.55],
      [-0.9,3.014,-0.55],
      [0.222,-3.144,-0.55],
      [-2.087,-3.56,-0.55],
      [-3.178,2.606,17.356],
      [-5.892,2.117,14.176],
      [5.895,-2.125,12.298],
      [4.787,4.036,12.258],
      [-4.784,-4.044,14.201],
      [3.618,-2.534,12.349],
      [1.212,3.394,14.627],
      [1.212,3.394,12.338],
      [-0.9,3.014,14.737],
      [-2.087,-3.56,17.361],
      [0.222,-3.144,14.705],
      [3.618,-2.534,14.528],
    ],
    faces: [
      [5,4,3],
      [3,0,5],
      [2,9,1],
      [9,2,6],
      [8,4,5],
      [9,6,8],
      [4,8,7],
      [7,8,6],
      [2,11,6],
      [10,6,11],
      [3,13,0],
      [12,0,13],
      [11,2,1],
      [1,14,11],
      [12,5,0],
      [5,12,15],
      [7,18,17],
      [17,4,7],
      [16,17,18],
      [4,17,13],
      [13,3,4],
      [20,9,8],
      [9,20,19],
      [17,16,21],
      [21,15,17],
      [15,8,5],
      [15,21,20],
      [8,15,20],
      [6,10,18],
      [18,7,6],
      [14,1,9],
      [9,19,14],
      [12,13,15],
      [17,15,13],
      [21,16,20],
      [18,20,16],
      [19,20,10],
      [18,10,20],
      [11,19,10],
      [19,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.893,2.125],[-4.785,-4.036]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.75,0.65],[6.76,8.54,0.65],[9.55,11.33,0.65],[12.34,14.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.75,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-228-amsterdam",
  name: "Admiralengracht 228",
  description: "De gevel aan de waterzijde is circa 6,26 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00232/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
