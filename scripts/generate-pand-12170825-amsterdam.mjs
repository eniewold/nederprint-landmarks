// Pand 12170825 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170825",
  origin: [122852.25,486234.02],
  groundHeight: 43.107,
  groundSamplePoints: [[-0.98,3.129],[-2.523,2.647],[0.563,3.611],[-1.293,4.131]],
  groundNapM: 0.117,
  parts: [
  {
    vertices: [
      [2.505,2.804,-0.55],
      [3.656,-0.884,-0.55],
      [-2.516,-2.811,-0.55],
      [-3.667,0.876,-0.55],
      [-2.516,-2.811,2.934],
      [3.656,-0.884,2.92],
      [-3.667,0.876,3.125],
      [2.505,2.804,3.112],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,2,1],
      [2,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,7],
      [7,0,3],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.508,2.804],[-3.664,0.877]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.42,0.663]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.513,-2.81],[3.659,-0.883]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.27,0.663]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170825-amsterdam",
  name: "Pand 12170825 (Amsterdam)",
  description: "Pand 12170825 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00076/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
