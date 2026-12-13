// Bethaniënstraat 15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178456",
  origin: [121693.59,487220.81],
  groundHeight: 43.488,
  groundSamplePoints: [[-3.07,-5.428],[-4.788,-4.551],[-1.353,-6.306],[-3.548,-6.363]],
  groundNapM: 0.498,
  parts: [
  {
    vertices: [
      [0.98,-5.982,-0.55],
      [-5.891,-2.471,-0.55],
      [-1.98,4.796,-0.55],
      [-0.027,3.725,-0.55],
      [0.994,5.621,-0.55],
      [5.802,2.983,-0.55],
      [-5.891,-2.471,8.394],
      [0.98,-5.982,8.515],
      [0.994,5.621,8.483],
      [-0.027,3.725,8.472],
      [5.802,2.983,8.568],
      [-1.98,4.796,8.438],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [6,1,0],
      [0,7,6],
      [9,4,3],
      [4,9,8],
      [4,8,5],
      [10,5,8],
      [5,10,7],
      [7,0,5],
      [2,11,3],
      [9,3,11],
      [6,2,1],
      [2,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.891,-2.471],[0.979,-5.981]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.58,0.587],[3.77,5.25,0.587],[6.26,7.74,0.587]],
    depth: 0.41,
    arch: 0,
    crown: 8.38,
    sill: false,
    ledge: 3.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "bethanienstraat-15-amsterdam",
  name: "Bethaniënstraat 15 (Amsterdam)",
  description: "Bethaniënstraat 15 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/21/TMX7316010203-001662/pano_0000_000190/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002919?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
