// Eerste Passeerdersdwarsstraat 128 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168825",
  origin: [120545.16,486721.87],
  groundHeight: 43.271,
  groundSamplePoints: [[5.993,2.954],[6.435,2.091],[5.552,3.817],[6.928,3.432]],
  groundNapM: 0.281,
  parts: [
  {
    vertices: [
      [3.91,4.061,-0.55],
      [5.674,0.609,-0.55],
      [-2.96,-3.806,-0.55],
      [-4.025,-1.724,-0.55],
      [-5.956,-2.71,-0.55],
      [-6.657,-1.341,-0.55],
      [-3.916,-1.938,-0.55],
      [-4.6,-0.29,-0.55],
      [4.726,2.464,-0.55],
      [-3.916,-1.938,9.716],
      [-3.916,-1.938,5.858],
      [-2.96,-3.806,6.622],
      [-6.657,-1.341,5.77],
      [-5.956,-2.71,5.787],
      [-4.025,-1.724,5.855],
      [4.726,2.464,9.61],
      [3.91,4.061,6.732],
      [5.674,0.609,6.537],
      [-4.6,-0.29,5.843],
      [-4.6,-0.29,6.859],
      [-3.797,-1.878,5.862],
      [-3.797,-1.878,9.714],
    ],
    faces: [
      [8,3,7],
      [3,4,5],
      [7,0,8],
      [8,1,2],
      [3,5,7],
      [6,8,2],
      [3,8,6],
      [10,6,2],
      [10,11,9],
      [11,10,2],
      [12,5,4],
      [4,13,12],
      [13,4,3],
      [3,14,13],
      [0,16,8],
      [15,8,16],
      [8,15,17],
      [17,1,8],
      [17,2,1],
      [2,17,11],
      [5,12,7],
      [18,7,12],
      [18,19,16],
      [0,7,18],
      [18,16,0],
      [19,18,20],
      [20,21,19],
      [10,9,20],
      [21,20,9],
      [14,3,6],
      [6,10,14],
      [15,16,21],
      [19,21,16],
      [21,9,11],
      [11,17,15],
      [15,21,11],
      [12,13,14],
      [10,20,14],
      [18,12,14],
      [18,14,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.674,0.613],[3.909,4.065]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.06,0.72],[5.14,6.88,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.52,
    sill: true,
    ledge: 4.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-passeerdersdwarsstraat-128-amsterdam",
  name: "Eerste Passeerdersdwarsstraat 128 (Amsterdam)",
  description: "Eerste Passeerdersdwarsstraat 128 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track14_Sphere_00065/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002556?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
