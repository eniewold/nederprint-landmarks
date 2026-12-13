// Binnen Dommersstraat 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169524",
  origin: [120824.67,488453.74],
  groundHeight: 43.945,
  groundSamplePoints: [[3.129,-2.922],[1.836,-4.278],[4.422,-1.567],[3.889,-3.647]],
  groundNapM: 0.955,
  parts: [
  {
    vertices: [
      [0.363,4.703,-0.55],
      [4.74,0.724,-0.55],
      [-0.432,-4.697,-0.55],
      [-4.69,-0.759,-0.55],
      [2.143,3.085,-0.55],
      [-2.98,-2.341,-0.55],
      [2.143,3.085,13.946],
      [2.143,3.085,13.662],
      [-2.98,-2.341,13.622],
      [-2.98,-2.341,13.891],
      [-0.432,-4.697,10.322],
      [0.363,4.703,11.95],
      [-4.69,-0.759,11.963],
      [4.74,0.724,10.336],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [9,7,8],
      [7,9,6],
      [10,5,2],
      [8,10,9],
      [5,10,8],
      [11,0,3],
      [3,12,11],
      [12,3,5],
      [5,8,12],
      [1,13,10],
      [10,2,1],
      [7,6,13],
      [1,4,13],
      [7,13,4],
      [0,11,4],
      [7,4,11],
      [9,10,6],
      [13,6,10],
      [12,8,11],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.434,-4.701],[4.739,0.72]],
    margin: 0.44,
    bays: 3,
    entrance: 2,
    storeys: [[0.51,3.37,0.574],[4.31,6.6,0.574],[7.61,9.91,0.574]],
    depth: 0.41,
    arch: 0,
    crown: 10.83,
    sill: false,
    ledge: 3.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-dommersstraat-22-amsterdam",
  name: "Binnen Dommersstraat 22 (Amsterdam)",
  description: "Binnen Dommersstraat 22 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00026/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002941?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
