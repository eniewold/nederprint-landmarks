// Prinsenstraat 25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176611",
  origin: [120907.48,487896.03],
  groundHeight: 44.304,
  groundSamplePoints: [[3.773,6.332],[4.863,5.667],[2.683,6.997],[4.32,7.229]],
  groundNapM: 1.314,
  parts: [
  {
    vertices: [
      [0.89,6.521,-0.55],
      [5.251,3.862,-0.55],
      [-0.839,-6.423,-0.55],
      [-5.285,-3.916,-0.55],
      [0.387,-4.353,-0.55],
      [-3.973,-1.698,-0.55],
      [-0.785,3.689,-0.55],
      [3.563,1.011,-0.55],
      [5.251,3.862,12.788],
      [0.89,6.521,12.694],
      [-0.785,3.689,15.904],
      [0.387,-4.353,15.224],
      [0.387,-4.353,13.059],
      [3.563,1.011,16.019],
      [-3.973,-1.698,15.106],
      [-3.973,-1.698,13.453],
      [-5.285,-3.916,11.914],
      [-0.839,-6.423,11.624],
    ],
    faces: [
      [5,2,3],
      [7,5,6],
      [6,0,1],
      [5,7,4],
      [2,5,4],
      [7,6,1],
      [0,9,1],
      [8,1,9],
      [9,0,6],
      [6,10,9],
      [7,13,12],
      [12,4,7],
      [11,12,13],
      [11,15,12],
      [15,11,14],
      [1,8,7],
      [13,7,8],
      [17,3,2],
      [3,17,16],
      [16,5,3],
      [5,16,15],
      [4,12,17],
      [17,2,4],
      [15,6,5],
      [15,14,10],
      [6,15,10],
      [9,10,8],
      [13,8,10],
      [15,16,17],
      [17,12,15],
      [11,13,14],
      [10,14,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.25,3.85],[0.89,6.51]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.12,0.555],[4.31,6.38,0.555],[7.39,9.47,0.555],[10.48,12.56,0.555]],
    depth: 0.41,
    arch: 0,
    crown: 13.2,
    sill: false,
    ledge: 3.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsenstraat-25-amsterdam",
  name: "Prinsenstraat 25 (Amsterdam)",
  description: "Prinsenstraat 25 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/09/15/TMX7316010203-002310/pano_0000_001886/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004582?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
