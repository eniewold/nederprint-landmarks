// Oude Spiegelstraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172054",
  origin: [120963.25,487055.94],
  groundHeight: 44.398,
  groundSamplePoints: [[-0.892,-7.537],[0.404,-7.679],[-2.187,-7.395],[-1.006,-8.581]],
  groundNapM: 1.408,
  parts: [
  {
    vertices: [
      [1.846,-6.464,-0.55],
      [-3.335,-5.896,-0.55],
      [-2.294,4.129,-0.55],
      [-1.964,4.096,-0.55],
      [-1.71,6.538,-0.55],
      [3.412,5.902,-0.55],
      [-3.225,-4.841,-0.55],
      [2.493,6.016,-0.55],
      [-3.225,-4.841,13.951],
      [-3.335,-5.896,12.211],
      [3.412,5.902,11.944],
      [2.493,6.016,14.229],
      [-1.964,4.096,14.044],
      [-2.294,4.129,14.031],
      [-1.71,6.538,14.066],
      [1.846,-6.464,12.187],
      [1.846,-6.464,12.195],
      [1.204,-5.212,14.124],
    ],
    faces: [
      [6,0,1],
      [6,2,3],
      [3,4,7],
      [3,5,0],
      [5,3,7],
      [3,0,6],
      [9,6,1],
      [6,9,8],
      [7,11,10],
      [10,5,7],
      [2,13,3],
      [12,3,13],
      [12,4,3],
      [4,12,14],
      [15,1,0],
      [15,16,9],
      [1,15,9],
      [5,10,0],
      [15,0,10],
      [4,14,7],
      [11,7,14],
      [8,2,6],
      [2,8,13],
      [15,17,16],
      [9,17,8],
      [17,9,16],
      [11,14,12],
      [8,17,12],
      [12,13,8],
      [11,12,17],
      [10,11,17],
      [17,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.335,-5.911],[1.846,-6.479]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.07,0.566],[4.26,6.29,0.566],[7.3,9.32,0.566],[10.33,12.36,0.566]],
    depth: 0.41,
    arch: 0,
    crown: 13.0,
    sill: false,
    ledge: 3.59,
  },
  {
    line: [[3.412,5.886],[-1.71,6.522]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.64,0.561],[3.83,5.47,0.561],[6.48,8.11,0.561],[9.12,10.75,0.561],[11.76,13.39,0.561]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-spiegelstraat-6-amsterdam",
  name: "Oude Spiegelstraat 6 (Amsterdam)",
  description: "Oude Spiegelstraat 6 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01591/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004766?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
