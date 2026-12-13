// Bethaniënstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178389",
  origin: [121674.75,487231.24],
  groundHeight: 43.53,
  groundSamplePoints: [[-3.115,-5.921],[-2.387,-6.273],[-3.842,-5.568],[-3.572,-6.866]],
  groundNapM: 0.54,
  parts: [
  {
    vertices: [
      [1.116,5.473,-0.55],
      [3.951,3.922,-0.55],
      [-1.071,-5.412,-0.55],
      [-3.981,-4.001,-0.55],
      [0.535,4.392,-0.55],
      [3.22,2.561,-0.55],
      [-2.423,-4.756,-0.55],
      [1.116,5.473,3.446],
      [0.535,4.392,3.549],
      [1.785,3.41,11.363],
      [1.785,3.41,3.57],
      [0.535,4.392,8.774],
      [3.22,2.561,8.591],
      [3.22,2.561,3.574],
      [1.742,3.326,3.578],
      [1.742,3.326,11.363],
      [-3.981,-4.001,8.502],
      [3.951,3.922,3.445],
      [-2.423,-4.756,11.372],
      [-1.071,-5.412,8.869],
    ],
    faces: [
      [6,5,2],
      [6,3,4],
      [4,0,1],
      [4,5,6],
      [5,4,1],
      [7,0,4],
      [4,8,7],
      [8,11,10],
      [9,10,11],
      [14,15,12],
      [12,13,14],
      [8,4,3],
      [8,16,11],
      [16,8,3],
      [0,7,17],
      [17,1,0],
      [10,9,14],
      [15,14,9],
      [16,3,6],
      [6,18,16],
      [19,6,2],
      [6,19,18],
      [13,12,19],
      [2,5,13],
      [13,19,2],
      [1,17,5],
      [13,5,17],
      [15,9,11],
      [15,16,18],
      [16,15,11],
      [15,18,12],
      [19,12,18],
      [10,14,13],
      [7,8,10],
      [13,17,10],
      [7,10,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.981,-4.001],[-1.071,-5.411]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.47,0.72],[4.55,6.36,0.58],[7.26,9.07,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.71,
    sill: true,
    ledge: 3.99,
  },
];

await canalBuilding(survey, facades, {
  slug: "bethanienstraat-5-amsterdam",
  name: "Bethaniënstraat 5 (Amsterdam)",
  description: "Bethaniënstraat 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/21/TMX7316010203-001662/pano_0000_000185/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002919?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
