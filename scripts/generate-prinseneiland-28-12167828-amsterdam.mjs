// Prinseneiland 28 · pand 167828 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167828",
  origin: [120938.82,488654.01],
  groundHeight: 43.29,
  groundSamplePoints: [[-6.682,-0.599],[-0.069,-6.71]],
  groundNapM: 0.3,
  parts: [
  {
    vertices: [
      [-9.092,-5.16,-0.55],
      [-6.557,-2.389,-0.55],
      [4.499,9.413,-0.55],
      [9.101,5.103,-0.55],
      [-1.849,-6.585,-0.55],
      [-4.442,-9.417,-0.55],
      [-1.773,-6.502,-0.55],
      [-6.838,-2.697,-0.55],
      [-4.442,-9.417,2.55],
      [-1.849,-6.585,3.38],
      [4.499,9.413,6.0],
      [-6.557,-2.389,5.37],
      [9.101,5.103,4.774],
      [-9.092,-5.16,2.54],
      [-1.773,-6.502,4.155],
      [-1.773,-6.502,3.405],
      [-6.838,-2.697,3.263],
      [-6.838,-2.697,5.353],
    ],
    faces: [
      [6,2,3],
      [7,5,0],
      [4,1,6],
      [2,6,1],
      [5,7,4],
      [1,4,7],
      [4,9,8],
      [8,5,4],
      [11,2,1],
      [2,11,10],
      [2,10,12],
      [12,3,2],
      [13,0,5],
      [5,8,13],
      [3,12,15],
      [15,6,3],
      [14,15,12],
      [16,1,7],
      [16,17,11],
      [1,16,11],
      [13,7,0],
      [7,13,16],
      [6,15,9],
      [9,4,6],
      [14,16,15],
      [16,14,17],
      [13,8,16],
      [15,16,9],
      [9,16,8],
      [10,11,14],
      [14,12,10],
      [17,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-9.093,-5.163],[-4.441,-9.419]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,1.98,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-28-12167828-amsterdam",
  name: "Prinseneiland 28 · pand 167828",
  description: "De gevel aan de waterzijde is circa 6,31 m breed. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000225/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
