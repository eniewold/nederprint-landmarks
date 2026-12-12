// Egelantiersgracht 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173632",
  origin: [120721.42,487765.02],
  groundHeight: 43.266,
  groundSamplePoints: [[2.407,-6.887],[3.679,-6.456],[2.744,-7.881],[1.473,-8.313]],
  groundNapM: 0.276,
  parts: [
  {
    vertices: [
      [-4.514,4.722,-0.55],
      [0.552,6.509,-0.55],
      [4.519,-4.74,-0.55],
      [2.429,-5.448,-0.55],
      [1.875,-5.414,-0.55],
      [1.946,-5.612,-0.55],
      [-0.569,-6.464,-0.55],
      [-2.025,5.6,-0.55],
      [0.552,6.509,12.254],
      [-2.025,5.6,16.826],
      [-4.514,4.722,12.428],
      [-0.569,-6.464,12.295],
      [4.519,-4.74,12.171],
      [1.946,-5.612,16.718],
      [1.875,-5.414,16.72],
      [2.429,-5.448,15.863],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,6],
      [4,0,7],
      [1,4,7],
      [0,4,6],
      [7,9,8],
      [8,1,7],
      [11,0,6],
      [0,11,10],
      [1,8,12],
      [12,2,1],
      [11,6,5],
      [5,13,11],
      [4,14,13],
      [13,5,4],
      [0,10,7],
      [9,7,10],
      [15,4,3],
      [4,15,14],
      [12,3,2],
      [3,12,15],
      [14,10,11],
      [11,13,14],
      [10,14,9],
      [9,14,15],
      [12,8,9],
      [9,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.57,-6.471],[4.517,-4.746]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.57,0.72],[4.65,6.66,0.58],[7.56,9.58,0.58],[10.48,12.49,0.58]],
    depth: 0.26,
    arch: 0.35,
    crown: 13.13,
    sill: false,
    ledge: 4.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-20-amsterdam",
  name: "Egelantiersgracht 20",
  description: "De gevel aan de waterzijde is circa 5,37 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00701/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
