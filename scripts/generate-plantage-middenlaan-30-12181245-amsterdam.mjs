// Plantage Middenlaan 30 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181245",
  origin: [122621.27,486585.71],
  groundHeight: 43.662,
  groundSamplePoints: [[-4.266,1.678],[-5.617,-0.691],[-2.914,4.048],[-5.178,2.198]],
  groundNapM: 0.672,
  parts: [
  {
    vertices: [
      [-5.799,-3.732,-0.55],
      [-0.393,5.748,-0.55],
      [0.088,5.89,-0.55],
      [0.116,5.794,-0.55],
      [1.127,6.092,-0.55],
      [1.099,6.188,-0.55],
      [1.577,6.327,-0.55],
      [5.818,3.888,-0.55],
      [-0.371,-6.858,-0.55],
      [5.818,3.888,18.015],
      [1.577,6.327,18.023],
      [1.099,6.188,18.022],
      [1.127,6.092,18.021],
      [0.116,5.794,18.019],
      [0.088,5.89,18.02],
      [-0.393,5.748,18.019],
      [-5.799,-3.732,17.972],
      [-0.371,-6.858,17.962],
    ],
    faces: [
      [3,1,2],
      [4,5,6],
      [3,7,8],
      [1,8,0],
      [7,4,6],
      [1,3,8],
      [7,3,4],
      [6,10,9],
      [9,7,6],
      [5,11,6],
      [10,6,11],
      [12,5,4],
      [5,12,11],
      [3,13,4],
      [12,4,13],
      [2,14,13],
      [13,3,2],
      [16,1,0],
      [1,16,15],
      [1,15,2],
      [14,2,15],
      [17,0,8],
      [0,17,16],
      [7,9,17],
      [17,8,7],
      [15,16,17],
      [13,14,15],
      [10,11,12],
      [17,9,13],
      [13,15,17],
      [10,12,9],
      [12,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.82,3.89],[1.58,6.329]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.99,0.531],[5.07,7.46,0.531],[8.36,10.75,0.531],[11.65,14.04,0.531],[14.94,17.34,0.531]],
    depth: 0.41,
    arch: 0.35,
    crown: 17.98,
    sill: true,
    ledge: 4.51,
  },
  {
    line: [[-0.39,5.749],[-5.796,-3.73]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.98,0.532],[5.06,7.44,0.532],[8.34,10.73,0.532],[11.63,14.01,0.532],[14.91,17.3,0.532]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-middenlaan-30-12181245-amsterdam",
  name: "Plantage Middenlaan 30 (Amsterdam)",
  description: "Plantage Middenlaan 30 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2019/05/14/TMX7316010203-001181/pano_0000_003903/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004539?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
