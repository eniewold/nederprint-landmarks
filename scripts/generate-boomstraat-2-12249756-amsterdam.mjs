// Boomstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249756",
  origin: [120867.8,488074.07],
  groundHeight: 43.964,
  groundSamplePoints: [[1.042,-3.786],[-0.977,-4.327],[3.06,-3.246],[1.313,-4.8]],
  groundNapM: 0.974,
  parts: [
  {
    vertices: [
      [4.728,-1.389,-0.55],
      [-3.345,-3.55,-0.55],
      [-4.761,1.318,-0.55],
      [3.267,3.647,-0.55],
      [4.379,-0.183,-0.55],
      [-2.414,-3.302,-0.55],
      [-3.897,1.568,-0.55],
      [-2.481,-3.084,11.691],
      [-2.481,-3.084,9.767],
      [4.379,-0.183,11.669],
      [4.379,-0.183,11.705],
      [-3.897,1.568,11.755],
      [-4.761,1.318,8.96],
      [3.267,3.647,11.758],
      [-3.345,-3.55,8.695],
      [-2.414,-3.302,9.306],
      [-2.414,-3.302,11.688],
      [4.728,-1.389,9.141],
    ],
    faces: [
      [4,0,5],
      [6,1,2],
      [4,6,3],
      [6,4,5],
      [1,6,5],
      [7,8,9],
      [9,10,7],
      [2,12,6],
      [11,6,12],
      [6,11,3],
      [13,3,11],
      [3,13,9],
      [9,4,3],
      [10,9,13],
      [14,2,1],
      [2,14,12],
      [14,1,5],
      [15,16,14],
      [14,5,15],
      [17,5,0],
      [5,17,15],
      [4,9,17],
      [17,0,4],
      [8,7,16],
      [16,15,8],
      [11,7,10],
      [10,13,11],
      [12,7,11],
      [7,12,14],
      [7,14,16],
      [9,15,17],
      [15,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.344,-3.563],[4.729,-1.401]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.18,0.623],[4.37,6.45,0.623],[7.46,9.54,0.623]],
    depth: 0.41,
    arch: 0,
    crown: 10.18,
    sill: false,
    ledge: 3.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "boomstraat-2-12249756-amsterdam",
  name: "Boomstraat 2 (Amsterdam)",
  description: "Boomstraat 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/16/TMX7316010203-002938/pano_0005_000069/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002982?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
