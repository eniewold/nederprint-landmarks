// Veemarkt 50 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012138774",
  origin: [124224.72,486722.73],
  groundHeight: 43.969,
  groundSamplePoints: [[0.044,-7.353],[1.984,-7.343],[-1.896,-7.364],[0.05,-8.403]],
  groundNapM: 0.979,
  parts: [
  {
    vertices: [
      [-3.844,-6.014,-0.55],
      [-3.918,5.56,-0.55],
      [-3.539,5.58,-0.55],
      [-3.535,5.999,-0.55],
      [3.856,6.036,-0.55],
      [3.916,-5.973,-0.55],
      [0.718,6.021,-0.55],
      [3.88,1.22,-0.55],
      [-3.535,5.999,4.626],
      [-3.539,5.58,4.631],
      [3.916,-5.973,4.75],
      [3.88,1.22,4.677],
      [0.746,0.829,5.978],
      [0.746,0.829,4.68],
      [3.88,1.22,6.815],
      [3.856,6.036,6.811],
      [0.718,6.021,4.628],
      [-3.918,5.56,4.631],
      [-3.844,-6.014,4.748],
      [0.718,6.021,5.974],
    ],
    faces: [
      [2,0,1],
      [2,3,6],
      [6,4,7],
      [0,7,5],
      [2,6,7],
      [0,2,7],
      [8,3,2],
      [2,9,8],
      [7,11,5],
      [10,5,11],
      [12,13,11],
      [11,14,12],
      [4,15,11],
      [11,7,4],
      [14,11,15],
      [3,8,6],
      [16,6,8],
      [17,1,0],
      [0,18,17],
      [19,16,13],
      [13,12,19],
      [16,19,15],
      [4,6,16],
      [16,15,4],
      [1,17,9],
      [9,2,1],
      [18,0,5],
      [5,10,18],
      [12,14,19],
      [15,19,14],
      [9,17,13],
      [16,8,9],
      [10,11,13],
      [18,13,17],
      [13,16,9],
      [10,13,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.843,-6.024],[3.917,-5.983]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.07,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.71,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "veemarkt-50-amsterdam",
  name: "Veemarkt 50",
  description: "De gevel aan de waterzijde is circa 7,76 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000208/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
