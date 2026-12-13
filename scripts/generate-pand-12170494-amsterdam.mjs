// Pand 12170494 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012170494",
  origin: [122357.07,486644.52],
  groundHeight: 44.03,
  groundSamplePoints: [[2.619,-1.527],[0.833,-4.589],[4.405,1.536],[3.526,-2.056]],
  groundNapM: 1.04,
  parts: [
  {
    vertices: [
      [3.066,5.207,-0.55],
      [4.877,5.037,-0.55],
      [-2.118,-6.958,-0.55],
      [-5.021,-5.264,-0.55],
      [2.122,6.984,-0.55],
      [3.598,6.124,-0.55],
      [-3.521,-6.14,-0.55],
      [2.122,6.984,1.158],
      [-5.021,-5.264,1.141],
      [-3.521,-6.14,2.543],
      [3.598,6.124,2.57],
      [3.066,5.207,2.568],
      [-2.118,-6.958,1.24],
      [4.877,5.037,1.244],
    ],
    faces: [
      [0,1,2],
      [0,6,3],
      [0,4,5],
      [6,0,2],
      [4,0,3],
      [8,4,3],
      [4,8,7],
      [8,3,6],
      [6,9,8],
      [4,7,5],
      [10,5,7],
      [5,10,11],
      [11,0,5],
      [1,13,12],
      [12,2,1],
      [12,6,2],
      [6,12,9],
      [0,11,13],
      [13,1,0],
      [8,9,11],
      [10,7,11],
      [8,11,7],
      [9,12,11],
      [13,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.0,-5.3],[-2.1,-7.0]],
    bays: 1,
    margin: 0.54,
    entrance: 0,
    storeys: [[0.13,1.72,0.79,1,0]],
    depth: 0.19,
    bands: [],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[4.9,5.0],[2.1,7.0]],
    bays: 1,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.13,1.72,0.79,1,0]],
    depth: 0.19,
    bands: [],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[2.1,7.0],[-5.0,-5.3]],
    bays: 6,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.13,1.16,0.79,6,0]],
    depth: 0.19,
    bands: [],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[-2.1,-7.0],[4.9,5.0]],
    bays: 6,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.13,1.16,0.79,6,0]],
    depth: 0.19,
    bands: [],
    sill: false,
    pilasters: 0,
  },
];

// De glasvlakken langs de nok zijn in traveeën verdeeld. De lage zijwanden en beide kopgevels hebben een eigen reeks nissen. De glaskap is op printschaal als gesloten volume weergegeven.
const roof = [
  {"part":"kasroede","points":[[-4.017,-3.997,0.18],[-3.547,-3.183,0.18],[-0.983,-4.663,0.18],[-1.453,-5.477,0.18],[-4.017,-3.997,1.36],[-3.547,-3.183,1.36],[-0.983,-4.663,1.36],[-1.453,-5.477,1.36],[-3.203,-4.467,2.89],[-2.733,-3.653,2.89],[-1.797,-4.193,2.89],[-2.267,-5.007,2.89]]},
  {"part":"kasroede","points":[[-2.767,-1.832,0.18],[-2.297,-1.018,0.18],[0.267,-2.498,0.18],[-0.203,-3.312,0.18],[-2.767,-1.832,1.36],[-2.297,-1.018,1.36],[0.267,-2.498,1.36],[-0.203,-3.312,1.36],[-1.953,-2.302,2.89],[-1.483,-1.488,2.89],[-0.547,-2.028,2.89],[-1.017,-2.842,2.89]]},
  {"part":"kasroede","points":[[-1.517,0.333,0.18],[-1.047,1.147,0.18],[1.517,-0.333,0.18],[1.047,-1.147,0.18],[-1.517,0.333,1.36],[-1.047,1.147,1.36],[1.517,-0.333,1.36],[1.047,-1.147,1.36],[-0.703,-0.137,2.89],[-0.233,0.677,2.89],[0.703,0.137,2.89],[0.233,-0.677,2.89]]},
  {"part":"kasroede","points":[[-0.267,2.498,0.18],[0.203,3.312,0.18],[2.767,1.832,0.18],[2.297,1.018,0.18],[-0.267,2.498,1.36],[0.203,3.312,1.36],[2.767,1.832,1.36],[2.297,1.018,1.36],[0.547,2.028,2.89],[1.017,2.842,2.89],[1.953,2.302,2.89],[1.483,1.488,2.89]]},
  {"part":"kasroede","points":[[0.983,4.663,0.18],[1.453,5.477,0.18],[4.017,3.997,0.18],[3.547,3.183,0.18],[0.983,4.663,1.36],[1.453,5.477,1.36],[4.017,3.997,1.36],[3.547,3.183,1.36],[1.797,4.193,2.89],[2.267,5.007,2.89],[3.203,4.467,2.89],[2.733,3.653,2.89]]},
];

await cityBlock(survey, facades, roof, {
  slug: "pand-12170494-amsterdam",
  name: "Pand 12170494 (Amsterdam)",
  description: "De glasvlakken langs de nok zijn in traveeën verdeeld. De lage zijwanden en beide kopgevels hebben een eigen reeks nissen. De glaskap is op printschaal als gesloten volume weergegeven. Het model heeft 4 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
