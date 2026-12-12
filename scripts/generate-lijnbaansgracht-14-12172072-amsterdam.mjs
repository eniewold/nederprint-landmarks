// Lijnbaansgracht 14 · pand 172072 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172072",
  origin: [120631.83,488402.41],
  groundHeight: 43.368,
  groundSamplePoints: [[-4.422,1.778],[-3.929,3.031],[-4.914,0.526],[-5.399,2.163]],
  groundNapM: 0.378,
  parts: [
  {
    vertices: [
      [-1.619,3.444,-0.55],
      [-1.649,3.578,-0.55],
      [4.182,1.208,-0.55],
      [2.156,-3.78,-0.55],
      [-4.15,-1.216,-0.55],
      [-2.223,3.682,-0.55],
      [-2.006,-2.089,-0.55],
      [-2.441,3.128,-0.55],
      [3.31,-0.938,-0.55],
      [-1.619,3.444,11.962],
      [-2.223,3.682,11.974],
      [-1.649,3.578,11.816],
      [4.182,1.208,11.814],
      [-2.441,3.128,12.752],
      [2.156,-3.78,14.942],
      [3.31,-0.938,14.845],
      [-4.15,-1.216,12.649],
      [-2.006,-2.089,14.797],
      [-1.017,0.951,14.689],
    ],
    faces: [
      [7,6,4],
      [0,7,5],
      [0,1,2],
      [6,8,3],
      [6,7,0],
      [0,2,8],
      [6,0,8],
      [5,10,9],
      [9,0,5],
      [11,1,0],
      [0,9,11],
      [1,11,12],
      [12,2,1],
      [10,5,7],
      [7,13,10],
      [8,15,3],
      [14,3,15],
      [2,12,8],
      [15,8,12],
      [16,7,4],
      [7,16,13],
      [16,4,6],
      [6,17,16],
      [17,6,3],
      [3,14,17],
      [9,10,13],
      [12,11,9],
      [18,15,9],
      [9,13,18],
      [12,9,15],
      [13,16,18],
      [17,18,16],
      [15,18,17],
      [17,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.18,3.789],[-4.151,-1.221]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.09,0.72],[4.28,6.34,0.65],[7.35,9.4,0.65],[10.41,12.47,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.11,
    sill: false,
    ledge: 3.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-14-12172072-amsterdam",
  name: "Lijnbaansgracht 14 · pand 172072",
  description: "De gevel aan de waterzijde is circa 5,38 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02650/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
