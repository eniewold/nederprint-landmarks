// Pand 12181086 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181086",
  origin: [122474.09,486112.89],
  groundHeight: 43.241,
  groundSamplePoints: [[-1.43,4.344],[-3.103,3.804],[0.243,4.884],[-1.753,5.343]],
  groundNapM: 0.251,
  parts: [
  {
    vertices: [
      [4.349,-1.936,-0.55],
      [-2.321,-4.154,-0.55],
      [-4.364,1.984,-0.55],
      [2.326,4.142,-0.55],
      [-2.321,-4.154,3.208],
      [4.349,-1.936,3.239],
      [2.326,4.142,3.138],
      [-4.364,1.984,3.106],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[2.33,4.139],[-4.361,1.98]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.44,0.694]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.318,-4.158],[4.353,-1.94]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.53,0.694]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181086-amsterdam",
  name: "Pand 12181086 (Amsterdam)",
  description: "Pand 12181086 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02668/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
