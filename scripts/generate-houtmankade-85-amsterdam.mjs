// Houtmankade 85 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171522",
  origin: [120783.44,488950.45],
  groundHeight: 44.243,
  groundSamplePoints: [[-7.011,2.209],[-7.419,0.912],[-6.602,3.505],[-8.012,2.524]],
  groundNapM: 1.253,
  parts: [
  {
    vertices: [
      [-4.906,4.399,-0.55],
      [6.542,0.796,-0.55],
      [4.904,-4.395,-0.55],
      [-6.54,-0.787,-0.55],
      [-6.034,0.817,-0.55],
      [6.002,0.966,-0.55],
      [5.21,-3.427,-0.55],
      [6.542,0.796,15.177],
      [6.002,0.966,15.851],
      [-4.906,4.399,15.826],
      [-6.034,0.817,16.15],
      [-6.54,-0.787,15.336],
      [-6.034,0.817,16.815],
      [4.904,-4.395,15.531],
      [5.21,-3.427,15.194],
      [5.21,-3.427,16.023],
      [4.452,-1.92,16.697],
      [4.452,-1.92,16.589],
      [4.574,-1.529,16.589],
      [4.893,-3.33,16.016],
      [4.893,-3.33,15.589],
      [4.521,-2.798,16.199],
    ],
    faces: [
      [6,3,4],
      [4,0,5],
      [5,1,6],
      [3,6,2],
      [4,5,6],
      [5,8,7],
      [7,1,5],
      [0,9,5],
      [8,5,9],
      [11,4,3],
      [4,11,10],
      [9,0,4],
      [10,12,9],
      [9,4,10],
      [14,15,13],
      [2,6,14],
      [14,13,2],
      [1,7,6],
      [14,6,7],
      [17,18,16],
      [12,10,17],
      [17,16,12],
      [11,3,2],
      [2,13,11],
      [20,21,19],
      [20,19,15],
      [15,14,20],
      [8,9,18],
      [12,16,18],
      [12,18,9],
      [17,21,18],
      [8,18,7],
      [14,7,18],
      [20,14,21],
      [14,18,21],
      [11,13,21],
      [17,10,11],
      [15,19,13],
      [21,17,11],
      [19,21,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.906,4.396],[-6.54,-0.79]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.72,0.72],[4.8,6.79,0.58],[7.69,9.68,0.58],[10.58,12.57,0.58],[13.47,15.46,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.82,
    sill: true,
    ledge: 3.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-85-amsterdam",
  name: "Houtmankade 85",
  description: "De gevel aan de waterzijde is circa 5,44 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/22/TMX7316010203-002538/pano_0000_003789/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
