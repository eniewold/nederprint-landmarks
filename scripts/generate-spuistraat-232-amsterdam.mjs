// Spuistraat 232 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012175762",
  origin: [121076.3,487158.75],
  groundHeight: 43.553,
  groundSamplePoints: [[6.702,2.486],[6.823,3.446],[6.581,1.526],[7.744,2.354]],
  groundNapM: 0.563,
  parts: [
  {
    vertices: [
      [-4.693,-4.206,-0.55],
      [-5.989,-1.266,-0.55],
      [5.606,4.589,-0.55],
      [5.121,0.749,-0.55],
      [-1.764,-2.726,-0.55],
      [4.279,0.324,-0.55],
      [5.364,2.676,-0.55],
      [-3.337,0.074,-0.55],
      [-3.337,0.074,6.957],
      [-5.989,-1.266,10.682],
      [5.121,0.749,9.672],
      [5.364,2.676,12.04896],
      [4.279,0.324,9.586],
      [-4.693,-4.206,10.16],
      [-2.771,-0.933,12.0398],
      [-2.771,-0.933,6.63],
      [-1.9,-2.483,6.126],
      [-1.9,-2.483,9.429],
      [5.606,4.589,9.49],
      [-3.337,0.074,10.292],
      [4.279,0.324,12.57407],
      [-1.9,-2.483,12.58384],
      [-1.764,-2.726,6.047],
      [-1.764,-2.726,12.6],
    ],
    faces: [
      [6,3,5],
      [4,0,1],
      [6,7,2],
      [7,6,5],
      [7,4,1],
      [4,7,5],
      [1,9,8],
      [8,7,1],
      [6,11,10],
      [10,3,6],
      [12,5,3],
      [3,10,12],
      [13,1,0],
      [1,13,9],
      [17,15,16],
      [15,17,14],
      [8,19,18],
      [2,7,8],
      [8,18,2],
      [17,21,12],
      [20,12,21],
      [17,16,22],
      [17,23,21],
      [23,17,22],
      [22,4,5],
      [12,20,23],
      [12,22,5],
      [22,12,23],
      [22,0,4],
      [0,22,13],
      [19,8,15],
      [15,14,19],
      [2,18,6],
      [11,6,18],
      [20,21,23],
      [22,16,13],
      [9,13,15],
      [15,8,9],
      [16,15,13],
      [18,19,14],
      [14,11,18],
      [12,14,17],
      [11,12,10],
      [14,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.12,0.735],[5.605,4.575]],
    bays: 2,
    margin: 0.08,
    entrance: 1,
    storeys: [[0.48,3.73,0.79,2,0.32],[4.75,6.91,0.61,2,0],[7.93,10.08,0.61,2,0]],
    depth: 0.48,
    bands: [4.32,10.58],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-5.989,-1.266],[-4.693,-4.206]],
    bays: 1,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.32,0.61,1,0.34],[4.34,6.2,0.61,1,0],[7.22,9.08,0.61,1,0]],
    depth: 0.36,
    bands: [9.58],
    sill: false,
    pilasters: 0,
  },
];

// De pui en de hogere verdiepingen hebben een eigen maatvoering. Smalle uitschieters van de dakreconstructie zijn begrensd aan de hand van de lokale hoogten.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "spuistraat-232-amsterdam",
  name: "Spuistraat 232 (Amsterdam)",
  description: "De pui en de hogere verdiepingen hebben een eigen maatvoering. Smalle uitschieters van de dakreconstructie zijn begrensd aan de hand van de lokale hoogten. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01295/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
