// Lindenstraat 97–99 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169687",
  origin: [120675.4,488046.96],
  groundHeight: 43.66,
  groundSamplePoints: [[1.131,-4.043],[3.332,-3.399],[-1.069,-4.687],[1.426,-5.051]],
  groundNapM: 0.67,
  parts: [
  {
    vertices: [
      [-5.024,1.589,-0.55],
      [3.559,3.992,-0.55],
      [5.154,-1.448,-0.55],
      [-3.649,-4.024,-0.55],
      [-4.368,-1.085,-0.55],
      [4.348,1.301,-0.55],
      [-1.119,-3.284,-0.55],
      [-5.024,1.589,12.745],
      [-4.368,-1.085,16.084],
      [-3.649,-4.024,12.446],
      [3.559,3.992,12.785],
      [-1.119,-3.284,12.532],
      [-1.119,-3.284,14.652],
      [-1.366,-0.868,15.417],
      [-1.426,-0.28,15.603],
      [-1.426,-0.28,16.119],
      [5.154,-1.448,15.094],
      [4.348,1.301,16.188],
      [4.348,1.301,15.975],
    ],
    faces: [
      [5,0,1],
      [5,2,6],
      [6,3,4],
      [6,0,5],
      [0,6,4],
      [7,0,4],
      [4,8,7],
      [9,4,3],
      [4,9,8],
      [0,7,1],
      [10,1,7],
      [11,12,13],
      [15,13,14],
      [11,6,2],
      [11,16,12],
      [16,11,2],
      [1,10,5],
      [18,5,10],
      [17,18,10],
      [15,14,18],
      [18,17,15],
      [5,18,16],
      [16,2,5],
      [9,3,6],
      [6,11,9],
      [7,8,15],
      [17,10,15],
      [7,15,10],
      [13,12,16],
      [18,14,13],
      [13,16,18],
      [9,11,13],
      [13,15,8],
      [8,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.559,3.979],[-5.024,1.576]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.59,3.23,0.532],[4.11,6.23,0.532],[7.2,9.32,0.532],[10.33,12.45,0.532]],
    depth: 0.41,
    arch: 0,
    crown: 13.37,
    sill: false,
    ledge: 3.68,
  },
  {
    line: [[-3.649,-4.036],[5.153,-1.459]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.09,0.547],[4.28,6.33,0.547],[7.34,9.38,0.547],[10.39,12.44,0.547]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindenstraat-9799-amsterdam",
  name: "Lindenstraat 97–99 (Amsterdam)",
  description: "Lindenstraat 97–99 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00069/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004185?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
