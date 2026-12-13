// Rosmarijnsteeg 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012175672",
  origin: [121107.92,487071.2],
  groundHeight: 44.231,
  groundSamplePoints: [[1.146,-6.275],[2.401,-5.917],[-0.109,-6.634],[1.435,-7.285]],
  groundNapM: 1.241,
  parts: [
  {
    vertices: [
      [1.425,-4.458,-0.55],
      [1.523,-4.773,-0.55],
      [-1.737,-5.706,-0.55],
      [-1.778,-5.665,-0.55],
      [-2.842,4.733,-0.55],
      [1.198,5.948,-0.55],
      [3.282,-4.271,-0.55],
      [1.966,-4.647,-0.55],
      [-1.564,5.118,-0.55],
      [-0.044,-5.221,-0.55],
      [-2.025,-3.25,-0.55],
      [-1.564,5.118,14.63],
      [-2.842,4.733,12.487],
      [-2.025,-3.25,9.969],
      [-2.025,-3.25,11.943],
      [-0.558,-3.763,11.977],
      [-1.778,-5.665,12.111],
      [1.523,-4.773,14.694],
      [1.425,-4.458,14.692],
      [1.966,-4.647,13.944],
      [3.282,-4.271,11.714],
      [-1.737,-5.706,12.113],
      [-0.044,-5.221,12.078],
      [1.198,5.948,9.93],
    ],
    faces: [
      [10,8,5],
      [0,6,7],
      [0,1,9],
      [9,2,3],
      [8,10,4],
      [6,0,5],
      [10,9,3],
      [0,10,5],
      [10,0,9],
      [4,12,8],
      [11,8,12],
      [13,4,10],
      [4,13,12],
      [14,15,13],
      [13,10,3],
      [13,16,14],
      [16,13,3],
      [0,18,1],
      [17,1,18],
      [19,0,7],
      [0,19,18],
      [20,7,6],
      [7,20,19],
      [16,3,2],
      [2,21,16],
      [22,2,9],
      [2,22,21],
      [22,9,1],
      [1,17,22],
      [8,11,23],
      [23,5,8],
      [5,23,6],
      [20,6,23],
      [16,21,22],
      [15,14,16],
      [16,22,15],
      [15,11,12],
      [12,13,15],
      [18,22,17],
      [11,15,18],
      [22,18,15],
      [18,19,20],
      [23,11,20],
      [18,20,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.735,-5.695],[3.285,-4.26]],
    bays: 2,
    margin: 0.04,
    entrance: 1,
    storeys: [[0.48,4.3,0.79,2,0.32],[5.32,7.89,0.61,2,0],[8.91,11.48,0.61,2,0]],
    depth: 0.48,
    bands: [4.89,11.98],
    sill: true,
    pilasters: 0,
  },
];

// De pui en de hogere verdiepingen hebben een eigen maatvoering.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "rosmarijnsteeg-4-amsterdam",
  name: "Rosmarijnsteeg 4 (Amsterdam)",
  description: "De pui en de hogere verdiepingen hebben een eigen maatvoering. Het model heeft 1 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_00919/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004419?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
