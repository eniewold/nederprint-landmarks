// Eerste Goudsbloemdwarsstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169119",
  origin: [120847.71,488260.81],
  groundHeight: 43.385,
  groundSamplePoints: [[5.397,1.275],[5.644,0.225],[5.149,2.324],[6.419,1.516]],
  groundNapM: 0.395,
  parts: [
  {
    vertices: [
      [-3.452,-3.015,-0.55],
      [-3.423,-2.498,-0.55],
      [-3.718,-2.541,-0.55],
      [-4.586,1.148,-0.55],
      [3.588,3.076,-0.55],
      [4.577,-1.123,-0.55],
      [-2.854,1.556,-0.55],
      [-2.085,-2.693,-0.55],
      [4.577,-1.123,12.475],
      [3.588,3.076,12.582],
      [-4.586,1.148,9.5],
      [-3.718,-2.541,9.658],
      [-3.423,-2.498,10.065],
      [-2.854,1.556,11.933],
      [-2.085,-2.693,11.804],
      [-3.452,-3.015,9.886],
    ],
    faces: [
      [1,2,3],
      [6,4,5],
      [1,7,0],
      [1,3,6],
      [7,6,5],
      [7,1,6],
      [4,9,8],
      [8,5,4],
      [10,3,2],
      [2,11,10],
      [11,2,1],
      [1,12,11],
      [3,10,6],
      [13,6,10],
      [6,13,4],
      [9,4,13],
      [14,7,5],
      [5,8,14],
      [15,0,7],
      [7,14,15],
      [15,1,0],
      [1,15,12],
      [8,9,13],
      [13,14,8],
      [12,15,14],
      [12,13,10],
      [10,11,12],
      [13,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.587,1.136],[-3.598,-3.061]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.19,0.72],[4.38,6.48,0.65],[7.49,9.58,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.22,
    sill: false,
    ledge: 3.71,
  },
  {
    line: [[4.578,-1.134],[3.588,3.064]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.93,0.72],[4.12,6.0,0.65],[7.01,8.9,0.65],[9.91,11.79,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-goudsbloemdwarsstraat-7-amsterdam",
  name: "Eerste Goudsbloemdwarsstraat 7 (Amsterdam)",
  description: "Eerste Goudsbloemdwarsstraat 7 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01825/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002540?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
