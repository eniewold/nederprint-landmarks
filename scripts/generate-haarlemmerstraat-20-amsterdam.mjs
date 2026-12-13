// Haarlemmerstraat 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179556",
  origin: [121390.82,488092.14],
  groundHeight: 43.83,
  groundSamplePoints: [[2.615,2.918],[1.951,3.47],[3.278,2.366],[3.286,3.725]],
  groundNapM: 0.84,
  parts: [
  {
    vertices: [
      [-3.017,-0.674,-0.55],
      [0.425,2.979,-0.55],
      [3.08,0.77,-0.55],
      [-0.492,-3.032,-0.55],
      [0.425,2.979,12.774],
      [-3.017,-0.674,13.013],
      [-0.492,-3.032,13.074],
      [3.08,0.77,12.826],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [5,0,3],
      [3,6,5],
      [1,4,2],
      [7,2,4],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.018,-0.669],[-0.493,-3.027]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.8,0.72],[4.32,6.3,0.58],[7.2,9.18,0.58],[10.08,12.06,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.98,
    sill: true,
    ledge: 4.04,
  },
  {
    line: [[3.079,0.776],[0.424,2.984]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.46,0.72],[4.54,6.47,0.58],[7.37,9.3,0.58],[10.2,12.13,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmerstraat-20-amsterdam",
  name: "Haarlemmerstraat 20 (Amsterdam)",
  description: "Haarlemmerstraat 20 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02204/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003783?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
