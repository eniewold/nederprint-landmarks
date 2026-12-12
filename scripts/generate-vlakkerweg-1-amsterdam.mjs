// Vlakkerweg 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012139439",
  origin: [121930.39,490797.6],
  groundHeight: 44.246,
  groundSamplePoints: [[1.877,2.344],[2.599,1.759],[1.154,2.929],[2.537,3.16]],
  groundNapM: 1.256,
  parts: [
  {
    vertices: [
      [-2.507,-0.12,-0.55],
      [-0.421,2.458,-0.55],
      [2.495,0.1,-0.55],
      [0.408,-2.478,-0.55],
      [-0.421,2.458,3.014],
      [-2.507,-0.12,3.008],
      [2.495,0.1,2.996],
      [0.408,-2.478,2.99],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.473,0.125],[-0.418,2.464]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.32,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "vlakkerweg-1-amsterdam",
  name: "Vlakkerweg 1",
  description: "De gevel aan de waterzijde is circa 3,72 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_00721/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
