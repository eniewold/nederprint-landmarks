// Eerste Passeerdersdwarsstraat 124 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169939",
  origin: [120541.63,486728.78],
  groundHeight: 43.276,
  groundSamplePoints: [[5.993,2.949],[6.434,2.086],[5.551,3.812],[6.927,3.427]],
  groundNapM: 0.286,
  parts: [
  {
    vertices: [
      [3.908,4.056,-0.55],
      [5.674,0.603,-0.55],
      [-2.981,-3.772,-0.55],
      [-4.03,-1.72,-0.55],
      [-5.96,-2.707,-0.55],
      [-6.658,-1.345,-0.55],
      [-3.889,-1.997,-0.55],
      [-4.674,-0.331,-0.55],
      [4.754,2.402,-0.55],
      [-3.889,-1.997,9.61],
      [-3.889,-1.997,5.734],
      [-2.981,-3.772,6.617],
      [-6.658,-1.345,5.793],
      [-5.96,-2.707,5.732],
      [-4.03,-1.72,5.746],
      [5.674,0.603,6.508],
      [4.754,2.402,9.538],
      [-4.674,-0.331,6.753],
      [-4.674,-0.331,5.807],
      [-3.683,-1.892,5.735],
      [-3.683,-1.892,9.608],
      [3.908,4.056,6.654],
    ],
    faces: [
      [8,3,7],
      [3,4,5],
      [7,0,8],
      [8,1,2],
      [3,5,7],
      [6,8,2],
      [3,8,6],
      [10,6,2],
      [10,11,9],
      [11,10,2],
      [13,5,4],
      [5,13,12],
      [13,4,3],
      [3,14,13],
      [15,2,1],
      [2,15,11],
      [8,16,15],
      [15,1,8],
      [17,18,19],
      [19,20,17],
      [18,17,21],
      [0,7,18],
      [18,21,0],
      [5,12,7],
      [18,7,12],
      [0,21,8],
      [16,8,21],
      [10,9,20],
      [20,19,10],
      [10,3,6],
      [3,10,14],
      [17,20,21],
      [16,21,20],
      [20,9,11],
      [11,15,16],
      [16,20,11],
      [12,13,14],
      [10,19,14],
      [18,12,14],
      [18,14,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.673,0.608],[3.908,4.061]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,2.79,0.72],[3.87,5.01,0.58],[5.91,7.06,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.42,
    sill: true,
    ledge: 3.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-passeerdersdwarsstraat-124-amsterdam",
  name: "Eerste Passeerdersdwarsstraat 124 (Amsterdam)",
  description: "Eerste Passeerdersdwarsstraat 124 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00002/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002556?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
