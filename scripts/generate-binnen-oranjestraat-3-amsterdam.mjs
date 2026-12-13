// Binnen Oranjestraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177672",
  origin: [120965.31,488384.57],
  groundHeight: 44.431,
  groundSamplePoints: [[-3.452,3.319],[-4.182,2.565],[-2.721,4.073],[-4.206,4.05]],
  groundNapM: 1.441,
  parts: [
  {
    vertices: [
      [3.95,-0.869,-0.55],
      [1.042,-3.899,-0.55],
      [-3.943,0.884,-0.55],
      [-1.264,3.647,-0.55],
      [-1.02,3.899,-0.55],
      [2.469,-2.412,-0.55],
      [-0.924,-2.012,-0.55],
      [1.758,1.233,-0.55],
      [0.346,-0.475,7.641],
      [0.346,-0.475,8.737],
      [0.815,0.093,7.648],
      [1.758,1.233,5.459],
      [1.758,1.233,7.66],
      [2.469,-2.412,8.691],
      [3.95,-0.869,5.522],
      [-3.943,0.884,7.698],
      [-0.924,-2.012,5.657],
      [-0.924,-2.012,7.624],
      [-0.107,-1.025,7.635],
      [-1.264,3.647,7.726],
      [1.042,-3.899,5.509],
      [-1.02,3.899,7.729],
    ],
    faces: [
      [5,1,6],
      [6,2,3],
      [3,4,7],
      [7,0,5],
      [7,6,3],
      [6,7,5],
      [8,9,10],
      [12,10,11],
      [0,14,5],
      [13,5,14],
      [16,2,6],
      [16,17,15],
      [2,16,15],
      [16,18,17],
      [9,8,18],
      [15,3,2],
      [3,15,19],
      [5,13,20],
      [20,1,5],
      [20,6,1],
      [6,20,16],
      [19,4,3],
      [4,19,21],
      [7,11,0],
      [14,0,11],
      [4,21,11],
      [11,7,4],
      [12,11,21],
      [18,20,13],
      [13,9,18],
      [20,18,16],
      [9,13,10],
      [11,10,13],
      [14,11,13],
      [17,18,15],
      [10,19,8],
      [12,21,19],
      [8,15,18],
      [10,12,19],
      [15,8,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.021,3.888],[-3.943,0.872]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.12,0.72],[5.2,7.02,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.66,
    sill: true,
    ledge: 4.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-oranjestraat-3-amsterdam",
  name: "Binnen Oranjestraat 3 (Amsterdam)",
  description: "Binnen Oranjestraat 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002942?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
