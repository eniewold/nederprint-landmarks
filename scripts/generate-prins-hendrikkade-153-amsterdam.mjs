// Prins Hendrikkade 153 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182749",
  origin: [122293.43,487340.06],
  groundHeight: 45.437,
  groundSamplePoints: [[6.147,6.663],[6.775,6.08],[5.52,7.246],[5.433,5.894]],
  groundNapM: 2.447,
  parts: [
  {
    vertices: [
      [3.259,6.055,-0.55],
      [5.769,3.724,-0.55],
      [-2.946,-5.784,-0.55],
      [-4.312,-5.28,-0.55],
      [-5.8,-3.829,-0.55],
      [-4.069,-1.939,-0.55],
      [-1.675,-4.396,-0.55],
      [-4.312,-5.28,2.923],
      [-2.946,-5.784,2.925],
      [-1.675,-4.396,2.843],
      [-2.565,-3.602,11.131],
      [-2.565,-3.602,2.82],
      [-1.675,-4.396,11.159],
      [-4.069,-1.939,2.767],
      [-5.8,-3.829,2.88],
      [-4.069,-1.939,11.082],
      [3.259,6.055,11.205],
      [5.769,3.724,11.284],
    ],
    faces: [
      [1,5,0],
      [5,1,6],
      [6,2,3],
      [5,3,4],
      [5,6,3],
      [7,3,2],
      [2,8,7],
      [6,9,2],
      [8,2,9],
      [10,11,9],
      [9,12,10],
      [13,5,4],
      [4,14,13],
      [15,13,11],
      [11,10,15],
      [13,0,5],
      [13,15,16],
      [0,13,16],
      [14,4,3],
      [3,7,14],
      [0,16,1],
      [17,1,16],
      [1,17,9],
      [9,6,1],
      [12,9,17],
      [11,13,14],
      [8,9,11],
      [14,7,11],
      [8,11,7],
      [15,10,16],
      [17,16,10],
      [12,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.769,3.739],[3.259,6.07]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,4.36,0.72],[5.44,7.68,0.58],[8.44,10.68,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.18,
    sill: true,
    ledge: 4.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "prins-hendrikkade-153-amsterdam",
  name: "Prins Hendrikkade 153 (Amsterdam)",
  description: "Prins Hendrikkade 153 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_04086/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004577?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
