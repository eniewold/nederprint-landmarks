// Binnen Oranjestraat 28 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167782",
  origin: [120917.15,488351.83],
  groundHeight: 43.887,
  groundSamplePoints: [[3.055,-2.849],[2.381,-3.576],[3.73,-2.122],[3.825,-3.563]],
  groundNapM: 0.897,
  parts: [
  {
    vertices: [
      [0.67,2.101,-0.55],
      [3.413,-0.466,-0.55],
      [0.717,-3.374,-0.55],
      [-3.423,0.499,-0.55],
      [-1.312,2.754,-0.55],
      [-0.215,1.738,-0.55],
      [-1.929,-0.898,-0.55],
      [-0.287,1.806,-0.55],
      [2.836,-1.089,-0.55],
      [2.836,-1.089,12.722],
      [3.413,-0.466,10.48],
      [0.717,-3.374,12.75],
      [-1.929,-0.898,12.871],
      [-1.929,-0.898,6.38],
      [-3.423,0.499,6.31],
      [-0.287,1.806,12.865],
      [-0.287,1.806,6.459],
      [-1.312,2.754,6.411],
      [-0.215,1.738,12.862],
      [0.67,2.101,10.555],
    ],
    faces: [
      [0,1,8],
      [8,2,6],
      [7,3,4],
      [6,7,5],
      [5,0,8],
      [7,6,3],
      [6,5,8],
      [1,10,8],
      [9,8,10],
      [8,9,2],
      [11,2,9],
      [13,6,2],
      [13,11,12],
      [11,13,2],
      [14,3,6],
      [6,13,14],
      [12,16,13],
      [16,12,15],
      [4,17,7],
      [16,7,17],
      [14,4,3],
      [4,14,17],
      [16,15,18],
      [5,7,16],
      [16,18,5],
      [5,18,19],
      [19,0,5],
      [0,19,10],
      [10,1,0],
      [13,16,14],
      [17,14,16],
      [11,9,12],
      [15,12,18],
      [18,12,9],
      [18,9,19],
      [10,19,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.717,-3.385],[3.414,-0.477]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.43,0.72],[4.51,6.42,0.58],[7.32,9.24,0.58],[10.14,12.05,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.69,
    sill: true,
    ledge: 3.95,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-oranjestraat-28-amsterdam",
  name: "Binnen Oranjestraat 28 (Amsterdam)",
  description: "Binnen Oranjestraat 28 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02365/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002942?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
