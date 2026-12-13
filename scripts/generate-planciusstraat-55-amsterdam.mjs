// Planciusstraat 55 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173324",
  origin: [120793.93,488827.32],
  groundHeight: 44.389,
  groundSamplePoints: [[-7.577,0.958],[-8.061,-0.195],[-7.093,2.111],[-8.545,1.364]],
  groundNapM: 1.399,
  parts: [
  {
    vertices: [
      [-5.363,2.745,-0.55],
      [6.565,1.937,-0.55],
      [6.293,-2.634,-0.55],
      [4.5,-2.509,-0.55],
      [-7.298,-1.869,-0.55],
      [6.565,1.937,15.3],
      [-5.363,2.745,15.551],
      [-7.298,-1.869,15.526],
      [4.5,-2.509,15.281],
      [6.293,-2.634,15.243],
    ],
    faces: [
      [3,1,2],
      [3,4,0],
      [1,3,0],
      [0,6,5],
      [5,1,0],
      [7,0,4],
      [0,7,6],
      [8,4,3],
      [4,8,7],
      [9,3,2],
      [3,9,8],
      [1,5,9],
      [9,2,1],
      [6,7,8],
      [9,5,8],
      [6,8,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.364,2.742],[-7.3,-1.871]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.36,0.544],[4.44,6.37,0.544],[7.27,9.19,0.544],[10.09,12.02,0.544],[12.92,14.85,0.544]],
    depth: 0.41,
    arch: 0.35,
    crown: 15.49,
    sill: true,
    ledge: 3.88,
  },
  {
    line: [[6.292,-2.636],[6.564,1.935]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.19,0.72],[5.27,7.78,0.58],[8.68,11.18,0.58],[12.08,14.59,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "planciusstraat-55-amsterdam",
  name: "Planciusstraat 55 (Amsterdam)",
  description: "Planciusstraat 55 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01065/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004394?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
