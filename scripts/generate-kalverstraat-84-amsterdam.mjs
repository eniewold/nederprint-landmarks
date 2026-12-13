// Kalverstraat 84 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012175890",
  origin: [121239.24,487083.53],
  groundHeight: 44.452,
  groundSamplePoints: [[9.332,1.683],[9.011,0.5],[9.653,2.866],[10.345,1.408]],
  groundNapM: 1.462,
  parts: [
  {
    vertices: [
      [-8.49,-0.065,-0.55],
      [8.668,4.393,-0.55],
      [7.385,-0.341,-0.55],
      [-7.57,-4.225,-0.55],
      [8.082,2.229,-0.55],
      [5.829,-0.745,-0.55],
      [-8.093,-1.86,-0.55],
      [8.668,4.393,6.349],
      [-8.49,-0.065,6.916],
      [-8.093,-1.86,9.429],
      [-7.57,-4.225,5.602],
      [5.629,1.609,8.098],
      [5.629,1.609,9.104],
      [5.684,0.962,8.094],
      [5.829,-0.745,5.427],
      [5.829,-0.745,8.083],
      [7.385,-0.341,8.08],
      [8.082,2.229,9.045],
      [8.082,2.229,8.093],
    ],
    faces: [
      [5,1,4],
      [4,2,5],
      [5,3,6],
      [1,5,0],
      [0,5,6],
      [0,8,7],
      [7,1,0],
      [10,6,3],
      [6,10,9],
      [8,0,6],
      [6,9,8],
      [12,13,11],
      [14,15,13],
      [14,5,2],
      [14,16,15],
      [16,14,2],
      [14,3,5],
      [3,14,10],
      [1,7,4],
      [18,4,7],
      [17,18,7],
      [17,11,18],
      [11,17,12],
      [4,18,16],
      [16,2,4],
      [10,14,13],
      [10,12,9],
      [12,10,13],
      [8,9,12],
      [17,7,12],
      [8,12,7],
      [13,15,16],
      [18,11,13],
      [13,16,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.387,-0.33],[8.671,4.403]],
    bays: 1,
    margin: 0.42,
    entrance: 0,
    storeys: [[0.48,7.38,0.79,1,0.32]],
    depth: 0.48,
    bands: [7.88],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-8.487,-0.055],[-7.567,-4.215]],
    bays: 2,
    margin: 0.27,
    entrance: -1,
    storeys: [[0.81,4.08,0.61,2,0.34],[5.1,7.08,0.61,2,0]],
    depth: 0.36,
    bands: [7.58],
    sill: false,
    pilasters: 0,
  },
];

// De pui en de hogere verdiepingen hebben een eigen maatvoering.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "kalverstraat-84-amsterdam",
  name: "Kalverstraat 84 (Amsterdam)",
  description: "De pui en de hogere verdiepingen hebben een eigen maatvoering. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01033/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003948?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
