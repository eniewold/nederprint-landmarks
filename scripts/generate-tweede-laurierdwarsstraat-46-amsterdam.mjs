// Tweede Laurierdwarsstraat 46 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174720",
  origin: [120402.04,487198.65],
  groundHeight: 43.502,
  groundSamplePoints: [[4.65,1.897],[4.231,2.908],[5.069,0.887],[5.62,2.3]],
  groundNapM: 0.512,
  parts: [
  {
    vertices: [
      [4.241,-0.655,-0.55],
      [-2.579,-3.43,-0.55],
      [-4.23,0.628,-0.55],
      [2.565,3.388,-0.55],
      [-2.579,-3.43,11.218],
      [4.241,-0.655,11.238],
      [2.565,3.388,11.246],
      [-4.23,0.628,11.227],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[4.241,-0.641],[2.565,3.402]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.62,0.72],[3.81,5.38,0.65],[6.39,7.97,0.65],[8.98,10.56,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.2,
    sill: false,
    ledge: 3.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-laurierdwarsstraat-46-amsterdam",
  name: "Tweede Laurierdwarsstraat 46 (Amsterdam)",
  description: "Tweede Laurierdwarsstraat 46 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01365/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002585?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
