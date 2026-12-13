// Korte Marnixstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176970",
  origin: [120682.06,488610.86],
  groundHeight: 44.629,
  groundSamplePoints: [[-4.161,3.178],[-4.761,1.746],[-3.561,4.61],[-5.13,3.584]],
  groundNapM: 1.639,
  parts: [
  {
    vertices: [
      [-4.114,-0.205,-0.55],
      [-1.714,5.524,-0.55],
      [4.818,-0.719,-0.55],
      [0.63,-5.007,-0.55],
      [-1.714,5.524,15.663],
      [-4.114,-0.205,15.898],
      [4.818,-0.719,15.602],
      [0.63,-5.007,15.861],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.716,5.521],[-4.116,-0.208]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.4,0.647],[4.48,6.44,0.58],[7.34,9.3,0.58],[10.2,12.16,0.58],[13.06,15.02,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 15.66,
    sill: true,
    ledge: 3.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-marnixstraat-1-amsterdam",
  name: "Korte Marnixstraat 1 (Amsterdam)",
  description: "Korte Marnixstraat 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02020/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004082?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
