// Tuinstraat 230 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168232",
  origin: [120437.38,487752.26],
  groundHeight: 43.661,
  groundSamplePoints: [[-2.068,5.887],[-4.589,5.007],[0.454,6.767],[-2.414,6.878]],
  groundNapM: 0.671,
  parts: [
  {
    vertices: [
      [-3.447,-6.371,-0.55],
      [-6.662,2.841,-0.55],
      [3.424,6.362,-0.55],
      [3.947,4.83,-0.55],
      [6.713,-2.821,-0.55],
      [-6.662,2.841,10.888],
      [-3.447,-6.371,10.95],
      [3.424,6.362,10.898],
      [3.947,4.83,10.908],
      [6.713,-2.821,10.96],
    ],
    faces: [
      [3,1,2],
      [3,4,0],
      [1,3,0],
      [5,1,0],
      [0,6,5],
      [1,5,2],
      [7,2,5],
      [2,7,3],
      [8,3,7],
      [6,0,4],
      [4,9,6],
      [3,8,4],
      [9,4,8],
      [5,6,8],
      [8,7,5],
      [9,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.451,-6.36],[6.71,-2.811]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.42,0.62],[4.61,6.94,0.62],[7.95,10.27,0.62]],
    depth: 0.41,
    arch: 0,
    crown: 10.91,
    sill: false,
    ledge: 3.94,
  },
  {
    line: [[3.42,6.373],[-6.665,2.852]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.4,0.616],[4.59,6.9,0.616],[7.91,10.21,0.616]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-230-amsterdam",
  name: "Tuinstraat 230 (Amsterdam)",
  description: "Tuinstraat 230 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00994/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005159?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
