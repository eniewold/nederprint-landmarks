// Boomstraat 42 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173029",
  origin: [120802.71,488058.35],
  groundHeight: 43.761,
  groundSamplePoints: [[-1.933,6.665],[-3.857,6.106],[-0.01,7.224],[-2.227,7.673]],
  groundNapM: 0.771,
  parts: [
  {
    vertices: [
      [5.418,-4.258,-0.55],
      [-2.319,-6.448,-0.55],
      [-5.403,4.263,-0.55],
      [2.291,6.5,-0.55],
      [-2.319,-6.448,10.929],
      [5.418,-4.258,10.926],
      [2.291,6.5,10.896],
      [-5.403,4.263,10.899],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.32,-6.46],[5.418,-4.27]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.42,0.606],[4.61,6.92,0.606],[7.93,10.25,0.606]],
    depth: 0.41,
    arch: 0,
    crown: 10.89,
    sill: false,
    ledge: 3.94,
  },
  {
    line: [[2.29,6.487],[-5.403,4.25]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.41,0.605],[4.6,6.9,0.605],[7.91,10.22,0.605]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "boomstraat-42-amsterdam",
  name: "Boomstraat 42 (Amsterdam)",
  description: "Boomstraat 42 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00486/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002982?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
