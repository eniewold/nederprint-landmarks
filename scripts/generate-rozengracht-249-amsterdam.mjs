// Rozengracht 249 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169813",
  origin: [120123.45,487228.9],
  groundHeight: 44.748,
  groundSamplePoints: [[-2.179,5.97],[-0.899,6.438],[-3.459,5.503],[-2.54,6.957]],
  groundNapM: 1.758,
  parts: [
  {
    vertices: [
      [-4.275,3.754,-0.55],
      [0.845,5.625,-0.55],
      [4.284,-3.785,-0.55],
      [-0.837,-5.655,-0.55],
      [0.845,5.625,13.943],
      [-4.275,3.754,13.926],
      [4.284,-3.785,13.89],
      [-0.837,-5.655,13.873],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.844,5.638],[-4.276,3.767]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,4.09,0.589],[4.61,6.79,0.58],[7.69,9.88,0.58],[10.78,12.97,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.89,
    sill: true,
    ledge: 4.33,
  },
  {
    line: [[-0.838,-5.642],[4.282,-3.771]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.79,0.589],[4.87,7.05,0.58],[7.95,10.12,0.58],[11.02,13.2,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-249-amsterdam",
  name: "Rozengracht 249 (Amsterdam)",
  description: "Rozengracht 249 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00385/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
