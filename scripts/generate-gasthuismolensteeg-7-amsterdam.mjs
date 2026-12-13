// Gasthuismolensteeg 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177520",
  origin: [120983.41,487261.58],
  groundHeight: 44.579,
  groundSamplePoints: [[0.403,3.729],[-1.281,3.896],[2.088,3.562],[0.507,4.774]],
  groundNapM: 1.589,
  parts: [
  {
    vertices: [
      [-3.099,2.735,-0.55],
      [3.64,2.067,-0.55],
      [3.043,-2.768,-0.55],
      [-3.657,-1.974,-0.55],
      [3.64,2.067,10.192],
      [-3.099,2.735,10.169],
      [3.043,-2.768,10.356],
      [-3.657,-1.974,10.328],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.639,2.052],[-3.099,2.72]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.38,0.521],[5.02,6.95,0.521],[7.85,9.79,0.521]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.15,
    sill: true,
    ledge: 4.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "gasthuismolensteeg-7-amsterdam",
  name: "Gasthuismolensteeg 7 (Amsterdam)",
  description: "Gasthuismolensteeg 7 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01159/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003680?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
