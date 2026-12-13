// Spuistraat 271 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012175594",
  origin: [121081.24,487013.48],
  groundHeight: 43.614,
  groundSamplePoints: [[-4.927,1.282],[-6.28,-0.076],[-6.605,-1.648],[-5.955,1.495]],
  groundNapM: 0.624,
  parts: [
  {
    vertices: [
      [4.466,-2.079,-0.55],
      [-4.58,-3.69,-0.55],
      [-3.73,0.346,-0.55],
      [-3.28,2.596,-0.55],
      [-3.176,2.653,-0.55],
      [3.414,3.81,-0.55],
      [3.728,2.056,-0.55],
      [3.898,1.1,-0.55],
      [-3.849,-0.221,-0.55],
      [-0.271,3.163,-0.55],
      [-0.271,3.163,8.741],
      [-3.176,2.653,8.726],
      [3.414,3.81,11.278],
      [-0.271,3.163,11.046],
      [-3.28,2.596,8.783],
      [-3.73,0.346,12.002],
      [-3.849,-0.221,12.811],
      [-4.58,-3.69,8.138],
      [3.898,1.1,12.911],
      [3.728,2.056,11.447],
      [4.466,-2.079,8.349],
      [0.594,1.635,11.239],
    ],
    faces: [
      [8,0,1],
      [2,3,4],
      [9,5,6],
      [0,8,7],
      [9,2,4],
      [7,9,6],
      [9,8,2],
      [8,9,7],
      [4,11,9],
      [10,9,11],
      [10,13,12],
      [5,9,10],
      [10,12,5],
      [3,14,11],
      [11,4,3],
      [15,2,8],
      [8,16,15],
      [14,3,2],
      [2,15,14],
      [17,8,1],
      [8,17,16],
      [6,19,7],
      [18,7,19],
      [17,1,0],
      [0,20,17],
      [13,10,21],
      [7,18,20],
      [20,0,7],
      [5,12,6],
      [19,6,12],
      [11,14,15],
      [21,10,11],
      [18,19,21],
      [15,16,21],
      [21,11,15],
      [18,21,16],
      [13,21,12],
      [19,12,21],
      [20,16,17],
      [16,20,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.28,2.58],[-4.58,-3.705]],
    bays: 3,
    margin: 0.42,
    entrance: 2,
    storeys: [[0.48,3.57,0.79,3,0.45],[4.59,6.62,0.61,3,0.36],[7.64,9.68,0.61,3,0.36]],
    depth: 0.48,
    bands: [4.16,10.18],
    sill: true,
    pilasters: 0,
    top: {"form":"hals","center":3.21,"width":5.31,"eave":10.2,"peak":12.96},
  },
  {
    line: [[4.465,-2.095],[3.414,3.795]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.89,0.61,2,0.34],[4.91,7.19,0.61,2,0],[8.21,10.48,0.61,2,0]],
    depth: 0.36,
    bands: [10.98],
    sill: false,
    pilasters: 0,
  },
];

// De pui en de hogere verdiepingen hebben een eigen maatvoering. Het bovenste venster ligt in de halsgevel.
const roof = [
  {"part":"schouders","points":[[-3.236,2.004,1.1],[-2.11,1.771,1.1],[-4.311,-3.194,1.1],[-3.185,-3.427,1.1],[-3.236,2.004,10.2],[-2.11,1.771,10.2],[-4.311,-3.194,10.2],[-3.185,-3.427,10.2],[-3.499,0.731,11.138],[-2.373,0.498,11.138],[-4.047,-1.92,11.138],[-2.921,-2.153,11.138]]},
  {"part":"geveltop","points":[[-3.499,0.731,10.808],[-2.373,0.498,10.808],[-4.047,-1.92,10.808],[-2.921,-2.153,10.808],[-3.499,0.731,12.96],[-2.373,0.498,12.96],[-4.047,-1.92,12.96],[-2.921,-2.153,12.96]]},
];

await cityBlock(survey, facades, roof, {
  slug: "spuistraat-271-amsterdam",
  name: "Spuistraat 271 (Amsterdam)",
  description: "De pui en de hogere verdiepingen hebben een eigen maatvoering. Het bovenste venster ligt in de halsgevel. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01322/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
