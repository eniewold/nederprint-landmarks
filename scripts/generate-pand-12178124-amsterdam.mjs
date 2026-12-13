// Pand 12178124 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178124",
  origin: [121799.63,486273.31],
  groundHeight: 43.938,
  groundSamplePoints: [[-1.073,3.449],[-2.241,3.097],[0.096,3.802],[-1.376,4.455]],
  groundNapM: 0.948,
  parts: [
  {
    vertices: [
      [2.98,-1.458,-0.55],
      [-1.606,-2.876,-0.55],
      [-3.018,1.452,-0.55],
      [1.654,2.863,-0.55],
      [2.381,0.492,-0.55],
      [-2.295,-0.763,-0.55],
      [-2.295,-0.763,4.317],
      [-1.606,-2.876,3.038],
      [-3.018,1.452,3.104],
      [2.381,0.492,4.347],
      [1.654,2.863,3.056],
      [2.98,-1.458,3.172],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [4,1,5],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [3,10,4],
      [9,4,10],
      [2,8,10],
      [10,3,2],
      [7,1,0],
      [0,11,7],
      [4,9,11],
      [11,0,4],
      [6,9,10],
      [10,8,6],
      [6,7,9],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.654,2.862],[-3.019,1.452]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.66,0.53]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.606,-2.877],[2.979,-1.459]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.69,0.52]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178124-amsterdam",
  name: "Pand 12178124 (Amsterdam)",
  description: "Pand 12178124 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
