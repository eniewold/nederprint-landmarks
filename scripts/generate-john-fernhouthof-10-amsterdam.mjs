// John Fernhouthof 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246412",
  origin: [128404.93,485695.8],
  groundHeight: 43.899,
  groundSamplePoints: [[-4.253,-4.842],[-3.127,-5.832],[-5.38,-3.853],[-4.946,-5.631]],
  groundNapM: 0.909,
  parts: [
  {
    vertices: [
      [1.109,5.806,-0.55],
      [5.619,1.85,-0.55],
      [-1.109,-5.812,-0.55],
      [-5.615,-1.853,-0.55],
      [-3.129,0.979,-0.55],
      [1.271,-3.102,-0.55],
      [-5.092,-2.313,-0.55],
      [1.109,5.806,9.636],
      [-3.129,0.979,8.094],
      [-3.129,0.979,9.646],
      [-1.901,-0.16,8.048],
      [-1.901,-0.16,9.659],
      [-5.615,-1.853,7.959],
      [5.619,1.85,9.684],
      [-1.109,-5.812,6.78],
      [1.271,-3.102,6.733],
      [-1.901,-0.16,6.657],
      [1.271,-3.102,9.694],
      [-5.092,-2.313,6.689],
      [-5.092,-2.313,7.94],
    ],
    faces: [
      [4,0,1],
      [6,5,2],
      [4,6,3],
      [5,4,1],
      [6,4,5],
      [8,0,4],
      [8,9,7],
      [0,8,7],
      [11,8,10],
      [8,11,9],
      [12,4,3],
      [4,12,8],
      [0,7,1],
      [13,1,7],
      [5,15,2],
      [14,2,15],
      [10,16,15],
      [10,17,11],
      [17,10,15],
      [1,13,15],
      [15,5,1],
      [17,15,13],
      [18,3,6],
      [18,19,12],
      [3,18,12],
      [18,6,2],
      [2,14,18],
      [19,18,16],
      [16,10,19],
      [9,11,7],
      [13,7,11],
      [17,13,11],
      [8,12,19],
      [19,10,8],
      [14,15,16],
      [16,18,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.616,-1.849],[-1.109,-5.807]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.07,0.72],[4.26,6.06,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.7,
    sill: false,
    ledge: 3.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-10-amsterdam",
  name: "John Fernhouthof 10",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000562/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
