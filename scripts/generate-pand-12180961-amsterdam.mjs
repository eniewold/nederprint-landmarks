// Pand 12180961 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180961",
  origin: [122728.81,486195.45],
  groundHeight: 43.357,
  groundSamplePoints: [[-0.964,3.108],[0.598,3.586],[-2.526,2.631],[-1.271,4.112]],
  groundNapM: 0.367,
  parts: [
  {
    vertices: [
      [-2.506,-2.781,-0.55],
      [-3.694,0.862,-0.55],
      [2.551,2.773,-0.55],
      [3.667,-0.854,-0.55],
      [-2.506,-2.781,3.056],
      [3.667,-0.854,3.036],
      [2.551,2.773,3.138],
      [-3.694,0.862,3.159],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,0,3],
      [0,5,4],
      [2,6,5],
      [5,3,2],
      [1,7,6],
      [6,2,1],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.554,2.773],[-3.692,0.862]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.45,0.667]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.503,-2.78],[3.669,-0.853]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.37,0.663]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180961-amsterdam",
  name: "Pand 12180961 (Amsterdam)",
  description: "Pand 12180961 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00108/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
