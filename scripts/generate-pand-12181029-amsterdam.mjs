// Pand 12181029 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012181029",
  origin: [122362.49,486641.36],
  groundHeight: 44.039,
  groundSamplePoints: [[3.87,-2.256],[5.655,0.806],[2.084,-5.318],[4.777,-2.785]],
  groundNapM: 1.049,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-0.9188,-7.694,1.4445],
      [6.2272,4.5541,1.5474],
      [3.8174,5.9635,3.4786],
      [3.8174,5.9635,-0.55],
      [6.2272,4.5541,-0.55],
      [-0.9188,-7.694,-0.55],
      [-3.2997,-6.304,3.3465],
      [-3.2997,-6.304,-0.55],
      [1.2195,7.4765,1.5587],
      [1.2195,7.4765,-0.55],
      [0.8991,6.9254,1.5575],
      [0.5114,7.1888,1.2503],
      [0.5114,7.1888,-0.55],
      [0.8991,6.9254,-0.55],
      [-6.3241,-4.5372,1.1098],
      [-6.3241,-4.5372,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [8,6,2],
      [3,7,9],
      [6,10,11],
      [12,13,7],
      [14,6,11],
      [12,7,15],
      [8,10,6],
      [7,13,9],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [7,5,6],
      [6,5,0],
      [3,9,2],
      [2,9,8],
      [13,12,10],
      [10,12,11],
      [12,15,11],
      [11,15,14],
      [15,7,14],
      [14,7,6],
      [9,13,8],
      [8,13,10],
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
  slug: "pand-12181029-amsterdam",
  name: "Pand 12181029 (Amsterdam)",
  description: "De glasvlakken langs de nok zijn in traveeën verdeeld. De lage zijwanden en beide kopgevels hebben een eigen reeks nissen. De glaskap is op printschaal als gesloten volume weergegeven. Het model heeft 4 uitgewerkte gevelvlakken.",
  references: ["https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen"],
});
