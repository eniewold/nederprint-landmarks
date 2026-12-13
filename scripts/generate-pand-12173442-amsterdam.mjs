// Pand 12173442 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012173442",
  origin: [120633.5,487979.66],
  groundHeight: 44.414,
  groundSamplePoints: [[-0.039,5.237],[-0.321,6.248],[-1.41,4.856],[-1.692,5.867]],
  groundNapM: 1.424,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120626,487972,120641,487987&WIDTH=30&HEIGHT=30&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.695,4.315,2.0],
      [-3.79,2.795,2.0],
      [-1.675,-4.355,2.0],
      [-1.675,-4.355,-0.55],
      [-3.79,2.795,-0.55],
      [1.695,4.315,-0.55],
      [3.78,-2.74,2.0],
      [3.78,-2.74,-0.55],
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
await building.save("pand-12173442-amsterdam", "Pand 12173442 (Amsterdam)", "Pand 12173442 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"]);
