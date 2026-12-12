// Zeedijk 36 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571540",
  origin: [121889.89,487603.64],
  groundHeight: 44.623,
  groundSamplePoints: [[-4.824,-0.113],[-4.783,0.731],[-4.866,-0.958],[-5.873,-0.062]],
  groundNapM: 1.633,
  parts: [
  {
    vertices: [
      [3.488,2.012,-0.55],
      [3.238,-1.687,-0.55],
      [-3.559,-1.864,-0.55],
      [-3.393,1.512,-0.55],
      [-3.46,0.159,-0.55],
      [3.381,0.419,-0.55],
      [-3.393,1.512,9.981],
      [-3.46,0.159,12.437],
      [-3.559,-1.864,9.263],
      [3.238,-1.687,9.06],
      [3.488,2.012,9.47],
      [3.381,0.419,12.361],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [6,3,4],
      [4,7,6],
      [9,2,1],
      [2,9,8],
      [8,4,2],
      [4,8,7],
      [3,6,10],
      [10,0,3],
      [5,11,9],
      [9,1,5],
      [0,10,5],
      [11,5,10],
      [9,11,7],
      [7,8,9],
      [6,7,11],
      [11,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.393,1.509],[-3.559,-1.868]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.78,0.72],[4.86,6.89,0.58],[7.79,9.81,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.45,
    sill: true,
    ledge: 4.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-36-amsterdam",
  name: "Zeedijk 36",
  description: "De gevel aan de waterzijde is circa 3,38 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000293/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
