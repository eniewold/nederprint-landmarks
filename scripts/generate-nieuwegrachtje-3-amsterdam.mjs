// Nieuwegrachtje 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181209",
  origin: [122387.92,487091.59],
  groundHeight: 43.409,
  groundSamplePoints: [[4.262,4.161],[5.325,3.212],[3.198,5.11],[4.961,4.945]],
  groundNapM: 0.419,
  parts: [
  {
    vertices: [
      [1.236,5.038,-0.55],
      [5.491,1.243,-0.55],
      [-1.141,-5.19,-0.55],
      [-5.492,-0.975,-0.55],
      [3.335,3.166,-0.55],
      [3.545,-0.645,-0.55],
      [1.457,-2.669,-0.55],
      [-3.221,-3.175,-0.55],
      [3.545,-0.645,14.668],
      [3.545,-0.645,13.222],
      [2.432,0.704,14.86],
      [5.491,1.243,13.22],
      [3.335,3.166,15.929],
      [-3.221,-3.175,15.95],
      [-1.141,-5.19,13.229],
      [1.457,-2.669,14.709],
      [1.457,-2.669,13.226],
      [0.286,-1.313,14.906],
      [1.236,5.038,13.335],
      [-5.492,-0.975,13.026],
    ],
    faces: [
      [5,4,1],
      [4,5,6],
      [6,2,7],
      [6,3,0],
      [4,6,0],
      [3,6,7],
      [9,10,8],
      [11,5,1],
      [5,11,9],
      [4,12,11],
      [11,1,4],
      [14,7,2],
      [7,14,13],
      [9,6,5],
      [16,8,15],
      [6,9,16],
      [8,16,9],
      [16,15,17],
      [16,2,6],
      [2,16,14],
      [3,19,0],
      [18,0,19],
      [19,3,7],
      [7,13,19],
      [0,18,4],
      [12,4,18],
      [18,19,13],
      [13,12,18],
      [14,16,17],
      [9,11,10],
      [13,14,17],
      [12,10,11],
      [13,17,12],
      [10,12,17],
      [15,8,17],
      [10,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.49,1.256],[1.236,5.052]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.27,0.72],[4.46,6.69,0.65],[7.7,9.92,0.65],[10.93,13.16,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.8,
    sill: false,
    ledge: 3.79,
    top: {"center":2.85,"width":4.62,"peak":16.19,"eave":13.65,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwegrachtje-3-amsterdam",
  name: "Nieuwegrachtje 3",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_04095/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
