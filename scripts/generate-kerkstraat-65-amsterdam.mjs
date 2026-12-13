// Kerkstraat 65 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177648",
  origin: [120884.52,486460.21],
  groundHeight: 44.643,
  groundSamplePoints: [[-3.216,-3.185],[-4.117,-2.279],[-3.96,-3.926],[-3.059,-4.832]],
  groundNapM: 1.653,
  parts: [
  {
    vertices: [
      [4.052,0.38,-0.55],
      [-0.456,-4.06,-0.55],
      [-4.062,-0.435,-0.55],
      [0.477,4.03,-0.55],
      [-0.456,-4.06,10.104],
      [4.052,0.38,10.348],
      [0.477,4.03,10.327],
      [-4.062,-0.435,10.082],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.061,-0.421],[-0.456,-4.045]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.62,0.556],[4.7,6.61,0.556],[7.51,9.43,0.556]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.07,
    sill: true,
    ledge: 4.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-65-amsterdam",
  name: "Kerkstraat 65 (Amsterdam)",
  description: "Kerkstraat 65 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00190/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
