// Oude Hoogstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178735",
  origin: [121622.12,487167.12],
  groundHeight: 44.622,
  groundSamplePoints: [[1.616,3.683],[2.797,3.133],[0.434,4.232],[2.058,4.635]],
  groundNapM: 1.632,
  parts: [
  {
    vertices: [
      [1.345,-3.535,-0.55],
      [-3.458,-1.515,-0.55],
      [-1.315,3.556,-0.55],
      [3.46,1.473,-0.55],
      [-3.458,-1.515,13.483],
      [1.345,-3.535,12.791],
      [3.46,1.473,12.863],
      [-1.315,3.556,13.555],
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
    line: [[3.409,1.36],[-1.316,3.557]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.52,0.566],[4.6,6.57,0.566],[7.47,9.44,0.566],[10.34,12.32,0.566]],
    depth: 0.41,
    arch: 0,
    crown: 12.96,
    sill: true,
    ledge: 4.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-hoogstraat-4-amsterdam",
  name: "Oude Hoogstraat 4 (Amsterdam)",
  description: "Oude Hoogstraat 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02984/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004760?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
