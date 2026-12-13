// Lindengracht 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177307",
  origin: [120927.08,488220.72],
  groundHeight: 43.258,
  groundSamplePoints: [[-1.07,4.456],[-2.326,4.153],[0.186,4.759],[-1.317,5.477]],
  groundNapM: 0.268,
  parts: [
  {
    vertices: [
      [3.276,-2.519,-0.55],
      [-1.75,-3.732,-0.55],
      [-3.266,2.548,-0.55],
      [1.758,3.762,-0.55],
      [-1.75,-3.732,5.13],
      [3.276,-2.519,5.238],
      [1.758,3.762,5.285],
      [-3.266,2.548,5.177],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.759,3.75],[-3.266,2.537]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.3,0.562],[3.42,4.52,0.562]],
    depth: 0.41,
    arch: 0,
    crown: 5.16,
    sill: false,
    ledge: 2.82,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-14-amsterdam",
  name: "Lindengracht 14 (Amsterdam)",
  description: "Lindengracht 14 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/29/TMX7316010203-002549/pano_0000_001509/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004184?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
