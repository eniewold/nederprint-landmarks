// Lamonggracht 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012150281",
  origin: [123675.14,487978.73],
  groundHeight: 43.444,
  groundSamplePoints: [[6.098,-1.768],[5.782,-2.868],[6.413,-0.667],[7.107,-2.057]],
  groundNapM: 0.454,
  parts: [
  {
    vertices: [
      [4.171,-3.611,-0.55],
      [-5.445,-0.823,-0.55],
      [-4.168,3.574,-0.55],
      [5.432,0.791,-0.55],
      [4.115,1.172,-0.55],
      [2.878,-3.237,-0.55],
      [-1.462,-1.978,-0.55],
      [0.079,2.343,-0.55],
      [5.432,0.791,12.521],
      [4.115,1.172,14.608],
      [0.079,2.343,13.312],
      [0.079,2.343,16.176],
      [0.35,1.06,13.272],
      [0.35,1.06,15.95],
      [4.171,-3.611,12.565],
      [-4.168,3.574,13.393],
      [-5.445,-0.823,13.281],
      [2.878,-3.237,14.613],
      [-1.462,-1.978,13.205],
      [0.068,0.113,15.957],
      [0.068,0.113,13.248],
      [-1.462,-1.978,16.299],
    ],
    faces: [
      [5,3,0],
      [7,5,6],
      [6,1,2],
      [5,7,4],
      [3,5,4],
      [7,6,2],
      [4,9,8],
      [8,3,4],
      [10,11,9],
      [4,7,10],
      [10,9,4],
      [13,10,12],
      [10,13,11],
      [3,8,0],
      [14,0,8],
      [16,2,1],
      [2,16,15],
      [14,5,0],
      [5,14,17],
      [2,15,10],
      [10,7,2],
      [18,1,6],
      [1,18,16],
      [19,20,18],
      [18,21,19],
      [18,6,5],
      [18,17,21],
      [17,18,5],
      [19,12,20],
      [12,19,13],
      [8,9,17],
      [17,14,8],
      [16,18,20],
      [10,15,20],
      [20,12,10],
      [16,20,15],
      [9,11,13],
      [21,17,19],
      [9,13,19],
      [9,19,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.169,-3.597],[5.431,0.805]],
    margin: 0.24,
    bays: 2,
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
  slug: "lamonggracht-14-amsterdam",
  name: "Lamonggracht 14",
  description: "De gevel aan de waterzijde is circa 4,58 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02522/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
