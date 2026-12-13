// Spuistraat 260 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012175605",
  origin: [121062.54,487081.57],
  groundHeight: 43.688,
  groundSamplePoints: [[7.428,0.018],[7.575,1.151],[7.282,-1.116],[8.47,-0.117]],
  groundNapM: 0.698,
  parts: [
  {
    vertices: [
      [-5.966,1.951,-0.55],
      [6.383,2.473,-0.55],
      [5.797,-2.062,-0.55],
      [-6.464,-2.316,-0.55],
      [-6.158,0.311,-0.55],
      [6.139,0.588,-0.55],
      [-5.966,1.951,14.6],
      [-6.158,0.311,17.119],
      [5.797,-2.062,13.387],
      [6.139,0.588,16.956],
      [6.383,2.473,14.061],
      [-6.464,-2.316,13.581],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [5,9,8],
      [8,2,5],
      [0,6,10],
      [10,1,0],
      [1,10,5],
      [9,5,10],
      [11,4,3],
      [4,11,7],
      [8,3,2],
      [3,8,11],
      [6,7,9],
      [9,10,6],
      [7,8,9],
      [8,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.797,-2.077],[6.382,2.458]],
    bays: 2,
    margin: 0.42,
    entrance: 1,
    storeys: [[0.48,3.92,0.79,2,0.32],[4.94,7.38,0.61,2,0],[8.4,10.83,0.61,2,0],[11.85,14.28,0.61,2,0]],
    depth: 0.48,
    bands: [4.51,14.78],
    sill: true,
    pilasters: 0,
    top: {"form":"tuit","center":2.29,"width":3.85,"eave":14.8,"peak":17.03},
  },
  {
    line: [[-6.464,-2.316],[5.797,-2.062]],
    bays: 4,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.68,0.61,4,0.34],[4.7,6.95,0.61,4,0],[7.97,10.21,0.61,4,0],[11.23,13.48,0.61,4,0]],
    depth: 0.36,
    bands: [13.98],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[-5.966,1.951],[-6.464,-2.316]],
    bays: 1,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,4.08,0.61,1,0.34],[5.1,7.64,0.61,1,0],[8.66,11.21,0.61,1,0],[12.23,14.78,0.61,1,0]],
    depth: 0.36,
    bands: [15.28],
    sill: false,
    pilasters: 0,
  },
];

// De pui en de hogere verdiepingen hebben een eigen maatvoering. Het bovenste venster ligt in de tuitgevel.
const roof = [
  {"part":"schouders","points":[[5.684,-1.699,1.1],[4.544,-1.552,1.1],[6.177,2.121,1.1],[5.037,2.269,1.1],[5.684,-1.699,14.8],[4.544,-1.552,14.8],[6.177,2.121,14.8],[5.037,2.269,14.8],[5.864,-0.31,16.651],[4.723,-0.163,16.651],[5.998,0.732,16.651],[4.857,0.879,16.651]]},
  {"part":"geveltop","points":[[5.864,-0.31,16.321],[4.723,-0.163,16.321],[5.998,0.732,16.321],[4.857,0.879,16.321],[5.864,-0.31,17.03],[4.723,-0.163,17.03],[5.998,0.732,17.03],[4.857,0.879,17.03]]},
];

await cityBlock(survey, facades, roof, {
  slug: "spuistraat-260-amsterdam",
  name: "Spuistraat 260 (Amsterdam)",
  description: "De pui en de hogere verdiepingen hebben een eigen maatvoering. Het bovenste venster ligt in de tuitgevel. Het model heeft 3 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01310/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
