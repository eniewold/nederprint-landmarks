// Eerste Goudsbloemdwarsstraat 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169120",
  origin: [120848.74,488250.94],
  groundHeight: 43.256,
  groundSamplePoints: [[-4.178,-0.983],[-4.453,0.185],[-3.902,-2.151],[-5.2,-1.224]],
  groundNapM: 0.266,
  parts: [
  {
    vertices: [
      [-3.237,0.922,-0.55],
      [-2.553,1.101,-0.55],
      [-2.756,1.829,-0.55],
      [2.321,3.028,-0.55],
      [3.42,-1.645,-0.55],
      [-2.313,-2.998,-0.55],
      [-0.277,-2.518,-0.55],
      [-2.085,-2.944,-0.55],
      [3.42,-1.645,12.113],
      [2.321,3.028,12.229],
      [-2.756,1.829,12.126],
      [-2.553,1.101,12.108],
      [-2.085,-2.944,10.733],
      [-0.277,-2.518,10.771],
      [-2.313,-2.998,11.996],
      [-2.085,-2.944,12.001],
      [-1.911,-2.57,10.829],
      [-1.911,-2.57,12.014],
      [-0.39,-2.177,12.045],
      [-0.39,-2.177,10.871],
      [-0.277,-2.518,12.037],
      [-3.237,0.922,12.094],
    ],
    faces: [
      [7,5,0],
      [1,2,3],
      [3,4,6],
      [1,7,0],
      [1,3,6],
      [7,1,6],
      [3,9,8],
      [8,4,3],
      [2,10,3],
      [9,3,10],
      [11,2,1],
      [2,11,10],
      [12,7,6],
      [6,13,12],
      [12,5,7],
      [12,15,14],
      [5,12,14],
      [16,17,15],
      [15,12,16],
      [20,19,13],
      [19,20,18],
      [17,16,19],
      [19,18,17],
      [14,0,5],
      [0,14,21],
      [0,21,1],
      [11,1,21],
      [13,6,4],
      [13,8,20],
      [8,13,4],
      [12,13,16],
      [19,16,13],
      [14,15,17],
      [11,21,17],
      [9,10,11],
      [20,8,18],
      [14,17,21],
      [9,18,8],
      [11,17,18],
      [18,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.313,-3.009],[3.421,-1.657]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.35,0.625],[5.43,7.94,0.58],[8.84,11.35,0.58]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-goudsbloemdwarsstraat-11-amsterdam",
  name: "Eerste Goudsbloemdwarsstraat 11 (Amsterdam)",
  description: "Eerste Goudsbloemdwarsstraat 11 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002540?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
