// Blankenstraat 368–374 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170777",
  origin: [123953.59,487065.26],
  groundHeight: 43.826,
  groundSamplePoints: [[-5.751,5.814],[-8.342,3.251],[-3.161,8.376],[-6.49,6.56]],
  groundNapM: 0.836,
  parts: [
  {
    vertices: [
      [-0.364,-9.994,-0.55],
      [-9.983,-0.269,-0.55],
      [0.379,9.981,-0.55],
      [9.97,0.302,-0.55],
      [0.379,9.981,11.203],
      [-9.983,-0.269,11.217],
      [-0.364,-9.994,11.19],
      [9.97,0.302,11.177],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [6,1,0],
      [1,6,5],
      [7,0,3],
      [0,7,6],
      [1,5,4],
      [4,2,1],
      [2,4,7],
      [7,3,2],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.379,9.979],[-9.983,-0.271]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.61,0.657],[3.8,5.37,0.65],[6.38,7.95,0.65],[8.96,10.52,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.16,
    sill: false,
    ledge: 3.13,
  },
  {
    line: [[-0.364,-9.995],[9.97,0.301]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.6,0.657],[3.79,5.36,0.65],[6.37,7.93,0.65],[8.94,10.5,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "blankenstraat-368374-amsterdam",
  name: "Blankenstraat 368–374 (Amsterdam)",
  description: "Blankenstraat 368–374 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00027/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002951?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
