// Kerkstraat 287–289 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179247",
  origin: [121434.12,486206.95],
  groundHeight: 44.543,
  groundSamplePoints: [[-1.725,-7.553],[0.976,-8.183],[-4.426,-6.922],[-1.964,-8.575]],
  groundNapM: 1.553,
  parts: [
  {
    vertices: [
      [3.983,-7.487,-0.55],
      [-6.82,-4.965,-0.55],
      [-4.0,7.485,-0.55],
      [6.819,5.037,-0.55],
      [-6.82,-4.965,11.099],
      [3.983,-7.487,11.103],
      [6.819,5.037,11.101],
      [-4.0,7.485,11.097],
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
    line: [[-6.82,-4.977],[3.984,-7.499]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.58,0.632],[3.77,5.31,0.632],[6.32,7.87,0.632],[8.88,10.42,0.632]],
    depth: 0.41,
    arch: 0,
    crown: 11.06,
    sill: false,
    ledge: 3.1,
  },
  {
    line: [[6.82,5.024],[-4.0,7.473]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.58,0.632],[3.77,5.31,0.632],[6.32,7.87,0.632],[8.88,10.42,0.632]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-287289-amsterdam",
  name: "Kerkstraat 287–289 (Amsterdam)",
  description: "Kerkstraat 287–289 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01227/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
