// Pand bij Dijksgracht (180758) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180758",
  origin: [123498.07,487419.3],
  groundHeight: 43.664,
  groundSamplePoints: [[-2.333,1.656],[-1.472,2.52],[-3.195,0.791],[-3.077,2.397]],
  groundNapM: 0.674,
  courts: 0,
  parts: [
  {
    vertices: [
      [0.347,2.44,-0.55],
      [3.608,1.746,-0.55],
      [-1.116,-2.994,-0.55],
      [-3.1,-1.017,-0.55],
      [2.113,0.246,-0.55],
      [-0.316,1.776,-0.55],
      [3.608,1.746,0.653],
      [0.347,2.44,0.694],
      [-0.316,1.776,3.033],
      [-0.316,1.776,0.767],
      [-3.1,-1.017,3.027],
      [2.113,0.246,4.423],
      [2.113,0.246,0.817],
      [1.306,0.688,0.806],
      [1.306,0.688,3.984],
      [-1.116,-2.994,4.416],
      [0.631,1.941,0.726],
      [0.631,1.941,3.309],
    ],
    faces: [
      [0,1,4],
      [5,2,3],
      [4,5,0],
      [2,5,4],
      [0,7,6],
      [6,1,0],
      [9,5,3],
      [9,10,8],
      [10,9,3],
      [7,0,5],
      [5,9,7],
      [13,14,12],
      [11,12,14],
      [1,6,4],
      [12,4,6],
      [10,3,2],
      [2,15,10],
      [16,17,13],
      [14,13,17],
      [9,8,16],
      [17,16,8],
      [12,11,15],
      [2,4,12],
      [12,15,2],
      [12,6,13],
      [16,13,6],
      [7,9,16],
      [7,16,6],
      [8,10,14],
      [14,17,8],
      [15,11,14],
      [15,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.072,2.164],[-2.825,-0.741]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.61,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-dijksgracht-180758-amsterdam",
  name: "Pand bij Dijksgracht (180758)",
  description: "De gevel aan de waterzijde is circa 4,1 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001982/pano_0000_000720/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
