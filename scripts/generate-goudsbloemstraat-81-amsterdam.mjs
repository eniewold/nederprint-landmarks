// Goudsbloemstraat 81 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173306",
  origin: [120785.84,488211.09],
  groundHeight: 43.582,
  groundSamplePoints: [[1.185,-4.902],[2.156,-4.668],[0.215,-5.136],[1.431,-5.923]],
  groundNapM: 0.592,
  parts: [
  {
    vertices: [
      [2.81,-3.111,-0.55],
      [-1.072,-4.046,-0.55],
      [-2.804,3.147,-0.55],
      [1.081,4.07,-0.55],
      [-0.857,3.609,-0.55],
      [0.961,-3.557,-0.55],
      [1.081,4.07,5.703],
      [-0.857,3.609,8.663],
      [-2.804,3.147,5.791],
      [-1.072,-4.046,5.634],
      [2.81,-3.111,5.81],
      [0.961,-3.557,8.636],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [9,2,1],
      [2,9,8],
      [2,8,4],
      [7,4,8],
      [3,6,0],
      [10,0,6],
      [9,1,5],
      [5,11,9],
      [10,5,0],
      [5,10,11],
      [8,11,7],
      [11,8,9],
      [6,7,10],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.081,4.059],[-2.804,3.137]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.4,0.72],[4.48,5.85,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 6.49,
    sill: true,
    ledge: 3.92,
    top: {"center":2.0,"width":2.91,"peak":10.22,"eave":6.34,"form":"tuit","depth":0.17},
  },
  {
    line: [[-1.072,-4.057],[2.81,-3.122]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.44,0.72],[4.52,5.9,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudsbloemstraat-81-amsterdam",
  name: "Goudsbloemstraat 81 (Amsterdam)",
  description: "Goudsbloemstraat 81 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01514/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003730?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
