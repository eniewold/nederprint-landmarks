// Tweede Weteringdwarsstraat 36 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175899",
  origin: [121072.95,486059.17],
  groundHeight: 44.136,
  groundSamplePoints: [[-0.995,-5.034],[0.998,-5.43],[-2.987,-4.638],[-1.199,-6.064]],
  groundNapM: 1.146,
  parts: [
  {
    vertices: [
      [3.253,-4.507,-0.55],
      [-4.717,-2.922,-0.55],
      [-3.25,4.507,-0.55],
      [4.72,2.916,-0.55],
      [-4.717,-2.922,12.395],
      [3.253,-4.507,12.321],
      [4.72,2.916,12.419],
      [-3.25,4.507,12.493],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.721,2.921],[-3.249,4.511]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,2.91,0.611],[4.1,5.98,0.611],[6.99,8.86,0.611],[9.87,11.75,0.611]],
    depth: 0.41,
    arch: 0,
    crown: 12.39,
    sill: false,
    ledge: 3.43,
  },
  {
    line: [[-4.717,-2.918],[3.254,-4.502]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.89,0.611],[4.08,5.94,0.611],[6.95,8.8,0.611],[9.81,11.66,0.611]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-weteringdwarsstraat-36-amsterdam",
  name: "Tweede Weteringdwarsstraat 36 (Amsterdam)",
  description: "Tweede Weteringdwarsstraat 36 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00523/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002601?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
