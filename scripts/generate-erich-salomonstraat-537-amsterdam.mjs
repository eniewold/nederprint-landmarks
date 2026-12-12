// Erich Salomonstraat 537 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012128180",
  origin: [128566.33,485488.4],
  groundHeight: 43.147,
  groundSamplePoints: [[-1.199,4.788],[-3.148,2.569]],
  groundNapM: 0.157,
  parts: [
  {
    vertices: [
      [1.765,6.114,-0.55],
      [3.241,4.817,-0.55],
      [3.684,5.321,-0.55],
      [5.446,3.782,-0.55],
      [4.998,3.274,-0.55],
      [5.82,2.553,-0.55],
      [-1.976,-6.326,-0.55],
      [-6.031,-2.764,-0.55],
      [0.508,-3.497,-0.55],
      [-3.298,0.348,-0.55],
      [5.446,3.782,9.842],
      [3.684,5.321,9.847],
      [4.998,3.274,9.838],
      [3.241,4.817,9.843],
      [1.765,6.114,9.848],
      [-1.976,-6.326,6.834],
      [0.508,-3.497,6.85],
      [-6.031,-2.764,6.822],
      [-3.298,0.348,6.839],
      [-3.298,0.348,9.806],
      [0.508,-3.497,9.792],
      [5.82,2.553,9.836],
    ],
    faces: [
      [4,2,3],
      [4,5,8],
      [8,6,7],
      [9,0,1],
      [2,4,1],
      [9,8,7],
      [8,9,1],
      [8,1,4],
      [2,11,10],
      [10,3,2],
      [3,10,12],
      [12,4,3],
      [0,14,13],
      [13,1,0],
      [13,2,1],
      [2,13,11],
      [8,16,15],
      [15,6,8],
      [17,7,6],
      [6,15,17],
      [18,0,9],
      [18,19,14],
      [0,18,14],
      [17,9,7],
      [9,17,18],
      [5,21,16],
      [16,8,5],
      [20,16,21],
      [4,12,21],
      [21,5,4],
      [20,18,16],
      [18,20,19],
      [17,15,16],
      [16,18,17],
      [13,14,19],
      [10,11,12],
      [20,21,12],
      [13,19,20],
      [13,12,11],
      [13,20,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.819,2.556],[1.764,6.117]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.33,0.72],[4.52,6.47,0.65],[7.48,9.44,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.8,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "erich-salomonstraat-537-amsterdam",
  name: "Erich Salomonstraat 537",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000587/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
