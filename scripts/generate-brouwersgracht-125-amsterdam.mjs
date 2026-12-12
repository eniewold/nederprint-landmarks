// Brouwersgracht 125 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176382",
  origin: [120918.6,488265.36],
  groundHeight: 43.569,
  groundSamplePoints: [[4.169,3.567],[3.118,4.542],[5.22,2.592],[4.883,4.337]],
  groundNapM: 0.579,
  parts: [
  {
    vertices: [
      [-3.551,-4.399,-0.55],
      [-4.832,-1.954,-0.55],
      [1.148,4.539,-0.55],
      [5.353,0.638,-0.55],
      [-4.429,-2.725,-0.55],
      [-1.839,-3.431,-0.55],
      [-3.485,-0.492,-0.55],
      [-4.429,-2.725,11.863],
      [-4.429,-2.725,3.501],
      [-3.133,-1.121,3.444],
      [-3.133,-1.121,11.913],
      [-4.832,-1.954,11.94],
      [1.148,4.539,13.913],
      [-3.485,-0.492,11.978],
      [-3.485,-0.492,13.949],
      [-3.133,-1.121,13.946],
      [5.353,0.638,13.879],
      [-1.839,-3.431,3.179],
      [-1.839,-3.431,13.935],
      [-3.551,-4.399,3.315],
    ],
    faces: [
      [6,4,1],
      [6,2,3],
      [4,5,0],
      [5,4,6],
      [5,6,3],
      [9,10,8],
      [7,8,10],
      [8,1,4],
      [8,7,11],
      [1,8,11],
      [13,2,6],
      [13,14,12],
      [2,13,12],
      [15,13,10],
      [13,15,14],
      [2,12,16],
      [16,3,2],
      [11,6,1],
      [6,11,13],
      [10,9,17],
      [10,18,15],
      [18,10,17],
      [17,0,5],
      [0,17,19],
      [17,5,3],
      [17,16,18],
      [16,17,3],
      [19,4,0],
      [4,19,8],
      [7,10,11],
      [13,11,10],
      [12,14,15],
      [18,16,15],
      [12,15,16],
      [17,9,8],
      [8,19,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.353,0.627],[1.149,4.528]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.26,3.52,0.72],[4.6,6.77,0.58],[7.67,9.85,0.58],[10.75,12.93,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.85,
    sill: true,
    ledge: 4.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "brouwersgracht-125-amsterdam",
  name: "Brouwersgracht 125",
  description: "De gevel aan de waterzijde is circa 5,74 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00275/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
