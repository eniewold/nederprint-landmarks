// Nieuwe Amstelstraat 60–62 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182358",
  origin: [121980.72,486666.57],
  groundHeight: 44.271,
  groundSamplePoints: [[3.201,-2.92],[4.465,-2.069],[1.938,-3.77],[3.788,-3.791]],
  groundNapM: 1.281,
  parts: [
  {
    vertices: [
      [4.975,-0.111,-0.55],
      [-0.079,-3.514,-0.55],
      [-4.355,-0.712,-0.55],
      [-1.0,3.844,-0.55],
      [-0.079,-3.514,12.433],
      [4.975,-0.111,12.27],
      [-1.0,3.844,12.24],
      [-4.355,-0.712,12.413],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.08,-3.501],[4.975,-0.099]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.29,0.639],[4.37,6.19,0.58],[7.09,8.9,0.58],[9.8,11.62,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.26,
    sill: true,
    ledge: 3.81,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-amstelstraat-6062-amsterdam",
  name: "Nieuwe Amstelstraat 60–62 (Amsterdam)",
  description: "Nieuwe Amstelstraat 60–62 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_04399/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003902?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
