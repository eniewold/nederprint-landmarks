// Keizersgracht 764 · pand 178864 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178864",
  origin: [121689.02,486293.82],
  groundHeight: 44.36,
  groundSamplePoints: [[-0.977,3.681],[-2.342,3.296],[0.389,4.066],[-1.262,4.692]],
  groundNapM: 1.37,
  parts: [
  {
    vertices: [
      [-3.341,1.613,-0.55],
      [2.121,3.152,-0.55],
      [3.408,-1.728,-0.55],
      [-2.307,-3.029,-0.55],
      [2.722,0.874,-0.55],
      [-2.876,-0.478,-0.55],
      [-3.108,0.565,-0.55],
      [-3.108,0.565,11.862],
      [-2.876,-0.478,13.762],
      [-2.307,-3.029,9.679],
      [2.121,3.152,11.871],
      [-3.341,1.613,11.854],
      [3.408,-1.728,9.476],
      [2.722,0.874,11.89],
      [2.722,0.874,13.682],
      [1.748,0.639,11.887],
      [1.748,0.639,13.696],
      [1.387,1.253,12.488],
      [1.387,1.253,11.881],
      [0.039,1.293,11.873],
    ],
    faces: [
      [4,2,3],
      [4,6,1],
      [6,0,1],
      [5,4,3],
      [6,4,5],
      [7,6,5],
      [5,8,7],
      [9,5,3],
      [5,9,8],
      [0,11,1],
      [10,1,11],
      [12,3,2],
      [3,12,9],
      [11,0,6],
      [6,7,11],
      [1,10,4],
      [13,4,10],
      [15,16,14],
      [14,13,15],
      [13,14,12],
      [2,4,12],
      [13,12,4],
      [18,19,17],
      [18,17,15],
      [16,15,17],
      [19,7,8],
      [16,17,19],
      [19,8,16],
      [11,7,19],
      [15,13,18],
      [11,19,10],
      [10,18,13],
      [18,10,19],
      [16,8,9],
      [16,12,14],
      [12,16,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.121,3.152],[-3.342,1.612]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.3,0.72],[5.38,7.83,0.58],[8.73,11.18,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.82,
    sill: true,
    ledge: 4.82,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-764-12178864-amsterdam",
  name: "Keizersgracht 764 · pand 178864",
  description: "De gevel aan de waterzijde is circa 5,68 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00870/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
