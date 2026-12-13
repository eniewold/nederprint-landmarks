// Nieuwe Kerkstraat 37 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170855",
  origin: [122128.9,486357.31],
  groundHeight: 44.883,
  groundSamplePoints: [[-2.454,8.265],[-1.32,8.601],[-3.589,7.928],[-2.753,9.271]],
  groundNapM: 1.893,
  parts: [
  {
    vertices: [
      [-4.342,6.3,-0.55],
      [0.195,7.647,-0.55],
      [4.296,-6.108,-0.55],
      [3.792,-6.258,-0.55],
      [3.854,-6.47,-0.55],
      [-0.18,-7.668,-0.55],
      [3.796,-4.431,-0.55],
      [-0.835,-5.469,-0.55],
      [0.195,7.647,15.206],
      [-4.342,6.3,15.19],
      [-0.835,-5.469,12.285],
      [-0.835,-5.469,15.289],
      [-0.18,-7.668,12.263],
      [3.854,-6.47,12.319],
      [3.792,-6.258,12.321],
      [3.796,-4.431,12.344],
      [3.796,-4.431,15.308],
      [4.296,-6.108,12.328],
    ],
    faces: [
      [7,1,6],
      [6,2,3],
      [3,4,5],
      [1,7,0],
      [7,3,5],
      [3,7,6],
      [0,9,1],
      [8,1,9],
      [10,0,7],
      [10,11,9],
      [0,10,9],
      [12,5,4],
      [4,13,12],
      [3,14,13],
      [13,4,3],
      [11,10,15],
      [15,16,11],
      [1,8,15],
      [15,6,1],
      [16,15,8],
      [14,3,2],
      [2,17,14],
      [6,15,17],
      [17,2,6],
      [12,7,5],
      [7,12,10],
      [9,11,8],
      [16,8,11],
      [17,15,14],
      [12,13,14],
      [10,14,15],
      [10,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.176,-7.67],[3.858,-6.472]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,4.15,0.72],[4.78,7.54,0.65],[8.55,11.32,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.24,
    sill: false,
    ledge: 4.39,
  },
  {
    line: [[0.199,7.644],[-4.339,6.297]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.87,0.512],[4.06,5.92,0.512],[6.93,8.78,0.512],[9.79,11.65,0.512],[12.66,14.52,0.512]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-kerkstraat-37-amsterdam",
  name: "Nieuwe Kerkstraat 37 (Amsterdam)",
  description: "Nieuwe Kerkstraat 37 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02557/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003911?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
