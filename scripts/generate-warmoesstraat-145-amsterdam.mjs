// Warmoesstraat 145 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171793",
  origin: [121545.16,487411.62],
  groundHeight: 45.152,
  groundSamplePoints: [[-16.257,8.641],[-17.108,7.668],[-15.406,9.613],[-17.047,9.332]],
  groundNapM: 2.162,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-14.7685,7.4876,17.3392],
      [-1.2217,-2.1383,13.1872],
      [-0.2374,-0.1803,17.3714],
      [-0.2374,-0.1803,-0.55],
      [-1.2217,-2.1383,-0.55],
      [-14.7685,7.4876,-0.55],
      [0.9974,2.2925,12.5949],
      [0.9974,2.2925,-0.55],
      [-17.0572,5.8843,12.5824],
      [-17.0572,5.8843,-0.55],
      [-16.9851,5.818,12.5336],
      [-16.9851,5.818,-0.55],
      [-15.3288,7.787,17.3366],
      [-15.3288,7.787,-0.55],
      [-13.1477,9.4873,3.2894],
      [-15.3288,7.787,3.1214],
      [-14.7685,7.4876,3.3773],
      [-13.1477,9.4873,-0.55],
      [-13.1477,9.4873,12.9752],
      [-13.5825,9.706,3.093],
      [-13.5825,9.706,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [8,1,0],
      [5,4,9],
      [10,1,8],
      [9,4,11],
      [12,8,0],
      [5,9,13],
      [14,15,16],
      [5,13,17],
      [18,0,6],
      [7,5,17],
      [19,15,14],
      [17,13,20],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [9,11,8],
      [8,11,10],
      [11,4,10],
      [10,4,1],
      [16,15,0],
      [0,15,12],
      [13,9,15],
      [15,9,12],
      [12,9,8],
      [7,17,6],
      [6,17,14],
      [6,14,18],
      [14,16,18],
      [18,16,0],
      [17,20,14],
      [14,20,19],
      [20,13,19],
      [19,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-13.583,9.706],[-17.057,5.884]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.69,2.65,0.561],[3.96,5.45,0.561],[6.46,7.94,0.561],[8.95,10.43,0.561],[11.44,12.93,0.561]],
    depth: 0.26,
    arch: 0,
    crown: 13.29,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmoesstraat-145-amsterdam",
  name: "Warmoesstraat 145 (Amsterdam)",
  description: "Warmoesstraat 145 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02676/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004817?volgnummer=2","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
