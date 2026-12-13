// Sarphatistraat 652 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012170463",
  origin: [123410.82,486549.93],
  groundHeight: 44.677,
  groundSamplePoints: [[-6.483,6.534],[-7.98,5.051],[-4.985,8.018],[-7.222,7.28]],
  groundNapM: 1.687,
  parts: [
  {
    vertices: [
      [8.518,-2.617,-0.55],
      [2.528,-8.55,-0.55],
      [-8.53,2.606,-0.55],
      [-2.542,8.541,-0.55],
      [2.989,2.961,-0.55],
      [-2.99,-2.983,-0.55],
      [4.913,-3.498,15.474],
      [4.913,-3.498,14.499],
      [4.517,-3.294,14.789],
      [4.517,-3.294,15.493],
      [-2.99,-2.983,18.53],
      [2.528,-8.55,13.154],
      [-8.53,2.606,13.035],
      [-2.542,8.541,13.11],
      [2.989,2.961,18.595],
      [8.518,-2.617,13.209],
      [3.516,-3.486,15.518],
      [3.516,-3.486,15.173],
      [4.109,-5.406,13.945],
      [4.109,-5.406,15.431],
      [4.5,-4.93,13.992],
      [4.5,-4.93,15.436],
      [5.335,-4.448,13.83],
      [5.335,-4.448,15.427],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [8,9,6],
      [6,7,8],
      [11,5,1],
      [5,11,10],
      [12,2,5],
      [5,10,12],
      [2,12,3],
      [13,3,12],
      [3,13,4],
      [14,4,13],
      [11,1,0],
      [0,15,11],
      [19,17,18],
      [17,19,16],
      [4,14,15],
      [15,0,4],
      [20,21,19],
      [19,18,20],
      [23,20,22],
      [20,23,21],
      [7,6,23],
      [23,22,7],
      [17,16,9],
      [9,8,17],
      [13,12,14],
      [10,14,12],
      [14,10,17],
      [22,20,18],
      [14,17,8],
      [11,17,10],
      [14,8,15],
      [18,17,11],
      [7,15,8],
      [18,11,22],
      [22,15,7],
      [15,22,11],
      [23,6,21],
      [16,19,21],
      [9,21,6],
      [16,21,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.528,-8.55],[8.518,-2.617]],
    bays: 3,
    margin: 0.42,
    entrance: 1,
    storeys: [[0.81,4.2,0.57,3,0.52],[5.22,8.63,0.57,3,0],[9.65,12.84,0.57,3,0]],
    depth: 0.48,
    bands: [4.88,13.38],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-2.542,8.541],[-8.53,2.606]],
    bays: 3,
    margin: 0.42,
    entrance: 1,
    storeys: [[0.81,4.2,0.57,3,0.52],[5.22,8.63,0.57,3,0],[9.65,12.84,0.57,3,0]],
    depth: 0.48,
    bands: [4.88,13.38],
    sill: true,
    pilasters: 0,
  },
];

// De vensterindeling van de voormalige Oranje-Nassaukazerne loopt over de perceelgrenzen door. De gevels aan de Sarphatistraat en de Louise Wentstraat hebben drie lagen met hoge vensters.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "sarphatistraat-652-amsterdam",
  name: "Sarphatistraat 652 (Amsterdam)",
  description: "De vensterindeling van de voormalige Oranje-Nassaukazerne loopt over de perceelgrenzen door. De gevels aan de Sarphatistraat en de Louise Wentstraat hebben drie lagen met hoge vensters. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00517/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004461?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00520/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00514/equirectangular/panorama_4000.jpg","https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=5868"],
});
