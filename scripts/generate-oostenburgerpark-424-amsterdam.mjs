// Oostenburgerpark 4–24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180777",
  origin: [123474.78,486890.64],
  groundHeight: 44.789,
  groundSamplePoints: [[3.476,6.755],[0.328,8.374],[6.624,5.136],[3.956,7.689]],
  groundNapM: 1.799,
  parts: [
  {
    vertices: [
      [3.769,-8.153,-0.55],
      [-8.822,-1.672,-0.55],
      [-3.438,8.802,-0.55],
      [9.156,2.328,-0.55],
      [-8.822,-1.672,14.885],
      [3.769,-8.153,14.871],
      [9.156,2.328,14.878],
      [-3.438,8.802,14.891],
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
    line: [[9.155,2.317],[-3.438,8.792]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.8,0.646],[3.99,5.79,0.646],[6.8,8.59,0.646],[9.6,11.4,0.646],[12.41,14.2,0.646]],
    depth: 0.41,
    arch: 0,
    crown: 14.84,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "oostenburgerpark-424-amsterdam",
  name: "Oostenburgerpark 4–24 (Amsterdam)",
  description: "Oostenburgerpark 4–24 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01372/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000001667?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
