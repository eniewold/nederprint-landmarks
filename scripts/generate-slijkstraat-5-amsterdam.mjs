// Slijkstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171166",
  origin: [121546.55,487013.8],
  groundHeight: 43.662,
  groundSamplePoints: [[-1.3,-4.006],[1.1,-4.705],[-3.699,-3.306],[-1.594,-5.014]],
  groundNapM: 0.672,
  parts: [
  {
    vertices: [
      [-3.731,4.082,-0.55],
      [5.568,1.373,-0.55],
      [3.873,-4.119,-0.55],
      [-5.725,-1.321,-0.55],
      [5.505,1.166,-0.55],
      [1.881,-3.538,-0.55],
      [-0.297,-2.903,-0.55],
      [-4.677,1.519,-0.55],
      [2.814,-0.709,12.594],
      [2.814,-0.709,12.625],
      [-4.677,1.519,12.691],
      [-3.731,4.082,9.781],
      [-5.725,-1.321,9.742],
      [-0.297,-2.903,9.704],
      [1.881,-3.538,12.766],
      [3.873,-4.119,9.972],
      [5.568,1.373,9.641],
      [2.814,-0.709,12.579],
      [5.505,1.166,9.795],
      [5.505,1.166,9.871],
    ],
    faces: [
      [5,4,2],
      [6,3,7],
      [4,0,1],
      [6,4,5],
      [0,6,7],
      [4,6,0],
      [8,9,10],
      [11,0,7],
      [7,10,11],
      [12,7,3],
      [7,12,10],
      [13,3,6],
      [3,13,12],
      [15,5,2],
      [5,15,14],
      [0,11,16],
      [16,1,0],
      [13,6,5],
      [5,14,13],
      [8,17,14],
      [17,8,13],
      [4,18,2],
      [15,2,18],
      [19,8,18],
      [8,19,9],
      [1,16,4],
      [18,4,16],
      [19,18,16],
      [17,13,14],
      [10,12,13],
      [13,8,10],
      [14,15,8],
      [18,8,15],
      [10,9,11],
      [16,11,9],
      [19,16,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.721,-1.311],[3.877,-4.108]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.19,0.588],[4.38,6.48,0.588],[7.49,9.58,0.588]],
    depth: 0.41,
    arch: 0,
    crown: 10.22,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "slijkstraat-5-amsterdam",
  name: "Slijkstraat 5 (Amsterdam)",
  description: "Slijkstraat 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/12/15/TMX7316010203-002862/pano_0004_000109/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004535?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
