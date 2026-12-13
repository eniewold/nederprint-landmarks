// Pand 12172222 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172222",
  origin: [120768.3,486597.76],
  groundHeight: 43.724,
  groundSamplePoints: [[1.903,2.008],[3.195,0.787],[0.61,3.229],[2.624,2.771]],
  groundNapM: 0.734,
  parts: [
  {
    vertices: [
      [3.561,-1.43,-0.55],
      [1.593,-3.484,-0.55],
      [-3.561,1.387,-0.55],
      [-1.609,3.454,-0.55],
      [1.593,-3.484,2.822],
      [3.561,-1.43,2.843],
      [-1.609,3.454,2.866],
      [-3.561,1.387,2.845],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.56,-1.415],[-1.609,3.468]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.16,0.547]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172222-amsterdam",
  name: "Pand 12172222 (Amsterdam)",
  description: "Pand 12172222 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/30/TMX7316010203-002952/pano_0003_000632/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
