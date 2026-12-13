// Marnixstraat 32 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172790",
  origin: [120564.36,488405.54],
  groundHeight: 44.267,
  groundSamplePoints: [[4.626,-1.824],[3.565,-4.519],[5.688,0.871],[5.603,-2.209]],
  groundNapM: 1.277,
  parts: [
  {
    vertices: [
      [1.247,-6.717,-0.55],
      [-5.489,-4.057,-0.55],
      [-1.245,6.715,-0.55],
      [5.492,4.062,-0.55],
      [2.248,5.339,-0.55],
      [-1.97,-5.446,-0.55],
      [2.248,5.339,13.642],
      [-1.245,6.715,9.851],
      [5.492,4.062,9.973],
      [-5.489,-4.057,9.82],
      [-1.97,-5.446,13.64],
      [1.247,-6.717,10.001],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [3,8,0],
      [11,0,8],
      [9,2,1],
      [2,9,7],
      [11,5,0],
      [5,11,10],
      [10,6,9],
      [7,9,6],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.247,-6.719],[5.493,4.061]],
    margin: 0.44,
    bays: 5,
    entrance: 3,
    storeys: [[0.25,3.52,0.561],[4.6,6.64,0.561],[7.54,9.57,0.561]],
    depth: 0.41,
    arch: 0,
    crown: 10.49,
    sill: true,
    ledge: 4.32,
  },
  {
    line: [[-1.245,6.715],[-5.488,-4.057]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.73,0.561],[4.81,6.8,0.561],[7.7,9.68,0.561]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-32-amsterdam",
  name: "Marnixstraat 32 (Amsterdam)",
  description: "Marnixstraat 32 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_10-57-50_00358/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
