// Marnixstraat 102 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174989",
  origin: [120397.82,488001.33],
  groundHeight: 44.566,
  groundSamplePoints: [[4.306,-1.655],[3.261,-4.304],[5.35,0.995],[5.283,-2.04]],
  groundNapM: 1.576,
  parts: [
  {
    vertices: [
      [0.96,-6.457,-0.55],
      [-5.33,-3.998,-0.55],
      [-4.72,-2.37,-0.55],
      [-4.431,-2.498,-0.55],
      [-0.874,6.519,-0.55],
      [5.065,4.168,-0.55],
      [4.92,3.807,-0.55],
      [4.992,3.769,-0.55],
      [-4.431,-2.498,15.108],
      [-4.72,-2.37,15.108],
      [-0.874,6.519,15.214],
      [-5.33,-3.998,15.089],
      [0.96,-6.457,15.093],
      [4.992,3.769,15.212],
      [4.92,3.807,15.212],
      [5.065,4.168,15.216],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [6,7,0],
      [1,3,0],
      [4,6,3],
      [6,0,3],
      [2,9,8],
      [8,3,2],
      [8,4,3],
      [4,8,10],
      [11,1,0],
      [0,12,11],
      [11,2,1],
      [2,11,9],
      [7,13,12],
      [12,0,7],
      [6,14,13],
      [13,7,6],
      [5,15,14],
      [14,6,5],
      [4,10,5],
      [15,5,10],
      [12,13,14],
      [9,11,8],
      [15,10,14],
      [12,8,11],
      [8,14,10],
      [8,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.961,-6.458],[5.139,4.139]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.85,0.553],[4.04,5.88,0.553],[6.89,8.73,0.553],[9.74,11.58,0.553],[12.59,14.43,0.553]],
    depth: 0.41,
    arch: 0,
    crown: 15.07,
    sill: false,
    ledge: 3.37,
  },
  {
    line: [[5.139,4.139],[-0.873,6.518]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.87,0.663],[4.06,5.92,0.65],[6.93,8.79,0.65],[9.8,11.66,0.65],[12.67,14.53,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-102-amsterdam",
  name: "Marnixstraat 102 (Amsterdam)",
  description: "Marnixstraat 102 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
