// Karperweg 33 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012253655",
  origin: [118739.73,484538.72],
  groundHeight: 43.455,
  groundSamplePoints: [[2.346,-5.804],[8.638,-1.079],[-3.946,-10.53],[2.976,-6.644]],
  groundNapM: 0.465,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [13.938,12.506,-0.55],
      [14.117,4.735,-0.55],
      [-11.051,-14.166,-0.55],
      [-16.556,-6.77,-0.55],
      [13.845,15.811,-0.55],
      [14.117,4.735,9.601],
      [13.938,12.506,9.481],
      [13.845,15.811,9.429],
      [-16.556,-6.77,9.428],
      [-11.051,-14.166,9.603],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [0,6,1],
      [5,1,6],
      [4,7,0],
      [6,0,7],
      [3,8,4],
      [7,4,8],
      [8,3,2],
      [2,9,8],
      [5,2,1],
      [2,5,9],
      [7,8,6],
      [5,6,8],
      [9,5,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-11.049,-14.176],[14.119,4.726]],
    margin: 0.24,
    bays: 11,
    entrance: 5,
    storeys: [[0.53,2.97,0.72],[4.16,6.03,0.65],[7.04,8.92,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.56,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "karperweg-33-amsterdam",
  name: "Karperweg 33",
  description: "De gevel aan de waterzijde is circa 31,48 m breed met een uitstekende daklijst. Het model heeft 11 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001966/pano_0000_000099/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
