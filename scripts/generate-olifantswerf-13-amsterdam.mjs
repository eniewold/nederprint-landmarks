// Olifantswerf 13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180590",
  origin: [123187.34,487311.91],
  groundHeight: 44.231,
  groundSamplePoints: [[-2.783,-2.903],[-4.354,-1.35],[-1.211,-4.457],[-3.521,-3.65]],
  groundNapM: 1.241,
  parts: [
  {
    vertices: [
      [-4.977,1.175,-0.55],
      [-1.215,4.981,-0.55],
      [4.978,-1.143,-0.55],
      [1.444,-4.721,-0.55],
      [1.536,-4.812,-0.55],
      [1.311,-5.04,-0.55],
      [-1.215,4.981,13.694],
      [-4.977,1.175,13.761],
      [1.311,-5.04,13.817],
      [1.536,-4.812,13.813],
      [1.444,-4.721,13.812],
      [4.978,-1.143,13.749],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [6,1,0],
      [0,7,6],
      [4,9,5],
      [8,5,9],
      [3,10,4],
      [9,4,10],
      [2,11,3],
      [10,3,11],
      [1,6,2],
      [11,2,6],
      [7,0,5],
      [5,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.977,1.164],[1.31,-5.05]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.25,0.646],[4.44,6.65,0.646],[7.66,9.87,0.646],[10.88,13.09,0.646]],
    depth: 0.41,
    arch: 0,
    crown: 13.73,
    sill: false,
    ledge: 3.77,
  },
  {
    line: [[1.31,-5.05],[4.978,-1.154]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.25,0.58],[4.44,6.65,0.58],[7.66,9.86,0.58],[10.87,13.08,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.216,4.97],[-4.977,1.164]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.24,0.579],[4.43,6.62,0.579],[7.63,9.83,0.579],[10.84,13.03,0.579]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "olifantswerf-13-amsterdam",
  name: "Olifantswerf 13 (Amsterdam)",
  description: "Olifantswerf 13 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005359?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
