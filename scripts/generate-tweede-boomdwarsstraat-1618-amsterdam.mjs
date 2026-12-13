// Tweede Boomdwarsstraat 16–18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173581",
  origin: [120671.87,487978.26],
  groundHeight: 43.47,
  groundSamplePoints: [[4.009,1.26],[3.32,3.283],[4.698,-0.763],[5.003,1.599]],
  groundNapM: 0.48,
  parts: [
  {
    vertices: [
      [4.109,-3.209,-0.55],
      [-1.379,-4.867,-0.55],
      [-4.078,3.259,-0.55],
      [1.354,4.883,-0.55],
      [-0.942,4.198,-0.55],
      [1.556,-3.981,-0.55],
      [1.354,4.883,12.999],
      [-0.942,4.198,15.853],
      [-4.078,3.259,11.998],
      [-1.379,-4.867,12.39],
      [4.109,-3.209,12.82],
      [1.556,-3.981,15.999],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,2,1],
      [1,9,8],
      [2,8,4],
      [7,4,8],
      [3,6,10],
      [10,0,3],
      [10,5,0],
      [5,10,11],
      [9,1,5],
      [5,11,9],
      [6,7,10],
      [11,10,7],
      [8,11,7],
      [11,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.109,-3.221],[1.353,4.871]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.18,0.51],[4.37,6.51,0.51],[7.52,9.66,0.51],[10.67,12.81,0.51]],
    depth: 0.41,
    arch: 0,
    crown: 13.45,
    sill: false,
    ledge: 3.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-boomdwarsstraat-1618-amsterdam",
  name: "Tweede Boomdwarsstraat 16–18 (Amsterdam)",
  description: "Tweede Boomdwarsstraat 16–18 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00177/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002571?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
