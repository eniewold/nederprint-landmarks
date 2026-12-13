// Schippersstraat 16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181924",
  origin: [122189.96,487388.55],
  groundHeight: 44.57,
  groundSamplePoints: [[6.591,-6.076],[7.415,-5.162],[5.767,-6.991],[7.371,-6.78]],
  groundNapM: 1.58,
  parts: [
  {
    vertices: [
      [-7.266,3.358,-0.55],
      [-3.92,6.971,-0.55],
      [7.237,-3.358,-0.55],
      [3.941,-7.016,-0.55],
      [2.271,1.24,-0.55],
      [-0.293,-3.097,-0.55],
      [5.796,-4.958,-0.55],
      [-3.92,6.971,3.422],
      [-7.266,3.358,3.605],
      [-0.293,-3.097,12.501],
      [-0.293,-3.097,3.953],
      [3.941,-7.016,12.25],
      [2.271,1.24,10.407],
      [2.271,1.24,3.731],
      [2.122,1.096,3.738],
      [2.122,1.096,10.661],
      [2.599,0.64,3.763],
      [2.599,0.64,10.646],
      [5.796,-4.958,12.756],
      [1.407,-0.901,13.016],
      [1.407,-0.901,3.841],
      [7.237,-3.358,10.119],
    ],
    faces: [
      [4,2,6],
      [6,3,5],
      [4,0,1],
      [5,4,6],
      [0,4,5],
      [7,1,0],
      [0,8,7],
      [10,5,3],
      [10,11,9],
      [11,10,3],
      [8,0,5],
      [5,10,8],
      [14,15,12],
      [12,13,14],
      [1,7,4],
      [13,4,7],
      [15,14,16],
      [16,17,15],
      [6,18,11],
      [11,3,6],
      [9,20,10],
      [20,9,19],
      [2,21,6],
      [18,6,21],
      [17,16,20],
      [20,19,17],
      [13,12,21],
      [2,4,13],
      [13,21,2],
      [9,11,18],
      [18,19,9],
      [8,10,20],
      [13,7,14],
      [20,16,14],
      [8,14,7],
      [8,20,14],
      [19,18,21],
      [12,15,17],
      [17,19,21],
      [21,12,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.94,-7.001],[7.237,-3.344]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.13,0.535],[5.21,7.5,0.535],[8.4,10.68,0.535]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.32,
    sill: true,
    ledge: 4.65,
  },
];

await canalBuilding(survey, facades, {
  slug: "schippersstraat-16-amsterdam",
  name: "Schippersstraat 16 (Amsterdam)",
  description: "Schippersstraat 16 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004491?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
