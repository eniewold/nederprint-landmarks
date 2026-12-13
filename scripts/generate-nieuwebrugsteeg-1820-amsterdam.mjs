// Nieuwebrugsteeg 18–20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178054",
  origin: [121804.1,487692.38],
  groundHeight: 44.974,
  groundSamplePoints: [[2.923,2.277],[1.696,3.711],[4.149,0.843],[3.721,2.96]],
  groundNapM: 1.984,
  parts: [
  {
    vertices: [
      [4.351,-1.466,-0.55],
      [2.713,-3.992,-0.55],
      [-5.001,0.253,-0.55],
      [-0.556,4.27,-0.55],
      [-1.219,3.67,-0.55],
      [3.877,-2.196,-0.55],
      [-0.556,4.27,7.645],
      [-1.219,3.67,9.313],
      [4.351,-1.466,7.766],
      [-5.001,0.253,9.307],
      [2.713,-3.992,9.326],
      [3.877,-2.196,9.328],
    ],
    faces: [
      [1,2,4],
      [4,3,0],
      [5,1,4],
      [4,0,5],
      [4,7,6],
      [6,3,4],
      [3,6,0],
      [8,0,6],
      [9,2,1],
      [1,10,9],
      [2,9,4],
      [7,4,9],
      [5,11,10],
      [10,1,5],
      [0,8,5],
      [11,5,8],
      [9,10,7],
      [11,7,10],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.35,-1.468],[-0.556,4.267]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.66,0.577],[3.85,5.41,0.577],[6.42,7.98,0.577]],
    depth: 0.41,
    arch: 0,
    crown: 8.62,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwebrugsteeg-1820-amsterdam",
  name: "Nieuwebrugsteeg 18–20 (Amsterdam)",
  description: "Nieuwebrugsteeg 18–20 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/06/27/TMX7316010203-002629/pano_0001_000181/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003868?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
