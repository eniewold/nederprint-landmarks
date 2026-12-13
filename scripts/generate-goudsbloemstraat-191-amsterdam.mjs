// Goudsbloemstraat 191 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168622",
  origin: [120558.4,488154.79],
  groundHeight: 43.594,
  groundSamplePoints: [[1.735,-7.519],[2.836,-7.254],[0.634,-7.784],[1.98,-8.54]],
  groundNapM: 0.604,
  parts: [
  {
    vertices: [
      [-3.623,5.669,-0.55],
      [0.78,6.74,-0.55],
      [3.621,-5.677,-0.55],
      [-0.784,-6.736,-0.55],
      [1.178,4.997,-0.55],
      [3.143,-3.588,-0.55],
      [-1.226,-4.802,-0.55],
      [-3.263,4.098,-0.55],
      [3.621,-5.677,11.625],
      [3.143,-3.588,14.348],
      [1.178,4.997,14.128],
      [0.78,6.74,11.738],
      [-3.623,5.669,11.754],
      [-3.263,4.098,13.908],
      [-1.226,-4.802,14.137],
      [-0.784,-6.736,11.616],
    ],
    faces: [
      [7,1,4],
      [6,2,3],
      [1,7,0],
      [2,6,5],
      [5,7,4],
      [7,5,6],
      [5,9,8],
      [8,2,5],
      [4,10,5],
      [9,5,10],
      [0,12,11],
      [11,1,0],
      [12,0,7],
      [7,13,12],
      [15,6,3],
      [6,15,14],
      [13,7,6],
      [6,14,13],
      [15,3,2],
      [2,8,15],
      [1,11,4],
      [10,4,11],
      [9,14,15],
      [15,8,9],
      [11,12,13],
      [13,10,11],
      [14,9,13],
      [10,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.806,6.631],[-3.622,5.667]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.21,0.72],[3.84,5.73,0.65],[6.74,8.63,0.65],[9.64,11.53,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.45,
    sill: false,
    ledge: 3.45,
  },
  {
    line: [[-0.783,-6.736],[3.621,-5.677]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.88,0.72],[4.07,5.91,0.65],[6.92,8.76,0.65],[9.77,11.61,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudsbloemstraat-191-amsterdam",
  name: "Goudsbloemstraat 191 (Amsterdam)",
  description: "Goudsbloemstraat 191 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01385/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003730?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
