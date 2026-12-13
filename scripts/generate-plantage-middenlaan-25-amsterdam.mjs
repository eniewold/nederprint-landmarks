// Plantage Middenlaan 25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170545",
  origin: [122553.27,486671.08],
  groundHeight: 43.579,
  groundSamplePoints: [[-3.281,-6.471],[-1.713,-7.358],[-3.798,-7.384],[-2.231,-8.272]],
  groundNapM: 0.589,
  parts: [
  {
    vertices: [
      [-5.75,-3.507,-0.55],
      [1.385,9.106,-0.55],
      [3.566,7.872,-0.55],
      [1.164,3.624,-0.55],
      [5.345,1.258,-0.55],
      [0.519,-7.057,-0.55],
      [1.164,3.624,15.63],
      [3.566,7.872,15.569],
      [5.345,1.258,15.609],
      [1.385,9.106,15.58],
      [-5.75,-3.507,15.762],
      [0.519,-7.057,15.731],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,3],
      [6,3,7],
      [3,6,8],
      [8,4,3],
      [9,1,0],
      [0,10,9],
      [1,9,7],
      [7,2,1],
      [11,0,5],
      [0,11,10],
      [4,8,5],
      [11,5,8],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.75,-3.521],[0.519,-7.071]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.41,0.554],[4.49,6.46,0.554],[7.36,9.32,0.554],[10.22,12.19,0.554],[13.09,15.05,0.554]],
    depth: 0.41,
    arch: 0.35,
    crown: 15.69,
    sill: true,
    ledge: 3.93,
  },
  {
    line: [[5.344,1.245],[1.163,3.61]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.38,0.521],[4.46,6.41,0.521],[7.31,9.25,0.521],[10.15,12.1,0.521],[13.0,14.94,0.521]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.163,3.61],[3.566,7.858]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.37,0.53],[4.45,6.39,0.53],[7.29,9.23,0.53],[10.13,12.07,0.53],[12.97,14.9,0.53]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-middenlaan-25-amsterdam",
  name: "Plantage Middenlaan 25 (Amsterdam)",
  description: "Plantage Middenlaan 25 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004539?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
