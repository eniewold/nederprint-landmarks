// Maarten Jansz. Kosterstraat 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182954",
  origin: [121961.4,485977.66],
  groundHeight: 43.366,
  groundSamplePoints: [[2.976,-9.804],[1.752,-10.183],[4.2,-9.426],[3.286,-10.807]],
  groundNapM: 0.376,
  parts: [
  {
    vertices: [
      [5.025,-7.757,-0.55],
      [0.128,-9.27,-0.55],
      [-5.04,7.816,-0.55],
      [-0.122,9.233,-0.55],
      [0.128,-9.27,13.043],
      [5.025,-7.757,13.123],
      [-0.122,9.233,13.074],
      [-5.04,7.816,12.994],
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
    line: [[0.129,-9.271],[5.026,-7.758]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.53,0.557],[4.61,6.6,0.557],[7.5,9.49,0.557],[10.39,12.38,0.557]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.02,
    sill: true,
    ledge: 4.05,
  },
  {
    line: [[-0.121,9.231],[-5.039,7.814]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.52,0.556],[4.6,6.58,0.556],[7.48,9.45,0.556],[10.35,12.33,0.556]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "maarten-jansz-kosterstraat-17-amsterdam",
  name: "Maarten Jansz. Kosterstraat 17 (Amsterdam)",
  description: "Maarten Jansz. Kosterstraat 17 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00112/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004233?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
