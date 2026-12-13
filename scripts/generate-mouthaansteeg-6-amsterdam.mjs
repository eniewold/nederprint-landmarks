// Mouthaansteeg 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176517",
  origin: [120866.56,488412.56],
  groundHeight: 43.458,
  groundSamplePoints: [[3.519,-3.236],[4.804,-1.83],[2.235,-4.643],[4.295,-3.945]],
  groundNapM: 0.468,
  parts: [
  {
    vertices: [
      [-5.099,-0.471,-0.55],
      [0.065,5.126,-0.55],
      [5.091,0.489,-0.55],
      [1.27,-3.693,-0.55],
      [-0.045,-5.134,-0.55],
      [0.065,5.126,5.799],
      [-5.099,-0.471,5.934],
      [5.091,0.489,5.662],
      [-0.045,-5.134,5.796],
      [1.27,-3.693,5.761],
    ],
    faces: [
      [3,1,2],
      [3,4,0],
      [1,3,0],
      [5,1,0],
      [0,6,5],
      [1,5,7],
      [7,2,1],
      [8,0,4],
      [0,8,6],
      [3,9,4],
      [8,4,9],
      [2,7,3],
      [9,3,7],
      [6,8,9],
      [7,5,9],
      [6,9,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.046,-5.138],[5.091,0.486]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.88,0.581],[3.92,5.02,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 5.66,
    sill: true,
    ledge: 3.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "mouthaansteeg-6-amsterdam",
  name: "Mouthaansteeg 6 (Amsterdam)",
  description: "Mouthaansteeg 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003820?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
