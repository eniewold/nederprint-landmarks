// Paul Schuitemahof 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012085718",
  origin: [128366.18,485664.58],
  groundHeight: 43.007,
  groundSamplePoints: [[-1.486,4.902],[5.052,-0.831]],
  groundNapM: 0.017,
  parts: [
  {
    vertices: [
      [-1.314,-6.042,-0.55],
      [-5.809,-2.096,-0.55],
      [1.311,6.044,-0.55],
      [5.822,2.089,-0.55],
      [0.875,-3.548,-0.55],
      [-2.938,1.188,-0.55],
      [1.311,6.044,13.385],
      [-2.938,1.188,10.442],
      [-2.938,1.188,13.353],
      [-1.754,0.615,10.409],
      [-1.754,0.615,13.344],
      [-5.809,-2.096,10.55],
      [5.822,2.089,13.335],
      [-1.314,-6.042,10.433],
      [0.536,-1.789,13.315],
      [0.536,-1.789,10.351],
      [0.875,-3.548,10.351],
      [0.875,-3.548,13.298],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [7,2,5],
      [7,8,6],
      [2,7,6],
      [10,7,9],
      [7,10,8],
      [7,5,1],
      [1,11,7],
      [2,6,12],
      [12,3,2],
      [13,1,0],
      [1,13,11],
      [17,15,16],
      [15,17,14],
      [4,16,0],
      [13,0,16],
      [3,12,16],
      [16,4,3],
      [17,16,12],
      [14,9,15],
      [9,14,10],
      [6,8,10],
      [17,12,14],
      [6,10,12],
      [14,12,10],
      [13,16,15],
      [7,11,9],
      [15,9,11],
      [13,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.822,2.092],[1.31,6.049]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.42,0.72],[4.61,6.72,0.65],[7.73,9.83,0.65],[10.84,12.94,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.3,
    sill: false,
    ledge: 3.66,
  },
];

await canalBuilding(survey, facades, {
  slug: "paul-schuitemahof-7-amsterdam",
  name: "Paul Schuitemahof 7",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000561/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
