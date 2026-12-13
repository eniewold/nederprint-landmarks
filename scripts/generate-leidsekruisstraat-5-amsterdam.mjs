// Leidsekruisstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172321",
  origin: [120829.11,486327.82],
  groundHeight: 44.076,
  groundSamplePoints: [[-2.829,3.057],[-2.165,3.673],[-3.493,2.441],[-3.543,3.826]],
  groundNapM: 1.086,
  parts: [
  {
    vertices: [
      [-3.24,0.829,-0.55],
      [-0.583,3.293,-0.55],
      [3.234,-0.853,-0.55],
      [0.568,-3.307,-0.55],
      [2.245,0.221,-0.55],
      [-0.019,-2.669,-0.55],
      [-1.181,-1.406,-0.55],
      [1.307,1.241,-0.55],
      [-3.24,0.829,8.419],
      [-1.181,-1.406,12.958],
      [-0.583,3.293,8.773],
      [1.307,1.241,12.599],
      [1.307,1.241,12.94],
      [0.743,0.779,12.803],
      [-0.019,-2.669,10.561],
      [0.568,-3.307,10.478],
      [3.234,-0.853,10.524],
      [2.245,0.221,10.665],
    ],
    faces: [
      [5,2,3],
      [7,0,1],
      [6,4,5],
      [2,5,4],
      [0,7,6],
      [4,6,7],
      [8,0,6],
      [6,9,8],
      [0,8,1],
      [10,1,8],
      [11,12,13],
      [1,10,7],
      [11,7,10],
      [12,11,10],
      [15,5,3],
      [5,15,14],
      [15,3,2],
      [2,16,15],
      [4,17,16],
      [16,2,4],
      [14,6,5],
      [6,14,9],
      [7,11,17],
      [17,4,7],
      [12,10,8],
      [8,9,13],
      [13,12,8],
      [14,15,16],
      [16,17,14],
      [9,14,17],
      [11,13,17],
      [9,17,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.583,3.299],[-3.239,0.835]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.56,0.72],[4.08,5.75,0.58],[6.65,8.33,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.25,
    sill: true,
    ledge: 3.8,
  },
  {
    line: [[0.569,-3.301],[3.234,-0.846]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.8,0.72],[4.88,6.92,0.58],[7.82,9.86,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsekruisstraat-5-amsterdam",
  name: "Leidsekruisstraat 5 (Amsterdam)",
  description: "Leidsekruisstraat 5 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01340/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004155?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
