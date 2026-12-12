// Houtmankade 111 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177064",
  origin: [120735.09,488830.91],
  groundHeight: 44.332,
  groundSamplePoints: [[-6.828,2.82],[-6.232,4.264],[-7.424,1.375],[-7.798,3.22]],
  groundNapM: 1.342,
  parts: [
  {
    vertices: [
      [4.386,-5.186,-0.55],
      [-6.77,-0.581,-0.55],
      [-4.387,5.195,-0.55],
      [6.769,0.591,-0.55],
      [5.613,1.068,-0.55],
      [3.209,-4.701,-0.55],
      [-1.438,-2.783,-0.55],
      [-5.253,-1.208,-0.55],
      [-2.795,4.539,-0.55],
      [1.124,2.921,-0.55],
      [-5.253,-1.208,15.361],
      [-1.438,-2.783,16.014],
      [-4.387,5.195,13.653],
      [-6.77,-0.581,13.727],
      [4.386,-5.186,12.439],
      [6.769,0.591,12.535],
      [3.209,-4.701,15.211],
      [-2.795,4.539,15.365],
      [5.613,1.068,15.261],
      [1.124,2.921,16.036],
    ],
    faces: [
      [4,3,0],
      [9,5,6],
      [2,7,1],
      [7,2,8],
      [5,4,0],
      [7,8,6],
      [6,8,9],
      [4,5,9],
      [10,7,6],
      [6,11,10],
      [12,2,1],
      [1,13,12],
      [13,1,7],
      [7,10,13],
      [3,15,14],
      [14,0,3],
      [14,5,0],
      [5,14,16],
      [16,6,5],
      [6,16,11],
      [2,12,8],
      [17,8,12],
      [4,18,15],
      [15,3,4],
      [8,17,9],
      [19,9,17],
      [9,19,18],
      [18,4,9],
      [13,10,12],
      [17,12,10],
      [16,14,15],
      [15,18,16],
      [10,11,17],
      [19,17,11],
      [11,16,19],
      [18,19,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.388,5.193],[-6.772,-0.584]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.67,0.72],[3.86,5.51,0.65],[6.52,8.18,0.65],[9.19,10.85,0.65],[11.86,13.51,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.15,
    sill: false,
    ledge: 3.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-111-amsterdam",
  name: "Houtmankade 111",
  description: "De gevel aan de waterzijde is circa 6,25 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/22/TMX7316010203-002538/pano_0000_003833/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
