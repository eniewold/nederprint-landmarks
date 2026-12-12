// Scheepstimmermanstraat 106 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012147577",
  origin: [125284.73,487249.9],
  groundHeight: 44.229,
  groundSamplePoints: [[-3.152,-4.614],[4.532,-3.264]],
  groundNapM: 1.239,
  parts: [
  {
    vertices: [
      [-3.892,7.423,-0.55],
      [1.136,8.318,-0.55],
      [3.891,-7.444,-0.55],
      [-1.134,-8.327,-0.55],
      [2.481,0.619,-0.55],
      [3.126,-3.068,-0.55],
      [-1.963,-3.589,-0.55],
      [-2.627,0.204,-0.55],
      [1.136,8.318,9.709],
      [-3.892,7.423,9.723],
      [-2.627,0.204,9.91],
      [2.481,0.619,10.964],
      [2.481,0.619,9.909],
      [-2.627,0.204,10.945],
      [-1.963,-3.589,8.328],
      [-1.963,-3.589,10.934],
      [-1.134,-8.327,8.201],
      [3.891,-7.444,8.239],
      [3.126,-3.068,8.357],
      [3.126,-3.068,10.953],
    ],
    faces: [
      [7,1,4],
      [3,5,2],
      [5,3,6],
      [1,7,0],
      [5,6,4],
      [6,7,4],
      [0,9,8],
      [8,1,0],
      [9,0,7],
      [7,10,9],
      [10,13,12],
      [11,12,13],
      [14,7,6],
      [10,15,13],
      [7,14,10],
      [15,10,14],
      [1,8,4],
      [12,4,8],
      [16,3,2],
      [2,17,16],
      [15,14,18],
      [18,19,15],
      [12,11,19],
      [5,4,18],
      [12,19,18],
      [12,18,4],
      [16,6,3],
      [6,16,14],
      [5,18,17],
      [17,2,5],
      [9,10,8],
      [12,8,10],
      [13,15,11],
      [19,11,15],
      [14,16,18],
      [17,18,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.133,-8.319],[3.891,-7.437]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.51,0.72],[3.7,5.12,0.65],[6.13,7.54,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.18,
    sill: false,
    ledge: 3.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepstimmermanstraat-106-amsterdam",
  name: "Scheepstimmermanstraat 106",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_001479/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
