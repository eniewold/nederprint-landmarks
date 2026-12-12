// Cromme Camp 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012065144",
  origin: [115059.82,485955.36],
  groundHeight: 42.205,
  groundSamplePoints: [[1.431,-4.471],[-0.107,-4.965],[2.968,-3.978],[1.751,-5.471]],
  groundNapM: -0.785,
  parts: [
  {
    vertices: [
      [-4.074,2.222,-0.55],
      [2.038,4.187,-0.55],
      [4.094,-2.192,-0.55],
      [-2.057,-4.166,-0.55],
      [-3.062,-0.983,-0.55],
      [3.073,0.974,-0.55],
      [-4.074,2.222,2.924],
      [-3.062,-0.983,5.177],
      [2.038,4.187,2.918],
      [3.073,0.974,5.181],
      [-2.057,-4.166,2.915],
      [4.094,-2.192,2.927],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [0,6,8],
      [8,1,0],
      [1,8,5],
      [9,5,8],
      [10,4,3],
      [4,10,7],
      [10,3,2],
      [2,11,10],
      [5,9,11],
      [11,2,5],
      [6,7,9],
      [9,8,6],
      [7,10,11],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.057,-4.173],[4.093,-2.199]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.59,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "cromme-camp-15-amsterdam",
  name: "Cromme Camp 15",
  description: "De gevel aan de waterzijde is circa 6,46 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000376/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
