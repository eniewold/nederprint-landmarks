// Nieuwe Prinsengracht 124 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181195",
  origin: [122533.73,486342.02],
  groundHeight: 44.24,
  groundSamplePoints: [[-0.592,4.381],[1.33,4.957],[-2.515,3.805],[-0.894,5.387]],
  groundNapM: 1.25,
  parts: [
  {
    vertices: [
      [3.731,3.935,-0.55],
      [2.505,-2.979,-0.55],
      [-2.206,-4.359,-0.55],
      [-4.053,1.939,-0.55],
      [3.636,4.243,-0.55],
      [-3.884,1.359,-0.55],
      [-2.844,2.301,-0.55],
      [-2.844,2.301,17.289],
      [-2.844,2.301,15.254],
      [-2.667,1.694,15.448],
      [-2.667,1.694,17.366],
      [-3.884,1.359,15.458],
      [-3.884,1.359,17.357],
      [3.636,4.243,17.315],
      [3.731,3.935,17.354],
      [-2.206,-4.359,18.09],
      [2.505,-2.979,18.112],
      [-4.053,1.939,15.274],
    ],
    faces: [
      [6,5,3],
      [6,4,0],
      [6,1,2],
      [5,6,2],
      [1,6,0],
      [7,8,9],
      [9,10,7],
      [11,12,10],
      [10,9,11],
      [8,7,13],
      [4,6,8],
      [8,13,4],
      [4,13,0],
      [14,0,13],
      [15,2,1],
      [1,16,15],
      [0,14,1],
      [16,1,14],
      [3,17,8],
      [8,6,3],
      [11,5,2],
      [11,15,12],
      [15,11,2],
      [17,3,5],
      [5,11,17],
      [13,7,14],
      [16,14,10],
      [12,15,10],
      [10,14,7],
      [16,10,15],
      [9,8,11],
      [17,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.64,4.24],[-4.05,1.936]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.65,0.72],[4.73,6.87,0.58],[7.77,9.92,0.58],[10.82,12.96,0.58],[13.86,16.0,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.64,
    sill: true,
    ledge: 4.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-124-amsterdam",
  name: "Nieuwe Prinsengracht 124",
  description: "De gevel aan de waterzijde is circa 8,03 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02536/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
