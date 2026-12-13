// Plantage Middenlaan 34 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181322",
  origin: [122638.31,486575.63],
  groundHeight: 43.46,
  groundSamplePoints: [[-3.931,-6.838],[-2.502,-7.659],[-5.36,-6.017],[-4.454,-7.748]],
  groundNapM: 0.47,
  parts: [
  {
    vertices: [
      [0.396,7.288,-0.55],
      [6.127,4.047,-0.55],
      [-0.402,-7.312,-0.55],
      [-6.119,-4.026,-0.55],
      [6.127,4.047,12.677],
      [0.396,7.288,12.716],
      [-0.402,-7.312,12.643],
      [-6.119,-4.026,12.682],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.129,4.049],[0.399,7.29]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.42,0.506],[4.5,6.4,0.506],[7.3,9.2,0.506],[10.1,12.0,0.506]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.64,
    sill: true,
    ledge: 3.94,
  },
  {
    line: [[-6.116,-4.025],[-0.4,-7.31]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.41,0.506],[4.49,6.38,0.506],[7.28,9.18,0.506],[10.08,11.97,0.506]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-middenlaan-34-amsterdam",
  name: "Plantage Middenlaan 34 (Amsterdam)",
  description: "Plantage Middenlaan 34 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01234/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004539?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
