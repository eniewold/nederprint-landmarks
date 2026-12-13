// Pand 12570447 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012570447",
  origin: [120604.96,487617.87],
  groundHeight: 43.726,
  groundSamplePoints: [[-2.006,-0.388],[-2.994,-0.742],[-1.902,-0.677],[-2.891,-1.031]],
  groundNapM: 0.736,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [0.7852,-0.3389,4.0548],
      [0.3714,0.817,4.0566],
      [-0.8775,0.369,4.0547],
      [-0.8775,0.369,-0.55],
      [0.3714,0.817,-0.55],
      [0.7852,-0.3389,-0.55],
      [-0.4637,-0.7917,4.0528],
      [-0.4637,-0.7917,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12570447-amsterdam", "Pand 12570447 (Amsterdam)", "Pand 12570447 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", []);
