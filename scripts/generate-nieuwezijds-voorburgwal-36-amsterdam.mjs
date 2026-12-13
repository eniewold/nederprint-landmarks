// Nieuwezijds Voorburgwal 36 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179366",
  origin: [121424.04,487780.35],
  groundHeight: 43.919,
  groundSamplePoints: [[6.819,-4.293],[8.026,-3.38],[5.611,-5.205],[7.452,-5.131]],
  groundNapM: 0.929,
  parts: [
  {
    vertices: [
      [8.419,-1.406,-0.55],
      [3.591,-5.057,-0.55],
      [-7.627,0.817,-0.55],
      [-4.573,5.396,-0.55],
      [6.852,-2.59,-0.55],
      [-5.667,3.756,-0.55],
      [8.419,-1.406,12.867],
      [-4.573,5.396,12.657],
      [-7.627,0.817,12.989],
      [3.591,-5.057,12.796],
      [-5.667,3.756,15.613],
      [6.852,-2.59,15.536],
    ],
    faces: [
      [5,1,2],
      [1,5,3],
      [3,0,4],
      [1,3,4],
      [3,7,0],
      [6,0,7],
      [9,2,1],
      [2,9,8],
      [7,3,5],
      [5,10,7],
      [6,4,0],
      [4,6,11],
      [8,5,2],
      [5,8,10],
      [9,1,4],
      [4,11,9],
      [8,9,10],
      [11,10,9],
      [6,7,11],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.59,-5.041],[8.419,-1.391]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.64,0.637],[4.72,6.78,0.58],[7.68,9.75,0.58],[10.65,12.71,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.35,
    sill: true,
    ledge: 4.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwezijds-voorburgwal-36-amsterdam",
  name: "Nieuwezijds Voorburgwal 36 (Amsterdam)",
  description: "Nieuwezijds Voorburgwal 36 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2019/05/16/TMX7316010203-001187/pano_0000_001760/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004690?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
