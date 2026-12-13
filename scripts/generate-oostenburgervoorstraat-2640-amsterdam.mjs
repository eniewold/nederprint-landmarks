// Oostenburgervoorstraat 26–40 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170586",
  origin: [123458.7,486989.88],
  groundHeight: 45.069,
  groundSamplePoints: [[-5.189,5.226],[-7.613,2.816],[-2.766,7.636],[-5.93,5.971]],
  groundNapM: 2.079,
  parts: [
  {
    vertices: [
      [9.026,0.613,-0.55],
      [8.784,0.371,-0.55],
      [8.835,0.316,-0.55],
      [-0.61,-9.083,-0.55],
      [-9.084,-0.541,-0.55],
      [0.61,9.099,-0.55],
      [9.026,0.613,11.543],
      [0.61,9.099,11.502],
      [-0.61,-9.083,11.484],
      [8.835,0.316,11.542],
      [8.784,0.371,11.541],
      [-9.084,-0.541,11.443],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [5,7,0],
      [6,0,7],
      [8,3,2],
      [2,9,8],
      [1,10,2],
      [9,2,10],
      [4,11,5],
      [7,5,11],
      [11,4,3],
      [3,8,11],
      [0,6,10],
      [10,1,0],
      [8,9,10],
      [7,11,10],
      [10,6,7],
      [8,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.079,0.549],[0.609,9.089]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.68,0.663],[3.87,5.52,0.65],[6.53,8.17,0.65],[9.18,10.83,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.47,
    sill: false,
    ledge: 3.2,
  },
  {
    line: [[0.609,9.089],[-9.084,-0.551]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.67,0.633],[3.86,5.49,0.633],[6.5,8.13,0.633],[9.14,10.78,0.633]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.61,-9.094],[9.079,0.549]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.68,0.633],[3.87,5.51,0.633],[6.52,8.16,0.633],[9.17,10.81,0.633]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oostenburgervoorstraat-2640-amsterdam",
  name: "Oostenburgervoorstraat 26–40 (Amsterdam)",
  description: "Oostenburgervoorstraat 26–40 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01137/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004729?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
