// Pand bij Zwanenburgwal (254464) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254464",
  origin: [121828.0,486874.78],
  groundHeight: 43.927,
  groundSamplePoints: [[-3.031,-3.171],[-2.426,-3.581]],
  groundNapM: 0.937,
  parts: [
  {
    vertices: [
      [-2.722,-1.762,-0.55],
      [-2.45,-1.342,-0.55],
      [-2.59,-1.231,-0.55],
      [0.461,3.258,-0.55],
      [2.877,1.624,-0.55],
      [-0.459,-3.294,-0.55],
      [-0.459,-3.294,3.176],
      [2.877,1.624,3.227],
      [0.461,3.258,3.234],
      [-2.59,-1.231,3.187],
      [-2.45,-1.342,3.186],
      [-2.722,-1.762,3.182],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [4,7,6],
      [6,5,4],
      [9,3,2],
      [3,9,8],
      [10,2,1],
      [2,10,9],
      [6,0,5],
      [0,6,11],
      [3,8,7],
      [7,4,3],
      [11,1,0],
      [1,11,10],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.459,3.271],[-2.88,-1.644]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.51,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zwanenburgwal-254464-amsterdam",
  name: "Pand bij Zwanenburgwal (254464)",
  description: "De gevel aan de waterzijde is circa 5,94 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000777/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
