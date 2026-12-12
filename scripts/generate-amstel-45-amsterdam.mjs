// Amstel 45 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171691",
  origin: [121948.68,486603.57],
  groundHeight: 44.815,
  groundSamplePoints: [[-8.0,-2.457],[-7.73,-3.344],[-8.271,-1.57],[-9.005,-2.763]],
  groundNapM: 1.825,
  parts: [
  {
    vertices: [
      [-6.167,-3.849,-0.55],
      [-7.249,-0.3,-0.55],
      [6.14,3.825,-0.55],
      [7.23,0.242,-0.55],
      [-4.782,-3.426,-0.55],
      [-6.712,-2.063,-0.55],
      [6.761,1.785,-0.55],
      [-6.167,-3.849,3.562],
      [-4.782,-3.426,6.582],
      [-5.503,-1.718,12.675],
      [-5.503,-1.718,5.997],
      [-4.782,-3.426,10.386],
      [-7.249,-0.3,10.313],
      [-6.712,-2.063,3.374],
      [-6.712,-2.063,12.675],
      [7.23,0.242,10.669],
      [6.761,1.785,12.674],
      [6.14,3.825,9.942],
    ],
    faces: [
      [6,3,4],
      [4,0,5],
      [4,1,2],
      [2,6,4],
      [1,4,5],
      [7,0,4],
      [4,8,7],
      [11,10,8],
      [10,11,9],
      [13,1,5],
      [13,14,12],
      [1,13,12],
      [14,13,10],
      [10,9,14],
      [6,16,15],
      [15,3,6],
      [8,4,3],
      [8,15,11],
      [15,8,3],
      [1,12,17],
      [17,2,1],
      [13,5,0],
      [0,7,13],
      [2,17,6],
      [16,6,17],
      [16,9,11],
      [11,15,16],
      [10,7,8],
      [7,10,13],
      [14,9,12],
      [17,12,9],
      [16,17,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.25,-0.289],[-6.168,-3.838]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.94,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.58,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-45-amsterdam",
  name: "Amstel 45",
  description: "De gevel aan de waterzijde is circa 3,71 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02438/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
