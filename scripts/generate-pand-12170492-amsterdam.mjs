// Pand 12170492 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012170492",
  origin: [122351.65,486647.68],
  groundHeight: 44.059,
  groundSamplePoints: [[-3.866,2.256],[-2.08,5.319],[-5.652,-0.806],[-4.773,2.785]],
  groundNapM: 1.069,
  parts: [
  {
    vertices: [
      [6.116,4.277,-0.55],
      [-0.862,-7.689,-0.55],
      [-6.27,-4.536,-0.55],
      [0.464,7.014,-0.55],
      [5.102,4.491,-0.55],
      [3.19,5.531,-0.55],
      [-3.445,-6.184,-0.55],
      [-6.27,-4.536,1.049],
      [-3.445,-6.184,3.382],
      [-0.862,-7.689,1.097],
      [0.464,7.014,1.125],
      [6.116,4.277,1.088],
      [3.19,5.531,3.477],
      [5.102,4.491,1.342],
    ],
    faces: [
      [4,0,1],
      [3,6,2],
      [6,3,5],
      [6,4,1],
      [4,6,5],
      [7,2,6],
      [6,8,7],
      [9,6,1],
      [6,9,8],
      [7,3,2],
      [3,7,10],
      [0,11,1],
      [9,1,11],
      [3,10,5],
      [12,5,10],
      [4,13,11],
      [11,0,4],
      [5,12,13],
      [13,4,5],
      [10,7,8],
      [8,12,10],
      [9,11,13],
      [12,8,13],
      [9,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.3,-4.5],[-0.9,-7.7]],
    bays: 2,
    margin: 0.54,
    entrance: 0,
    storeys: [[0.13,1.72,0.79,2,0]],
    depth: 0.19,
    bands: [],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[5.1,4.5],[0.5,7.0]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.13,1.72,0.79,2,0]],
    depth: 0.19,
    bands: [],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[0.5,7.0],[-6.3,-4.5]],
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
    line: [[-0.9,-7.7],[6.1,4.3]],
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
  {"part":"kasroede","points":[[-5.095,-3.375,0.18],[-4.625,-2.56,0.18],[0.095,-5.285,0.18],[-0.375,-6.1,0.18],[-5.095,-3.375,1.36],[-4.625,-2.56,1.36],[0.095,-5.285,1.36],[-0.375,-6.1,1.36],[-3.203,-4.467,3.64],[-2.733,-3.653,3.64],[-1.797,-4.193,3.64],[-2.267,-5.007,3.64]]},
  {"part":"kasroede","points":[[-3.845,-1.21,0.18],[-3.375,-0.395,0.18],[1.345,-3.12,0.18],[0.875,-3.935,0.18],[-3.845,-1.21,1.36],[-3.375,-0.395,1.36],[1.345,-3.12,1.36],[0.875,-3.935,1.36],[-1.953,-2.302,3.64],[-1.483,-1.488,3.64],[-0.547,-2.028,3.64],[-1.017,-2.842,3.64]]},
  {"part":"kasroede","points":[[-2.595,0.955,0.18],[-2.125,1.77,0.18],[2.595,-0.955,0.18],[2.125,-1.77,0.18],[-2.595,0.955,1.36],[-2.125,1.77,1.36],[2.595,-0.955,1.36],[2.125,-1.77,1.36],[-0.703,-0.137,3.64],[-0.233,0.677,3.64],[0.703,0.137,3.64],[0.233,-0.677,3.64]]},
  {"part":"kasroede","points":[[-1.345,3.12,0.18],[-0.875,3.935,0.18],[3.845,1.21,0.18],[3.375,0.395,0.18],[-1.345,3.12,1.36],[-0.875,3.935,1.36],[3.845,1.21,1.36],[3.375,0.395,1.36],[0.547,2.028,3.64],[1.017,2.842,3.64],[1.953,2.302,3.64],[1.483,1.488,3.64]]},
  {"part":"kasroede","points":[[-0.095,5.285,0.18],[0.375,6.1,0.18],[5.095,3.375,0.18],[4.625,2.56,0.18],[-0.095,5.285,1.36],[0.375,6.1,1.36],[5.095,3.375,1.36],[4.625,2.56,1.36],[1.797,4.193,3.64],[2.267,5.007,3.64],[3.203,4.467,3.64],[2.733,3.653,3.64]]},
];

await cityBlock(survey, facades, roof, {
  slug: "pand-12170492-amsterdam",
  name: "Pand 12170492 (Amsterdam)",
  description: "De glasvlakken langs de nok zijn in traveeën verdeeld. De lage zijwanden en beide kopgevels hebben een eigen reeks nissen. De glaskap is op printschaal als gesloten volume weergegeven. Het model heeft 4 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
