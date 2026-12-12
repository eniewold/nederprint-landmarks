// Annabellaweg 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240786",
  origin: [121842.51,490965.28],
  groundHeight: 44.676,
  groundSamplePoints: [[-5.787,1.607],[-6.189,0.163],[-5.385,3.051],[-6.798,1.889]],
  groundNapM: 1.686,
  parts: [
  {
    vertices: [
      [-3.681,4.149,-0.55],
      [5.296,1.668,-0.55],
      [3.686,-4.131,-0.55],
      [-5.291,-1.627,-0.55],
      [4.82,-0.047,-0.55],
      [4.383,-1.623,-0.55],
      [-0.784,-2.884,-0.55],
      [0.815,2.906,-0.55],
      [4.383,-1.623,8.429],
      [4.383,-1.623,7.117],
      [4.82,-0.047,7.112],
      [4.82,-0.047,8.468],
      [3.025,-1.131,8.584],
      [3.025,-1.131,7.964],
      [-5.291,-1.627,7.082],
      [-0.784,-2.884,9.854],
      [-3.681,4.149,7.079],
      [5.296,1.668,7.108],
      [0.815,2.906,9.843],
      [3.686,-4.131,7.124],
      [3.892,0.745,8.597],
      [3.892,0.745,7.762],
    ],
    faces: [
      [6,5,2],
      [7,3,0],
      [7,1,4],
      [7,5,6],
      [3,7,6],
      [5,7,4],
      [10,11,8],
      [5,4,10],
      [10,8,9],
      [9,5,10],
      [8,13,9],
      [13,8,12],
      [14,3,6],
      [6,15,14],
      [16,0,3],
      [3,14,16],
      [7,18,17],
      [17,1,7],
      [0,16,7],
      [18,7,16],
      [5,9,2],
      [19,2,9],
      [19,6,2],
      [6,19,15],
      [20,21,13],
      [13,12,20],
      [21,20,11],
      [11,10,21],
      [1,17,4],
      [10,4,17],
      [16,14,18],
      [15,18,14],
      [12,8,11],
      [11,20,12],
      [19,9,13],
      [18,15,13],
      [21,10,17],
      [19,13,15],
      [21,17,18],
      [18,13,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.682,4.133],[-5.291,-1.643]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.4,0.72],[4.59,6.72,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.36,
    sill: false,
    ledge: 3.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "annabellaweg-5-amsterdam",
  name: "Annabellaweg 5",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_02766/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
