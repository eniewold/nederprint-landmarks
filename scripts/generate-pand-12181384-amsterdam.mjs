// Pand 12181384 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181384",
  origin: [122833.73,486228.24],
  groundHeight: 43.039,
  groundSamplePoints: [[-0.975,3.128],[-2.518,2.646],[0.568,3.61],[-1.288,4.13]],
  groundNapM: 0.049,
  parts: [
  {
    vertices: [
      [-3.66,0.875,-0.55],
      [2.51,2.802,-0.55],
      [3.661,-0.884,-0.55],
      [-2.509,-2.812,-0.55],
      [2.51,2.802,3.218],
      [-3.66,0.875,3.196],
      [3.661,-0.884,2.751],
      [-2.509,-2.812,2.73],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.513,2.803],[-3.658,0.876]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.49,0.663]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.507,-2.812],[3.664,-0.884]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.12,0.663]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181384-amsterdam",
  name: "Pand 12181384 (Amsterdam)",
  description: "Pand 12181384 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00080/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
