import type { Hotspot } from "../types/hotspot";

// SANKET Real Satellite Thermal Detections across Sovereign India (Ingested from NASA FIRMS & Classified by Stage B LightGBM)
export const mockHotspots: Hotspot[] = [
  {
    "id": "FIRMS-VIIRS-00000",
    "latitude": 25.0292,
    "longitude": 96.3642,
    "region": "India Point (25.03\u00b0N, 96.36\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 328.9,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 18,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.4,
    "dbt": 33.4,
    "acq_date": "2026-09-06",
    "acq_time": "637 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.0 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (25.03\u00b0N, 96.36\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00001",
    "latitude": 27.8756,
    "longitude": 96.9248,
    "region": "India Point (27.88\u00b0N, 96.92\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 338.9,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 23,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.8,
    "dbt": 41.2,
    "acq_date": "2026-09-06",
    "acq_time": "640 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (27.88\u00b0N, 96.92\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00002",
    "latitude": 27.8749,
    "longitude": 96.921,
    "region": "India Point (27.87\u00b0N, 96.92\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 331.0,
    "confidence": 84,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 84,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 23,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.8,
    "dbt": 34.6,
    "acq_date": "2026-09-06",
    "acq_time": "640 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "3 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (27.87\u00b0N, 96.92\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00003",
    "latitude": 28.4852,
    "longitude": 97.0294,
    "region": "India Point (28.49\u00b0N, 97.03\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 330.9,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 1.7,
    "dbt": 37.4,
    "acq_date": "2026-09-06",
    "acq_time": "640 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (28.49\u00b0N, 97.03\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00004",
    "latitude": 28.498,
    "longitude": 97.0234,
    "region": "India Point (28.50\u00b0N, 97.02\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 341.8,
    "confidence": 90,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 90,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 24,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.0,
    "dbt": 43.3,
    "acq_date": "2026-09-06",
    "acq_time": "640 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (28.50\u00b0N, 97.02\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00005",
    "latitude": 28.5198,
    "longitude": 97.0108,
    "region": "India Point (28.52\u00b0N, 97.01\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 330.9,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.7,
    "dbt": 41.5,
    "acq_date": "2026-09-06",
    "acq_time": "640 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (28.52\u00b0N, 97.01\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00006",
    "latitude": 20.9636,
    "longitude": 86.0085,
    "region": "India Point (20.96\u00b0N, 86.01\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 328.2,
    "confidence": 75,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 75,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 18,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.5,
    "dbt": 39.1,
    "acq_date": "2026-09-06",
    "acq_time": "818 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1954 multi-year detections in cell",
      "-10.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.96\u00b0N, 86.01\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00007",
    "latitude": 21.7551,
    "longitude": 83.8441,
    "region": "India Point (21.76\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 337.2,
    "confidence": 77,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 77,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.7,
    "dbt": 47.4,
    "acq_date": "2026-09-06",
    "acq_time": "818 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+825 multi-year detections in cell",
      "-7.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00008",
    "latitude": 21.7445,
    "longitude": 83.8432,
    "region": "India Point (21.74\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 345.5,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.9,
    "dbt": 60.1,
    "acq_date": "2026-09-06",
    "acq_time": "818 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+294 multi-year detections in cell",
      "-6.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.74\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00009",
    "latitude": 21.7498,
    "longitude": 83.8427,
    "region": "India Point (21.75\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 334.3,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.9,
    "dbt": 46.1,
    "acq_date": "2026-09-06",
    "acq_time": "818 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+697 multi-year detections in cell",
      "-7.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.75\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00010",
    "latitude": 21.7554,
    "longitude": 83.8456,
    "region": "India Point (21.76\u00b0N, 83.85\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 332.6,
    "confidence": 76,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 76,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.2,
    "dbt": 43.4,
    "acq_date": "2026-09-06",
    "acq_time": "818 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+456 multi-year detections in cell",
      "-7.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 83.85\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00011",
    "latitude": 21.8025,
    "longitude": 83.893,
    "region": "India Point (21.80\u00b0N, 83.89\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 335.1,
    "confidence": 62,
    "classification": "UNKNOWN",
    "classificationConfidence": 62,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.6,
    "dbt": 45.1,
    "acq_date": "2026-09-06",
    "acq_time": "818 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.80\u00b0N, 83.89\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00012",
    "latitude": 21.9224,
    "longitude": 83.3511,
    "region": "India Point (21.92\u00b0N, 83.35\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 333.6,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 20,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 5.1,
    "dbt": 44.8,
    "acq_date": "2026-09-06",
    "acq_time": "818 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+5001 multi-year detections in cell",
      "-7.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.92\u00b0N, 83.35\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00013",
    "latitude": 21.9206,
    "longitude": 83.3506,
    "region": "India Point (21.92\u00b0N, 83.35\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 336.8,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.0,
    "dbt": 46.7,
    "acq_date": "2026-09-06",
    "acq_time": "818 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+5001 multi-year detections in cell",
      "-7.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.92\u00b0N, 83.35\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00014",
    "latitude": 21.1013,
    "longitude": 72.655,
    "region": "India Point (21.10\u00b0N, 72.66\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 335.5,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 22,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 5.6,
    "dbt": 36.2,
    "acq_date": "2026-09-06",
    "acq_time": "818 UTC",
    "shap_reasons": [
      "+-0.34 high built industrial contrast",
      "+95 multi-year detections in cell",
      "-1.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.10\u00b0N, 72.66\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00015",
    "latitude": 21.1034,
    "longitude": 72.6466,
    "region": "India Point (21.10\u00b0N, 72.65\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 336.5,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 31,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 7.8,
    "dbt": 35.5,
    "acq_date": "2026-09-06",
    "acq_time": "818 UTC",
    "shap_reasons": [
      "+-0.45 high built industrial contrast",
      "+4906 multi-year detections in cell",
      "-1.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.10\u00b0N, 72.65\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00016",
    "latitude": 21.1015,
    "longitude": 72.6349,
    "region": "India Point (21.10\u00b0N, 72.63\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 336.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 35,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 8.9,
    "dbt": 36.0,
    "acq_date": "2026-09-06",
    "acq_time": "818 UTC",
    "shap_reasons": [
      "+-0.38 high built industrial contrast",
      "+1809 multi-year detections in cell",
      "-2.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.10\u00b0N, 72.63\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00017",
    "latitude": 21.1068,
    "longitude": 72.646,
    "region": "India Point (21.11\u00b0N, 72.65\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 342.6,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 71,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 17.8,
    "dbt": 40.7,
    "acq_date": "2026-09-06",
    "acq_time": "818 UTC",
    "shap_reasons": [
      "+-0.33 high built industrial contrast",
      "+4469 multi-year detections in cell",
      "-0.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.11\u00b0N, 72.65\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00018",
    "latitude": 22.497,
    "longitude": 70.026,
    "region": "India Point (22.50\u00b0N, 70.03\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 338.1,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 30,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 7.5,
    "dbt": 37.6,
    "acq_date": "2026-09-06",
    "acq_time": "820 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.0 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (22.50\u00b0N, 70.03\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00019",
    "latitude": 25.7086,
    "longitude": 73.5811,
    "region": "India Point (25.71\u00b0N, 73.58\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 335.0,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.3,
    "dbt": 31.9,
    "acq_date": "2026-09-06",
    "acq_time": "820 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.2 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (25.71\u00b0N, 73.58\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00020",
    "latitude": 30.0369,
    "longitude": 72.8779,
    "region": "India Point (30.04\u00b0N, 72.88\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 334.7,
    "confidence": 91,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 91,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.3,
    "dbt": 30.8,
    "acq_date": "2026-09-06",
    "acq_time": "822 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.2 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (30.04\u00b0N, 72.88\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00021",
    "latitude": 31.1313,
    "longitude": 74.6067,
    "region": "India Point (31.13\u00b0N, 74.61\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 333.5,
    "confidence": 100,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.1,
    "dbt": 36.0,
    "acq_date": "2026-09-06",
    "acq_time": "822 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.3 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (31.13\u00b0N, 74.61\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00022",
    "latitude": 31.9982,
    "longitude": 78.2625,
    "region": "India Point (32.00\u00b0N, 78.26\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 349.5,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 60,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 14.9,
    "dbt": 33.9,
    "acq_date": "2026-09-06",
    "acq_time": "822 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.6 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (32.00\u00b0N, 78.26\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00023",
    "latitude": 31.4924,
    "longitude": 72.1118,
    "region": "India Point (31.49\u00b0N, 72.11\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 335.7,
    "confidence": 100,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.4,
    "dbt": 32.5,
    "acq_date": "2026-09-06",
    "acq_time": "822 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.2 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (31.49\u00b0N, 72.11\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00024",
    "latitude": 8.4929,
    "longitude": 77.9771,
    "region": "India Point (8.49\u00b0N, 77.98\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 347.7,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 28,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 7.1,
    "dbt": 43.8,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (8.49\u00b0N, 77.98\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00025",
    "latitude": 8.5883,
    "longitude": 78.0226,
    "region": "India Point (8.59\u00b0N, 78.02\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 342.1,
    "confidence": 98,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 26,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.4,
    "dbt": 37.8,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (8.59\u00b0N, 78.02\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00026",
    "latitude": 8.6093,
    "longitude": 77.9582,
    "region": "India Point (8.61\u00b0N, 77.96\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 338.5,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.7,
    "dbt": 34.3,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (8.61\u00b0N, 77.96\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00027",
    "latitude": 8.6382,
    "longitude": 78.0606,
    "region": "India Point (8.64\u00b0N, 78.06\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 337.9,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.5,
    "dbt": 36.8,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (8.64\u00b0N, 78.06\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00028",
    "latitude": 8.6421,
    "longitude": 78.0636,
    "region": "India Point (8.64\u00b0N, 78.06\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 337.2,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.2,
    "dbt": 34.5,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (8.64\u00b0N, 78.06\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00029",
    "latitude": 8.6416,
    "longitude": 78.0601,
    "region": "India Point (8.64\u00b0N, 78.06\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 335.4,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.8,
    "dbt": 32.1,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (8.64\u00b0N, 78.06\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00030",
    "latitude": 8.7714,
    "longitude": 77.9758,
    "region": "India Point (8.77\u00b0N, 77.98\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 348.1,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 63,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 15.7,
    "dbt": 40.1,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (8.77\u00b0N, 77.98\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00031",
    "latitude": 9.0162,
    "longitude": 77.9118,
    "region": "India Point (9.02\u00b0N, 77.91\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 347.9,
    "confidence": 100,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 50,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 12.5,
    "dbt": 43.2,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.02\u00b0N, 77.91\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00032",
    "latitude": 9.261,
    "longitude": 79.3089,
    "region": "India Point (9.26\u00b0N, 79.31\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 334.1,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.1,
    "dbt": 35.6,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.6 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.26\u00b0N, 79.31\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00033",
    "latitude": 9.2304,
    "longitude": 78.7506,
    "region": "India Point (9.23\u00b0N, 78.75\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 337.8,
    "confidence": 98,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.4,
    "dbt": 36.3,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.23\u00b0N, 78.75\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00034",
    "latitude": 9.2808,
    "longitude": 78.9957,
    "region": "India Point (9.28\u00b0N, 79.00\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 336.1,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.1,
    "dbt": 36.9,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.28\u00b0N, 79.00\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00035",
    "latitude": 9.2399,
    "longitude": 78.4524,
    "region": "India Point (9.24\u00b0N, 78.45\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 336.7,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.4,
    "dbt": 34.1,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.24\u00b0N, 78.45\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00036",
    "latitude": 9.3644,
    "longitude": 77.6099,
    "region": "India Point (9.36\u00b0N, 77.61\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 339.3,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.3,
    "dbt": 38.4,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.36\u00b0N, 77.61\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00037",
    "latitude": 9.6872,
    "longitude": 78.9486,
    "region": "India Point (9.69\u00b0N, 78.95\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 337.5,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 1.6,
    "dbt": 37.5,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.69\u00b0N, 78.95\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00038",
    "latitude": 9.7198,
    "longitude": 78.9587,
    "region": "India Point (9.72\u00b0N, 78.96\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 338.1,
    "confidence": 98,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.5,
    "dbt": 38.1,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.72\u00b0N, 78.96\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00039",
    "latitude": 9.6356,
    "longitude": 77.7203,
    "region": "India Point (9.64\u00b0N, 77.72\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 339.2,
    "confidence": 98,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 36,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 9.0,
    "dbt": 33.8,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.64\u00b0N, 77.72\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00040",
    "latitude": 9.6919,
    "longitude": 77.8218,
    "region": "India Point (9.69\u00b0N, 77.82\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 341.9,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 23,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.7,
    "dbt": 41.3,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.69\u00b0N, 77.82\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00041",
    "latitude": 9.6913,
    "longitude": 77.8183,
    "region": "India Point (9.69\u00b0N, 77.82\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 347.2,
    "confidence": 98,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 23,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.7,
    "dbt": 45.2,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.69\u00b0N, 77.82\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00042",
    "latitude": 10.3908,
    "longitude": 79.3065,
    "region": "India Point (10.39\u00b0N, 79.31\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 333.3,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.6,
    "dbt": 36.3,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.6 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.39\u00b0N, 79.31\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00043",
    "latitude": 10.4016,
    "longitude": 79.1649,
    "region": "India Point (10.40\u00b0N, 79.16\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 336.7,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 21,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.2,
    "dbt": 36.0,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.40\u00b0N, 79.16\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00044",
    "latitude": 10.7198,
    "longitude": 77.5939,
    "region": "India Point (10.72\u00b0N, 77.59\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 341.8,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 30,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 7.5,
    "dbt": 32.5,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.72\u00b0N, 77.59\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00045",
    "latitude": 10.8018,
    "longitude": 77.8002,
    "region": "India Point (10.80\u00b0N, 77.80\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 340.3,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 42,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 10.4,
    "dbt": 34.6,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.80\u00b0N, 77.80\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00046",
    "latitude": 10.9293,
    "longitude": 78.496,
    "region": "India Point (10.93\u00b0N, 78.50\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 347.2,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 28,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 7.0,
    "dbt": 49.5,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.93\u00b0N, 78.50\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00047",
    "latitude": 10.9404,
    "longitude": 78.1611,
    "region": "India Point (10.94\u00b0N, 78.16\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 354.4,
    "confidence": 84,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 84,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 109,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 27.3,
    "dbt": 49.1,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.94\u00b0N, 78.16\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00048",
    "latitude": 10.9437,
    "longitude": 78.1606,
    "region": "India Point (10.94\u00b0N, 78.16\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 343.2,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 57,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 14.3,
    "dbt": 40.8,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.94\u00b0N, 78.16\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00049",
    "latitude": 11.1916,
    "longitude": 79.8208,
    "region": "India Point (11.19\u00b0N, 79.82\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 336.1,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.0,
    "dbt": 42.5,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.6 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (11.19\u00b0N, 79.82\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00050",
    "latitude": 11.0368,
    "longitude": 78.7472,
    "region": "India Point (11.04\u00b0N, 78.75\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 339.8,
    "confidence": 98,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 35,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 8.7,
    "dbt": 41.5,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (11.04\u00b0N, 78.75\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00051",
    "latitude": 10.8571,
    "longitude": 77.4676,
    "region": "India Point (10.86\u00b0N, 77.47\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 340.3,
    "confidence": 89,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 89,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 25,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 6.2,
    "dbt": 31.8,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+-0.58 high built industrial contrast",
      "+1 multi-year detections in cell",
      "-1.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (10.86\u00b0N, 77.47\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00052",
    "latitude": 10.7674,
    "longitude": 76.2382,
    "region": "India Point (10.77\u00b0N, 76.24\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 335.9,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.6,
    "dbt": 42.3,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.3 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.77\u00b0N, 76.24\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00053",
    "latitude": 10.9283,
    "longitude": 77.0656,
    "region": "India Point (10.93\u00b0N, 77.07\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 340.6,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.8,
    "dbt": 35.0,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+-0.24 high built industrial contrast",
      "+191 multi-year detections in cell",
      "-2.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (10.93\u00b0N, 77.07\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00054",
    "latitude": 11.1247,
    "longitude": 77.6225,
    "region": "India Point (11.12\u00b0N, 77.62\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 336.4,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.0,
    "dbt": 36.4,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (11.12\u00b0N, 77.62\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00055",
    "latitude": 11.1039,
    "longitude": 77.4171,
    "region": "India Point (11.10\u00b0N, 77.42\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 342.0,
    "confidence": 100,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 35,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 8.8,
    "dbt": 34.3,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (11.10\u00b0N, 77.42\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00056",
    "latitude": 11.5076,
    "longitude": 79.1732,
    "region": "India Point (11.51\u00b0N, 79.17\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 336.4,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.9,
    "dbt": 39.3,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (11.51\u00b0N, 79.17\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00057",
    "latitude": 11.2702,
    "longitude": 77.4155,
    "region": "India Point (11.27\u00b0N, 77.42\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 336.3,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 22,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.6,
    "dbt": 32.6,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (11.27\u00b0N, 77.42\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00058",
    "latitude": 11.7775,
    "longitude": 78.9553,
    "region": "India Point (11.78\u00b0N, 78.96\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 334.5,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 1.8,
    "dbt": 36.5,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (11.78\u00b0N, 78.96\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00059",
    "latitude": 11.8108,
    "longitude": 77.9214,
    "region": "India Point (11.81\u00b0N, 77.92\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 339.7,
    "confidence": 72,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 72,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.8,
    "dbt": 38.0,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+763 multi-year detections in cell",
      "-12.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (11.81\u00b0N, 77.92\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00060",
    "latitude": 12.9307,
    "longitude": 78.9271,
    "region": "India Point (12.93\u00b0N, 78.93\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 334.6,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.5,
    "dbt": 34.6,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (12.93\u00b0N, 78.93\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00061",
    "latitude": 12.9301,
    "longitude": 78.9231,
    "region": "India Point (12.93\u00b0N, 78.92\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 334.4,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.5,
    "dbt": 35.0,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (12.93\u00b0N, 78.92\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00062",
    "latitude": 13.0496,
    "longitude": 78.2747,
    "region": "India Point (13.05\u00b0N, 78.27\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 341.9,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 41,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 10.4,
    "dbt": 35.3,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (13.05\u00b0N, 78.27\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00063",
    "latitude": 13.2267,
    "longitude": 78.1441,
    "region": "India Point (13.23\u00b0N, 78.14\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 341.6,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 24,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.0,
    "dbt": 38.5,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (13.23\u00b0N, 78.14\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00064",
    "latitude": 14.1216,
    "longitude": 77.6547,
    "region": "India Point (14.12\u00b0N, 77.65\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 331.6,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.0,
    "dbt": 31.0,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.12\u00b0N, 77.65\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00065",
    "latitude": 14.4098,
    "longitude": 78.3418,
    "region": "India Point (14.41\u00b0N, 78.34\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 338.0,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 20,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.1,
    "dbt": 42.9,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.41\u00b0N, 78.34\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00066",
    "latitude": 14.2458,
    "longitude": 77.2296,
    "region": "India Point (14.25\u00b0N, 77.23\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 338.8,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 18,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.5,
    "dbt": 32.3,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.25\u00b0N, 77.23\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00067",
    "latitude": 14.4129,
    "longitude": 78.3417,
    "region": "India Point (14.41\u00b0N, 78.34\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 339.3,
    "confidence": 98,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 20,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.0,
    "dbt": 43.3,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.41\u00b0N, 78.34\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00068",
    "latitude": 14.487,
    "longitude": 78.5662,
    "region": "India Point (14.49\u00b0N, 78.57\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 332.8,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.8,
    "dbt": 37.2,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.49\u00b0N, 78.57\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00069",
    "latitude": 14.4604,
    "longitude": 77.2809,
    "region": "India Point (14.46\u00b0N, 77.28\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 339.9,
    "confidence": 100,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 31,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 7.7,
    "dbt": 32.8,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.46\u00b0N, 77.28\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00070",
    "latitude": 14.5663,
    "longitude": 77.9285,
    "region": "India Point (14.57\u00b0N, 77.93\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 337.9,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.0,
    "dbt": 35.6,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.57\u00b0N, 77.93\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00071",
    "latitude": 14.805,
    "longitude": 79.0285,
    "region": "India Point (14.80\u00b0N, 79.03\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 341.2,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 27,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.8,
    "dbt": 53.4,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.80\u00b0N, 79.03\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00072",
    "latitude": 14.7934,
    "longitude": 77.7516,
    "region": "India Point (14.79\u00b0N, 77.75\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 339.3,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 27,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.9,
    "dbt": 33.1,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.79\u00b0N, 77.75\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00073",
    "latitude": 14.7929,
    "longitude": 77.7478,
    "region": "India Point (14.79\u00b0N, 77.75\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 338.5,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 28,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 7.1,
    "dbt": 31.2,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.79\u00b0N, 77.75\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00074",
    "latitude": 14.7651,
    "longitude": 77.0473,
    "region": "India Point (14.77\u00b0N, 77.05\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 347.2,
    "confidence": 100,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 36,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 9.0,
    "dbt": 39.7,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.77\u00b0N, 77.05\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00075",
    "latitude": 14.8802,
    "longitude": 77.461,
    "region": "India Point (14.88\u00b0N, 77.46\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 332.7,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.0,
    "dbt": 30.2,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.88\u00b0N, 77.46\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00076",
    "latitude": 14.9407,
    "longitude": 77.5688,
    "region": "India Point (14.94\u00b0N, 77.57\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 333.5,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 25,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.1,
    "dbt": 30.1,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.94\u00b0N, 77.57\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00077",
    "latitude": 15.0834,
    "longitude": 77.3201,
    "region": "India Point (15.08\u00b0N, 77.32\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 343.0,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 33,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 8.3,
    "dbt": 37.9,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (15.08\u00b0N, 77.32\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00078",
    "latitude": 15.1807,
    "longitude": 76.8543,
    "region": "India Point (15.18\u00b0N, 76.85\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 337.9,
    "confidence": 100,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 22,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.4,
    "dbt": 31.2,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (15.18\u00b0N, 76.85\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00079",
    "latitude": 15.1738,
    "longitude": 76.6938,
    "region": "India Point (15.17\u00b0N, 76.69\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 336.4,
    "confidence": 98,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.9,
    "dbt": 30.2,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+-0.09 high built industrial contrast",
      "+287 multi-year detections in cell",
      "-3.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.17\u00b0N, 76.69\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00080",
    "latitude": 15.1751,
    "longitude": 76.6569,
    "region": "India Point (15.18\u00b0N, 76.66\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 346.0,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 27,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 6.8,
    "dbt": 37.3,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+-0.48 high built industrial contrast",
      "+2783 multi-year detections in cell",
      "-1.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.18\u00b0N, 76.66\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00081",
    "latitude": 15.1847,
    "longitude": 76.3161,
    "region": "Registered Industrial Facility #18274",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 334.3,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.4,
    "dbt": 30.5,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+115 multi-year detections in cell",
      "-6.8km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #18274",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00082",
    "latitude": 15.4902,
    "longitude": 77.7826,
    "region": "India Point (15.49\u00b0N, 77.78\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 337.4,
    "confidence": 98,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.2,
    "dbt": 36.7,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (15.49\u00b0N, 77.78\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00083",
    "latitude": 15.9107,
    "longitude": 80.0692,
    "region": "India Point (15.91\u00b0N, 80.07\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 337.3,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 22,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.5,
    "dbt": 47.0,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.6 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (15.91\u00b0N, 80.07\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00084",
    "latitude": 16.078,
    "longitude": 79.995,
    "region": "India Point (16.08\u00b0N, 80.00\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 336.8,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 29,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 7.3,
    "dbt": 40.1,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.6 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (16.08\u00b0N, 80.00\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00085",
    "latitude": 15.991,
    "longitude": 76.4836,
    "region": "India Point (15.99\u00b0N, 76.48\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 341.7,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.5,
    "dbt": 36.9,
    "acq_date": "2026-09-06",
    "acq_time": "816 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (15.99\u00b0N, 76.48\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00086",
    "latitude": 16.3166,
    "longitude": 77.8132,
    "region": "India Point (16.32\u00b0N, 77.81\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 330.1,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 1.6,
    "dbt": 31.9,
    "acq_date": "2026-09-06",
    "acq_time": "818 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (16.32\u00b0N, 77.81\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00087",
    "latitude": 16.3957,
    "longitude": 78.3509,
    "region": "India Point (16.40\u00b0N, 78.35\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 334.1,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.6,
    "dbt": 36.5,
    "acq_date": "2026-09-06",
    "acq_time": "818 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (16.40\u00b0N, 78.35\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00088",
    "latitude": 17.172,
    "longitude": 80.9903,
    "region": "India Point (17.17\u00b0N, 80.99\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 332.6,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.9,
    "dbt": 37.6,
    "acq_date": "2026-09-06",
    "acq_time": "818 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.7 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (17.17\u00b0N, 80.99\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00089",
    "latitude": 17.1715,
    "longitude": 80.9865,
    "region": "India Point (17.17\u00b0N, 80.99\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 341.8,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 21,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.2,
    "dbt": 43.8,
    "acq_date": "2026-09-06",
    "acq_time": "818 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.7 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (17.17\u00b0N, 80.99\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00090",
    "latitude": 17.1343,
    "longitude": 80.1915,
    "region": "India Point (17.13\u00b0N, 80.19\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 330.5,
    "confidence": 91,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 91,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.9,
    "dbt": 38.6,
    "acq_date": "2026-09-06",
    "acq_time": "818 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.6 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (17.13\u00b0N, 80.19\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00091",
    "latitude": 17.3174,
    "longitude": 81.1264,
    "region": "India Point (17.32\u00b0N, 81.13\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 340.1,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.0,
    "dbt": 46.2,
    "acq_date": "2026-09-06",
    "acq_time": "818 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.7 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (17.32\u00b0N, 81.13\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00092",
    "latitude": 18.29,
    "longitude": 83.9949,
    "region": "India Point (18.29\u00b0N, 83.99\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 330.3,
    "confidence": 86,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.8,
    "dbt": 37.0,
    "acq_date": "2026-09-06",
    "acq_time": "818 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.9 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (18.29\u00b0N, 83.99\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00093",
    "latitude": 17.7841,
    "longitude": 75.7185,
    "region": "India Point (17.78\u00b0N, 75.72\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 331.2,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.3,
    "dbt": 30.9,
    "acq_date": "2026-09-06",
    "acq_time": "818 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.3 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (17.78\u00b0N, 75.72\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00094",
    "latitude": 30.0694,
    "longitude": 96.9779,
    "region": "India Point (30.07\u00b0N, 96.98\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 303.6,
    "confidence": 57,
    "classification": "UNKNOWN",
    "classificationConfidence": 57,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.7,
    "dbt": 16.9,
    "acq_date": "2026-09-06",
    "acq_time": "1904 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (30.07\u00b0N, 96.98\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00095",
    "latitude": 27.607,
    "longitude": 95.401,
    "region": "Registered Industrial Facility #4838",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 308.0,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.3,
    "dbt": 18.0,
    "acq_date": "2026-09-06",
    "acq_time": "1904 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+618 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #4838",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00096",
    "latitude": 27.4684,
    "longitude": 95.4217,
    "region": "India Point (27.47\u00b0N, 95.42\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 306.3,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.6,
    "dbt": 16.5,
    "acq_date": "2026-09-06",
    "acq_time": "1904 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+557 multi-year detections in cell",
      "-14.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (27.47\u00b0N, 95.42\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00097",
    "latitude": 27.4621,
    "longitude": 95.4772,
    "region": "India Point (27.46\u00b0N, 95.48\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 307.1,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.0,
    "dbt": 17.3,
    "acq_date": "2026-09-06",
    "acq_time": "1904 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+574 multi-year detections in cell",
      "-15.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (27.46\u00b0N, 95.48\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00098",
    "latitude": 27.4615,
    "longitude": 95.4744,
    "region": "Registered Industrial Facility #7875",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 308.8,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.9,
    "dbt": 19.0,
    "acq_date": "2026-09-06",
    "acq_time": "1904 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+437 multi-year detections in cell",
      "-14.9km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #7875",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00099",
    "latitude": 26.7721,
    "longitude": 94.5058,
    "region": "India Point (26.77\u00b0N, 94.51\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 307.3,
    "confidence": 83,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 83,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.4,
    "dbt": 18.3,
    "acq_date": "2026-09-06",
    "acq_time": "1904 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+121 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (26.77\u00b0N, 94.51\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00100",
    "latitude": 23.6152,
    "longitude": 86.7862,
    "region": "Registered Industrial Facility #6487",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 301.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.3,
    "dbt": 22.5,
    "acq_date": "2026-09-06",
    "acq_time": "1906 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+828 multi-year detections in cell",
      "-8.5km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #6487",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00101",
    "latitude": 22.5761,
    "longitude": 85.8949,
    "region": "India Point (22.58\u00b0N, 85.89\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 312.0,
    "confidence": 66,
    "classification": "UNKNOWN",
    "classificationConfidence": 66,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 20,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 5.1,
    "dbt": 28.4,
    "acq_date": "2026-09-06",
    "acq_time": "1906 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (22.58\u00b0N, 85.89\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00102",
    "latitude": 21.5445,
    "longitude": 87.2642,
    "region": "India Point (21.54\u00b0N, 87.26\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 295.2,
    "confidence": 80,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 80,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 18,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.5,
    "dbt": 12.1,
    "acq_date": "2026-09-06",
    "acq_time": "1906 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 0.9 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (21.54\u00b0N, 87.26\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00103",
    "latitude": 20.9717,
    "longitude": 85.1745,
    "region": "India Point (20.97\u00b0N, 85.17\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 306.8,
    "confidence": 82,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 82,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.8,
    "dbt": 22.4,
    "acq_date": "2026-09-06",
    "acq_time": "1906 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1210 multi-year detections in cell",
      "-7.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 85.17\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00104",
    "latitude": 20.9628,
    "longitude": 86.0019,
    "region": "India Point (20.96\u00b0N, 86.00\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 314.0,
    "confidence": 69,
    "classification": "UNKNOWN",
    "classificationConfidence": 69,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 3.3,
    "dbt": 39.7,
    "acq_date": "2026-09-06",
    "acq_time": "1906 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.96\u00b0N, 86.00\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00105",
    "latitude": 20.9736,
    "longitude": 85.1763,
    "region": "India Point (20.97\u00b0N, 85.18\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 304.8,
    "confidence": 82,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 82,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.4,
    "dbt": 20.3,
    "acq_date": "2026-09-06",
    "acq_time": "1906 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1210 multi-year detections in cell",
      "-7.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 85.18\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00106",
    "latitude": 20.9677,
    "longitude": 85.1613,
    "region": "India Point (20.97\u00b0N, 85.16\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 303.7,
    "confidence": 69,
    "classification": "UNKNOWN",
    "classificationConfidence": 69,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.7,
    "dbt": 19.2,
    "acq_date": "2026-09-06",
    "acq_time": "1906 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 85.16\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00107",
    "latitude": 20.9671,
    "longitude": 85.1685,
    "region": "India Point (20.97\u00b0N, 85.17\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 306.1,
    "confidence": 86,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.4,
    "dbt": 21.4,
    "acq_date": "2026-09-06",
    "acq_time": "1906 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1409 multi-year detections in cell",
      "-7.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 85.17\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00108",
    "latitude": 20.9577,
    "longitude": 85.0085,
    "region": "India Point (20.96\u00b0N, 85.01\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 301.3,
    "confidence": 63,
    "classification": "UNKNOWN",
    "classificationConfidence": 63,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.2,
    "dbt": 16.7,
    "acq_date": "2026-09-06",
    "acq_time": "1906 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.96\u00b0N, 85.01\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00109",
    "latitude": 20.8888,
    "longitude": 84.9737,
    "region": "India Point (20.89\u00b0N, 84.97\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 302.1,
    "confidence": 84,
    "classification": "FOREST",
    "classificationConfidence": 84,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.3,
    "dbt": 18.6,
    "acq_date": "2026-09-06",
    "acq_time": "1906 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (20.89\u00b0N, 84.97\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00110",
    "latitude": 20.8883,
    "longitude": 84.9808,
    "region": "Registered Industrial Facility #1369",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 301.3,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.3,
    "dbt": 17.4,
    "acq_date": "2026-09-06",
    "acq_time": "1906 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1546 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #1369",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00111",
    "latitude": 20.7932,
    "longitude": 85.2497,
    "region": "India Point (20.79\u00b0N, 85.25\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 302.3,
    "confidence": 94,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.8,
    "dbt": 18.8,
    "acq_date": "2026-09-06",
    "acq_time": "1906 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+831 multi-year detections in cell",
      "-5.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.79\u00b0N, 85.25\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00112",
    "latitude": 20.7622,
    "longitude": 85.2887,
    "region": "India Point (20.76\u00b0N, 85.29\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 303.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.0,
    "dbt": 19.1,
    "acq_date": "2026-09-06",
    "acq_time": "1906 UTC",
    "shap_reasons": [
      "+-0.13 high built industrial contrast",
      "+108 multi-year detections in cell",
      "-0.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.76\u00b0N, 85.29\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00113",
    "latitude": 20.7617,
    "longitude": 85.2958,
    "region": "Registered Industrial Facility #7617",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 307.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.5,
    "dbt": 23.1,
    "acq_date": "2026-09-06",
    "acq_time": "1906 UTC",
    "shap_reasons": [
      "+0.16 high built industrial contrast",
      "+648 multi-year detections in cell",
      "-0.2km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #7617",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00114",
    "latitude": 20.7629,
    "longitude": 85.2933,
    "region": "Registered Industrial Facility #7617",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 312.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.7,
    "dbt": 28.6,
    "acq_date": "2026-09-06",
    "acq_time": "1906 UTC",
    "shap_reasons": [
      "+0.16 high built industrial contrast",
      "+648 multi-year detections in cell",
      "-0.2km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #7617",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00115",
    "latitude": 19.932,
    "longitude": 79.1205,
    "region": "India Point (19.93\u00b0N, 79.12\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 307.1,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.0,
    "dbt": 14.9,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+0.22 high built industrial contrast",
      "+78 multi-year detections in cell",
      "-0.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (19.93\u00b0N, 79.12\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00116",
    "latitude": 19.9207,
    "longitude": 79.1143,
    "region": "India Point (19.92\u00b0N, 79.11\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 311.6,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.1,
    "dbt": 19.2,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+0.20 high built industrial contrast",
      "+613 multi-year detections in cell",
      "-0.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (19.92\u00b0N, 79.11\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00117",
    "latitude": 19.7253,
    "longitude": 79.1739,
    "region": "India Point (19.73\u00b0N, 79.17\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 306.8,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.2,
    "dbt": 14.9,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+0.07 high built industrial contrast",
      "+47 multi-year detections in cell",
      "-0.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (19.73\u00b0N, 79.17\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00118",
    "latitude": 19.1032,
    "longitude": 82.1658,
    "region": "India Point (19.10\u00b0N, 82.17\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 308.4,
    "confidence": 66,
    "classification": "UNKNOWN",
    "classificationConfidence": 66,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 20.1,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (19.10\u00b0N, 82.17\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00119",
    "latitude": 19.1019,
    "longitude": 82.1651,
    "region": "India Point (19.10\u00b0N, 82.17\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 300.9,
    "confidence": 62,
    "classification": "UNKNOWN",
    "classificationConfidence": 62,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.0,
    "dbt": 12.9,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (19.10\u00b0N, 82.17\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00120",
    "latitude": 19.097,
    "longitude": 82.164,
    "region": "India Point (19.10\u00b0N, 82.16\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 303.0,
    "confidence": 80,
    "classification": "FOREST",
    "classificationConfidence": 80,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.0,
    "dbt": 15.2,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (19.10\u00b0N, 82.16\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00121",
    "latitude": 18.7192,
    "longitude": 79.5358,
    "region": "India Point (18.72\u00b0N, 79.54\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 311.3,
    "confidence": 96,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 19.5,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+404 multi-year detections in cell",
      "-7.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (18.72\u00b0N, 79.54\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00122",
    "latitude": 18.7205,
    "longitude": 79.5063,
    "region": "Registered Industrial Facility #10880",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 316.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 25.0,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+104 multi-year detections in cell",
      "-5.3km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #10880",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00123",
    "latitude": 18.7143,
    "longitude": 79.5391,
    "region": "India Point (18.71\u00b0N, 79.54\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 307.4,
    "confidence": 82,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 82,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.9,
    "dbt": 15.5,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+199 multi-year detections in cell",
      "-7.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (18.71\u00b0N, 79.54\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00124",
    "latitude": 19.2725,
    "longitude": 74.6683,
    "region": "India Point (19.27\u00b0N, 74.67\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 310.3,
    "confidence": 86,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 1.1,
    "dbt": 19.7,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 1.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (19.27\u00b0N, 74.67\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00125",
    "latitude": 17.6101,
    "longitude": 83.2032,
    "region": "India Point (17.61\u00b0N, 83.20\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 327.6,
    "confidence": 84,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 84,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 44.2,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1759 multi-year detections in cell",
      "-8.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (17.61\u00b0N, 83.20\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00126",
    "latitude": 17.6047,
    "longitude": 83.2019,
    "region": "India Point (17.60\u00b0N, 83.20\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 299.6,
    "confidence": 83,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 83,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 18.7,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1526 multi-year detections in cell",
      "-8.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (17.60\u00b0N, 83.20\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00127",
    "latitude": 19.5716,
    "longitude": 71.3545,
    "region": "India Point (19.57\u00b0N, 71.35\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 334.9,
    "confidence": 100,
    "classification": "OFFSHORE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 24,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 6.0,
    "dbt": 40.6,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "maritime offshore coordinates",
      "isolated platform flaring signature"
    ],
    "context": [
      {
        "label": "India Point (19.57\u00b0N, 71.35\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00128",
    "latitude": 17.9584,
    "longitude": 80.7916,
    "region": "India Point (17.96\u00b0N, 80.79\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 311.2,
    "confidence": 55,
    "classification": "UNKNOWN",
    "classificationConfidence": 55,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.9,
    "dbt": 24.9,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (17.96\u00b0N, 80.79\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00129",
    "latitude": 19.5681,
    "longitude": 71.3539,
    "region": "India Point (19.57\u00b0N, 71.35\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 334.0,
    "confidence": 100,
    "classification": "OFFSHORE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 24,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 6.0,
    "dbt": 41.7,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "maritime offshore coordinates",
      "isolated platform flaring signature"
    ],
    "context": [
      {
        "label": "India Point (19.57\u00b0N, 71.35\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00130",
    "latitude": 19.5302,
    "longitude": 71.2985,
    "region": "India Point (19.53\u00b0N, 71.30\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 314.0,
    "confidence": 100,
    "classification": "OFFSHORE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.8,
    "dbt": 19.5,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "maritime offshore coordinates",
      "isolated platform flaring signature"
    ],
    "context": [
      {
        "label": "India Point (19.53\u00b0N, 71.30\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00131",
    "latitude": 19.2829,
    "longitude": 71.4363,
    "region": "India Point (19.28\u00b0N, 71.44\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 311.3,
    "confidence": 100,
    "classification": "OFFSHORE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.5,
    "dbt": 17.6,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "maritime offshore coordinates",
      "isolated platform flaring signature"
    ],
    "context": [
      {
        "label": "India Point (19.28\u00b0N, 71.44\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00132",
    "latitude": 19.2806,
    "longitude": 71.4279,
    "region": "India Point (19.28\u00b0N, 71.43\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 307.0,
    "confidence": 100,
    "classification": "OFFSHORE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.6,
    "dbt": 12.9,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "maritime offshore coordinates",
      "isolated platform flaring signature"
    ],
    "context": [
      {
        "label": "India Point (19.28\u00b0N, 71.43\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00133",
    "latitude": 18.6924,
    "longitude": 73.0394,
    "region": "India Point (18.69\u00b0N, 73.04\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 317.8,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.3,
    "dbt": 25.3,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+0.07 high built industrial contrast",
      "+1110 multi-year detections in cell",
      "-0.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (18.69\u00b0N, 73.04\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00134",
    "latitude": 18.6869,
    "longitude": 73.031,
    "region": "India Point (18.69\u00b0N, 73.03\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 305.6,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.8,
    "dbt": 13.8,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+-0.23 high built industrial contrast",
      "+551 multi-year detections in cell",
      "-0.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (18.69\u00b0N, 73.03\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00135",
    "latitude": 18.6831,
    "longitude": 73.0341,
    "region": "India Point (18.68\u00b0N, 73.03\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 308.7,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.8,
    "dbt": 17.2,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+-0.34 high built industrial contrast",
      "+1298 multi-year detections in cell",
      "-1.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (18.68\u00b0N, 73.03\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00136",
    "latitude": 18.6825,
    "longitude": 73.0377,
    "region": "India Point (18.68\u00b0N, 73.04\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 302.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.2,
    "dbt": 11.1,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+-0.27 high built industrial contrast",
      "+858 multi-year detections in cell",
      "-0.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (18.68\u00b0N, 73.04\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00137",
    "latitude": 18.4227,
    "longitude": 73.9471,
    "region": "India Point (18.42\u00b0N, 73.95\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 303.5,
    "confidence": 90,
    "classification": "FOREST",
    "classificationConfidence": 90,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 2,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 0.5,
    "dbt": 12.1,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (18.42\u00b0N, 73.95\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00138",
    "latitude": 16.6505,
    "longitude": 74.3142,
    "region": "India Point (16.65\u00b0N, 74.31\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 300.7,
    "confidence": 69,
    "classification": "UNKNOWN",
    "classificationConfidence": 69,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 2,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 0.6,
    "dbt": 16.7,
    "acq_date": "2026-09-06",
    "acq_time": "2051 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (16.65\u00b0N, 74.31\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00139",
    "latitude": 15.0249,
    "longitude": 78.0141,
    "region": "India Point (15.02\u00b0N, 78.01\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 309.6,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 22.2,
    "acq_date": "2026-09-06",
    "acq_time": "2051 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+763 multi-year detections in cell",
      "-5.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.02\u00b0N, 78.01\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00140",
    "latitude": 15.3345,
    "longitude": 76.2846,
    "region": "India Point (15.33\u00b0N, 76.28\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 303.8,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.9,
    "dbt": 20.4,
    "acq_date": "2026-09-06",
    "acq_time": "2051 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+934 multi-year detections in cell",
      "-4.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.33\u00b0N, 76.28\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00141",
    "latitude": 15.2255,
    "longitude": 76.7633,
    "region": "Registered Industrial Facility #7636",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 300.6,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.7,
    "dbt": 29.3,
    "acq_date": "2026-09-06",
    "acq_time": "2051 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+698 multi-year detections in cell",
      "-5.5km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #7636",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00142",
    "latitude": 15.6592,
    "longitude": 73.9896,
    "region": "Registered Industrial Facility #19759",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 304.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.7,
    "dbt": 13.7,
    "acq_date": "2026-09-06",
    "acq_time": "2051 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1403 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #19759",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00143",
    "latitude": 15.1842,
    "longitude": 76.6683,
    "region": "India Point (15.18\u00b0N, 76.67\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 308.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.9,
    "dbt": 30.0,
    "acq_date": "2026-09-06",
    "acq_time": "2051 UTC",
    "shap_reasons": [
      "+-0.02 high built industrial contrast",
      "+405 multi-year detections in cell",
      "-0.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.18\u00b0N, 76.67\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00144",
    "latitude": 15.1784,
    "longitude": 76.6576,
    "region": "India Point (15.18\u00b0N, 76.66\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 310.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 30.9,
    "acq_date": "2026-09-06",
    "acq_time": "2051 UTC",
    "shap_reasons": [
      "+-0.29 high built industrial contrast",
      "+2844 multi-year detections in cell",
      "-0.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.18\u00b0N, 76.66\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00145",
    "latitude": 15.1738,
    "longitude": 76.6615,
    "region": "India Point (15.17\u00b0N, 76.66\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 320.1,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.5,
    "dbt": 39.8,
    "acq_date": "2026-09-06",
    "acq_time": "2051 UTC",
    "shap_reasons": [
      "+-0.45 high built industrial contrast",
      "+743 multi-year detections in cell",
      "-1.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.17\u00b0N, 76.66\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00146",
    "latitude": 15.1746,
    "longitude": 76.6569,
    "region": "India Point (15.17\u00b0N, 76.66\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 301.1,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 20.8,
    "acq_date": "2026-09-06",
    "acq_time": "2051 UTC",
    "shap_reasons": [
      "+-0.48 high built industrial contrast",
      "+2783 multi-year detections in cell",
      "-1.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.17\u00b0N, 76.66\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00147",
    "latitude": 15.1681,
    "longitude": 76.3782,
    "region": "India Point (15.17\u00b0N, 76.38\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 304.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.8,
    "dbt": 19.4,
    "acq_date": "2026-09-06",
    "acq_time": "2051 UTC",
    "shap_reasons": [
      "+0.04 high built industrial contrast",
      "+806 multi-year detections in cell",
      "-0.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.17\u00b0N, 76.38\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00148",
    "latitude": 14.3637,
    "longitude": 78.7771,
    "region": "India Point (14.36\u00b0N, 78.78\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 314.1,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.2,
    "dbt": 26.6,
    "acq_date": "2026-09-06",
    "acq_time": "2051 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 2.1 peak diurnal clearing",
      "4 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.36\u00b0N, 78.78\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00149",
    "latitude": 11.8174,
    "longitude": 77.9163,
    "region": "India Point (11.82\u00b0N, 77.92\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 299.0,
    "confidence": 73,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 73,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.9,
    "dbt": 20.1,
    "acq_date": "2026-09-06",
    "acq_time": "2051 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1019 multi-year detections in cell",
      "-12.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (11.82\u00b0N, 77.92\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00150",
    "latitude": 11.6162,
    "longitude": 77.7524,
    "region": "India Point (11.62\u00b0N, 77.75\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 303.1,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 2,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 0.5,
    "dbt": 15.8,
    "acq_date": "2026-09-06",
    "acq_time": "2051 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 2.0 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (11.62\u00b0N, 77.75\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00151",
    "latitude": 37.3044,
    "longitude": 77.7209,
    "region": "India Point (37.30\u00b0N, 77.72\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 305.3,
    "confidence": 56,
    "classification": "UNKNOWN",
    "classificationConfidence": 56,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 2,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 0.6,
    "dbt": 24.4,
    "acq_date": "2026-09-06",
    "acq_time": "2044 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (37.30\u00b0N, 77.72\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00152",
    "latitude": 33.688,
    "longitude": 72.7103,
    "region": "India Point (33.69\u00b0N, 72.71\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 307.9,
    "confidence": 67,
    "classification": "UNKNOWN",
    "classificationConfidence": 67,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.6,
    "dbt": 13.4,
    "acq_date": "2026-09-06",
    "acq_time": "2044 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (33.69\u00b0N, 72.71\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00153",
    "latitude": 33.6881,
    "longitude": 72.7091,
    "region": "India Point (33.69\u00b0N, 72.71\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 306.8,
    "confidence": 71,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 71,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.9,
    "dbt": 12.8,
    "acq_date": "2026-09-06",
    "acq_time": "2044 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+336 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (33.69\u00b0N, 72.71\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00154",
    "latitude": 33.2781,
    "longitude": 72.1433,
    "region": "India Point (33.28\u00b0N, 72.14\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 304.3,
    "confidence": 100,
    "classification": "OFFSHORE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.7,
    "dbt": 10.3,
    "acq_date": "2026-09-06",
    "acq_time": "2044 UTC",
    "shap_reasons": [
      "maritime offshore coordinates",
      "isolated platform flaring signature"
    ],
    "context": [
      {
        "label": "India Point (33.28\u00b0N, 72.14\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00155",
    "latitude": 33.2986,
    "longitude": 71.1861,
    "region": "India Point (33.30\u00b0N, 71.19\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 313.4,
    "confidence": 100,
    "classification": "OFFSHORE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 20.1,
    "acq_date": "2026-09-06",
    "acq_time": "2044 UTC",
    "shap_reasons": [
      "maritime offshore coordinates",
      "isolated platform flaring signature"
    ],
    "context": [
      {
        "label": "India Point (33.30\u00b0N, 71.19\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00156",
    "latitude": 32.7191,
    "longitude": 72.7735,
    "region": "Registered Industrial Facility #13356",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 306.8,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.9,
    "dbt": 13.5,
    "acq_date": "2026-09-06",
    "acq_time": "2044 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+723 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #13356",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00157",
    "latitude": 32.5746,
    "longitude": 72.5635,
    "region": "Registered Industrial Facility #7814",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 310.3,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.3,
    "dbt": 13.7,
    "acq_date": "2026-09-06",
    "acq_time": "2044 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+388 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #7814",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00158",
    "latitude": 32.0877,
    "longitude": 74.1642,
    "region": "India Point (32.09\u00b0N, 74.16\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 311.1,
    "confidence": 73,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 73,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.5,
    "dbt": 17.2,
    "acq_date": "2026-09-06",
    "acq_time": "2044 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+582 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (32.09\u00b0N, 74.16\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00159",
    "latitude": 32.0602,
    "longitude": 74.2099,
    "region": "India Point (32.06\u00b0N, 74.21\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 307.7,
    "confidence": 100,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 0.9,
    "dbt": 14.1,
    "acq_date": "2026-09-06",
    "acq_time": "2044 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 1.7 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (32.06\u00b0N, 74.21\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00160",
    "latitude": 30.4492,
    "longitude": 70.5663,
    "region": "India Point (30.45\u00b0N, 70.57\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 308.0,
    "confidence": 52,
    "classification": "UNKNOWN",
    "classificationConfidence": 52,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 2,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 0.6,
    "dbt": 12.9,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (30.45\u00b0N, 70.57\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00161",
    "latitude": 29.4753,
    "longitude": 76.8589,
    "region": "Registered Industrial Facility #6268",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 330.1,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 18,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.5,
    "dbt": 36.0,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+346 multi-year detections in cell",
      "-7.2km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #6268",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00162",
    "latitude": 29.8749,
    "longitude": 70.0168,
    "region": "India Point (29.87\u00b0N, 70.02\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 304.4,
    "confidence": 84,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 84,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 0.9,
    "dbt": 12.4,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 1.4 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (29.87\u00b0N, 70.02\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00163",
    "latitude": 28.3466,
    "longitude": 77.2303,
    "region": "India Point (28.35\u00b0N, 77.23\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 322.9,
    "confidence": 81,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 81,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.0,
    "dbt": 30.5,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+44 multi-year detections in cell",
      "-11.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (28.35\u00b0N, 77.23\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00164",
    "latitude": 28.2774,
    "longitude": 77.2733,
    "region": "India Point (28.28\u00b0N, 77.27\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 305.5,
    "confidence": 91,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 91,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.7,
    "dbt": 13.9,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+70 multi-year detections in cell",
      "-4.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (28.28\u00b0N, 77.27\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00165",
    "latitude": 28.2756,
    "longitude": 77.1822,
    "region": "India Point (28.28\u00b0N, 77.18\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 308.9,
    "confidence": 98,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 1.1,
    "dbt": 16.4,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 1.9 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (28.28\u00b0N, 77.18\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00166",
    "latitude": 27.7943,
    "longitude": 75.3298,
    "region": "India Point (27.79\u00b0N, 75.33\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 306.3,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 0.9,
    "dbt": 11.9,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 1.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (27.79\u00b0N, 75.33\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00167",
    "latitude": 27.6681,
    "longitude": 76.1292,
    "region": "India Point (27.67\u00b0N, 76.13\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 312.4,
    "confidence": 62,
    "classification": "UNKNOWN",
    "classificationConfidence": 62,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.2,
    "dbt": 17.8,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (27.67\u00b0N, 76.13\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00168",
    "latitude": 27.2902,
    "longitude": 73.8402,
    "region": "India Point (27.29\u00b0N, 73.84\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 308.3,
    "confidence": 86,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.9,
    "dbt": 12.2,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 1.7 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (27.29\u00b0N, 73.84\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00169",
    "latitude": 26.8784,
    "longitude": 73.516,
    "region": "Registered Industrial Facility #15578",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 308.5,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.3,
    "dbt": 13.4,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1246 multi-year detections in cell",
      "-16.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #15578",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00170",
    "latitude": 26.8744,
    "longitude": 73.5166,
    "region": "India Point (26.87\u00b0N, 73.52\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 309.9,
    "confidence": 70,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 70,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.6,
    "dbt": 14.9,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+802 multi-year detections in cell",
      "-16.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (26.87\u00b0N, 73.52\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00171",
    "latitude": 26.6054,
    "longitude": 73.6831,
    "region": "Registered Industrial Facility #21329",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 306.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.7,
    "dbt": 11.5,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+476 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #21329",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00172",
    "latitude": 26.2986,
    "longitude": 74.1274,
    "region": "India Point (26.30\u00b0N, 74.13\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 306.6,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.8,
    "dbt": 11.6,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.03 high built industrial contrast",
      "+118 multi-year detections in cell",
      "-0.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (26.30\u00b0N, 74.13\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00173",
    "latitude": 26.2588,
    "longitude": 74.0959,
    "region": "Registered Industrial Facility #10809",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 309.0,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.0,
    "dbt": 13.6,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+346 multi-year detections in cell",
      "-5.2km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #10809",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00174",
    "latitude": 24.1597,
    "longitude": 82.5633,
    "region": "India Point (24.16\u00b0N, 82.56\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 304.6,
    "confidence": 71,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 71,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.8,
    "dbt": 29.7,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+204 multi-year detections in cell",
      "-9.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (24.16\u00b0N, 82.56\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00175",
    "latitude": 24.9338,
    "longitude": 74.6334,
    "region": "India Point (24.93\u00b0N, 74.63\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 297.1,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.0,
    "dbt": 17.4,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+-0.13 high built industrial contrast",
      "+728 multi-year detections in cell",
      "-0.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (24.93\u00b0N, 74.63\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00176",
    "latitude": 23.1666,
    "longitude": 82.3415,
    "region": "India Point (23.17\u00b0N, 82.34\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 308.9,
    "confidence": 74,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 74,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.0,
    "dbt": 21.0,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2260 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (23.17\u00b0N, 82.34\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00177",
    "latitude": 24.692,
    "longitude": 73.0028,
    "region": "India Point (24.69\u00b0N, 73.00\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 306.1,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.2,
    "dbt": 11.4,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+-0.04 high built industrial contrast",
      "+592 multi-year detections in cell",
      "-0.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (24.69\u00b0N, 73.00\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00178",
    "latitude": 22.3229,
    "longitude": 82.564,
    "region": "India Point (22.32\u00b0N, 82.56\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 304.7,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.5,
    "dbt": 16.8,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+375 multi-year detections in cell",
      "-5.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.32\u00b0N, 82.56\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00179",
    "latitude": 22.3193,
    "longitude": 82.5573,
    "region": "India Point (22.32\u00b0N, 82.56\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 305.3,
    "confidence": 93,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 93,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.5,
    "dbt": 17.8,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+165 multi-year detections in cell",
      "-4.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.32\u00b0N, 82.56\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00180",
    "latitude": 22.3595,
    "longitude": 82.3004,
    "region": "India Point (22.36\u00b0N, 82.30\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 320.9,
    "confidence": 77,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 77,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.2,
    "dbt": 42.7,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+589 multi-year detections in cell",
      "-13.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.36\u00b0N, 82.30\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00181",
    "latitude": 22.3584,
    "longitude": 82.3057,
    "region": "India Point (22.36\u00b0N, 82.31\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 300.3,
    "confidence": 76,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 76,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.2,
    "dbt": 22.0,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+228 multi-year detections in cell",
      "-12.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.36\u00b0N, 82.31\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00182",
    "latitude": 22.3228,
    "longitude": 82.5618,
    "region": "India Point (22.32\u00b0N, 82.56\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 304.2,
    "confidence": 96,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.0,
    "dbt": 16.6,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+290 multi-year detections in cell",
      "-5.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.32\u00b0N, 82.56\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00183",
    "latitude": 22.3181,
    "longitude": 82.5606,
    "region": "India Point (22.32\u00b0N, 82.56\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 304.1,
    "confidence": 92,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 16.6,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+180 multi-year detections in cell",
      "-4.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.32\u00b0N, 82.56\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00184",
    "latitude": 22.3623,
    "longitude": 82.2987,
    "region": "India Point (22.36\u00b0N, 82.30\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 299.6,
    "confidence": 76,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 76,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.2,
    "dbt": 21.9,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+112 multi-year detections in cell",
      "-13.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.36\u00b0N, 82.30\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00185",
    "latitude": 22.3612,
    "longitude": 82.304,
    "region": "India Point (22.36\u00b0N, 82.30\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 308.1,
    "confidence": 78,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 78,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.7,
    "dbt": 29.6,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+448 multi-year detections in cell",
      "-13.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.36\u00b0N, 82.30\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00186",
    "latitude": 22.3565,
    "longitude": 82.3029,
    "region": "India Point (22.36\u00b0N, 82.30\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 311.9,
    "confidence": 85,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 85,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.7,
    "dbt": 35.2,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+875 multi-year detections in cell",
      "-13.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.36\u00b0N, 82.30\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00187",
    "latitude": 21.9661,
    "longitude": 83.7713,
    "region": "India Point (21.97\u00b0N, 83.77\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 313.1,
    "confidence": 78,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 78,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.0,
    "dbt": 25.3,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 2.4 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (21.97\u00b0N, 83.77\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00188",
    "latitude": 22.0374,
    "longitude": 83.3508,
    "region": "India Point (22.04\u00b0N, 83.35\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 316.1,
    "confidence": 71,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 71,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.0,
    "dbt": 27.5,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+653 multi-year detections in cell",
      "-12.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.04\u00b0N, 83.35\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00189",
    "latitude": 22.0354,
    "longitude": 83.3603,
    "region": "India Point (22.04\u00b0N, 83.36\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 302.9,
    "confidence": 76,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 76,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.7,
    "dbt": 18.5,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+294 multi-year detections in cell",
      "-11.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.04\u00b0N, 83.36\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00190",
    "latitude": 22.0387,
    "longitude": 83.3488,
    "region": "India Point (22.04\u00b0N, 83.35\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 306.3,
    "confidence": 76,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 76,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.1,
    "dbt": 18.5,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+543 multi-year detections in cell",
      "-12.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.04\u00b0N, 83.35\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00191",
    "latitude": 22.0381,
    "longitude": 83.3519,
    "region": "India Point (22.04\u00b0N, 83.35\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 315.4,
    "confidence": 76,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 76,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.1,
    "dbt": 27.2,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1566 multi-year detections in cell",
      "-12.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.04\u00b0N, 83.35\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00192",
    "latitude": 22.036,
    "longitude": 83.3615,
    "region": "India Point (22.04\u00b0N, 83.36\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 301.9,
    "confidence": 76,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 76,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.9,
    "dbt": 17.9,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+294 multi-year detections in cell",
      "-11.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.04\u00b0N, 83.36\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00193",
    "latitude": 21.9854,
    "longitude": 83.2318,
    "region": "India Point (21.99\u00b0N, 83.23\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 314.7,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.6,
    "dbt": 26.7,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.21 high built industrial contrast",
      "+2327 multi-year detections in cell",
      "-0.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.99\u00b0N, 83.23\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00194",
    "latitude": 21.9785,
    "longitude": 83.2398,
    "region": "India Point (21.98\u00b0N, 83.24\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 302.8,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.7,
    "dbt": 16.0,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+-0.28 high built industrial contrast",
      "+270 multi-year detections in cell",
      "-0.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.98\u00b0N, 83.24\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00195",
    "latitude": 21.8285,
    "longitude": 83.8987,
    "region": "India Point (21.83\u00b0N, 83.90\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 303.3,
    "confidence": 79,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 79,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 1.1,
    "dbt": 16.1,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 2.4 peak diurnal clearing",
      "3 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (21.83\u00b0N, 83.90\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00196",
    "latitude": 21.9229,
    "longitude": 83.3503,
    "region": "India Point (21.92\u00b0N, 83.35\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 328.7,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 18,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.4,
    "dbt": 39.4,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+5001 multi-year detections in cell",
      "-7.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.92\u00b0N, 83.35\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00197",
    "latitude": 21.9222,
    "longitude": 83.3534,
    "region": "India Point (21.92\u00b0N, 83.35\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 306.5,
    "confidence": 96,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.2,
    "dbt": 17.9,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1758 multi-year detections in cell",
      "-7.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.92\u00b0N, 83.35\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00198",
    "latitude": 21.8026,
    "longitude": 83.8923,
    "region": "India Point (21.80\u00b0N, 83.89\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 319.4,
    "confidence": 66,
    "classification": "UNKNOWN",
    "classificationConfidence": 66,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 32.0,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.80\u00b0N, 83.89\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00199",
    "latitude": 21.9239,
    "longitude": 83.3491,
    "region": "India Point (21.92\u00b0N, 83.35\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 314.5,
    "confidence": 98,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.2,
    "dbt": 26.4,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1239 multi-year detections in cell",
      "-7.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.92\u00b0N, 83.35\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00200",
    "latitude": 21.9233,
    "longitude": 83.3522,
    "region": "India Point (21.92\u00b0N, 83.35\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 314.7,
    "confidence": 94,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.8,
    "dbt": 25.8,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1758 multi-year detections in cell",
      "-7.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.92\u00b0N, 83.35\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00201",
    "latitude": 21.8024,
    "longitude": 83.8913,
    "region": "India Point (21.80\u00b0N, 83.89\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 326.5,
    "confidence": 66,
    "classification": "UNKNOWN",
    "classificationConfidence": 66,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.2,
    "dbt": 39.9,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.80\u00b0N, 83.89\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00202",
    "latitude": 21.9183,
    "longitude": 83.351,
    "region": "India Point (21.92\u00b0N, 83.35\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 308.0,
    "confidence": 98,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.8,
    "dbt": 20.5,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+3121 multi-year detections in cell",
      "-7.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.92\u00b0N, 83.35\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00203",
    "latitude": 21.877,
    "longitude": 83.4947,
    "region": "Registered Industrial Facility #14870",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 312.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.7,
    "dbt": 25.3,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1317 multi-year detections in cell",
      "-13.8km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #14870",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00204",
    "latitude": 21.7636,
    "longitude": 84.0197,
    "region": "Registered Industrial Facility #5368",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 307.8,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.0,
    "dbt": 20.8,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2092 multi-year detections in cell",
      "-6.1km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #5368",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00205",
    "latitude": 21.7576,
    "longitude": 84.0219,
    "region": "India Point (21.76\u00b0N, 84.02\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 307.4,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 19.9,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1179 multi-year detections in cell",
      "-6.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 84.02\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00206",
    "latitude": 21.7568,
    "longitude": 84.0253,
    "region": "India Point (21.76\u00b0N, 84.03\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 304.7,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 17.6,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+659 multi-year detections in cell",
      "-6.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 84.03\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00207",
    "latitude": 21.7633,
    "longitude": 83.8457,
    "region": "India Point (21.76\u00b0N, 83.85\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 314.8,
    "confidence": 86,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 26.6,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1012 multi-year detections in cell",
      "-8.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 83.85\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00208",
    "latitude": 21.7625,
    "longitude": 83.8491,
    "region": "India Point (21.76\u00b0N, 83.85\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 316.1,
    "confidence": 67,
    "classification": "UNKNOWN",
    "classificationConfidence": 67,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.6,
    "dbt": 28.1,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 83.85\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00209",
    "latitude": 21.7589,
    "longitude": 83.841,
    "region": "India Point (21.76\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 308.5,
    "confidence": 84,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 84,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 21.1,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+852 multi-year detections in cell",
      "-8.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00210",
    "latitude": 21.7581,
    "longitude": 83.8444,
    "region": "India Point (21.76\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 312.7,
    "confidence": 85,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 85,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 25.5,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1521 multi-year detections in cell",
      "-8.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00211",
    "latitude": 22.0062,
    "longitude": 82.6714,
    "region": "India Point (22.01\u00b0N, 82.67\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 308.3,
    "confidence": 71,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 71,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.9,
    "dbt": 19.2,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+753 multi-year detections in cell",
      "-10.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.01\u00b0N, 82.67\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00212",
    "latitude": 21.753,
    "longitude": 83.8431,
    "region": "India Point (21.75\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 302.8,
    "confidence": 96,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.9,
    "dbt": 16.9,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+315 multi-year detections in cell",
      "-7.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.75\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00213",
    "latitude": 21.7478,
    "longitude": 83.8417,
    "region": "India Point (21.75\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 367.0,
    "confidence": 96,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.9,
    "dbt": 78.1,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+697 multi-year detections in cell",
      "-7.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.75\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00214",
    "latitude": 21.7486,
    "longitude": 83.8382,
    "region": "India Point (21.75\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 305.2,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.9,
    "dbt": 18.6,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+85 multi-year detections in cell",
      "-7.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.75\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00215",
    "latitude": 21.7427,
    "longitude": 83.8403,
    "region": "India Point (21.74\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 329.2,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.0,
    "dbt": 41.2,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+227 multi-year detections in cell",
      "-6.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.74\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00216",
    "latitude": 21.7419,
    "longitude": 83.8437,
    "region": "India Point (21.74\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 307.8,
    "confidence": 96,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.1,
    "dbt": 19.4,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+301 multi-year detections in cell",
      "-6.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.74\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00217",
    "latitude": 21.682,
    "longitude": 84.0399,
    "region": "India Point (21.68\u00b0N, 84.04\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 312.5,
    "confidence": 70,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 70,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.7,
    "dbt": 24.9,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2273 multi-year detections in cell",
      "-12.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.68\u00b0N, 84.04\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00218",
    "latitude": 21.6767,
    "longitude": 84.0385,
    "region": "Registered Industrial Facility #6593",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 303.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.8,
    "dbt": 16.2,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2536 multi-year detections in cell",
      "-12.4km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #6593",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00219",
    "latitude": 21.676,
    "longitude": 84.042,
    "region": "India Point (21.68\u00b0N, 84.04\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 303.6,
    "confidence": 74,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 74,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.8,
    "dbt": 16.4,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+512 multi-year detections in cell",
      "-12.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.68\u00b0N, 84.04\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00220",
    "latitude": 21.6778,
    "longitude": 84.0388,
    "region": "Registered Industrial Facility #6593",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 311.7,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 23.6,
    "acq_date": "2026-09-06",
    "acq_time": "2046 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2536 multi-year detections in cell",
      "-12.4km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #6593",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00221",
    "latitude": 20.9705,
    "longitude": 86.0125,
    "region": "India Point (20.97\u00b0N, 86.01\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 349.7,
    "confidence": 74,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 74,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 53,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 13.1,
    "dbt": 63.0,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+826 multi-year detections in cell",
      "-11.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 86.01\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00222",
    "latitude": 20.9657,
    "longitude": 86.0059,
    "region": "India Point (20.97\u00b0N, 86.01\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 333.9,
    "confidence": 70,
    "classification": "UNKNOWN",
    "classificationConfidence": 70,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 45,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 11.3,
    "dbt": 48.1,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 86.01\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00223",
    "latitude": 21.5757,
    "longitude": 82.0222,
    "region": "India Point (21.58\u00b0N, 82.02\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 307.3,
    "confidence": 70,
    "classification": "UNKNOWN",
    "classificationConfidence": 70,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 17.5,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.58\u00b0N, 82.02\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00224",
    "latitude": 20.8901,
    "longitude": 84.9804,
    "region": "India Point (20.89\u00b0N, 84.98\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 304.5,
    "confidence": 81,
    "classification": "FOREST",
    "classificationConfidence": 81,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.2,
    "dbt": 18.3,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (20.89\u00b0N, 84.98\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00225",
    "latitude": 20.8649,
    "longitude": 84.9868,
    "region": "India Point (20.86\u00b0N, 84.99\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 321.4,
    "confidence": 88,
    "classification": "FOREST",
    "classificationConfidence": 88,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.7,
    "dbt": 34.9,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (20.86\u00b0N, 84.99\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00226",
    "latitude": 20.8639,
    "longitude": 84.9912,
    "region": "India Point (20.86\u00b0N, 84.99\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 309.7,
    "confidence": 88,
    "classification": "FOREST",
    "classificationConfidence": 88,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.7,
    "dbt": 23.0,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (20.86\u00b0N, 84.99\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00227",
    "latitude": 21.486,
    "longitude": 81.7694,
    "region": "India Point (21.49\u00b0N, 81.77\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 307.3,
    "confidence": 76,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 76,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.1,
    "dbt": 18.8,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+629 multi-year detections in cell",
      "-9.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.49\u00b0N, 81.77\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00228",
    "latitude": 21.3751,
    "longitude": 81.6824,
    "region": "India Point (21.38\u00b0N, 81.68\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 306.2,
    "confidence": 66,
    "classification": "UNKNOWN",
    "classificationConfidence": 66,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.2,
    "dbt": 16.7,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.38\u00b0N, 81.68\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00229",
    "latitude": 21.3786,
    "longitude": 81.6413,
    "region": "India Point (21.38\u00b0N, 81.64\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 304.3,
    "confidence": 66,
    "classification": "UNKNOWN",
    "classificationConfidence": 66,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 15.1,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.38\u00b0N, 81.64\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00230",
    "latitude": 21.187,
    "longitude": 81.3912,
    "region": "India Point (21.19\u00b0N, 81.39\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 308.2,
    "confidence": 99,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 17.1,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+-0.07 high built industrial contrast",
      "+1237 multi-year detections in cell",
      "-3.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.19\u00b0N, 81.39\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00231",
    "latitude": 21.1835,
    "longitude": 81.3853,
    "region": "India Point (21.18\u00b0N, 81.39\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 310.8,
    "confidence": 98,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 20.1,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1473 multi-year detections in cell",
      "-3.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.18\u00b0N, 81.39\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00232",
    "latitude": 22.9356,
    "longitude": 69.6994,
    "region": "India Point (22.94\u00b0N, 69.70\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 307.4,
    "confidence": 96,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.0,
    "dbt": 14.2,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+740 multi-year detections in cell",
      "-5.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.94\u00b0N, 69.70\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00233",
    "latitude": 21.2357,
    "longitude": 79.6311,
    "region": "India Point (21.24\u00b0N, 79.63\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 305.6,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.8,
    "dbt": 15.3,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+0.07 high built industrial contrast",
      "+216 multi-year detections in cell",
      "-0.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.24\u00b0N, 79.63\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00234",
    "latitude": 21.3361,
    "longitude": 78.9685,
    "region": "India Point (21.34\u00b0N, 78.97\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 311.6,
    "confidence": 72,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 72,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.9,
    "dbt": 21.8,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+104 multi-year detections in cell",
      "-16.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.34\u00b0N, 78.97\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00235",
    "latitude": 21.2499,
    "longitude": 79.2097,
    "region": "India Point (21.25\u00b0N, 79.21\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 309.0,
    "confidence": 85,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 85,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.8,
    "dbt": 21.3,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+124 multi-year detections in cell",
      "-10.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.25\u00b0N, 79.21\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00236",
    "latitude": 20.6986,
    "longitude": 78.6352,
    "region": "India Point (20.70\u00b0N, 78.64\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 305.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.9,
    "dbt": 14.2,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+86 multi-year detections in cell",
      "-0.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.70\u00b0N, 78.64\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00237",
    "latitude": 21.433,
    "longitude": 72.9773,
    "region": "India Point (21.43\u00b0N, 72.98\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 314.6,
    "confidence": 73,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 73,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.5,
    "dbt": 23.9,
    "acq_date": "2026-09-06",
    "acq_time": "2049 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+78 multi-year detections in cell",
      "-10.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.43\u00b0N, 72.98\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00238",
    "latitude": 24.2353,
    "longitude": 97.2301,
    "region": "India Point (24.24\u00b0N, 97.23\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 338.3,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.7,
    "dbt": 45.3,
    "acq_date": "2026-09-07",
    "acq_time": "620 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.8 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (24.24\u00b0N, 97.23\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00239",
    "latitude": 27.8688,
    "longitude": 96.9256,
    "region": "India Point (27.87\u00b0N, 96.93\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 333.2,
    "confidence": 89,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 89,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.2,
    "dbt": 41.6,
    "acq_date": "2026-09-07",
    "acq_time": "620 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (27.87\u00b0N, 96.93\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00240",
    "latitude": 28.5002,
    "longitude": 97.0252,
    "region": "India Point (28.50\u00b0N, 97.03\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 329.4,
    "confidence": 78,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 78,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.1,
    "dbt": 34.4,
    "acq_date": "2026-09-07",
    "acq_time": "620 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.8 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (28.50\u00b0N, 97.03\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00241",
    "latitude": 28.5755,
    "longitude": 96.9551,
    "region": "India Point (28.58\u00b0N, 96.96\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 326.5,
    "confidence": 91,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 91,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.5,
    "dbt": 32.2,
    "acq_date": "2026-09-07",
    "acq_time": "620 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (28.58\u00b0N, 96.96\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00242",
    "latitude": 9.3109,
    "longitude": 78.7036,
    "region": "India Point (9.31\u00b0N, 78.70\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 337.4,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 23,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.8,
    "dbt": 39.6,
    "acq_date": "2026-09-07",
    "acq_time": "756 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.2 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.31\u00b0N, 78.70\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00243",
    "latitude": 9.1759,
    "longitude": 77.5296,
    "region": "India Point (9.18\u00b0N, 77.53\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 333.7,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 35,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 8.7,
    "dbt": 33.7,
    "acq_date": "2026-09-07",
    "acq_time": "756 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.18\u00b0N, 77.53\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00244",
    "latitude": 9.8492,
    "longitude": 79.022,
    "region": "India Point (9.85\u00b0N, 79.02\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 337.7,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 26,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.4,
    "dbt": 37.9,
    "acq_date": "2026-09-07",
    "acq_time": "756 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.2 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.85\u00b0N, 79.02\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00245",
    "latitude": 9.8528,
    "longitude": 79.0214,
    "region": "India Point (9.85\u00b0N, 79.02\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 332.8,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 25,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.2,
    "dbt": 32.4,
    "acq_date": "2026-09-07",
    "acq_time": "756 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.2 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.85\u00b0N, 79.02\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00246",
    "latitude": 9.6353,
    "longitude": 77.6084,
    "region": "India Point (9.64\u00b0N, 77.61\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 342.8,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 32,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 8.0,
    "dbt": 39.9,
    "acq_date": "2026-09-07",
    "acq_time": "756 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.64\u00b0N, 77.61\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00247",
    "latitude": 9.8457,
    "longitude": 78.1385,
    "region": "India Point (9.85\u00b0N, 78.14\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 334.9,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.7,
    "dbt": 34.3,
    "acq_date": "2026-09-07",
    "acq_time": "756 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.85\u00b0N, 78.14\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00248",
    "latitude": 10.2247,
    "longitude": 77.772,
    "region": "India Point (10.22\u00b0N, 77.77\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 334.7,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 35,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 8.8,
    "dbt": 28.6,
    "acq_date": "2026-09-07",
    "acq_time": "756 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.22\u00b0N, 77.77\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00249",
    "latitude": 11.8368,
    "longitude": 79.6471,
    "region": "India Point (11.84\u00b0N, 79.65\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 330.6,
    "confidence": 86,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.8,
    "dbt": 27.2,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.3 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (11.84\u00b0N, 79.65\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00250",
    "latitude": 12.9629,
    "longitude": 76.3212,
    "region": "India Point (12.96\u00b0N, 76.32\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 331.9,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.3,
    "dbt": 34.4,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (12.96\u00b0N, 76.32\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00251",
    "latitude": 13.3885,
    "longitude": 78.0638,
    "region": "India Point (13.39\u00b0N, 78.06\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 332.8,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.0,
    "dbt": 26.4,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.2 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (13.39\u00b0N, 78.06\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00252",
    "latitude": 13.5478,
    "longitude": 78.4818,
    "region": "India Point (13.55\u00b0N, 78.48\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 334.2,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.4,
    "dbt": 29.4,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.2 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (13.55\u00b0N, 78.48\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00253",
    "latitude": 14.046,
    "longitude": 80.1319,
    "region": "India Point (14.05\u00b0N, 80.13\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 341.1,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 27,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.6,
    "dbt": 35.2,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.3 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.05\u00b0N, 80.13\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00254",
    "latitude": 13.7313,
    "longitude": 77.5044,
    "region": "India Point (13.73\u00b0N, 77.50\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 334.5,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 29,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 7.2,
    "dbt": 28.4,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (13.73\u00b0N, 77.50\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00255",
    "latitude": 13.6281,
    "longitude": 76.7033,
    "region": "India Point (13.63\u00b0N, 76.70\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 339.6,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.5,
    "dbt": 40.7,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (13.63\u00b0N, 76.70\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00256",
    "latitude": 14.411,
    "longitude": 80.1178,
    "region": "India Point (14.41\u00b0N, 80.12\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 335.9,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.3,
    "dbt": 29.8,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.3 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.41\u00b0N, 80.12\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00257",
    "latitude": 13.868,
    "longitude": 75.6541,
    "region": "India Point (13.87\u00b0N, 75.65\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 342.3,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 24,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.9,
    "dbt": 42.9,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.0 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (13.87\u00b0N, 75.65\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00258",
    "latitude": 14.7763,
    "longitude": 79.6534,
    "region": "India Point (14.78\u00b0N, 79.65\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 336.0,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 24,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.0,
    "dbt": 31.2,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.3 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.78\u00b0N, 79.65\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00259",
    "latitude": 15.0153,
    "longitude": 79.7018,
    "region": "India Point (15.02\u00b0N, 79.70\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 335.5,
    "confidence": 86,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 22,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.4,
    "dbt": 34.2,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.3 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (15.02\u00b0N, 79.70\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00260",
    "latitude": 15.3481,
    "longitude": 79.4176,
    "region": "India Point (15.35\u00b0N, 79.42\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 336.9,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.0,
    "dbt": 32.2,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.3 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (15.35\u00b0N, 79.42\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00261",
    "latitude": 15.1816,
    "longitude": 76.6696,
    "region": "India Point (15.18\u00b0N, 76.67\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 336.0,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 28,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 6.9,
    "dbt": 34.1,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+-0.16 high built industrial contrast",
      "+296 multi-year detections in cell",
      "-0.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.18\u00b0N, 76.67\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00262",
    "latitude": 15.5224,
    "longitude": 78.596,
    "region": "India Point (15.52\u00b0N, 78.60\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 330.5,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 18,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.4,
    "dbt": 32.4,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.2 peak diurnal clearing",
      "3 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (15.52\u00b0N, 78.60\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00263",
    "latitude": 16.2048,
    "longitude": 79.9392,
    "region": "India Point (16.20\u00b0N, 79.94\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 331.4,
    "confidence": 86,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 0.8,
    "dbt": 31.7,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.3 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (16.20\u00b0N, 79.94\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00264",
    "latitude": 16.71,
    "longitude": 80.8655,
    "region": "India Point (16.71\u00b0N, 80.87\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 333.0,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.8,
    "dbt": 34.0,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (16.71\u00b0N, 80.87\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00265",
    "latitude": 16.7095,
    "longitude": 80.8619,
    "region": "India Point (16.71\u00b0N, 80.86\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 331.6,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.2,
    "dbt": 30.9,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (16.71\u00b0N, 80.86\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00266",
    "latitude": 16.8775,
    "longitude": 80.8526,
    "region": "India Point (16.88\u00b0N, 80.85\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 337.1,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.2,
    "dbt": 36.0,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (16.88\u00b0N, 80.85\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00267",
    "latitude": 17.6077,
    "longitude": 83.2028,
    "region": "India Point (17.61\u00b0N, 83.20\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 331.1,
    "confidence": 80,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 80,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 20,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 5.0,
    "dbt": 30.5,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2369 multi-year detections in cell",
      "-8.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (17.61\u00b0N, 83.20\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00268",
    "latitude": 17.6059,
    "longitude": 83.1902,
    "region": "India Point (17.61\u00b0N, 83.19\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 336.4,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.4,
    "dbt": 36.6,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "3 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (17.61\u00b0N, 83.19\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00269",
    "latitude": 17.9135,
    "longitude": 83.4541,
    "region": "India Point (17.91\u00b0N, 83.45\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 331.6,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.6,
    "dbt": 32.6,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (17.91\u00b0N, 83.45\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00270",
    "latitude": 17.648,
    "longitude": 80.6914,
    "region": "India Point (17.65\u00b0N, 80.69\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 333.2,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 18,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.6,
    "dbt": 29.9,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.3 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (17.65\u00b0N, 80.69\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00271",
    "latitude": 17.6455,
    "longitude": 77.6604,
    "region": "India Point (17.65\u00b0N, 77.66\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 333.5,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 29,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 7.3,
    "dbt": 39.0,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (17.65\u00b0N, 77.66\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00272",
    "latitude": 19.0995,
    "longitude": 82.1694,
    "region": "India Point (19.10\u00b0N, 82.17\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 334.7,
    "confidence": 71,
    "classification": "FOREST",
    "classificationConfidence": 71,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 18,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 4.5,
    "dbt": 35.4,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (19.10\u00b0N, 82.17\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00273",
    "latitude": 19.1024,
    "longitude": 82.1648,
    "region": "India Point (19.10\u00b0N, 82.16\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 332.4,
    "confidence": 53,
    "classification": "UNKNOWN",
    "classificationConfidence": 53,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 18,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 4.5,
    "dbt": 32.8,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (19.10\u00b0N, 82.16\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00274",
    "latitude": 18.7193,
    "longitude": 79.5396,
    "region": "India Point (18.72\u00b0N, 79.54\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 330.8,
    "confidence": 87,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 87,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.8,
    "dbt": 27.3,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+393 multi-year detections in cell",
      "-7.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (18.72\u00b0N, 79.54\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00275",
    "latitude": 18.6664,
    "longitude": 79.1124,
    "region": "India Point (18.67\u00b0N, 79.11\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 336.2,
    "confidence": 89,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 89,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.9,
    "dbt": 39.1,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.2 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (18.67\u00b0N, 79.11\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00276",
    "latitude": 20.7868,
    "longitude": 85.2598,
    "region": "India Point (20.79\u00b0N, 85.26\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 333.3,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 31,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 7.8,
    "dbt": 35.7,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2807 multi-year detections in cell",
      "-4.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.79\u00b0N, 85.26\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00277",
    "latitude": 20.7947,
    "longitude": 85.2546,
    "region": "India Point (20.79\u00b0N, 85.25\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 344.7,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 28,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 7.0,
    "dbt": 47.4,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+4951 multi-year detections in cell",
      "-5.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.79\u00b0N, 85.25\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00278",
    "latitude": 20.9502,
    "longitude": 86.0501,
    "region": "Registered Industrial Facility #1801",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 340.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 29,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 7.3,
    "dbt": 44.7,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1148 multi-year detections in cell",
      "-13.9km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #1801",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00279",
    "latitude": 20.9503,
    "longitude": 86.0511,
    "region": "Registered Industrial Facility #1801",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 332.8,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 28,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 7.1,
    "dbt": 36.3,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1148 multi-year detections in cell",
      "-13.9km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #1801",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00280",
    "latitude": 20.9498,
    "longitude": 86.0465,
    "region": "India Point (20.95\u00b0N, 86.05\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 331.1,
    "confidence": 68,
    "classification": "UNKNOWN",
    "classificationConfidence": 68,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 21,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 5.2,
    "dbt": 34.5,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.95\u00b0N, 86.05\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00281",
    "latitude": 20.9633,
    "longitude": 86.0077,
    "region": "India Point (20.96\u00b0N, 86.01\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 348.8,
    "confidence": 72,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 72,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 49,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 12.3,
    "dbt": 52.7,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1954 multi-year detections in cell",
      "-10.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.96\u00b0N, 86.01\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00282",
    "latitude": 20.9682,
    "longitude": 86.0118,
    "region": "India Point (20.97\u00b0N, 86.01\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 341.6,
    "confidence": 82,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 82,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 48,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 12.1,
    "dbt": 44.8,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2314 multi-year detections in cell",
      "-11.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 86.01\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00283",
    "latitude": 20.8625,
    "longitude": 84.9941,
    "region": "India Point (20.86\u00b0N, 84.99\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 333.9,
    "confidence": 88,
    "classification": "FOREST",
    "classificationConfidence": 88,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 4.8,
    "dbt": 37.8,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (20.86\u00b0N, 84.99\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00284",
    "latitude": 20.8621,
    "longitude": 84.9901,
    "region": "India Point (20.86\u00b0N, 84.99\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 340.3,
    "confidence": 85,
    "classification": "FOREST",
    "classificationConfidence": 85,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 4.8,
    "dbt": 44.6,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (20.86\u00b0N, 84.99\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00285",
    "latitude": 20.8712,
    "longitude": 84.9969,
    "region": "India Point (20.87\u00b0N, 85.00\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 341.4,
    "confidence": 63,
    "classification": "UNKNOWN",
    "classificationConfidence": 63,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 18,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 4.4,
    "dbt": 45.7,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.87\u00b0N, 85.00\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00286",
    "latitude": 20.8862,
    "longitude": 84.9829,
    "region": "India Point (20.89\u00b0N, 84.98\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 337.2,
    "confidence": 51,
    "classification": "UNKNOWN",
    "classificationConfidence": 51,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 4.2,
    "dbt": 41.0,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.89\u00b0N, 84.98\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00287",
    "latitude": 20.9682,
    "longitude": 85.1545,
    "region": "India Point (20.97\u00b0N, 85.15\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 341.5,
    "confidence": 63,
    "classification": "UNKNOWN",
    "classificationConfidence": 63,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.8,
    "dbt": 48.1,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 85.15\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00288",
    "latitude": 19.846,
    "longitude": 75.8355,
    "region": "India Point (19.85\u00b0N, 75.84\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 334.3,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 29,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 7.3,
    "dbt": 30.4,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "4 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (19.85\u00b0N, 75.84\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00289",
    "latitude": 21.7416,
    "longitude": 83.8405,
    "region": "India Point (21.74\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 331.8,
    "confidence": 94,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 22,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 5.6,
    "dbt": 33.7,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+227 multi-year detections in cell",
      "-6.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.74\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00290",
    "latitude": 21.7462,
    "longitude": 83.8452,
    "region": "India Point (21.75\u00b0N, 83.85\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 338.0,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 52,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 13.0,
    "dbt": 39.0,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+523 multi-year detections in cell",
      "-6.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.75\u00b0N, 83.85\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00291",
    "latitude": 21.7539,
    "longitude": 83.8442,
    "region": "India Point (21.75\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 340.6,
    "confidence": 80,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 80,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 38,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 9.4,
    "dbt": 42.0,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+168 multi-year detections in cell",
      "-7.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.75\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00292",
    "latitude": 21.7623,
    "longitude": 83.8483,
    "region": "India Point (21.76\u00b0N, 83.85\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 334.6,
    "confidence": 60,
    "classification": "UNKNOWN",
    "classificationConfidence": 60,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 21,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 5.1,
    "dbt": 37.0,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 83.85\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00293",
    "latitude": 21.7555,
    "longitude": 83.8465,
    "region": "India Point (21.76\u00b0N, 83.85\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 333.6,
    "confidence": 71,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 71,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 23,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 5.7,
    "dbt": 35.8,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+456 multi-year detections in cell",
      "-7.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 83.85\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00294",
    "latitude": 21.8007,
    "longitude": 83.8931,
    "region": "India Point (21.80\u00b0N, 83.89\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 336.5,
    "confidence": 62,
    "classification": "UNKNOWN",
    "classificationConfidence": 62,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 26,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 6.5,
    "dbt": 39.1,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.80\u00b0N, 83.89\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00295",
    "latitude": 22.3568,
    "longitude": 82.3037,
    "region": "India Point (22.36\u00b0N, 82.30\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 342.4,
    "confidence": 82,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 82,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 25,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 6.4,
    "dbt": 42.7,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+875 multi-year detections in cell",
      "-13.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.36\u00b0N, 82.30\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00296",
    "latitude": 22.3604,
    "longitude": 82.3031,
    "region": "India Point (22.36\u00b0N, 82.30\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 331.8,
    "confidence": 76,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 76,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 25,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 6.4,
    "dbt": 33.8,
    "acq_date": "2026-09-07",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+448 multi-year detections in cell",
      "-13.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.36\u00b0N, 82.30\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00297",
    "latitude": 29.2903,
    "longitude": 70.9855,
    "region": "India Point (29.29\u00b0N, 70.99\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 331.4,
    "confidence": 86,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 20,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.0,
    "dbt": 25.1,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.7 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (29.29\u00b0N, 70.99\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00298",
    "latitude": 31.9334,
    "longitude": 74.72,
    "region": "India Point (31.93\u00b0N, 74.72\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 333.0,
    "confidence": 100,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.0,
    "dbt": 32.8,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.0 peak diurnal clearing",
      "3 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (31.93\u00b0N, 74.72\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00299",
    "latitude": 32.6515,
    "longitude": 73.675,
    "region": "India Point (32.65\u00b0N, 73.68\u00b0E)",
    "satellite": "VIIRS NOAA-20 (J1)",
    "brightness": 331.4,
    "confidence": 100,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.2,
    "dbt": 27.4,
    "acq_date": "2026-09-07",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.9 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (32.65\u00b0N, 73.68\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-20 (J1) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00300",
    "latitude": 27.8718,
    "longitude": 96.9267,
    "region": "India Point (27.87\u00b0N, 96.93\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 355.9,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 55,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 13.8,
    "dbt": 62.3,
    "acq_date": "2026-09-06",
    "acq_time": "620 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (27.87\u00b0N, 96.93\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00301",
    "latitude": 27.8759,
    "longitude": 96.9236,
    "region": "India Point (27.88\u00b0N, 96.92\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 352.7,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 55,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 13.8,
    "dbt": 59.9,
    "acq_date": "2026-09-06",
    "acq_time": "620 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (27.88\u00b0N, 96.92\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00302",
    "latitude": 27.8751,
    "longitude": 96.9194,
    "region": "India Point (27.88\u00b0N, 96.92\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 330.2,
    "confidence": 78,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 78,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 23,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.6,
    "dbt": 36.9,
    "acq_date": "2026-09-06",
    "acq_time": "620 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.8 peak diurnal clearing",
      "3 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (27.88\u00b0N, 96.92\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00303",
    "latitude": 27.8811,
    "longitude": 96.9255,
    "region": "India Point (27.88\u00b0N, 96.93\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 340.0,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 24,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.9,
    "dbt": 47.1,
    "acq_date": "2026-09-06",
    "acq_time": "620 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (27.88\u00b0N, 96.93\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00304",
    "latitude": 27.8598,
    "longitude": 95.1836,
    "region": "India Point (27.86\u00b0N, 95.18\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 328.0,
    "confidence": 89,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 89,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 1.6,
    "dbt": 38.9,
    "acq_date": "2026-09-06",
    "acq_time": "620 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.7 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (27.86\u00b0N, 95.18\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00305",
    "latitude": 27.8591,
    "longitude": 95.1838,
    "region": "India Point (27.86\u00b0N, 95.18\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 328.4,
    "confidence": 91,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 91,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.2,
    "dbt": 39.4,
    "acq_date": "2026-09-06",
    "acq_time": "620 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.7 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (27.86\u00b0N, 95.18\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00306",
    "latitude": 28.499,
    "longitude": 97.0242,
    "region": "India Point (28.50\u00b0N, 97.02\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 334.3,
    "confidence": 79,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 79,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 20,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.1,
    "dbt": 43.9,
    "acq_date": "2026-09-06",
    "acq_time": "620 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.8 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (28.50\u00b0N, 97.02\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00307",
    "latitude": 8.645,
    "longitude": 78.061,
    "region": "India Point (8.64\u00b0N, 78.06\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 334.3,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.8,
    "dbt": 35.9,
    "acq_date": "2026-09-06",
    "acq_time": "756 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (8.64\u00b0N, 78.06\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00308",
    "latitude": 8.6431,
    "longitude": 78.0615,
    "region": "India Point (8.64\u00b0N, 78.06\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 334.8,
    "confidence": 98,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.6,
    "dbt": 36.6,
    "acq_date": "2026-09-06",
    "acq_time": "756 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (8.64\u00b0N, 78.06\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00309",
    "latitude": 8.6957,
    "longitude": 77.7998,
    "region": "India Point (8.70\u00b0N, 77.80\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 344.6,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 52,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 12.9,
    "dbt": 45.1,
    "acq_date": "2026-09-06",
    "acq_time": "756 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (8.70\u00b0N, 77.80\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00310",
    "latitude": 8.7513,
    "longitude": 77.4449,
    "region": "India Point (8.75\u00b0N, 77.44\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 343.1,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 28,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.9,
    "dbt": 43.8,
    "acq_date": "2026-09-06",
    "acq_time": "756 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (8.75\u00b0N, 77.44\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00311",
    "latitude": 9.2331,
    "longitude": 78.7514,
    "region": "India Point (9.23\u00b0N, 78.75\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 337.4,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.6,
    "dbt": 39.4,
    "acq_date": "2026-09-06",
    "acq_time": "756 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.2 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.23\u00b0N, 78.75\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00312",
    "latitude": 9.6922,
    "longitude": 77.821,
    "region": "India Point (9.69\u00b0N, 77.82\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 340.9,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.6,
    "dbt": 46.6,
    "acq_date": "2026-09-06",
    "acq_time": "756 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.69\u00b0N, 77.82\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00313",
    "latitude": 9.7829,
    "longitude": 77.5169,
    "region": "India Point (9.78\u00b0N, 77.52\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 340.9,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 40,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 10.0,
    "dbt": 51.8,
    "acq_date": "2026-09-06",
    "acq_time": "756 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.78\u00b0N, 77.52\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00314",
    "latitude": 11.1915,
    "longitude": 79.8208,
    "region": "India Point (11.19\u00b0N, 79.82\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 338.0,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 25,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.3,
    "dbt": 44.3,
    "acq_date": "2026-09-06",
    "acq_time": "756 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.3 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (11.19\u00b0N, 79.82\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00315",
    "latitude": 11.7349,
    "longitude": 76.7741,
    "region": "India Point (11.73\u00b0N, 76.77\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 338.0,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 26,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.4,
    "dbt": 42.0,
    "acq_date": "2026-09-06",
    "acq_time": "756 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (11.73\u00b0N, 76.77\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00316",
    "latitude": 14.7657,
    "longitude": 77.0463,
    "region": "India Point (14.77\u00b0N, 77.05\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 346.4,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 23,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.7,
    "dbt": 42.2,
    "acq_date": "2026-09-06",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.77\u00b0N, 77.05\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00317",
    "latitude": 14.901,
    "longitude": 77.5009,
    "region": "India Point (14.90\u00b0N, 77.50\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 342.5,
    "confidence": 98,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 28,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 7.0,
    "dbt": 44.1,
    "acq_date": "2026-09-06",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.90\u00b0N, 77.50\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00318",
    "latitude": 14.6483,
    "longitude": 75.4423,
    "region": "India Point (14.65\u00b0N, 75.44\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 340.8,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 18,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.6,
    "dbt": 44.4,
    "acq_date": "2026-09-06",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.0 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.65\u00b0N, 75.44\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00319",
    "latitude": 15.0858,
    "longitude": 77.3192,
    "region": "India Point (15.09\u00b0N, 77.32\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 341.7,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 28,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 7.0,
    "dbt": 40.8,
    "acq_date": "2026-09-06",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (15.09\u00b0N, 77.32\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00320",
    "latitude": 15.1764,
    "longitude": 76.658,
    "region": "India Point (15.18\u00b0N, 76.66\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 330.3,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.8,
    "dbt": 28.8,
    "acq_date": "2026-09-06",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+-0.33 high built industrial contrast",
      "+1848 multi-year detections in cell",
      "-1.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.18\u00b0N, 76.66\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00321",
    "latitude": 15.1827,
    "longitude": 76.669,
    "region": "India Point (15.18\u00b0N, 76.67\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 335.6,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 18,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.5,
    "dbt": 34.4,
    "acq_date": "2026-09-06",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+-0.16 high built industrial contrast",
      "+296 multi-year detections in cell",
      "-0.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.18\u00b0N, 76.67\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00322",
    "latitude": 17.319,
    "longitude": 82.2528,
    "region": "India Point (17.32\u00b0N, 82.25\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 335.5,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.7,
    "dbt": 37.7,
    "acq_date": "2026-09-06",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (17.32\u00b0N, 82.25\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00323",
    "latitude": 17.6088,
    "longitude": 83.2045,
    "region": "India Point (17.61\u00b0N, 83.20\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 330.7,
    "confidence": 81,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 81,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.7,
    "dbt": 32.8,
    "acq_date": "2026-09-06",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2369 multi-year detections in cell",
      "-8.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (17.61\u00b0N, 83.20\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00324",
    "latitude": 17.2498,
    "longitude": 78.8132,
    "region": "India Point (17.25\u00b0N, 78.81\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 332.6,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.7,
    "dbt": 33.6,
    "acq_date": "2026-09-06",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.2 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (17.25\u00b0N, 78.81\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00325",
    "latitude": 18.3124,
    "longitude": 82.3792,
    "region": "India Point (18.31\u00b0N, 82.38\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 333.5,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.6,
    "dbt": 35.4,
    "acq_date": "2026-09-06",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (18.31\u00b0N, 82.38\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00326",
    "latitude": 19.3345,
    "longitude": 83.4309,
    "region": "Registered Industrial Facility #3657",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 334.6,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.3,
    "dbt": 32.4,
    "acq_date": "2026-09-06",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+34 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #3657",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00327",
    "latitude": 20.5338,
    "longitude": 85.9104,
    "region": "Registered Industrial Facility #1437",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 336.9,
    "confidence": 100,
    "classification": "INDUSTRIAL_ANOMALY",
    "classificationConfidence": 100,
    "risk": "Critical",
    "persistent": false,
    "abnormal": true,
    "historicalFrequency": 15,
    "thermalDeviation": 28,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 7.0,
    "dbt": 44.4,
    "acq_date": "2026-09-06",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #1437",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00328",
    "latitude": 18.7029,
    "longitude": 72.344,
    "region": "India Point (18.70\u00b0N, 72.34\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 327.4,
    "confidence": 100,
    "classification": "OFFSHORE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.7,
    "dbt": 36.5,
    "acq_date": "2026-09-06",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "maritime offshore coordinates",
      "isolated platform flaring signature"
    ],
    "context": [
      {
        "label": "India Point (18.70\u00b0N, 72.34\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00329",
    "latitude": 20.9696,
    "longitude": 86.0164,
    "region": "India Point (20.97\u00b0N, 86.02\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 333.6,
    "confidence": 68,
    "classification": "UNKNOWN",
    "classificationConfidence": 68,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 32,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 7.9,
    "dbt": 37.0,
    "acq_date": "2026-09-06",
    "acq_time": "758 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 86.02\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00330",
    "latitude": 22.7898,
    "longitude": 86.1983,
    "region": "India Point (22.79\u00b0N, 86.20\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 330.2,
    "confidence": 98,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.8,
    "dbt": 35.0,
    "acq_date": "2026-09-06",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2989 multi-year detections in cell",
      "-6.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.79\u00b0N, 86.20\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00331",
    "latitude": 22.3574,
    "longitude": 82.3036,
    "region": "India Point (22.36\u00b0N, 82.30\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 340.2,
    "confidence": 81,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 81,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 28,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 7.0,
    "dbt": 41.3,
    "acq_date": "2026-09-06",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+875 multi-year detections in cell",
      "-13.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.36\u00b0N, 82.30\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00332",
    "latitude": 22.3607,
    "longitude": 82.3031,
    "region": "India Point (22.36\u00b0N, 82.30\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 335.2,
    "confidence": 74,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 74,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.2,
    "dbt": 37.7,
    "acq_date": "2026-09-06",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+448 multi-year detections in cell",
      "-13.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.36\u00b0N, 82.30\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00333",
    "latitude": 21.1048,
    "longitude": 72.647,
    "region": "India Point (21.10\u00b0N, 72.65\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 335.0,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 28,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 6.9,
    "dbt": 40.3,
    "acq_date": "2026-09-06",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+-0.45 high built industrial contrast",
      "+4906 multi-year detections in cell",
      "-1.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.10\u00b0N, 72.65\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00334",
    "latitude": 21.1025,
    "longitude": 72.6356,
    "region": "India Point (21.10\u00b0N, 72.64\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 335.2,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 30,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 7.5,
    "dbt": 43.3,
    "acq_date": "2026-09-06",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+-0.38 high built industrial contrast",
      "+1809 multi-year detections in cell",
      "-2.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.10\u00b0N, 72.64\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00335",
    "latitude": 24.1597,
    "longitude": 82.5654,
    "region": "India Point (24.16\u00b0N, 82.57\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 336.0,
    "confidence": 90,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 90,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.4,
    "dbt": 42.0,
    "acq_date": "2026-09-06",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+128 multi-year detections in cell",
      "-8.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (24.16\u00b0N, 82.57\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00336",
    "latitude": 23.6333,
    "longitude": 70.44,
    "region": "India Point (23.63\u00b0N, 70.44\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 335.4,
    "confidence": 86,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.1,
    "dbt": 39.5,
    "acq_date": "2026-09-06",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.7 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (23.63\u00b0N, 70.44\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00337",
    "latitude": 25.7085,
    "longitude": 73.5809,
    "region": "India Point (25.71\u00b0N, 73.58\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 331.8,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.5,
    "dbt": 33.4,
    "acq_date": "2026-09-06",
    "acq_time": "801 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.9 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (25.71\u00b0N, 73.58\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00338",
    "latitude": 26.6397,
    "longitude": 72.2636,
    "region": "India Point (26.64\u00b0N, 72.26\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 339.8,
    "confidence": 89,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 89,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.9,
    "dbt": 37.5,
    "acq_date": "2026-09-06",
    "acq_time": "803 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.9 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (26.64\u00b0N, 72.26\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00339",
    "latitude": 30.8377,
    "longitude": 72.1695,
    "region": "India Point (30.84\u00b0N, 72.17\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 331.9,
    "confidence": 100,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.4,
    "dbt": 33.4,
    "acq_date": "2026-09-06",
    "acq_time": "803 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.9 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (30.84\u00b0N, 72.17\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00340",
    "latitude": 31.2036,
    "longitude": 72.1606,
    "region": "India Point (31.20\u00b0N, 72.16\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 330.8,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 1.2,
    "dbt": 29.1,
    "acq_date": "2026-09-06",
    "acq_time": "803 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.9 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (31.20\u00b0N, 72.16\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00341",
    "latitude": 37.0594,
    "longitude": 80.2586,
    "region": "India Point (37.06\u00b0N, 80.26\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 330.2,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 1.9,
    "dbt": 33.5,
    "acq_date": "2026-09-06",
    "acq_time": "805 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (37.06\u00b0N, 80.26\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00342",
    "latitude": 30.0661,
    "longitude": 96.9771,
    "region": "Registered Industrial Facility #17804",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 301.8,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 17.2,
    "acq_date": "2026-09-06",
    "acq_time": "1843 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+379 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #17804",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00343",
    "latitude": 27.3771,
    "longitude": 95.3339,
    "region": "Registered Industrial Facility #9317",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 307.8,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 2,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.5,
    "dbt": 22.3,
    "acq_date": "2026-09-06",
    "acq_time": "1845 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+165 multi-year detections in cell",
      "-8.3km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #9317",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00344",
    "latitude": 27.3766,
    "longitude": 95.3338,
    "region": "Registered Industrial Facility #9317",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 307.7,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.0,
    "dbt": 22.1,
    "acq_date": "2026-09-06",
    "acq_time": "1845 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+165 multi-year detections in cell",
      "-8.3km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #9317",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00345",
    "latitude": 33.6864,
    "longitude": 72.7112,
    "region": "India Point (33.69\u00b0N, 72.71\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 307.0,
    "confidence": 89,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 89,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.8,
    "dbt": 14.2,
    "acq_date": "2026-09-06",
    "acq_time": "2025 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+165 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (33.69\u00b0N, 72.71\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00346",
    "latitude": 32.5738,
    "longitude": 72.5613,
    "region": "Registered Industrial Facility #7814",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 307.1,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.3,
    "dbt": 13.7,
    "acq_date": "2026-09-06",
    "acq_time": "2025 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+388 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #7814",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00347",
    "latitude": 27.6028,
    "longitude": 95.4007,
    "region": "India Point (27.60\u00b0N, 95.40\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 302.8,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.7,
    "dbt": 17.2,
    "acq_date": "2026-09-06",
    "acq_time": "2025 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+262 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (27.60\u00b0N, 95.40\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00348",
    "latitude": 27.4594,
    "longitude": 95.4756,
    "region": "India Point (27.46\u00b0N, 95.48\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 301.8,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 2,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.5,
    "dbt": 17.0,
    "acq_date": "2026-09-06",
    "acq_time": "2025 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+556 multi-year detections in cell",
      "-14.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (27.46\u00b0N, 95.48\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00349",
    "latitude": 27.3204,
    "longitude": 95.2675,
    "region": "India Point (27.32\u00b0N, 95.27\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 308.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.0,
    "dbt": 23.3,
    "acq_date": "2026-09-06",
    "acq_time": "2025 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+134 multi-year detections in cell",
      "-14.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (27.32\u00b0N, 95.27\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00350",
    "latitude": 27.3144,
    "longitude": 95.2655,
    "region": "India Point (27.31\u00b0N, 95.27\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 304.1,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 1,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.4,
    "dbt": 18.4,
    "acq_date": "2026-09-06",
    "acq_time": "2025 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+368 multi-year detections in cell",
      "-14.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (27.31\u00b0N, 95.27\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00351",
    "latitude": 29.4767,
    "longitude": 76.8551,
    "region": "India Point (29.48\u00b0N, 76.86\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 333.3,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 40.9,
    "acq_date": "2026-09-06",
    "acq_time": "2025 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+135 multi-year detections in cell",
      "-7.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (29.48\u00b0N, 76.86\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00352",
    "latitude": 29.4762,
    "longitude": 76.8592,
    "region": "Registered Industrial Facility #6268",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 304.7,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 12.0,
    "acq_date": "2026-09-06",
    "acq_time": "2025 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+346 multi-year detections in cell",
      "-7.2km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #6268",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00353",
    "latitude": 28.3454,
    "longitude": 77.2282,
    "region": "India Point (28.35\u00b0N, 77.23\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 313.8,
    "confidence": 73,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 73,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.7,
    "dbt": 21.9,
    "acq_date": "2026-09-06",
    "acq_time": "2025 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+44 multi-year detections in cell",
      "-11.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (28.35\u00b0N, 77.23\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00354",
    "latitude": 24.206,
    "longitude": 82.709,
    "region": "India Point (24.21\u00b0N, 82.71\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 301.0,
    "confidence": 94,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.7,
    "dbt": 23.5,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+406 multi-year detections in cell",
      "-8.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (24.21\u00b0N, 82.71\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00355",
    "latitude": 24.2027,
    "longitude": 82.7083,
    "region": "India Point (24.20\u00b0N, 82.71\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 300.6,
    "confidence": 86,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 2,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.5,
    "dbt": 23.5,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+39 multi-year detections in cell",
      "-8.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (24.20\u00b0N, 82.71\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00356",
    "latitude": 24.1981,
    "longitude": 82.7153,
    "region": "India Point (24.20\u00b0N, 82.72\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 306.5,
    "confidence": 98,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.1,
    "dbt": 30.3,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+30 multi-year detections in cell",
      "-7.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (24.20\u00b0N, 82.72\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00357",
    "latitude": 24.1831,
    "longitude": 82.6603,
    "region": "India Point (24.18\u00b0N, 82.66\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 304.1,
    "confidence": 98,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.0,
    "dbt": 23.1,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+164 multi-year detections in cell",
      "-7.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (24.18\u00b0N, 82.66\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00358",
    "latitude": 24.1823,
    "longitude": 82.6442,
    "region": "India Point (24.18\u00b0N, 82.64\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 304.7,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 0.7,
    "dbt": 22.2,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 2.0 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (24.18\u00b0N, 82.64\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00359",
    "latitude": 24.1613,
    "longitude": 82.5642,
    "region": "India Point (24.16\u00b0N, 82.56\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 317.1,
    "confidence": 71,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 71,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 35.2,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+89 multi-year detections in cell",
      "-9.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (24.16\u00b0N, 82.56\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00360",
    "latitude": 24.7639,
    "longitude": 74.6069,
    "region": "Registered Industrial Facility #872",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 301.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.0,
    "dbt": 22.9,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.10 high built industrial contrast",
      "+1475 multi-year detections in cell",
      "-0.3km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #872",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00361",
    "latitude": 23.1671,
    "longitude": 82.3408,
    "region": "India Point (23.17\u00b0N, 82.34\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 325.8,
    "confidence": 66,
    "classification": "UNKNOWN",
    "classificationConfidence": 66,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.9,
    "dbt": 34.0,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (23.17\u00b0N, 82.34\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00362",
    "latitude": 23.1665,
    "longitude": 82.3447,
    "region": "India Point (23.17\u00b0N, 82.34\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 316.5,
    "confidence": 74,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 74,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.9,
    "dbt": 25.7,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+971 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (23.17\u00b0N, 82.34\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00363",
    "latitude": 23.1644,
    "longitude": 82.3363,
    "region": "India Point (23.16\u00b0N, 82.34\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 322.7,
    "confidence": 69,
    "classification": "UNKNOWN",
    "classificationConfidence": 69,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.4,
    "dbt": 31.5,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (23.16\u00b0N, 82.34\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00364",
    "latitude": 23.1638,
    "longitude": 82.3402,
    "region": "India Point (23.16\u00b0N, 82.34\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 321.4,
    "confidence": 67,
    "classification": "UNKNOWN",
    "classificationConfidence": 67,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 30.4,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (23.16\u00b0N, 82.34\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00365",
    "latitude": 22.3301,
    "longitude": 82.6064,
    "region": "India Point (22.33\u00b0N, 82.61\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 320.2,
    "confidence": 79,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 79,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.5,
    "dbt": 29.0,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1752 multi-year detections in cell",
      "-8.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.33\u00b0N, 82.61\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00366",
    "latitude": 22.361,
    "longitude": 82.3008,
    "region": "India Point (22.36\u00b0N, 82.30\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 313.2,
    "confidence": 72,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 72,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.3,
    "dbt": 21.5,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+589 multi-year detections in cell",
      "-13.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.36\u00b0N, 82.30\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00367",
    "latitude": 22.3172,
    "longitude": 82.5596,
    "region": "India Point (22.32\u00b0N, 82.56\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 308.0,
    "confidence": 99,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.0,
    "dbt": 20.0,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+110 multi-year detections in cell",
      "-4.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.32\u00b0N, 82.56\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00368",
    "latitude": 22.357,
    "longitude": 82.304,
    "region": "India Point (22.36\u00b0N, 82.30\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 333.4,
    "confidence": 81,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 81,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.3,
    "dbt": 39.9,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+875 multi-year detections in cell",
      "-13.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.36\u00b0N, 82.30\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00369",
    "latitude": 22.3576,
    "longitude": 82.3002,
    "region": "Registered Industrial Facility #8263",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 311.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.3,
    "dbt": 21.0,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+341 multi-year detections in cell",
      "-13.4km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #8263",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00370",
    "latitude": 21.8598,
    "longitude": 83.9684,
    "region": "India Point (21.86\u00b0N, 83.97\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 305.2,
    "confidence": 80,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 80,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.0,
    "dbt": 15.6,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+575 multi-year detections in cell",
      "-9.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.86\u00b0N, 83.97\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00371",
    "latitude": 21.9868,
    "longitude": 83.2336,
    "region": "India Point (21.99\u00b0N, 83.23\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 307.6,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.3,
    "dbt": 18.4,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.17 high built industrial contrast",
      "+707 multi-year detections in cell",
      "-0.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.99\u00b0N, 83.23\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00372",
    "latitude": 21.9833,
    "longitude": 83.2329,
    "region": "Registered Industrial Facility #9349",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 312.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.0,
    "dbt": 22.3,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.22 high built industrial contrast",
      "+1056 multi-year detections in cell",
      "-0.1km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #9349",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00373",
    "latitude": 21.9225,
    "longitude": 83.3499,
    "region": "India Point (21.92\u00b0N, 83.35\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 303.6,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 2,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.5,
    "dbt": 19.7,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+5001 multi-year detections in cell",
      "-7.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.92\u00b0N, 83.35\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00374",
    "latitude": 21.8261,
    "longitude": 83.9003,
    "region": "India Point (21.83\u00b0N, 83.90\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 307.1,
    "confidence": 58,
    "classification": "UNKNOWN",
    "classificationConfidence": 58,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.2,
    "dbt": 16.1,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.83\u00b0N, 83.90\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00375",
    "latitude": 21.919,
    "longitude": 83.3492,
    "region": "India Point (21.92\u00b0N, 83.35\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 299.8,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 2,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.4,
    "dbt": 18.8,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+3121 multi-year detections in cell",
      "-7.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.92\u00b0N, 83.35\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00376",
    "latitude": 21.8792,
    "longitude": 83.5569,
    "region": "India Point (21.88\u00b0N, 83.56\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 309.6,
    "confidence": 76,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 76,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 18.7,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1980 multi-year detections in cell",
      "-16.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.88\u00b0N, 83.56\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00377",
    "latitude": 21.8755,
    "longitude": 83.4954,
    "region": "Registered Industrial Facility #14870",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 314.3,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.6,
    "dbt": 23.3,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1317 multi-year detections in cell",
      "-13.8km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #14870",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00378",
    "latitude": 21.802,
    "longitude": 83.891,
    "region": "India Point (21.80\u00b0N, 83.89\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 326.1,
    "confidence": 66,
    "classification": "UNKNOWN",
    "classificationConfidence": 66,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 18,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 4.5,
    "dbt": 34.9,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.80\u00b0N, 83.89\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00379",
    "latitude": 22.0044,
    "longitude": 82.6674,
    "region": "India Point (22.00\u00b0N, 82.67\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 310.0,
    "confidence": 68,
    "classification": "UNKNOWN",
    "classificationConfidence": 68,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.1,
    "dbt": 18.4,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (22.00\u00b0N, 82.67\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00380",
    "latitude": 22.0037,
    "longitude": 82.6713,
    "region": "India Point (22.00\u00b0N, 82.67\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 311.4,
    "confidence": 72,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 72,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.1,
    "dbt": 19.5,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2072 multi-year detections in cell",
      "-10.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.00\u00b0N, 82.67\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00381",
    "latitude": 21.7678,
    "longitude": 84.0199,
    "region": "India Point (21.77\u00b0N, 84.02\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 302.8,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.0,
    "dbt": 15.3,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1640 multi-year detections in cell",
      "-5.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.77\u00b0N, 84.02\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00382",
    "latitude": 21.7643,
    "longitude": 84.0192,
    "region": "Registered Industrial Facility #5368",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 303.3,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 16.5,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2092 multi-year detections in cell",
      "-6.1km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #5368",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00383",
    "latitude": 21.7563,
    "longitude": 84.0221,
    "region": "India Point (21.76\u00b0N, 84.02\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 304.5,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.4,
    "dbt": 17.6,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1179 multi-year detections in cell",
      "-6.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 84.02\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00384",
    "latitude": 21.762,
    "longitude": 83.8469,
    "region": "India Point (21.76\u00b0N, 83.85\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 321.7,
    "confidence": 69,
    "classification": "UNKNOWN",
    "classificationConfidence": 69,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 4.3,
    "dbt": 30.1,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 83.85\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00385",
    "latitude": 21.7612,
    "longitude": 83.8512,
    "region": "India Point (21.76\u00b0N, 83.85\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 314.9,
    "confidence": 65,
    "classification": "UNKNOWN",
    "classificationConfidence": 65,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.3,
    "dbt": 23.4,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 83.85\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00386",
    "latitude": 21.7592,
    "longitude": 83.8418,
    "region": "India Point (21.76\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 309.9,
    "confidence": 78,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 78,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.3,
    "dbt": 18.5,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+984 multi-year detections in cell",
      "-8.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00387",
    "latitude": 21.7549,
    "longitude": 83.8455,
    "region": "India Point (21.75\u00b0N, 83.85\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 328.9,
    "confidence": 82,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 82,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.3,
    "dbt": 36.8,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+168 multi-year detections in cell",
      "-7.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.75\u00b0N, 83.85\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00388",
    "latitude": 21.7556,
    "longitude": 83.8411,
    "region": "India Point (21.76\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 317.8,
    "confidence": 85,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 85,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.3,
    "dbt": 26.1,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+701 multi-year detections in cell",
      "-7.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00389",
    "latitude": 21.76,
    "longitude": 83.844,
    "region": "India Point (21.76\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 310.4,
    "confidence": 82,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 82,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.2,
    "dbt": 18.9,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1521 multi-year detections in cell",
      "-8.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00390",
    "latitude": 21.7565,
    "longitude": 83.8432,
    "region": "India Point (21.76\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 333.6,
    "confidence": 82,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 82,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.2,
    "dbt": 40.8,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+825 multi-year detections in cell",
      "-7.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00391",
    "latitude": 21.753,
    "longitude": 83.8425,
    "region": "India Point (21.75\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 320.3,
    "confidence": 94,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.1,
    "dbt": 28.7,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+315 multi-year detections in cell",
      "-7.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.75\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00392",
    "latitude": 21.7494,
    "longitude": 83.8417,
    "region": "India Point (21.75\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 341.2,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.1,
    "dbt": 48.3,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+697 multi-year detections in cell",
      "-7.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.75\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00393",
    "latitude": 21.7487,
    "longitude": 83.8461,
    "region": "India Point (21.75\u00b0N, 83.85\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 306.9,
    "confidence": 62,
    "classification": "UNKNOWN",
    "classificationConfidence": 62,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 4.1,
    "dbt": 15.7,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.75\u00b0N, 83.85\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00394",
    "latitude": 21.7459,
    "longitude": 83.841,
    "region": "India Point (21.75\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 334.8,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.0,
    "dbt": 42.9,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+680 multi-year detections in cell",
      "-6.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.75\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00395",
    "latitude": 21.7423,
    "longitude": 83.8403,
    "region": "India Point (21.74\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 330.8,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.0,
    "dbt": 38.8,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+227 multi-year detections in cell",
      "-6.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.74\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00396",
    "latitude": 21.7416,
    "longitude": 83.8446,
    "region": "India Point (21.74\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 306.6,
    "confidence": 93,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 93,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.0,
    "dbt": 15.2,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+60 multi-year detections in cell",
      "-6.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.74\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00397",
    "latitude": 21.738,
    "longitude": 83.8439,
    "region": "India Point (21.74\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 309.6,
    "confidence": 80,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 80,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.0,
    "dbt": 18.2,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+110 multi-year detections in cell",
      "-5.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.74\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00398",
    "latitude": 21.6809,
    "longitude": 84.0408,
    "region": "India Point (21.68\u00b0N, 84.04\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 311.4,
    "confidence": 71,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 71,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.3,
    "dbt": 20.1,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2273 multi-year detections in cell",
      "-12.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.68\u00b0N, 84.04\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00399",
    "latitude": 21.6774,
    "longitude": 84.04,
    "region": "India Point (21.68\u00b0N, 84.04\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 316.3,
    "confidence": 71,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 71,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.3,
    "dbt": 25.3,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+512 multi-year detections in cell",
      "-12.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.68\u00b0N, 84.04\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00400",
    "latitude": 21.8011,
    "longitude": 82.0403,
    "region": "India Point (21.80\u00b0N, 82.04\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 310.0,
    "confidence": 65,
    "classification": "UNKNOWN",
    "classificationConfidence": 65,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 19.8,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.80\u00b0N, 82.04\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00401",
    "latitude": 21.7302,
    "longitude": 82.2159,
    "region": "India Point (21.73\u00b0N, 82.22\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 305.9,
    "confidence": 66,
    "classification": "UNKNOWN",
    "classificationConfidence": 66,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.1,
    "dbt": 14.2,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.73\u00b0N, 82.22\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00402",
    "latitude": 20.9701,
    "longitude": 86.0125,
    "region": "India Point (20.97\u00b0N, 86.01\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 323.3,
    "confidence": 77,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 77,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 26,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 6.4,
    "dbt": 33.7,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+826 multi-year detections in cell",
      "-11.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 86.01\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00403",
    "latitude": 20.9661,
    "longitude": 86.0116,
    "region": "India Point (20.97\u00b0N, 86.01\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 326.2,
    "confidence": 85,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 85,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.8,
    "dbt": 35.9,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2314 multi-year detections in cell",
      "-11.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 86.01\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00404",
    "latitude": 20.9628,
    "longitude": 86.0069,
    "region": "India Point (20.96\u00b0N, 86.01\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 338.9,
    "confidence": 83,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 83,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.8,
    "dbt": 48.3,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1954 multi-year detections in cell",
      "-10.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.96\u00b0N, 86.01\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00405",
    "latitude": 20.9621,
    "longitude": 86.0107,
    "region": "India Point (20.96\u00b0N, 86.01\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 312.4,
    "confidence": 77,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 77,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.8,
    "dbt": 22.1,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+411 multi-year detections in cell",
      "-10.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.96\u00b0N, 86.01\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00406",
    "latitude": 21.6214,
    "longitude": 81.793,
    "region": "Registered Industrial Facility #26613",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 306.7,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.7,
    "dbt": 16.3,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+116 multi-year detections in cell",
      "-7.8km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #26613",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00407",
    "latitude": 21.5764,
    "longitude": 82.0226,
    "region": "Registered Industrial Facility #10790",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 310.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.6,
    "dbt": 17.7,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+577 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #10790",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00408",
    "latitude": 21.5443,
    "longitude": 81.946,
    "region": "Registered Industrial Facility #3558",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 306.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.2,
    "dbt": 15.1,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+404 multi-year detections in cell",
      "-14.4km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #3558",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00409",
    "latitude": 21.5606,
    "longitude": 81.7546,
    "region": "India Point (21.56\u00b0N, 81.75\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 306.0,
    "confidence": 62,
    "classification": "UNKNOWN",
    "classificationConfidence": 62,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 0.8,
    "dbt": 15.2,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.56\u00b0N, 81.75\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00410",
    "latitude": 21.793,
    "longitude": 80.0182,
    "region": "Registered Industrial Facility #15454",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 311.2,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.7,
    "dbt": 20.1,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+161 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #15454",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00411",
    "latitude": 21.7897,
    "longitude": 80.0176,
    "region": "India Point (21.79\u00b0N, 80.02\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 308.7,
    "confidence": 86,
    "classification": "FOREST",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 0.7,
    "dbt": 17.6,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (21.79\u00b0N, 80.02\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00412",
    "latitude": 21.4862,
    "longitude": 81.7678,
    "region": "India Point (21.49\u00b0N, 81.77\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 309.7,
    "confidence": 68,
    "classification": "UNKNOWN",
    "classificationConfidence": 68,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 0.8,
    "dbt": 18.0,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.49\u00b0N, 81.77\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00413",
    "latitude": 20.8889,
    "longitude": 84.9813,
    "region": "Registered Industrial Facility #1369",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 313.5,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.5,
    "dbt": 22.5,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1546 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #1369",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00414",
    "latitude": 20.8851,
    "longitude": 84.9805,
    "region": "India Point (20.89\u00b0N, 84.98\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 308.0,
    "confidence": 64,
    "classification": "UNKNOWN",
    "classificationConfidence": 64,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.5,
    "dbt": 17.2,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.89\u00b0N, 84.98\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00415",
    "latitude": 20.8671,
    "longitude": 84.9922,
    "region": "India Point (20.87\u00b0N, 84.99\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 309.1,
    "confidence": 62,
    "classification": "UNKNOWN",
    "classificationConfidence": 62,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.8,
    "dbt": 18.0,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.87\u00b0N, 84.99\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00416",
    "latitude": 20.8643,
    "longitude": 84.9864,
    "region": "India Point (20.86\u00b0N, 84.99\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 318.6,
    "confidence": 64,
    "classification": "UNKNOWN",
    "classificationConfidence": 64,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.2,
    "dbt": 28.0,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.86\u00b0N, 84.99\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00417",
    "latitude": 20.8633,
    "longitude": 84.9915,
    "region": "India Point (20.86\u00b0N, 84.99\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 316.2,
    "confidence": 64,
    "classification": "UNKNOWN",
    "classificationConfidence": 64,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.3,
    "dbt": 25.1,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.86\u00b0N, 84.99\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00418",
    "latitude": 20.7949,
    "longitude": 85.2531,
    "region": "India Point (20.79\u00b0N, 85.25\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 339.3,
    "confidence": 98,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 38,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 9.5,
    "dbt": 48.8,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+4951 multi-year detections in cell",
      "-5.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.79\u00b0N, 85.25\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00419",
    "latitude": 20.7852,
    "longitude": 85.2619,
    "region": "India Point (20.79\u00b0N, 85.26\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 307.1,
    "confidence": 98,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.3,
    "dbt": 16.8,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2386 multi-year detections in cell",
      "-4.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.79\u00b0N, 85.26\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00420",
    "latitude": 20.759,
    "longitude": 85.2941,
    "region": "India Point (20.76\u00b0N, 85.29\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 310.1,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 20,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 5.0,
    "dbt": 19.6,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.22 high built industrial contrast",
      "+642 multi-year detections in cell",
      "-0.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.76\u00b0N, 85.29\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00421",
    "latitude": 21.3779,
    "longitude": 81.6821,
    "region": "India Point (21.38\u00b0N, 81.68\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 309.0,
    "confidence": 68,
    "classification": "UNKNOWN",
    "classificationConfidence": 68,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.2,
    "dbt": 19.7,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.38\u00b0N, 81.68\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00422",
    "latitude": 21.3752,
    "longitude": 81.6777,
    "region": "India Point (21.38\u00b0N, 81.68\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 302.4,
    "confidence": 68,
    "classification": "UNKNOWN",
    "classificationConfidence": 68,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.3,
    "dbt": 20.4,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.38\u00b0N, 81.68\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00423",
    "latitude": 21.3745,
    "longitude": 81.6814,
    "region": "India Point (21.37\u00b0N, 81.68\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 303.6,
    "confidence": 68,
    "classification": "UNKNOWN",
    "classificationConfidence": 68,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.2,
    "dbt": 19.1,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.37\u00b0N, 81.68\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00424",
    "latitude": 21.3706,
    "longitude": 81.6846,
    "region": "India Point (21.37\u00b0N, 81.68\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 303.3,
    "confidence": 72,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 72,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.2,
    "dbt": 19.9,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+772 multi-year detections in cell",
      "-16.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.37\u00b0N, 81.68\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00425",
    "latitude": 21.3444,
    "longitude": 81.665,
    "region": "India Point (21.34\u00b0N, 81.67\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 305.2,
    "confidence": 73,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 73,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.1,
    "dbt": 19.4,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1000 multi-year detections in cell",
      "-14.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.34\u00b0N, 81.67\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00426",
    "latitude": 20.5332,
    "longitude": 85.9088,
    "region": "India Point (20.53\u00b0N, 85.91\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 306.9,
    "confidence": 67,
    "classification": "UNKNOWN",
    "classificationConfidence": 67,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.8,
    "dbt": 18.1,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.53\u00b0N, 85.91\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00427",
    "latitude": 21.1926,
    "longitude": 81.3916,
    "region": "India Point (21.19\u00b0N, 81.39\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 313.1,
    "confidence": 98,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.4,
    "dbt": 21.1,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+-0.07 high built industrial contrast",
      "+611 multi-year detections in cell",
      "-3.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.19\u00b0N, 81.39\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00428",
    "latitude": 21.1893,
    "longitude": 81.391,
    "region": "India Point (21.19\u00b0N, 81.39\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 308.0,
    "confidence": 98,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.8,
    "dbt": 15.7,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+-0.08 high built industrial contrast",
      "+1667 multi-year detections in cell",
      "-3.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.19\u00b0N, 81.39\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00429",
    "latitude": 21.1859,
    "longitude": 81.3904,
    "region": "India Point (21.19\u00b0N, 81.39\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 314.9,
    "confidence": 98,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.8,
    "dbt": 21.7,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+-0.07 high built industrial contrast",
      "+1237 multi-year detections in cell",
      "-3.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.19\u00b0N, 81.39\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00430",
    "latitude": 21.1838,
    "longitude": 81.3823,
    "region": "India Point (21.18\u00b0N, 81.38\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 309.1,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.0,
    "dbt": 16.7,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+785 multi-year detections in cell",
      "-4.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.18\u00b0N, 81.38\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00431",
    "latitude": 21.1832,
    "longitude": 81.386,
    "region": "India Point (21.18\u00b0N, 81.39\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 315.5,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.4,
    "dbt": 22.1,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1473 multi-year detections in cell",
      "-3.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.18\u00b0N, 81.39\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00432",
    "latitude": 21.1799,
    "longitude": 81.3854,
    "region": "India Point (21.18\u00b0N, 81.39\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 316.1,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.4,
    "dbt": 23.6,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+505 multi-year detections in cell",
      "-4.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.18\u00b0N, 81.39\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00433",
    "latitude": 21.1896,
    "longitude": 81.2,
    "region": "Registered Industrial Facility #5893",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 308.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.9,
    "dbt": 16.9,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+-0.44 high built industrial contrast",
      "+276 multi-year detections in cell",
      "-1.1km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #5893",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00434",
    "latitude": 21.3371,
    "longitude": 78.968,
    "region": "India Point (21.34\u00b0N, 78.97\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 321.9,
    "confidence": 90,
    "classification": "FOREST",
    "classificationConfidence": 90,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.7,
    "dbt": 30.9,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (21.34\u00b0N, 78.97\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00435",
    "latitude": 21.3365,
    "longitude": 78.9719,
    "region": "India Point (21.34\u00b0N, 78.97\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 307.2,
    "confidence": 92,
    "classification": "FOREST",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 0.7,
    "dbt": 16.9,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (21.34\u00b0N, 78.97\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00436",
    "latitude": 21.2333,
    "longitude": 79.6321,
    "region": "India Point (21.23\u00b0N, 79.63\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 308.5,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.9,
    "dbt": 16.2,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.23 high built industrial contrast",
      "+310 multi-year detections in cell",
      "-0.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.23\u00b0N, 79.63\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00437",
    "latitude": 21.2493,
    "longitude": 79.2088,
    "region": "India Point (21.25\u00b0N, 79.21\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 312.7,
    "confidence": 72,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 72,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.3,
    "dbt": 21.9,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+124 multi-year detections in cell",
      "-10.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.25\u00b0N, 79.21\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00438",
    "latitude": 21.2436,
    "longitude": 79.2235,
    "region": "India Point (21.24\u00b0N, 79.22\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 310.9,
    "confidence": 69,
    "classification": "UNKNOWN",
    "classificationConfidence": 69,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 20.3,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.24\u00b0N, 79.22\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00439",
    "latitude": 20.6954,
    "longitude": 78.6387,
    "region": "India Point (20.70\u00b0N, 78.64\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 309.1,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.0,
    "dbt": 16.9,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.22 high built industrial contrast",
      "+151 multi-year detections in cell",
      "-0.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.70\u00b0N, 78.64\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00440",
    "latitude": 19.9623,
    "longitude": 79.335,
    "region": "India Point (19.96\u00b0N, 79.34\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 317.8,
    "confidence": 94,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.5,
    "dbt": 25.4,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1101 multi-year detections in cell",
      "-6.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (19.96\u00b0N, 79.34\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00441",
    "latitude": 19.9295,
    "longitude": 79.123,
    "region": "India Point (19.93\u00b0N, 79.12\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 306.0,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 12.9,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.13 high built industrial contrast",
      "+38 multi-year detections in cell",
      "-0.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (19.93\u00b0N, 79.12\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00442",
    "latitude": 19.9218,
    "longitude": 79.1145,
    "region": "India Point (19.92\u00b0N, 79.11\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 308.0,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.9,
    "dbt": 14.6,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.20 high built industrial contrast",
      "+613 multi-year detections in cell",
      "-0.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (19.92\u00b0N, 79.11\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00443",
    "latitude": 19.1031,
    "longitude": 82.1644,
    "region": "India Point (19.10\u00b0N, 82.16\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 326.7,
    "confidence": 62,
    "classification": "UNKNOWN",
    "classificationConfidence": 62,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.3,
    "dbt": 36.4,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (19.10\u00b0N, 82.16\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00444",
    "latitude": 19.1025,
    "longitude": 82.1683,
    "region": "India Point (19.10\u00b0N, 82.17\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 312.6,
    "confidence": 62,
    "classification": "UNKNOWN",
    "classificationConfidence": 62,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.8,
    "dbt": 20.9,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (19.10\u00b0N, 82.17\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00445",
    "latitude": 19.0991,
    "longitude": 82.1677,
    "region": "India Point (19.10\u00b0N, 82.17\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 327.0,
    "confidence": 61,
    "classification": "UNKNOWN",
    "classificationConfidence": 61,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 3.9,
    "dbt": 36.0,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (19.10\u00b0N, 82.17\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00446",
    "latitude": 19.0916,
    "longitude": 82.1703,
    "region": "India Point (19.09\u00b0N, 82.17\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 310.0,
    "confidence": 63,
    "classification": "UNKNOWN",
    "classificationConfidence": 63,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.0,
    "dbt": 19.5,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (19.09\u00b0N, 82.17\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00447",
    "latitude": 19.9362,
    "longitude": 73.7133,
    "region": "India Point (19.94\u00b0N, 73.71\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 306.3,
    "confidence": 77,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 77,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 2,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.6,
    "dbt": 17.6,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+269 multi-year detections in cell",
      "-19.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (19.94\u00b0N, 73.71\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00448",
    "latitude": 18.7191,
    "longitude": 79.5367,
    "region": "India Point (18.72\u00b0N, 79.54\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 312.6,
    "confidence": 87,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 87,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.7,
    "dbt": 18.1,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+404 multi-year detections in cell",
      "-7.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (18.72\u00b0N, 79.54\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00449",
    "latitude": 18.7203,
    "longitude": 79.507,
    "region": "Registered Industrial Facility #10880",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 323.6,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.5,
    "dbt": 29.8,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+104 multi-year detections in cell",
      "-5.3km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #10880",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00450",
    "latitude": 18.7152,
    "longitude": 79.5397,
    "region": "India Point (18.72\u00b0N, 79.54\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 307.5,
    "confidence": 68,
    "classification": "UNKNOWN",
    "classificationConfidence": 68,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.5,
    "dbt": 13.7,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (18.72\u00b0N, 79.54\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00451",
    "latitude": 17.61,
    "longitude": 83.2061,
    "region": "India Point (17.61\u00b0N, 83.21\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 320.9,
    "confidence": 86,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 32.6,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+373 multi-year detections in cell",
      "-8.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (17.61\u00b0N, 83.21\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00452",
    "latitude": 17.6072,
    "longitude": 83.201,
    "region": "India Point (17.61\u00b0N, 83.20\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 309.8,
    "confidence": 84,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 84,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.4,
    "dbt": 21.4,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1614 multi-year detections in cell",
      "-8.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (17.61\u00b0N, 83.20\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00453",
    "latitude": 17.6035,
    "longitude": 83.2003,
    "region": "India Point (17.60\u00b0N, 83.20\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 306.9,
    "confidence": 91,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 91,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.6,
    "dbt": 18.5,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+838 multi-year detections in cell",
      "-8.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (17.60\u00b0N, 83.20\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00454",
    "latitude": 17.9589,
    "longitude": 80.794,
    "region": "India Point (17.96\u00b0N, 80.79\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 304.8,
    "confidence": 68,
    "classification": "UNKNOWN",
    "classificationConfidence": 68,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 0.8,
    "dbt": 20.7,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (17.96\u00b0N, 80.79\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00455",
    "latitude": 17.9583,
    "longitude": 80.7977,
    "region": "India Point (17.96\u00b0N, 80.80\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 304.1,
    "confidence": 63,
    "classification": "UNKNOWN",
    "classificationConfidence": 63,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 2,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 0.6,
    "dbt": 19.7,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (17.96\u00b0N, 80.80\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00456",
    "latitude": 17.9555,
    "longitude": 80.7934,
    "region": "India Point (17.96\u00b0N, 80.79\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 308.8,
    "confidence": 59,
    "classification": "UNKNOWN",
    "classificationConfidence": 59,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.5,
    "dbt": 23.0,
    "acq_date": "2026-09-06",
    "acq_time": "2027 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (17.96\u00b0N, 80.79\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00457",
    "latitude": 18.6918,
    "longitude": 73.0395,
    "region": "India Point (18.69\u00b0N, 73.04\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 305.8,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.0,
    "dbt": 15.8,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+0.12 high built industrial contrast",
      "+2326 multi-year detections in cell",
      "-0.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (18.69\u00b0N, 73.04\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00458",
    "latitude": 18.4939,
    "longitude": 74.2031,
    "region": "India Point (18.49\u00b0N, 74.20\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 309.6,
    "confidence": 98,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 1.0,
    "dbt": 19.7,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 1.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (18.49\u00b0N, 74.20\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00459",
    "latitude": 17.5851,
    "longitude": 80.32,
    "region": "India Point (17.59\u00b0N, 80.32\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 305.0,
    "confidence": 77,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 77,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.8,
    "dbt": 15.8,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+219 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (17.59\u00b0N, 80.32\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00460",
    "latitude": 17.4628,
    "longitude": 80.6548,
    "region": "Registered Industrial Facility #21296",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 307.7,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.9,
    "dbt": 27.7,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+263 multi-year detections in cell",
      "-18.1km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #21296",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00461",
    "latitude": 16.5471,
    "longitude": 79.7568,
    "region": "India Point (16.55\u00b0N, 79.76\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 305.4,
    "confidence": 57,
    "classification": "UNKNOWN",
    "classificationConfidence": 57,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.3,
    "dbt": 15.1,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (16.55\u00b0N, 79.76\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00462",
    "latitude": 15.6579,
    "longitude": 73.9885,
    "region": "Registered Industrial Facility #19759",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 301.8,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 2,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.4,
    "dbt": 14.7,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1403 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #19759",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00463",
    "latitude": 15.3374,
    "longitude": 76.2484,
    "region": "India Point (15.34\u00b0N, 76.25\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 303.5,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.2,
    "dbt": 20.1,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+-0.33 high built industrial contrast",
      "+108 multi-year detections in cell",
      "-2.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.34\u00b0N, 76.25\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00464",
    "latitude": 15.3319,
    "longitude": 76.2857,
    "region": "India Point (15.33\u00b0N, 76.29\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 306.1,
    "confidence": 94,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.3,
    "dbt": 22.4,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+271 multi-year detections in cell",
      "-4.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.33\u00b0N, 76.29\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00465",
    "latitude": 15.2266,
    "longitude": 76.7611,
    "region": "India Point (15.23\u00b0N, 76.76\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 299.7,
    "confidence": 90,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 90,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 1,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.4,
    "dbt": 27.0,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+222 multi-year detections in cell",
      "-5.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.23\u00b0N, 76.76\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00466",
    "latitude": 15.226,
    "longitude": 76.7651,
    "region": "Registered Industrial Facility #7636",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 295.3,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 1,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.4,
    "dbt": 24.5,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+698 multi-year detections in cell",
      "-5.5km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #7636",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00467",
    "latitude": 15.1767,
    "longitude": 77.1,
    "region": "India Point (15.18\u00b0N, 77.10\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 297.0,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 1,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.3,
    "dbt": 21.5,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+-0.04 high built industrial contrast",
      "+137 multi-year detections in cell",
      "-0.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.18\u00b0N, 77.10\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00468",
    "latitude": 15.0217,
    "longitude": 78.0144,
    "region": "India Point (15.02\u00b0N, 78.01\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 315.0,
    "confidence": 92,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.2,
    "dbt": 26.0,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+537 multi-year detections in cell",
      "-5.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.02\u00b0N, 78.01\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00469",
    "latitude": 15.1873,
    "longitude": 76.6589,
    "region": "India Point (15.19\u00b0N, 76.66\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 303.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.0,
    "dbt": 25.6,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+-0.06 high built industrial contrast",
      "+496 multi-year detections in cell",
      "-0.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.19\u00b0N, 76.66\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00470",
    "latitude": 15.1849,
    "longitude": 76.6748,
    "region": "India Point (15.18\u00b0N, 76.67\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 303.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.3,
    "dbt": 24.6,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+-0.57 high built industrial contrast",
      "+210 multi-year detections in cell",
      "-1.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.18\u00b0N, 76.67\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00471",
    "latitude": 15.1826,
    "longitude": 76.6663,
    "region": "India Point (15.18\u00b0N, 76.67\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 329.0,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.0,
    "dbt": 50.3,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+-0.04 high built industrial contrast",
      "+1204 multi-year detections in cell",
      "-0.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.18\u00b0N, 76.67\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00472",
    "latitude": 15.1814,
    "longitude": 76.6742,
    "region": "India Point (15.18\u00b0N, 76.67\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 307.6,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.3,
    "dbt": 28.3,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+-0.57 high built industrial contrast",
      "+240 multi-year detections in cell",
      "-1.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.18\u00b0N, 76.67\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00473",
    "latitude": 15.178,
    "longitude": 76.6737,
    "region": "India Point (15.18\u00b0N, 76.67\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 304.5,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 25.4,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+-0.59 high built industrial contrast",
      "+493 multi-year detections in cell",
      "-1.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.18\u00b0N, 76.67\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00474",
    "latitude": 15.1774,
    "longitude": 76.6777,
    "region": "India Point (15.18\u00b0N, 76.68\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 318.2,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 39.2,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+-0.46 high built industrial contrast",
      "+309 multi-year detections in cell",
      "-2.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.18\u00b0N, 76.68\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00475",
    "latitude": 15.1774,
    "longitude": 76.6533,
    "region": "India Point (15.18\u00b0N, 76.65\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 303.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.7,
    "dbt": 24.5,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+-0.48 high built industrial contrast",
      "+2911 multi-year detections in cell",
      "-1.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.18\u00b0N, 76.65\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00476",
    "latitude": 15.1768,
    "longitude": 76.6573,
    "region": "India Point (15.18\u00b0N, 76.66\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 311.5,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.6,
    "dbt": 32.0,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+-0.29 high built industrial contrast",
      "+2844 multi-year detections in cell",
      "-0.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.18\u00b0N, 76.66\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00477",
    "latitude": 15.1715,
    "longitude": 76.6931,
    "region": "India Point (15.17\u00b0N, 76.69\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 299.8,
    "confidence": 93,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 93,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.8,
    "dbt": 22.0,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+-0.04 high built industrial contrast",
      "+18 multi-year detections in cell",
      "-3.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.17\u00b0N, 76.69\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00478",
    "latitude": 15.1733,
    "longitude": 76.6567,
    "region": "India Point (15.17\u00b0N, 76.66\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 303.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.9,
    "dbt": 26.0,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+-0.48 high built industrial contrast",
      "+2783 multi-year detections in cell",
      "-1.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.17\u00b0N, 76.66\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00479",
    "latitude": 15.1728,
    "longitude": 76.6607,
    "region": "India Point (15.17\u00b0N, 76.66\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 316.6,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.9,
    "dbt": 38.5,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+-0.45 high built industrial contrast",
      "+743 multi-year detections in cell",
      "-1.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.17\u00b0N, 76.66\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00480",
    "latitude": 15.1722,
    "longitude": 76.6647,
    "region": "India Point (15.17\u00b0N, 76.66\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 303.3,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.2,
    "dbt": 26.3,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+-0.57 high built industrial contrast",
      "+672 multi-year detections in cell",
      "-1.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.17\u00b0N, 76.66\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00481",
    "latitude": 15.1672,
    "longitude": 76.3795,
    "region": "India Point (15.17\u00b0N, 76.38\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 309.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 23.3,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+0.04 high built industrial contrast",
      "+806 multi-year detections in cell",
      "-0.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.17\u00b0N, 76.38\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00482",
    "latitude": 15.0694,
    "longitude": 76.8666,
    "region": "India Point (15.07\u00b0N, 76.87\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 295.5,
    "confidence": 60,
    "classification": "UNKNOWN",
    "classificationConfidence": 60,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 1,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 0.3,
    "dbt": 24.7,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (15.07\u00b0N, 76.87\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00483",
    "latitude": 14.6055,
    "longitude": 78.522,
    "region": "Registered Industrial Facility #4164",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 308.6,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.9,
    "dbt": 25.0,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+516 multi-year detections in cell",
      "-13.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #4164",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00484",
    "latitude": 14.5861,
    "longitude": 78.5809,
    "region": "Registered Industrial Facility #7644",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 298.2,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 2,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.5,
    "dbt": 21.4,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+215 multi-year detections in cell",
      "-18.5km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #7644",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00485",
    "latitude": 14.3621,
    "longitude": 78.7774,
    "region": "India Point (14.36\u00b0N, 78.78\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 316.8,
    "confidence": 73,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 73,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.9,
    "dbt": 27.1,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 1.7 peak diurnal clearing",
      "4 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.36\u00b0N, 78.78\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00486",
    "latitude": 14.3616,
    "longitude": 78.7809,
    "region": "India Point (14.36\u00b0N, 78.78\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 312.7,
    "confidence": 78,
    "classification": "FOREST",
    "classificationConfidence": 78,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.9,
    "dbt": 22.5,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (14.36\u00b0N, 78.78\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00487",
    "latitude": 13.3921,
    "longitude": 80.103,
    "region": "India Point (13.39\u00b0N, 80.10\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 304.2,
    "confidence": 66,
    "classification": "UNKNOWN",
    "classificationConfidence": 66,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 2,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 0.6,
    "dbt": 18.7,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (13.39\u00b0N, 80.10\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00488",
    "latitude": 13.3929,
    "longitude": 80.0768,
    "region": "Registered Industrial Facility #13962",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 307.2,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 2,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.6,
    "dbt": 25.3,
    "acq_date": "2026-09-06",
    "acq_time": "2029 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+76 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #13962",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00489",
    "latitude": 11.7218,
    "longitude": 76.9708,
    "region": "India Point (11.72\u00b0N, 76.97\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 307.8,
    "confidence": 89,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 89,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 1.3,
    "dbt": 32.1,
    "acq_date": "2026-09-06",
    "acq_time": "2032 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 1.7 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (11.72\u00b0N, 76.97\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00490",
    "latitude": 10.9091,
    "longitude": 77.4177,
    "region": "India Point (10.91\u00b0N, 77.42\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 305.7,
    "confidence": 86,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 0.8,
    "dbt": 13.4,
    "acq_date": "2026-09-06",
    "acq_time": "2032 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 1.7 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.91\u00b0N, 77.42\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00491",
    "latitude": 10.6176,
    "longitude": 77.4215,
    "region": "India Point (10.62\u00b0N, 77.42\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 305.0,
    "confidence": 60,
    "classification": "UNKNOWN",
    "classificationConfidence": 60,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 0.7,
    "dbt": 12.9,
    "acq_date": "2026-09-06",
    "acq_time": "2032 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (10.62\u00b0N, 77.42\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00492",
    "latitude": 10.4446,
    "longitude": 77.5097,
    "region": "India Point (10.44\u00b0N, 77.51\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 308.7,
    "confidence": 86,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 2,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 0.4,
    "dbt": 18.3,
    "acq_date": "2026-09-06",
    "acq_time": "2032 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 1.7 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.44\u00b0N, 77.51\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00493",
    "latitude": 33.2966,
    "longitude": 71.1887,
    "region": "India Point (33.30\u00b0N, 71.19\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 301.8,
    "confidence": 100,
    "classification": "OFFSHORE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.1,
    "dbt": 11.6,
    "acq_date": "2026-09-06",
    "acq_time": "2205 UTC",
    "shap_reasons": [
      "maritime offshore coordinates",
      "isolated platform flaring signature"
    ],
    "context": [
      {
        "label": "India Point (33.30\u00b0N, 71.19\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00494",
    "latitude": 33.2976,
    "longitude": 71.1848,
    "region": "India Point (33.30\u00b0N, 71.18\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 301.9,
    "confidence": 100,
    "classification": "OFFSHORE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.1,
    "dbt": 11.7,
    "acq_date": "2026-09-06",
    "acq_time": "2205 UTC",
    "shap_reasons": [
      "maritime offshore coordinates",
      "isolated platform flaring signature"
    ],
    "context": [
      {
        "label": "India Point (33.30\u00b0N, 71.18\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00495",
    "latitude": 32.6539,
    "longitude": 70.4758,
    "region": "India Point (32.65\u00b0N, 70.48\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 303.1,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 1,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 0.3,
    "dbt": 12.8,
    "acq_date": "2026-09-06",
    "acq_time": "2205 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 2.8 peak diurnal clearing",
      "5 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (32.65\u00b0N, 70.48\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00496",
    "latitude": 32.2882,
    "longitude": 70.7385,
    "region": "India Point (32.29\u00b0N, 70.74\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 303.0,
    "confidence": 64,
    "classification": "UNKNOWN",
    "classificationConfidence": 64,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 0.8,
    "dbt": 13.4,
    "acq_date": "2026-09-06",
    "acq_time": "2205 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (32.29\u00b0N, 70.74\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00497",
    "latitude": 24.2382,
    "longitude": 97.2287,
    "region": "India Point (24.24\u00b0N, 97.23\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 336.8,
    "confidence": 98,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 21,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.3,
    "dbt": 50.3,
    "acq_date": "2026-09-07",
    "acq_time": "559 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (24.24\u00b0N, 97.23\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00498",
    "latitude": 9.176,
    "longitude": 77.5272,
    "region": "India Point (9.18\u00b0N, 77.53\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 333.3,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.7,
    "dbt": 44.5,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.18\u00b0N, 77.53\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00499",
    "latitude": 9.5597,
    "longitude": 78.2447,
    "region": "India Point (9.56\u00b0N, 78.24\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 336.7,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.8,
    "dbt": 43.1,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.56\u00b0N, 78.24\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00500",
    "latitude": 10.1291,
    "longitude": 79.131,
    "region": "India Point (10.13\u00b0N, 79.13\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 332.1,
    "confidence": 86,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 21,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.2,
    "dbt": 36.4,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.9 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.13\u00b0N, 79.13\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00501",
    "latitude": 10.7649,
    "longitude": 79.5641,
    "region": "India Point (10.76\u00b0N, 79.56\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 335.1,
    "confidence": 86,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.3,
    "dbt": 39.8,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.9 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.76\u00b0N, 79.56\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00502",
    "latitude": 10.6569,
    "longitude": 77.3795,
    "region": "India Point (10.66\u00b0N, 77.38\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 330.6,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 20,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.0,
    "dbt": 32.5,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.66\u00b0N, 77.38\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00503",
    "latitude": 12.6298,
    "longitude": 79.3536,
    "region": "India Point (12.63\u00b0N, 79.35\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 333.6,
    "confidence": 86,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.9,
    "dbt": 36.5,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.9 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (12.63\u00b0N, 79.35\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00504",
    "latitude": 13.2917,
    "longitude": 78.1182,
    "region": "India Point (13.29\u00b0N, 78.12\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 330.1,
    "confidence": 86,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.0,
    "dbt": 25.8,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (13.29\u00b0N, 78.12\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00505",
    "latitude": 13.3913,
    "longitude": 78.5553,
    "region": "India Point (13.39\u00b0N, 78.56\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 336.7,
    "confidence": 91,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 91,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.8,
    "dbt": 37.8,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.9 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (13.39\u00b0N, 78.56\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00506",
    "latitude": 13.3914,
    "longitude": 78.554,
    "region": "India Point (13.39\u00b0N, 78.55\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 346.5,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 1.9,
    "dbt": 47.0,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.9 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (13.39\u00b0N, 78.55\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00507",
    "latitude": 13.3369,
    "longitude": 77.9071,
    "region": "India Point (13.34\u00b0N, 77.91\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 341.0,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.8,
    "dbt": 36.9,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (13.34\u00b0N, 77.91\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00508",
    "latitude": 13.8661,
    "longitude": 79.3307,
    "region": "India Point (13.87\u00b0N, 79.33\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 333.8,
    "confidence": 86,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.2,
    "dbt": 39.6,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.9 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (13.87\u00b0N, 79.33\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00509",
    "latitude": 14.0443,
    "longitude": 80.1318,
    "region": "India Point (14.04\u00b0N, 80.13\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 345.5,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 25,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.2,
    "dbt": 44.6,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.0 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.04\u00b0N, 80.13\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00510",
    "latitude": 14.2962,
    "longitude": 77.5816,
    "region": "India Point (14.30\u00b0N, 77.58\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 330.2,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.2,
    "dbt": 33.6,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.30\u00b0N, 77.58\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00511",
    "latitude": 14.7768,
    "longitude": 79.6552,
    "region": "India Point (14.78\u00b0N, 79.66\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 331.6,
    "confidence": 91,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 91,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.6,
    "dbt": 38.7,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.9 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.78\u00b0N, 79.66\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00512",
    "latitude": 14.4781,
    "longitude": 77.5274,
    "region": "India Point (14.48\u00b0N, 77.53\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 333.9,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 20,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.1,
    "dbt": 37.3,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.48\u00b0N, 77.53\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00513",
    "latitude": 14.9564,
    "longitude": 79.6409,
    "region": "India Point (14.96\u00b0N, 79.64\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 339.3,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 31,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 7.6,
    "dbt": 46.0,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.9 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.96\u00b0N, 79.64\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00514",
    "latitude": 14.9554,
    "longitude": 79.6357,
    "region": "India Point (14.96\u00b0N, 79.64\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 343.0,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 31,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 7.6,
    "dbt": 48.4,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.9 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.96\u00b0N, 79.64\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00515",
    "latitude": 14.8941,
    "longitude": 79.2328,
    "region": "India Point (14.89\u00b0N, 79.23\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 335.9,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 33,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 8.3,
    "dbt": 42.0,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.9 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.89\u00b0N, 79.23\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00516",
    "latitude": 15.6921,
    "longitude": 80.0184,
    "region": "India Point (15.69\u00b0N, 80.02\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 334.2,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.8,
    "dbt": 34.0,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.0 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (15.69\u00b0N, 80.02\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00517",
    "latitude": 15.7874,
    "longitude": 78.2764,
    "region": "India Point (15.79\u00b0N, 78.28\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 330.6,
    "confidence": 89,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 89,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 1.5,
    "dbt": 35.5,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (15.79\u00b0N, 78.28\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00518",
    "latitude": 16.1232,
    "longitude": 79.9809,
    "region": "India Point (16.12\u00b0N, 79.98\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 335.6,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.3,
    "dbt": 38.3,
    "acq_date": "2026-09-07",
    "acq_time": "737 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.9 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (16.12\u00b0N, 79.98\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00519",
    "latitude": 16.4254,
    "longitude": 79.4583,
    "region": "India Point (16.43\u00b0N, 79.46\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 334.3,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 18,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.5,
    "dbt": 38.8,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.9 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (16.43\u00b0N, 79.46\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00520",
    "latitude": 16.8787,
    "longitude": 80.8516,
    "region": "India Point (16.88\u00b0N, 80.85\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 338.4,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.3,
    "dbt": 43.2,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.0 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (16.88\u00b0N, 80.85\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00521",
    "latitude": 16.9079,
    "longitude": 79.9057,
    "region": "India Point (16.91\u00b0N, 79.91\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 331.3,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.1,
    "dbt": 39.6,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.0 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (16.91\u00b0N, 79.91\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00522",
    "latitude": 17.0146,
    "longitude": 79.9319,
    "region": "India Point (17.01\u00b0N, 79.93\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 334.3,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.8,
    "dbt": 41.8,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.0 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (17.01\u00b0N, 79.93\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00523",
    "latitude": 17.605,
    "longitude": 83.1868,
    "region": "India Point (17.60\u00b0N, 83.19\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 331.7,
    "confidence": 99,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 23,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 5.7,
    "dbt": 32.1,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+86 multi-year detections in cell",
      "-7.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (17.60\u00b0N, 83.19\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00524",
    "latitude": 17.9126,
    "longitude": 83.4544,
    "region": "India Point (17.91\u00b0N, 83.45\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 330.1,
    "confidence": 91,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 91,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 21,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.3,
    "dbt": 31.5,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.2 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (17.91\u00b0N, 83.45\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00525",
    "latitude": 19.1023,
    "longitude": 82.169,
    "region": "India Point (19.10\u00b0N, 82.17\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 330.2,
    "confidence": 65,
    "classification": "UNKNOWN",
    "classificationConfidence": 65,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 31,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 7.6,
    "dbt": 31.5,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (19.10\u00b0N, 82.17\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00526",
    "latitude": 20.7604,
    "longitude": 85.2986,
    "region": "India Point (20.76\u00b0N, 85.30\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 335.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 25,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 6.3,
    "dbt": 35.1,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.13 high built industrial contrast",
      "+725 multi-year detections in cell",
      "-0.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.76\u00b0N, 85.30\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00527",
    "latitude": 20.7874,
    "longitude": 85.2592,
    "region": "India Point (20.79\u00b0N, 85.26\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 333.2,
    "confidence": 98,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 29,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 7.3,
    "dbt": 32.8,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2807 multi-year detections in cell",
      "-4.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.79\u00b0N, 85.26\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00528",
    "latitude": 20.7935,
    "longitude": 85.2543,
    "region": "India Point (20.79\u00b0N, 85.25\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 339.1,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 45,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 11.2,
    "dbt": 37.6,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+4951 multi-year detections in cell",
      "-5.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.79\u00b0N, 85.25\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00529",
    "latitude": 20.8073,
    "longitude": 85.2557,
    "region": "India Point (20.81\u00b0N, 85.26\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 336.4,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 30,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 7.4,
    "dbt": 35.6,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2473 multi-year detections in cell",
      "-6.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.81\u00b0N, 85.26\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00530",
    "latitude": 20.9641,
    "longitude": 86.0071,
    "region": "India Point (20.96\u00b0N, 86.01\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 339.7,
    "confidence": 78,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 78,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 35,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 8.8,
    "dbt": 39.0,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1954 multi-year detections in cell",
      "-10.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.96\u00b0N, 86.01\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00531",
    "latitude": 20.9696,
    "longitude": 86.0212,
    "region": "India Point (20.97\u00b0N, 86.02\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 330.8,
    "confidence": 69,
    "classification": "UNKNOWN",
    "classificationConfidence": 69,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 4.3,
    "dbt": 31.2,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 86.02\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00532",
    "latitude": 20.9685,
    "longitude": 86.0138,
    "region": "India Point (20.97\u00b0N, 86.01\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 335.3,
    "confidence": 75,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 75,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 24,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 5.9,
    "dbt": 33.7,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1131 multi-year detections in cell",
      "-11.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 86.01\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00533",
    "latitude": 20.9702,
    "longitude": 86.0022,
    "region": "India Point (20.97\u00b0N, 86.00\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 336.6,
    "confidence": 74,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 74,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 21,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 5.3,
    "dbt": 36.0,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1302 multi-year detections in cell",
      "-11.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 86.00\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00534",
    "latitude": 20.974,
    "longitude": 86.0053,
    "region": "India Point (20.97\u00b0N, 86.01\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 335.3,
    "confidence": 70,
    "classification": "UNKNOWN",
    "classificationConfidence": 70,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 4.1,
    "dbt": 35.3,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 86.01\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00535",
    "latitude": 20.8644,
    "longitude": 84.9938,
    "region": "India Point (20.86\u00b0N, 84.99\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 340.6,
    "confidence": 60,
    "classification": "UNKNOWN",
    "classificationConfidence": 60,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 33,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 8.2,
    "dbt": 41.2,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.86\u00b0N, 84.99\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00536",
    "latitude": 20.8639,
    "longitude": 84.9901,
    "region": "India Point (20.86\u00b0N, 84.99\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 341.6,
    "confidence": 61,
    "classification": "UNKNOWN",
    "classificationConfidence": 61,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 3.5,
    "dbt": 42.0,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.86\u00b0N, 84.99\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00537",
    "latitude": 20.8633,
    "longitude": 84.9864,
    "region": "India Point (20.86\u00b0N, 84.99\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 332.7,
    "confidence": 48,
    "classification": "UNKNOWN",
    "classificationConfidence": 48,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 3.5,
    "dbt": 36.1,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.86\u00b0N, 84.99\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00538",
    "latitude": 20.8717,
    "longitude": 84.9963,
    "region": "India Point (20.87\u00b0N, 85.00\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 343.1,
    "confidence": 67,
    "classification": "UNKNOWN",
    "classificationConfidence": 67,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 32,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 8.1,
    "dbt": 44.7,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.87\u00b0N, 85.00\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00539",
    "latitude": 20.8865,
    "longitude": 84.9822,
    "region": "India Point (20.89\u00b0N, 84.98\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 332.9,
    "confidence": 65,
    "classification": "UNKNOWN",
    "classificationConfidence": 65,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 25,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 6.2,
    "dbt": 33.6,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.89\u00b0N, 84.98\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00540",
    "latitude": 20.8898,
    "longitude": 84.9816,
    "region": "India Point (20.89\u00b0N, 84.98\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 330.5,
    "confidence": 58,
    "classification": "UNKNOWN",
    "classificationConfidence": 58,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 3.5,
    "dbt": 32.5,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.89\u00b0N, 84.98\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00541",
    "latitude": 20.9621,
    "longitude": 85.1864,
    "region": "India Point (20.96\u00b0N, 85.19\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 330.4,
    "confidence": 96,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 23,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 5.8,
    "dbt": 33.7,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2965 multi-year detections in cell",
      "-6.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.96\u00b0N, 85.19\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00542",
    "latitude": 20.9709,
    "longitude": 85.1773,
    "region": "India Point (20.97\u00b0N, 85.18\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 336.3,
    "confidence": 92,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 21,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 5.2,
    "dbt": 38.4,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1222 multi-year detections in cell",
      "-7.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 85.18\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00543",
    "latitude": 20.9703,
    "longitude": 85.1736,
    "region": "India Point (20.97\u00b0N, 85.17\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 342.4,
    "confidence": 92,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 21,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 5.2,
    "dbt": 43.6,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1536 multi-year detections in cell",
      "-7.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 85.17\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00544",
    "latitude": 20.9769,
    "longitude": 85.1724,
    "region": "India Point (20.98\u00b0N, 85.17\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 330.8,
    "confidence": 69,
    "classification": "UNKNOWN",
    "classificationConfidence": 69,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 3.9,
    "dbt": 33.1,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.98\u00b0N, 85.17\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00545",
    "latitude": 21.6799,
    "longitude": 84.0388,
    "region": "India Point (21.68\u00b0N, 84.04\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 331.6,
    "confidence": 66,
    "classification": "UNKNOWN",
    "classificationConfidence": 66,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 3.6,
    "dbt": 31.8,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.68\u00b0N, 84.04\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00546",
    "latitude": 21.7681,
    "longitude": 84.0193,
    "region": "India Point (21.77\u00b0N, 84.02\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 330.6,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 32,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 8.0,
    "dbt": 31.2,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2387 multi-year detections in cell",
      "-5.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.77\u00b0N, 84.02\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00547",
    "latitude": 21.7461,
    "longitude": 83.8435,
    "region": "India Point (21.75\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 340.2,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 51,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 12.7,
    "dbt": 39.5,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+523 multi-year detections in cell",
      "-6.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.75\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00548",
    "latitude": 21.7495,
    "longitude": 83.8428,
    "region": "India Point (21.75\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 341.4,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 46,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 11.4,
    "dbt": 41.3,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+697 multi-year detections in cell",
      "-7.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.75\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00549",
    "latitude": 21.7569,
    "longitude": 83.8454,
    "region": "India Point (21.76\u00b0N, 83.85\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 336.8,
    "confidence": 80,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 80,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 31,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 7.9,
    "dbt": 37.0,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+456 multi-year detections in cell",
      "-7.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 83.85\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00550",
    "latitude": 21.7643,
    "longitude": 83.8481,
    "region": "India Point (21.76\u00b0N, 83.85\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 333.7,
    "confidence": 61,
    "classification": "UNKNOWN",
    "classificationConfidence": 61,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 20,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 5.1,
    "dbt": 36.8,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 83.85\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00551",
    "latitude": 21.8031,
    "longitude": 83.893,
    "region": "India Point (21.80\u00b0N, 83.89\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 335.2,
    "confidence": 60,
    "classification": "UNKNOWN",
    "classificationConfidence": 60,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 22,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 5.4,
    "dbt": 35.4,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.80\u00b0N, 83.89\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00552",
    "latitude": 22.2093,
    "longitude": 84.8618,
    "region": "India Point (22.21\u00b0N, 84.86\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 337.6,
    "confidence": 68,
    "classification": "UNKNOWN",
    "classificationConfidence": 68,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 3.5,
    "dbt": 39.7,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (22.21\u00b0N, 84.86\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00553",
    "latitude": 22.5715,
    "longitude": 85.898,
    "region": "India Point (22.57\u00b0N, 85.90\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 330.5,
    "confidence": 63,
    "classification": "UNKNOWN",
    "classificationConfidence": 63,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 4.0,
    "dbt": 31.3,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (22.57\u00b0N, 85.90\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00554",
    "latitude": 22.5748,
    "longitude": 85.8974,
    "region": "India Point (22.57\u00b0N, 85.90\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 331.6,
    "confidence": 63,
    "classification": "UNKNOWN",
    "classificationConfidence": 63,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 3.5,
    "dbt": 34.3,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (22.57\u00b0N, 85.90\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00555",
    "latitude": 22.5743,
    "longitude": 85.8937,
    "region": "Registered Industrial Facility #711",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 339.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.5,
    "dbt": 41.5,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+631 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #711",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00556",
    "latitude": 22.3571,
    "longitude": 82.3026,
    "region": "India Point (22.36\u00b0N, 82.30\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 336.1,
    "confidence": 81,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 81,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 40,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 10.0,
    "dbt": 37.9,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+875 multi-year detections in cell",
      "-13.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.36\u00b0N, 82.30\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00557",
    "latitude": 23.676,
    "longitude": 86.399,
    "region": "India Point (23.68\u00b0N, 86.40\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 332.8,
    "confidence": 88,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 88,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 18,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.5,
    "dbt": 34.6,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1645 multi-year detections in cell",
      "-10.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (23.68\u00b0N, 86.40\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00558",
    "latitude": 23.6794,
    "longitude": 86.3984,
    "region": "India Point (23.68\u00b0N, 86.40\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 332.3,
    "confidence": 89,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 89,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 18,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.5,
    "dbt": 34.6,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1946 multi-year detections in cell",
      "-11.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (23.68\u00b0N, 86.40\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00559",
    "latitude": 23.6855,
    "longitude": 86.3934,
    "region": "India Point (23.69\u00b0N, 86.39\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 345.2,
    "confidence": 92,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 34,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 8.4,
    "dbt": 46.3,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+3006 multi-year detections in cell",
      "-11.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (23.69\u00b0N, 86.39\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00560",
    "latitude": 23.7146,
    "longitude": 86.4518,
    "region": "India Point (23.71\u00b0N, 86.45\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 333.9,
    "confidence": 88,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 88,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 23,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 5.7,
    "dbt": 37.1,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+622 multi-year detections in cell",
      "-12.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (23.71\u00b0N, 86.45\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00561",
    "latitude": 23.7364,
    "longitude": 86.4361,
    "region": "India Point (23.74\u00b0N, 86.44\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 338.9,
    "confidence": 85,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 85,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.1,
    "dbt": 39.7,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+871 multi-year detections in cell",
      "-15.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (23.74\u00b0N, 86.44\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00562",
    "latitude": 23.7358,
    "longitude": 86.4323,
    "region": "India Point (23.74\u00b0N, 86.43\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 331.9,
    "confidence": 88,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 88,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.1,
    "dbt": 34.9,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1214 multi-year detections in cell",
      "-15.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (23.74\u00b0N, 86.43\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00563",
    "latitude": 23.7397,
    "longitude": 86.4356,
    "region": "India Point (23.74\u00b0N, 86.44\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 332.5,
    "confidence": 86,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.1,
    "dbt": 35.2,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+95 multi-year detections in cell",
      "-15.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (23.74\u00b0N, 86.44\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00564",
    "latitude": 23.7572,
    "longitude": 86.4047,
    "region": "India Point (23.76\u00b0N, 86.40\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 333.4,
    "confidence": 81,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 81,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.9,
    "dbt": 36.7,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+702 multi-year detections in cell",
      "-18.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (23.76\u00b0N, 86.40\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00565",
    "latitude": 23.7606,
    "longitude": 86.4041,
    "region": "India Point (23.76\u00b0N, 86.40\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 334.9,
    "confidence": 86,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.9,
    "dbt": 38.2,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2083 multi-year detections in cell",
      "-18.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (23.76\u00b0N, 86.40\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00566",
    "latitude": 23.7947,
    "longitude": 86.3548,
    "region": "India Point (23.79\u00b0N, 86.35\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 332.6,
    "confidence": 72,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 72,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.9,
    "dbt": 40.1,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+361 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (23.79\u00b0N, 86.35\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00567",
    "latitude": 23.8013,
    "longitude": 86.3299,
    "region": "India Point (23.80\u00b0N, 86.33\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 335.1,
    "confidence": 69,
    "classification": "UNKNOWN",
    "classificationConfidence": 69,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 4.2,
    "dbt": 38.0,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (23.80\u00b0N, 86.33\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00568",
    "latitude": 23.8047,
    "longitude": 86.3294,
    "region": "India Point (23.80\u00b0N, 86.33\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 343.5,
    "confidence": 77,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 77,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.2,
    "dbt": 45.7,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2340 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (23.80\u00b0N, 86.33\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00569",
    "latitude": 25.9793,
    "longitude": 93.5658,
    "region": "India Point (25.98\u00b0N, 93.57\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 331.2,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.7,
    "dbt": 39.8,
    "acq_date": "2026-09-07",
    "acq_time": "739 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.9 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (25.98\u00b0N, 93.57\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00570",
    "latitude": 30.6841,
    "longitude": 73.8634,
    "region": "India Point (30.68\u00b0N, 73.86\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 333.7,
    "confidence": 100,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 22,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.5,
    "dbt": 38.3,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.7 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (30.68\u00b0N, 73.86\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00571",
    "latitude": 31.2584,
    "longitude": 74.1463,
    "region": "India Point (31.26\u00b0N, 74.15\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 331.2,
    "confidence": 100,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.5,
    "dbt": 30.8,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.7 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (31.26\u00b0N, 74.15\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00572",
    "latitude": 36.9642,
    "longitude": 81.3476,
    "region": "India Point (36.96\u00b0N, 81.35\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 341.7,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.4,
    "dbt": 33.4,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.2 peak diurnal clearing",
      "4 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (36.96\u00b0N, 81.35\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00573",
    "latitude": 36.9635,
    "longitude": 81.3434,
    "region": "India Point (36.96\u00b0N, 81.34\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 347.4,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.4,
    "dbt": 39.7,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.2 peak diurnal clearing",
      "3 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (36.96\u00b0N, 81.34\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00574",
    "latitude": 36.9681,
    "longitude": 81.3511,
    "region": "Registered Industrial Facility #32733",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 345.6,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.9,
    "dbt": 36.2,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+45 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #32733",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00575",
    "latitude": 36.9721,
    "longitude": 81.3546,
    "region": "India Point (36.97\u00b0N, 81.35\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 339.6,
    "confidence": 64,
    "classification": "UNKNOWN",
    "classificationConfidence": 64,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.9,
    "dbt": 28.5,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (36.97\u00b0N, 81.35\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00576",
    "latitude": 36.9714,
    "longitude": 81.3503,
    "region": "India Point (36.97\u00b0N, 81.35\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 339.8,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.9,
    "dbt": 31.0,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.2 peak diurnal clearing",
      "5 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (36.97\u00b0N, 81.35\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00577",
    "latitude": 37.2041,
    "longitude": 79.3972,
    "region": "India Point (37.20\u00b0N, 79.40\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 351.5,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.3,
    "dbt": 46.5,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.0 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (37.20\u00b0N, 79.40\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00578",
    "latitude": 37.2074,
    "longitude": 79.3963,
    "region": "India Point (37.21\u00b0N, 79.40\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 338.9,
    "confidence": 99,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.4,
    "dbt": 36.6,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.0 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (37.21\u00b0N, 79.40\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00579",
    "latitude": 37.3055,
    "longitude": 79.8525,
    "region": "India Point (37.31\u00b0N, 79.85\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 340.7,
    "confidence": 89,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 89,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.0,
    "dbt": 34.4,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (37.31\u00b0N, 79.85\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00580",
    "latitude": 37.3048,
    "longitude": 79.8481,
    "region": "India Point (37.30\u00b0N, 79.85\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 343.0,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.9,
    "dbt": 37.6,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "3 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (37.30\u00b0N, 79.85\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00581",
    "latitude": 37.3088,
    "longitude": 79.8516,
    "region": "Registered Industrial Facility #43056",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 355.2,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.0,
    "dbt": 49.9,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+11 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #43056",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00582",
    "latitude": 37.3081,
    "longitude": 79.8472,
    "region": "India Point (37.31\u00b0N, 79.85\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 345.4,
    "confidence": 90,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 90,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.9,
    "dbt": 39.1,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (37.31\u00b0N, 79.85\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00583",
    "latitude": 37.3556,
    "longitude": 79.5828,
    "region": "India Point (37.36\u00b0N, 79.58\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 339.8,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.0,
    "dbt": 39.2,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.0 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (37.36\u00b0N, 79.58\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00584",
    "latitude": 37.3548,
    "longitude": 79.5784,
    "region": "India Point (37.35\u00b0N, 79.58\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 332.1,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 1.5,
    "dbt": 32.5,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.0 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (37.35\u00b0N, 79.58\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00585",
    "latitude": 37.3048,
    "longitude": 78.8784,
    "region": "Registered Industrial Facility #30570",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 367.0,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 30,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 7.4,
    "dbt": 64.7,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+8 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #30570",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00586",
    "latitude": 37.4636,
    "longitude": 79.7717,
    "region": "India Point (37.46\u00b0N, 79.77\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 348.2,
    "confidence": 100,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 24,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.9,
    "dbt": 40.4,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (37.46\u00b0N, 79.77\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00587",
    "latitude": 37.4543,
    "longitude": 79.6875,
    "region": "India Point (37.45\u00b0N, 79.69\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 339.4,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.5,
    "dbt": 35.7,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.0 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (37.45\u00b0N, 79.69\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00588",
    "latitude": 37.3137,
    "longitude": 78.8533,
    "region": "India Point (37.31\u00b0N, 78.85\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 337.2,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.3,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.0 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (37.31\u00b0N, 78.85\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00589",
    "latitude": 37.3129,
    "longitude": 78.8487,
    "region": "India Point (37.31\u00b0N, 78.85\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 344.9,
    "confidence": 80,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 80,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.3,
    "dbt": 41.7,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.0 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (37.31\u00b0N, 78.85\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00590",
    "latitude": 37.3373,
    "longitude": 78.967,
    "region": "India Point (37.34\u00b0N, 78.97\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 337.6,
    "confidence": 84,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 84,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.8,
    "dbt": 35.8,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.0 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (37.34\u00b0N, 78.97\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00591",
    "latitude": 37.478,
    "longitude": 79.7459,
    "region": "India Point (37.48\u00b0N, 79.75\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 339.6,
    "confidence": 100,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.3,
    "dbt": 31.4,
    "acq_date": "2026-09-07",
    "acq_time": "744 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.0 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (37.48\u00b0N, 79.75\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00592",
    "latitude": 33.2042,
    "longitude": 70.4775,
    "region": "India Point (33.20\u00b0N, 70.48\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 347.8,
    "confidence": 48,
    "classification": "UNKNOWN",
    "classificationConfidence": 48,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 26,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 6.6,
    "dbt": 49.0,
    "acq_date": "2026-09-07",
    "acq_time": "924 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (33.20\u00b0N, 70.48\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00593",
    "latitude": 33.2091,
    "longitude": 70.4744,
    "region": "India Point (33.21\u00b0N, 70.47\u00b0E)",
    "satellite": "VIIRS Suomi-NPP",
    "brightness": 343.2,
    "confidence": 57,
    "classification": "UNKNOWN",
    "classificationConfidence": 57,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 4.2,
    "dbt": 44.8,
    "acq_date": "2026-09-07",
    "acq_time": "924 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (33.21\u00b0N, 70.47\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS Suomi-NPP Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00594",
    "latitude": 27.8748,
    "longitude": 96.9192,
    "region": "India Point (27.87\u00b0N, 96.92\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 325.2,
    "confidence": 80,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 80,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 37,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 9.3,
    "dbt": 36.9,
    "acq_date": "2026-09-06",
    "acq_time": "544 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.2 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (27.87\u00b0N, 96.92\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00595",
    "latitude": 26.7575,
    "longitude": 91.4452,
    "region": "India Point (26.76\u00b0N, 91.45\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 339.8,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 21,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.2,
    "dbt": 47.5,
    "acq_date": "2026-09-06",
    "acq_time": "724 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.5 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (26.76\u00b0N, 91.45\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00596",
    "latitude": 27.3798,
    "longitude": 95.335,
    "region": "India Point (27.38\u00b0N, 95.33\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 331.0,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.1,
    "dbt": 41.8,
    "acq_date": "2026-09-06",
    "acq_time": "724 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+149 multi-year detections in cell",
      "-8.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (27.38\u00b0N, 95.33\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00597",
    "latitude": 27.9845,
    "longitude": 96.9756,
    "region": "India Point (27.98\u00b0N, 96.98\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 328.6,
    "confidence": 57,
    "classification": "UNKNOWN",
    "classificationConfidence": 57,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 27,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 6.6,
    "dbt": 37.8,
    "acq_date": "2026-09-06",
    "acq_time": "724 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (27.98\u00b0N, 96.98\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00598",
    "latitude": 27.9862,
    "longitude": 96.9764,
    "region": "India Point (27.99\u00b0N, 96.98\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 336.6,
    "confidence": 78,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 78,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 26,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.5,
    "dbt": 44.8,
    "acq_date": "2026-09-06",
    "acq_time": "724 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.9 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (27.99\u00b0N, 96.98\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00599",
    "latitude": 37.3044,
    "longitude": 79.85,
    "region": "India Point (37.30\u00b0N, 79.85\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 336.9,
    "confidence": 80,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 80,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 18,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.4,
    "dbt": 42.0,
    "acq_date": "2026-09-06",
    "acq_time": "729 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.8 peak diurnal clearing",
      "3 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (37.30\u00b0N, 79.85\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00600",
    "latitude": 37.3087,
    "longitude": 79.8538,
    "region": "India Point (37.31\u00b0N, 79.85\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 331.0,
    "confidence": 78,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 78,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 21,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.2,
    "dbt": 36.5,
    "acq_date": "2026-09-06",
    "acq_time": "729 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.8 peak diurnal clearing",
      "3 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (37.31\u00b0N, 79.85\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00601",
    "latitude": 37.3079,
    "longitude": 79.8491,
    "region": "Registered Industrial Facility #43056",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 347.7,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 21,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 5.2,
    "dbt": 52.6,
    "acq_date": "2026-09-06",
    "acq_time": "729 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+11 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #43056",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00602",
    "latitude": 9.0609,
    "longitude": 77.6574,
    "region": "India Point (9.06\u00b0N, 77.66\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 330.2,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 26,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.5,
    "dbt": 41.0,
    "acq_date": "2026-09-06",
    "acq_time": "720 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.06\u00b0N, 77.66\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00603",
    "latitude": 9.7777,
    "longitude": 78.3849,
    "region": "India Point (9.78\u00b0N, 78.38\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 346.8,
    "confidence": 70,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 70,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 44,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 11.0,
    "dbt": 60.9,
    "acq_date": "2026-09-06",
    "acq_time": "720 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.6 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.78\u00b0N, 78.38\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00604",
    "latitude": 10.3563,
    "longitude": 79.1587,
    "region": "India Point (10.36\u00b0N, 79.16\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 337.4,
    "confidence": 84,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 84,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 25,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.3,
    "dbt": 51.0,
    "acq_date": "2026-09-06",
    "acq_time": "720 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.6 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.36\u00b0N, 79.16\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00605",
    "latitude": 10.3562,
    "longitude": 79.1582,
    "region": "India Point (10.36\u00b0N, 79.16\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 339.1,
    "confidence": 79,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 79,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 22,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.6,
    "dbt": 52.9,
    "acq_date": "2026-09-06",
    "acq_time": "720 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.6 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.36\u00b0N, 79.16\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00606",
    "latitude": 10.9303,
    "longitude": 78.4953,
    "region": "India Point (10.93\u00b0N, 78.50\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 331.9,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.6,
    "dbt": 42.4,
    "acq_date": "2026-09-06",
    "acq_time": "720 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.6 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.93\u00b0N, 78.50\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00607",
    "latitude": 10.9405,
    "longitude": 78.1607,
    "region": "India Point (10.94\u00b0N, 78.16\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 342.3,
    "confidence": 79,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 79,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.9,
    "dbt": 56.5,
    "acq_date": "2026-09-06",
    "acq_time": "720 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.5 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.94\u00b0N, 78.16\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00608",
    "latitude": 10.8927,
    "longitude": 77.6271,
    "region": "India Point (10.89\u00b0N, 77.63\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 335.2,
    "confidence": 98,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 29,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 7.3,
    "dbt": 44.5,
    "acq_date": "2026-09-06",
    "acq_time": "720 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.89\u00b0N, 77.63\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00609",
    "latitude": 11.6293,
    "longitude": 76.9966,
    "region": "India Point (11.63\u00b0N, 77.00\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 333.2,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 41,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 10.3,
    "dbt": 44.9,
    "acq_date": "2026-09-06",
    "acq_time": "720 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (11.63\u00b0N, 77.00\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00610",
    "latitude": 16.5745,
    "longitude": 79.5356,
    "region": "India Point (16.57\u00b0N, 79.54\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 337.5,
    "confidence": 78,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 78,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 3.6,
    "dbt": 42.5,
    "acq_date": "2026-09-06",
    "acq_time": "722 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.7 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (16.57\u00b0N, 79.54\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00611",
    "latitude": 17.857,
    "longitude": 82.5862,
    "region": "India Point (17.86\u00b0N, 82.59\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 340.6,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 55,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 13.8,
    "dbt": 41.6,
    "acq_date": "2026-09-06",
    "acq_time": "722 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.9 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (17.86\u00b0N, 82.59\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00612",
    "latitude": 18.3401,
    "longitude": 83.6145,
    "region": "India Point (18.34\u00b0N, 83.61\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 341.8,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 28,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.9,
    "dbt": 42.0,
    "acq_date": "2026-09-06",
    "acq_time": "722 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 12.9 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (18.34\u00b0N, 83.61\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00613",
    "latitude": 25.0259,
    "longitude": 96.3691,
    "region": "India Point (25.03\u00b0N, 96.37\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 335.1,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.6,
    "dbt": 43.9,
    "acq_date": "2026-09-06",
    "acq_time": "724 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (25.03\u00b0N, 96.37\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00614",
    "latitude": 25.2464,
    "longitude": 96.3397,
    "region": "India Point (25.25\u00b0N, 96.34\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 353.8,
    "confidence": 57,
    "classification": "UNKNOWN",
    "classificationConfidence": 57,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 31,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 7.8,
    "dbt": 62.3,
    "acq_date": "2026-09-06",
    "acq_time": "724 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (25.25\u00b0N, 96.34\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00615",
    "latitude": 9.0168,
    "longitude": 77.3619,
    "region": "India Point (9.02\u00b0N, 77.36\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 330.3,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 2.8,
    "dbt": 40.3,
    "acq_date": "2026-09-06",
    "acq_time": "900 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 14.2 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.02\u00b0N, 77.36\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00616",
    "latitude": 14.604,
    "longitude": 76.945,
    "region": "India Point (14.60\u00b0N, 76.95\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 337.4,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 47,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 11.7,
    "dbt": 44.9,
    "acq_date": "2026-09-06",
    "acq_time": "902 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 14.2 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.60\u00b0N, 76.95\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00617",
    "latitude": 21.1057,
    "longitude": 72.6443,
    "region": "India Point (21.11\u00b0N, 72.64\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 346.1,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 28,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 7.0,
    "dbt": 57.3,
    "acq_date": "2026-09-06",
    "acq_time": "905 UTC",
    "shap_reasons": [
      "+-0.52 high built industrial contrast",
      "+3749 multi-year detections in cell",
      "-1.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.11\u00b0N, 72.64\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00618",
    "latitude": 21.1025,
    "longitude": 72.6453,
    "region": "India Point (21.10\u00b0N, 72.65\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 336.1,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 18,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.6,
    "dbt": 48.4,
    "acq_date": "2026-09-06",
    "acq_time": "905 UTC",
    "shap_reasons": [
      "+-0.55 high built industrial contrast",
      "+992 multi-year detections in cell",
      "-1.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.10\u00b0N, 72.65\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00619",
    "latitude": 22.4943,
    "longitude": 70.0225,
    "region": "India Point (22.49\u00b0N, 70.02\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 334.2,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 4.2,
    "dbt": 38.7,
    "acq_date": "2026-09-06",
    "acq_time": "905 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (22.49\u00b0N, 70.02\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00620",
    "latitude": 23.1791,
    "longitude": 68.863,
    "region": "India Point (23.18\u00b0N, 68.86\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 341.8,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 31,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 7.7,
    "dbt": 43.1,
    "acq_date": "2026-09-06",
    "acq_time": "905 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.7 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (23.18\u00b0N, 68.86\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00621",
    "latitude": 23.1795,
    "longitude": 68.8614,
    "region": "India Point (23.18\u00b0N, 68.86\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 345.9,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 38,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 9.5,
    "dbt": 46.9,
    "acq_date": "2026-09-06",
    "acq_time": "905 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 13.7 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (23.18\u00b0N, 68.86\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00622",
    "latitude": 11.9269,
    "longitude": 78.4211,
    "region": "India Point (11.93\u00b0N, 78.42\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 310.1,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 1.7,
    "dbt": 31.1,
    "acq_date": "2026-09-06",
    "acq_time": "1953 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 1.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (11.93\u00b0N, 78.42\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00623",
    "latitude": 10.9064,
    "longitude": 77.4158,
    "region": "India Point (10.91\u00b0N, 77.42\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 305.3,
    "confidence": 86,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 1.6,
    "dbt": 17.1,
    "acq_date": "2026-09-06",
    "acq_time": "1953 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 1.0 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.91\u00b0N, 77.42\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00624",
    "latitude": 10.9055,
    "longitude": 77.4168,
    "region": "India Point (10.91\u00b0N, 77.42\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 303.1,
    "confidence": 86,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 0.9,
    "dbt": 14.9,
    "acq_date": "2026-09-06",
    "acq_time": "1953 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 1.0 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.91\u00b0N, 77.42\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00625",
    "latitude": 10.6156,
    "longitude": 77.42,
    "region": "Registered Industrial Facility #6434",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 305.6,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.3,
    "dbt": 15.7,
    "acq_date": "2026-09-06",
    "acq_time": "1953 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+6 multi-year detections in cell",
      "-13.8km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #6434",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00626",
    "latitude": 27.3782,
    "longitude": 95.3346,
    "region": "India Point (27.38\u00b0N, 95.33\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 305.6,
    "confidence": 98,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 17.6,
    "acq_date": "2026-09-06",
    "acq_time": "1949 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+149 multi-year detections in cell",
      "-8.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (27.38\u00b0N, 95.33\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00627",
    "latitude": 10.3969,
    "longitude": 77.6157,
    "region": "India Point (10.40\u00b0N, 77.62\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 334.0,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 26,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.4,
    "dbt": 46.3,
    "acq_date": "2026-09-06",
    "acq_time": "1955 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 1.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.40\u00b0N, 77.62\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00628",
    "latitude": 27.3228,
    "longitude": 95.2763,
    "region": "India Point (27.32\u00b0N, 95.28\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 306.5,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.6,
    "dbt": 17.2,
    "acq_date": "2026-09-06",
    "acq_time": "1949 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+160 multi-year detections in cell",
      "-13.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (27.32\u00b0N, 95.28\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00629",
    "latitude": 27.3162,
    "longitude": 95.2649,
    "region": "India Point (27.32\u00b0N, 95.26\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 305.6,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.9,
    "dbt": 16.7,
    "acq_date": "2026-09-06",
    "acq_time": "1949 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+368 multi-year detections in cell",
      "-14.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (27.32\u00b0N, 95.26\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00630",
    "latitude": 27.3179,
    "longitude": 95.2673,
    "region": "Registered Industrial Facility #2736",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 307.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.7,
    "dbt": 18.7,
    "acq_date": "2026-09-06",
    "acq_time": "1949 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1099 multi-year detections in cell",
      "-14.2km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #2736",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00631",
    "latitude": 29.4733,
    "longitude": 76.8565,
    "region": "India Point (29.47\u00b0N, 76.86\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 324.3,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.3,
    "dbt": 34.1,
    "acq_date": "2026-09-06",
    "acq_time": "1949 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+41 multi-year detections in cell",
      "-6.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (29.47\u00b0N, 76.86\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00632",
    "latitude": 29.4736,
    "longitude": 76.8516,
    "region": "India Point (29.47\u00b0N, 76.85\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 302.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.1,
    "dbt": 13.2,
    "acq_date": "2026-09-06",
    "acq_time": "1949 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+10 multi-year detections in cell",
      "-7.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (29.47\u00b0N, 76.85\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00633",
    "latitude": 29.4751,
    "longitude": 76.8568,
    "region": "Registered Industrial Facility #6268",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 331.0,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 21,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 5.3,
    "dbt": 40.7,
    "acq_date": "2026-09-06",
    "acq_time": "1949 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+346 multi-year detections in cell",
      "-7.2km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #6268",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00634",
    "latitude": 29.4755,
    "longitude": 76.8519,
    "region": "India Point (29.48\u00b0N, 76.85\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 304.3,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.7,
    "dbt": 14.1,
    "acq_date": "2026-09-06",
    "acq_time": "1949 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+18 multi-year detections in cell",
      "-7.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (29.48\u00b0N, 76.85\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00635",
    "latitude": 28.778,
    "longitude": 76.9459,
    "region": "India Point (28.78\u00b0N, 76.95\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 304.3,
    "confidence": 88,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 88,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 1.4,
    "dbt": 14.7,
    "acq_date": "2026-09-06",
    "acq_time": "1949 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 0.9 peak diurnal clearing",
      "4 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (28.78\u00b0N, 76.95\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00636",
    "latitude": 28.3482,
    "longitude": 77.2296,
    "region": "Registered Industrial Facility #2380",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 305.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.1,
    "dbt": 24.4,
    "acq_date": "2026-09-06",
    "acq_time": "1949 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+115 multi-year detections in cell",
      "-11.2km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #2380",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00637",
    "latitude": 25.8102,
    "longitude": 88.8836,
    "region": "India Point (25.81\u00b0N, 88.88\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 308.2,
    "confidence": 100,
    "classification": "SEASONAL_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 17.7,
    "acq_date": "2026-09-06",
    "acq_time": "1949 UTC",
    "shap_reasons": [
      "-238m from verified kiln cluster",
      "+0.16 isolated stack contrast",
      "zero activity during monsoon"
    ],
    "context": [
      {
        "label": "India Point (25.81\u00b0N, 88.88\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00638",
    "latitude": 24.2043,
    "longitude": 82.7086,
    "region": "India Point (24.20\u00b0N, 82.71\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 297.4,
    "confidence": 91,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 91,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.1,
    "dbt": 26.4,
    "acq_date": "2026-09-06",
    "acq_time": "1949 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+406 multi-year detections in cell",
      "-8.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (24.20\u00b0N, 82.71\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00639",
    "latitude": 23.6147,
    "longitude": 86.7914,
    "region": "India Point (23.61\u00b0N, 86.79\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 309.0,
    "confidence": 81,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 81,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.6,
    "dbt": 22.3,
    "acq_date": "2026-09-06",
    "acq_time": "1949 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+673 multi-year detections in cell",
      "-8.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (23.61\u00b0N, 86.79\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00640",
    "latitude": 24.1583,
    "longitude": 82.5663,
    "region": "Registered Industrial Facility #517",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 305.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.9,
    "dbt": 23.6,
    "acq_date": "2026-09-06",
    "acq_time": "1949 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+432 multi-year detections in cell",
      "-8.7km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #517",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00641",
    "latitude": 23.4827,
    "longitude": 87.3627,
    "region": "India Point (23.48\u00b0N, 87.36\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 312.1,
    "confidence": 99,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.3,
    "dbt": 19.3,
    "acq_date": "2026-09-06",
    "acq_time": "1949 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+895 multi-year detections in cell",
      "-7.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (23.48\u00b0N, 87.36\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00642",
    "latitude": 22.8019,
    "longitude": 86.0915,
    "region": "India Point (22.80\u00b0N, 86.09\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 319.0,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.0,
    "dbt": 29.5,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+3315 multi-year detections in cell",
      "-5.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.80\u00b0N, 86.09\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00643",
    "latitude": 22.7986,
    "longitude": 86.0909,
    "region": "India Point (22.80\u00b0N, 86.09\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 305.1,
    "confidence": 91,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 91,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.0,
    "dbt": 15.8,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1383 multi-year detections in cell",
      "-5.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.80\u00b0N, 86.09\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00644",
    "latitude": 23.1675,
    "longitude": 82.3396,
    "region": "India Point (23.17\u00b0N, 82.34\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 309.7,
    "confidence": 68,
    "classification": "UNKNOWN",
    "classificationConfidence": 68,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.3,
    "dbt": 19.7,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (23.17\u00b0N, 82.34\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00645",
    "latitude": 23.1668,
    "longitude": 82.345,
    "region": "India Point (23.17\u00b0N, 82.34\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 304.8,
    "confidence": 70,
    "classification": "UNKNOWN",
    "classificationConfidence": 70,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 14.9,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (23.17\u00b0N, 82.34\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00646",
    "latitude": 23.1636,
    "longitude": 82.339,
    "region": "India Point (23.16\u00b0N, 82.34\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 317.0,
    "confidence": 66,
    "classification": "UNKNOWN",
    "classificationConfidence": 66,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.3,
    "dbt": 26.8,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (23.16\u00b0N, 82.34\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00647",
    "latitude": 22.3781,
    "longitude": 87.2793,
    "region": "India Point (22.38\u00b0N, 87.28\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 319.6,
    "confidence": 84,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 84,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.4,
    "dbt": 31.0,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+3137 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.38\u00b0N, 87.28\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00648",
    "latitude": 22.3647,
    "longitude": 87.2996,
    "region": "India Point (22.36\u00b0N, 87.30\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 320.4,
    "confidence": 64,
    "classification": "UNKNOWN",
    "classificationConfidence": 64,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 3.6,
    "dbt": 31.1,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (22.36\u00b0N, 87.30\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00649",
    "latitude": 22.055,
    "longitude": 85.4639,
    "region": "Registered Industrial Facility #26537",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 312.1,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.8,
    "dbt": 20.7,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1183 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #26537",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00650",
    "latitude": 22.3311,
    "longitude": 82.6088,
    "region": "India Point (22.33\u00b0N, 82.61\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 308.5,
    "confidence": 82,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 82,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.4,
    "dbt": 20.9,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+431 multi-year detections in cell",
      "-8.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.33\u00b0N, 82.61\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00651",
    "latitude": 22.3574,
    "longitude": 82.3035,
    "region": "India Point (22.36\u00b0N, 82.30\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 319.1,
    "confidence": 82,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 82,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.3,
    "dbt": 29.2,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+875 multi-year detections in cell",
      "-13.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.36\u00b0N, 82.30\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00652",
    "latitude": 22.3215,
    "longitude": 82.592,
    "region": "India Point (22.32\u00b0N, 82.59\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 311.4,
    "confidence": 82,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 82,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.9,
    "dbt": 22.2,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+101 multi-year detections in cell",
      "-7.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.32\u00b0N, 82.59\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00653",
    "latitude": 22.3234,
    "longitude": 82.5458,
    "region": "India Point (22.32\u00b0N, 82.55\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 306.8,
    "confidence": 93,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 93,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.6,
    "dbt": 15.6,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+103 multi-year detections in cell",
      "-4.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.32\u00b0N, 82.55\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00654",
    "latitude": 22.3209,
    "longitude": 82.5661,
    "region": "India Point (22.32\u00b0N, 82.57\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 311.1,
    "confidence": 94,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.9,
    "dbt": 20.6,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+130 multi-year detections in cell",
      "-5.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.32\u00b0N, 82.57\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00655",
    "latitude": 22.3177,
    "longitude": 82.5605,
    "region": "India Point (22.32\u00b0N, 82.56\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 313.7,
    "confidence": 93,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 93,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.9,
    "dbt": 23.9,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+180 multi-year detections in cell",
      "-4.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.32\u00b0N, 82.56\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00656",
    "latitude": 22.317,
    "longitude": 82.5345,
    "region": "India Point (22.32\u00b0N, 82.53\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 307.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.3,
    "dbt": 16.8,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+-0.22 high built industrial contrast",
      "+668 multi-year detections in cell",
      "-2.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.32\u00b0N, 82.53\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00657",
    "latitude": 22.3564,
    "longitude": 82.3014,
    "region": "Registered Industrial Facility #8263",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 314.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.8,
    "dbt": 25.2,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+341 multi-year detections in cell",
      "-13.4km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #8263",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00658",
    "latitude": 22.3221,
    "longitude": 82.5642,
    "region": "India Point (22.32\u00b0N, 82.56\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 305.8,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 15.6,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+375 multi-year detections in cell",
      "-5.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.32\u00b0N, 82.56\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00659",
    "latitude": 22.3183,
    "longitude": 82.5637,
    "region": "India Point (22.32\u00b0N, 82.56\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 319.1,
    "confidence": 94,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 28.7,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+209 multi-year detections in cell",
      "-5.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.32\u00b0N, 82.56\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00660",
    "latitude": 22.3176,
    "longitude": 82.5687,
    "region": "India Point (22.32\u00b0N, 82.57\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 306.9,
    "confidence": 94,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 16.5,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+67 multi-year detections in cell",
      "-5.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.32\u00b0N, 82.57\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00661",
    "latitude": 22.3178,
    "longitude": 82.5377,
    "region": "India Point (22.32\u00b0N, 82.54\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 306.3,
    "confidence": 63,
    "classification": "UNKNOWN",
    "classificationConfidence": 63,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 3.1,
    "dbt": 16.0,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (22.32\u00b0N, 82.54\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00662",
    "latitude": 21.932,
    "longitude": 85.2188,
    "region": "India Point (21.93\u00b0N, 85.22\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 303.4,
    "confidence": 66,
    "classification": "UNKNOWN",
    "classificationConfidence": 66,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 0.9,
    "dbt": 13.5,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.93\u00b0N, 85.22\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00663",
    "latitude": 21.9281,
    "longitude": 85.2221,
    "region": "Registered Industrial Facility #19420",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 307.4,
    "confidence": 100,
    "classification": "WASTE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.8,
    "dbt": 15.9,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "-909m from municipal landfill boundary",
      "smoldering subsurface combustion profile"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #19420",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00664",
    "latitude": 21.9247,
    "longitude": 85.2215,
    "region": "India Point (21.92\u00b0N, 85.22\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 317.2,
    "confidence": 58,
    "classification": "UNKNOWN",
    "classificationConfidence": 58,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.5,
    "dbt": 25.1,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.92\u00b0N, 85.22\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00665",
    "latitude": 21.9241,
    "longitude": 85.2254,
    "region": "India Point (21.92\u00b0N, 85.23\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 305.6,
    "confidence": 59,
    "classification": "UNKNOWN",
    "classificationConfidence": 59,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.5,
    "dbt": 14.7,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.92\u00b0N, 85.23\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00666",
    "latitude": 21.8306,
    "longitude": 84.9289,
    "region": "India Point (21.83\u00b0N, 84.93\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 306.5,
    "confidence": 88,
    "classification": "FOREST",
    "classificationConfidence": 88,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.8,
    "dbt": 15.1,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (21.83\u00b0N, 84.93\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00667",
    "latitude": 21.9826,
    "longitude": 83.2336,
    "region": "Registered Industrial Facility #9349",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 310.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.6,
    "dbt": 20.0,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.22 high built industrial contrast",
      "+1056 multi-year detections in cell",
      "-0.1km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #9349",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00668",
    "latitude": 22.0032,
    "longitude": 82.6704,
    "region": "India Point (22.00\u00b0N, 82.67\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 315.7,
    "confidence": 76,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 76,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.3,
    "dbt": 24.0,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2412 multi-year detections in cell",
      "-10.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.00\u00b0N, 82.67\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00669",
    "latitude": 21.8207,
    "longitude": 83.9974,
    "region": "India Point (21.82\u00b0N, 84.00\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 307.7,
    "confidence": 89,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 89,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.8,
    "dbt": 17.5,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+143 multi-year detections in cell",
      "-4.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.82\u00b0N, 84.00\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00670",
    "latitude": 21.8028,
    "longitude": 83.8911,
    "region": "India Point (21.80\u00b0N, 83.89\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 316.6,
    "confidence": 66,
    "classification": "UNKNOWN",
    "classificationConfidence": 66,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 21,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 5.2,
    "dbt": 25.2,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.80\u00b0N, 83.89\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00671",
    "latitude": 21.7702,
    "longitude": 84.0215,
    "region": "India Point (21.77\u00b0N, 84.02\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 307.9,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.4,
    "dbt": 16.3,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1640 multi-year detections in cell",
      "-5.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.77\u00b0N, 84.02\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00672",
    "latitude": 21.7667,
    "longitude": 84.0209,
    "region": "India Point (21.77\u00b0N, 84.02\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 315.1,
    "confidence": 98,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.4,
    "dbt": 23.2,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2605 multi-year detections in cell",
      "-5.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.77\u00b0N, 84.02\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00673",
    "latitude": 21.7632,
    "longitude": 84.0204,
    "region": "Registered Industrial Facility #5368",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 316.1,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 20,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 5.0,
    "dbt": 23.5,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2092 multi-year detections in cell",
      "-6.1km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #5368",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00674",
    "latitude": 21.7555,
    "longitude": 84.0235,
    "region": "India Point (21.76\u00b0N, 84.02\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 308.1,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.8,
    "dbt": 15.7,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2513 multi-year detections in cell",
      "-6.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 84.02\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00675",
    "latitude": 21.7614,
    "longitude": 83.8494,
    "region": "India Point (21.76\u00b0N, 83.85\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 332.7,
    "confidence": 65,
    "classification": "UNKNOWN",
    "classificationConfidence": 65,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 30,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 7.6,
    "dbt": 40.0,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 83.85\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00676",
    "latitude": 21.7585,
    "longitude": 83.8446,
    "region": "India Point (21.76\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 312.8,
    "confidence": 84,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 84,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.5,
    "dbt": 20.9,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1521 multi-year detections in cell",
      "-8.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00677",
    "latitude": 21.7549,
    "longitude": 83.844,
    "region": "India Point (21.75\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 325.2,
    "confidence": 81,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 81,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.5,
    "dbt": 32.8,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+825 multi-year detections in cell",
      "-7.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.75\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00678",
    "latitude": 21.7585,
    "longitude": 83.8181,
    "region": "India Point (21.76\u00b0N, 83.82\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 305.9,
    "confidence": 69,
    "classification": "UNKNOWN",
    "classificationConfidence": 69,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.7,
    "dbt": 14.7,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.76\u00b0N, 83.82\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00679",
    "latitude": 21.7514,
    "longitude": 83.8435,
    "region": "India Point (21.75\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 307.6,
    "confidence": 95,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 95,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 25,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 6.2,
    "dbt": 16.1,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+315 multi-year detections in cell",
      "-7.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.75\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00680",
    "latitude": 21.7478,
    "longitude": 83.8429,
    "region": "India Point (21.75\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 333.1,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 25,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 6.2,
    "dbt": 39.7,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+523 multi-year detections in cell",
      "-6.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.75\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00681",
    "latitude": 21.7443,
    "longitude": 83.8424,
    "region": "India Point (21.74\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 321.9,
    "confidence": 98,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.1,
    "dbt": 29.5,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+294 multi-year detections in cell",
      "-6.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.74\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00682",
    "latitude": 21.7407,
    "longitude": 83.8419,
    "region": "India Point (21.74\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 313.1,
    "confidence": 96,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.1,
    "dbt": 20.7,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+301 multi-year detections in cell",
      "-6.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.74\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00683",
    "latitude": 21.7372,
    "longitude": 83.8413,
    "region": "India Point (21.74\u00b0N, 83.84\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 306.0,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.1,
    "dbt": 14.3,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+333 multi-year detections in cell",
      "-5.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.74\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00684",
    "latitude": 21.6968,
    "longitude": 84.0316,
    "region": "India Point (21.70\u00b0N, 84.03\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 305.2,
    "confidence": 68,
    "classification": "UNKNOWN",
    "classificationConfidence": 68,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.2,
    "dbt": 14.0,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.70\u00b0N, 84.03\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00685",
    "latitude": 21.6809,
    "longitude": 84.0392,
    "region": "India Point (21.68\u00b0N, 84.04\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 306.0,
    "confidence": 66,
    "classification": "UNKNOWN",
    "classificationConfidence": 66,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.0,
    "dbt": 14.2,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.68\u00b0N, 84.04\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00686",
    "latitude": 21.6774,
    "longitude": 84.0386,
    "region": "Registered Industrial Facility #6593",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 319.5,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.0,
    "dbt": 27.3,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2536 multi-year detections in cell",
      "-12.4km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #6593",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00687",
    "latitude": 21.6733,
    "longitude": 84.0423,
    "region": "India Point (21.67\u00b0N, 84.04\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 307.5,
    "confidence": 64,
    "classification": "UNKNOWN",
    "classificationConfidence": 64,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.3,
    "dbt": 15.9,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.67\u00b0N, 84.04\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00688",
    "latitude": 20.9996,
    "longitude": 86.0248,
    "region": "India Point (21.00\u00b0N, 86.02\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 310.6,
    "confidence": 88,
    "classification": "FOREST",
    "classificationConfidence": 88,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 3.3,
    "dbt": 18.1,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (21.00\u00b0N, 86.02\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00689",
    "latitude": 20.9974,
    "longitude": 86.0169,
    "region": "India Point (21.00\u00b0N, 86.02\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 306.6,
    "confidence": 65,
    "classification": "UNKNOWN",
    "classificationConfidence": 65,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 3.5,
    "dbt": 14.6,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.00\u00b0N, 86.02\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00690",
    "latitude": 20.9753,
    "longitude": 86.0055,
    "region": "India Point (20.98\u00b0N, 86.01\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 313.8,
    "confidence": 68,
    "classification": "UNKNOWN",
    "classificationConfidence": 68,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 3.6,
    "dbt": 22.1,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.98\u00b0N, 86.01\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00691",
    "latitude": 20.9653,
    "longitude": 86.0493,
    "region": "India Point (20.97\u00b0N, 86.05\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 315.3,
    "confidence": 62,
    "classification": "UNKNOWN",
    "classificationConfidence": 62,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 18,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 4.4,
    "dbt": 23.8,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 86.05\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00692",
    "latitude": 20.9676,
    "longitude": 86.0118,
    "region": "India Point (20.97\u00b0N, 86.01\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 312.8,
    "confidence": 81,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 81,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.6,
    "dbt": 19.4,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2314 multi-year detections in cell",
      "-11.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 86.01\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00693",
    "latitude": 20.9641,
    "longitude": 86.011,
    "region": "India Point (20.96\u00b0N, 86.01\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 328.0,
    "confidence": 76,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 76,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.8,
    "dbt": 35.4,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1358 multi-year detections in cell",
      "-11.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.96\u00b0N, 86.01\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00694",
    "latitude": 20.9647,
    "longitude": 86.0073,
    "region": "India Point (20.96\u00b0N, 86.01\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 307.3,
    "confidence": 75,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 75,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.8,
    "dbt": 14.8,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1954 multi-year detections in cell",
      "-10.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.96\u00b0N, 86.01\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00695",
    "latitude": 20.9614,
    "longitude": 86.0067,
    "region": "India Point (20.96\u00b0N, 86.01\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 329.8,
    "confidence": 66,
    "classification": "UNKNOWN",
    "classificationConfidence": 66,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.8,
    "dbt": 37.7,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.96\u00b0N, 86.01\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00696",
    "latitude": 20.9392,
    "longitude": 86.0635,
    "region": "India Point (20.94\u00b0N, 86.06\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 322.5,
    "confidence": 57,
    "classification": "UNKNOWN",
    "classificationConfidence": 57,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.1,
    "dbt": 36.2,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.94\u00b0N, 86.06\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00697",
    "latitude": 21.485,
    "longitude": 81.7686,
    "region": "India Point (21.48\u00b0N, 81.77\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 308.0,
    "confidence": 69,
    "classification": "UNKNOWN",
    "classificationConfidence": 69,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.8,
    "dbt": 17.2,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.48\u00b0N, 81.77\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00698",
    "latitude": 20.9668,
    "longitude": 85.1538,
    "region": "India Point (20.97\u00b0N, 85.15\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 308.9,
    "confidence": 66,
    "classification": "UNKNOWN",
    "classificationConfidence": 66,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 14,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 3.5,
    "dbt": 19.9,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 85.15\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00699",
    "latitude": 21.376,
    "longitude": 81.6792,
    "region": "India Point (21.38\u00b0N, 81.68\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 313.7,
    "confidence": 68,
    "classification": "UNKNOWN",
    "classificationConfidence": 68,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 21,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 5.4,
    "dbt": 22.8,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.38\u00b0N, 81.68\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00700",
    "latitude": 21.3765,
    "longitude": 81.6427,
    "region": "India Point (21.38\u00b0N, 81.64\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 309.0,
    "confidence": 64,
    "classification": "UNKNOWN",
    "classificationConfidence": 64,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.5,
    "dbt": 19.2,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.38\u00b0N, 81.64\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00701",
    "latitude": 20.8873,
    "longitude": 84.98,
    "region": "Registered Industrial Facility #1369",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 317.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.8,
    "dbt": 25.2,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1546 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #1369",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00702",
    "latitude": 20.8833,
    "longitude": 84.9833,
    "region": "India Point (20.88\u00b0N, 84.98\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 306.9,
    "confidence": 88,
    "classification": "FOREST",
    "classificationConfidence": 88,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 10,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.5,
    "dbt": 14.6,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (20.88\u00b0N, 84.98\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00703",
    "latitude": 20.8687,
    "longitude": 84.9889,
    "region": "India Point (20.87\u00b0N, 84.99\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 306.0,
    "confidence": 88,
    "classification": "FOREST",
    "classificationConfidence": 88,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.5,
    "dbt": 14.2,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (20.87\u00b0N, 84.99\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00704",
    "latitude": 20.8681,
    "longitude": 84.9927,
    "region": "India Point (20.87\u00b0N, 84.99\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 307.8,
    "confidence": 87,
    "classification": "FOREST",
    "classificationConfidence": 87,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.5,
    "dbt": 15.5,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (20.87\u00b0N, 84.99\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00705",
    "latitude": 20.8653,
    "longitude": 84.9883,
    "region": "India Point (20.87\u00b0N, 84.99\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 323.3,
    "confidence": 88,
    "classification": "FOREST",
    "classificationConfidence": 88,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.6,
    "dbt": 31.2,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (20.87\u00b0N, 84.99\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00706",
    "latitude": 20.8647,
    "longitude": 84.9921,
    "region": "India Point (20.86\u00b0N, 84.99\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 307.2,
    "confidence": 88,
    "classification": "FOREST",
    "classificationConfidence": 88,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.6,
    "dbt": 14.9,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (20.86\u00b0N, 84.99\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00707",
    "latitude": 20.8619,
    "longitude": 84.9877,
    "region": "India Point (20.86\u00b0N, 84.99\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 312.6,
    "confidence": 88,
    "classification": "FOREST",
    "classificationConfidence": 88,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.6,
    "dbt": 22.7,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (20.86\u00b0N, 84.99\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00708",
    "latitude": 20.798,
    "longitude": 85.2592,
    "region": "India Point (20.80\u00b0N, 85.26\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 318.3,
    "confidence": 96,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.8,
    "dbt": 27.8,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1246 multi-year detections in cell",
      "-5.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.80\u00b0N, 85.26\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00709",
    "latitude": 20.7952,
    "longitude": 85.2548,
    "region": "India Point (20.80\u00b0N, 85.25\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 322.6,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.9,
    "dbt": 32.0,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+3044 multi-year detections in cell",
      "-5.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.80\u00b0N, 85.25\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00710",
    "latitude": 20.7874,
    "longitude": 85.2613,
    "region": "India Point (20.79\u00b0N, 85.26\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 309.2,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.2,
    "dbt": 19.2,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+2807 multi-year detections in cell",
      "-4.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.79\u00b0N, 85.26\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00711",
    "latitude": 20.7868,
    "longitude": 85.2651,
    "region": "India Point (20.79\u00b0N, 85.27\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 315.2,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 15,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.8,
    "dbt": 23.3,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1851 multi-year detections in cell",
      "-4.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.79\u00b0N, 85.27\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00712",
    "latitude": 20.7834,
    "longitude": 85.2645,
    "region": "India Point (20.78\u00b0N, 85.26\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 322.9,
    "confidence": 94,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 17,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.2,
    "dbt": 31.3,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+247 multi-year detections in cell",
      "-4.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.78\u00b0N, 85.26\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00713",
    "latitude": 20.7617,
    "longitude": 85.2959,
    "region": "Registered Industrial Facility #7617",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 314.0,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.2,
    "dbt": 21.9,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.16 high built industrial contrast",
      "+648 multi-year detections in cell",
      "-0.2km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #7617",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00714",
    "latitude": 20.7611,
    "longitude": 85.2997,
    "region": "India Point (20.76\u00b0N, 85.30\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 310.1,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.2,
    "dbt": 20.0,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+-0.04 high built industrial contrast",
      "+145 multi-year detections in cell",
      "-0.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.76\u00b0N, 85.30\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00715",
    "latitude": 20.7583,
    "longitude": 85.2954,
    "region": "India Point (20.76\u00b0N, 85.30\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 307.1,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.3,
    "dbt": 15.1,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.22 high built industrial contrast",
      "+642 multi-year detections in cell",
      "-0.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.76\u00b0N, 85.30\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00716",
    "latitude": 21.1875,
    "longitude": 81.3925,
    "region": "India Point (21.19\u00b0N, 81.39\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 307.9,
    "confidence": 99,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 99,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.0,
    "dbt": 17.5,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+-0.13 high built industrial contrast",
      "+953 multi-year detections in cell",
      "-3.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.19\u00b0N, 81.39\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00717",
    "latitude": 21.1839,
    "longitude": 81.3881,
    "region": "India Point (21.18\u00b0N, 81.39\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 307.3,
    "confidence": 98,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.0,
    "dbt": 17.6,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+-0.04 high built industrial contrast",
      "+625 multi-year detections in cell",
      "-3.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.18\u00b0N, 81.39\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00718",
    "latitude": 21.1798,
    "longitude": 81.3876,
    "region": "India Point (21.18\u00b0N, 81.39\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 334.7,
    "confidence": 98,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 22,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 5.6,
    "dbt": 44.1,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+-0.01 high built industrial contrast",
      "+508 multi-year detections in cell",
      "-3.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.18\u00b0N, 81.39\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00719",
    "latitude": 21.3367,
    "longitude": 78.9665,
    "region": "India Point (21.34\u00b0N, 78.97\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 312.9,
    "confidence": 60,
    "classification": "UNKNOWN",
    "classificationConfidence": 60,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.2,
    "dbt": 25.1,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (21.34\u00b0N, 78.97\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00720",
    "latitude": 21.3362,
    "longitude": 78.9719,
    "region": "India Point (21.34\u00b0N, 78.97\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 303.5,
    "confidence": 86,
    "classification": "FOREST",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.2,
    "dbt": 15.9,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (21.34\u00b0N, 78.97\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00721",
    "latitude": 21.3348,
    "longitude": 78.9703,
    "region": "India Point (21.33\u00b0N, 78.97\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 317.4,
    "confidence": 77,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 77,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.7,
    "dbt": 29.1,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+104 multi-year detections in cell",
      "-16.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.33\u00b0N, 78.97\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00722",
    "latitude": 21.2451,
    "longitude": 79.2217,
    "region": "India Point (21.25\u00b0N, 79.22\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 300.8,
    "confidence": 82,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 82,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 15.8,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1089 multi-year detections in cell",
      "-11.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.25\u00b0N, 79.22\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00723",
    "latitude": 20.7025,
    "longitude": 78.6205,
    "region": "India Point (20.70\u00b0N, 78.62\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 304.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 14.4,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+-0.46 high built industrial contrast",
      "+322 multi-year detections in cell",
      "-2.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.70\u00b0N, 78.62\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00724",
    "latitude": 20.6959,
    "longitude": 78.6365,
    "region": "Registered Industrial Facility #22164",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 306.6,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.8,
    "dbt": 16.8,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.17 high built industrial contrast",
      "+515 multi-year detections in cell",
      "-0.2km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #22164",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00725",
    "latitude": 19.9206,
    "longitude": 79.1118,
    "region": "Registered Industrial Facility #3824",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 308.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 17.0,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.25 high built industrial contrast",
      "+1100 multi-year detections in cell",
      "-0.1km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #3824",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00726",
    "latitude": 19.1045,
    "longitude": 82.1633,
    "region": "India Point (19.10\u00b0N, 82.16\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 322.2,
    "confidence": 61,
    "classification": "UNKNOWN",
    "classificationConfidence": 61,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.0,
    "dbt": 31.8,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (19.10\u00b0N, 82.16\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00727",
    "latitude": 19.1038,
    "longitude": 82.1681,
    "region": "India Point (19.10\u00b0N, 82.17\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 310.0,
    "confidence": 59,
    "classification": "UNKNOWN",
    "classificationConfidence": 59,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 2.0,
    "dbt": 18.3,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (19.10\u00b0N, 82.17\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00728",
    "latitude": 19.0963,
    "longitude": 82.167,
    "region": "Registered Industrial Facility #9439",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 318.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 11,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.6,
    "dbt": 28.1,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+439 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #9439",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00729",
    "latitude": 19.9368,
    "longitude": 73.7127,
    "region": "India Point (19.94\u00b0N, 73.71\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 302.2,
    "confidence": 62,
    "classification": "UNKNOWN",
    "classificationConfidence": 62,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.2,
    "dbt": 16.4,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (19.94\u00b0N, 73.71\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00730",
    "latitude": 19.9364,
    "longitude": 73.712,
    "region": "India Point (19.94\u00b0N, 73.71\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 304.8,
    "confidence": 68,
    "classification": "UNKNOWN",
    "classificationConfidence": 68,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.5,
    "dbt": 18.6,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (19.94\u00b0N, 73.71\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00731",
    "latitude": 18.7186,
    "longitude": 79.5075,
    "region": "Registered Industrial Facility #10880",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 320.2,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.2,
    "dbt": 27.9,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+104 multi-year detections in cell",
      "-5.3km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #10880",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00732",
    "latitude": 17.694,
    "longitude": 83.2431,
    "region": "Registered Industrial Facility #15817",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 307.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 12,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.1,
    "dbt": 14.4,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+-0.20 high built industrial contrast",
      "+246 multi-year detections in cell",
      "-3.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #15817",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00733",
    "latitude": 17.9567,
    "longitude": 80.7976,
    "region": "India Point (17.96\u00b0N, 80.80\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 308.9,
    "confidence": 67,
    "classification": "UNKNOWN",
    "classificationConfidence": 67,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.3,
    "dbt": 22.7,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (17.96\u00b0N, 80.80\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00734",
    "latitude": 17.6058,
    "longitude": 83.2013,
    "region": "India Point (17.61\u00b0N, 83.20\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 309.3,
    "confidence": 90,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 90,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 13,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 3.2,
    "dbt": 20.9,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1614 multi-year detections in cell",
      "-8.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (17.61\u00b0N, 83.20\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00735",
    "latitude": 18.7024,
    "longitude": 72.8711,
    "region": "Registered Industrial Facility #41714",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 299.8,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 9,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.2,
    "dbt": 12.4,
    "acq_date": "2026-09-06",
    "acq_time": "1951 UTC",
    "shap_reasons": [
      "+0.20 high built industrial contrast",
      "+49 multi-year detections in cell",
      "-0.2km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #41714",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00736",
    "latitude": 15.1838,
    "longitude": 76.6665,
    "region": "India Point (15.18\u00b0N, 76.67\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 300.3,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.8,
    "dbt": 42.1,
    "acq_date": "2026-09-06",
    "acq_time": "1953 UTC",
    "shap_reasons": [
      "+-0.02 high built industrial contrast",
      "+405 multi-year detections in cell",
      "-0.5km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.18\u00b0N, 76.67\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00737",
    "latitude": 15.0213,
    "longitude": 78.0162,
    "region": "India Point (15.02\u00b0N, 78.02\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 302.1,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.3,
    "dbt": 22.4,
    "acq_date": "2026-09-06",
    "acq_time": "1953 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+537 multi-year detections in cell",
      "-5.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.02\u00b0N, 78.02\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00738",
    "latitude": 15.0225,
    "longitude": 78.0143,
    "region": "India Point (15.02\u00b0N, 78.01\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 306.9,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.9,
    "dbt": 26.0,
    "acq_date": "2026-09-06",
    "acq_time": "1953 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+537 multi-year detections in cell",
      "-5.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.02\u00b0N, 78.01\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00739",
    "latitude": 15.1764,
    "longitude": 76.6555,
    "region": "India Point (15.18\u00b0N, 76.66\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 297.7,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.9,
    "dbt": 41.4,
    "acq_date": "2026-09-06",
    "acq_time": "1953 UTC",
    "shap_reasons": [
      "+-0.48 high built industrial contrast",
      "+2911 multi-year detections in cell",
      "-1.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.18\u00b0N, 76.66\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00740",
    "latitude": 15.1674,
    "longitude": 76.3793,
    "region": "India Point (15.17\u00b0N, 76.38\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 295.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 3,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 0.8,
    "dbt": 26.9,
    "acq_date": "2026-09-06",
    "acq_time": "1953 UTC",
    "shap_reasons": [
      "+0.04 high built industrial contrast",
      "+806 multi-year detections in cell",
      "-0.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.17\u00b0N, 76.38\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00741",
    "latitude": 29.4752,
    "longitude": 76.858,
    "region": "Registered Industrial Facility #6268",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 324.5,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 16,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.0,
    "dbt": 35.0,
    "acq_date": "2026-09-06",
    "acq_time": "2129 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+346 multi-year detections in cell",
      "-7.2km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #6268",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00742",
    "latitude": 28.3475,
    "longitude": 77.231,
    "region": "Registered Industrial Facility #2380",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 304.7,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.1,
    "dbt": 18.3,
    "acq_date": "2026-09-06",
    "acq_time": "2129 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+115 multi-year detections in cell",
      "-11.2km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #2380",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00743",
    "latitude": 27.2856,
    "longitude": 73.8392,
    "region": "India Point (27.29\u00b0N, 73.84\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 304.0,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 0.9,
    "dbt": 12.1,
    "acq_date": "2026-09-06",
    "acq_time": "2129 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 2.4 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (27.29\u00b0N, 73.84\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00744",
    "latitude": 22.9315,
    "longitude": 69.7011,
    "region": "India Point (22.93\u00b0N, 69.70\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 302.4,
    "confidence": 97,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.4,
    "dbt": 10.2,
    "acq_date": "2026-09-06",
    "acq_time": "2131 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+760 multi-year detections in cell",
      "-4.6km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.93\u00b0N, 69.70\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00745",
    "latitude": 21.1069,
    "longitude": 72.6431,
    "region": "India Point (21.11\u00b0N, 72.64\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 298.8,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.8,
    "dbt": 14.5,
    "acq_date": "2026-09-06",
    "acq_time": "2131 UTC",
    "shap_reasons": [
      "+-0.52 high built industrial contrast",
      "+3749 multi-year detections in cell",
      "-1.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.11\u00b0N, 72.64\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00746",
    "latitude": 21.1059,
    "longitude": 72.6475,
    "region": "India Point (21.11\u00b0N, 72.65\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 308.4,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.8,
    "dbt": 23.7,
    "acq_date": "2026-09-06",
    "acq_time": "2131 UTC",
    "shap_reasons": [
      "+-0.45 high built industrial contrast",
      "+4906 multi-year detections in cell",
      "-1.1km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.11\u00b0N, 72.65\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00747",
    "latitude": 15.6574,
    "longitude": 73.9885,
    "region": "Registered Industrial Facility #19759",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 302.9,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 2.0,
    "dbt": 17.9,
    "acq_date": "2026-09-06",
    "acq_time": "2133 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1403 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #19759",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00748",
    "latitude": 33.5454,
    "longitude": 71.5515,
    "region": "India Point (33.55\u00b0N, 71.55\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 306.9,
    "confidence": 62,
    "classification": "UNKNOWN",
    "classificationConfidence": 62,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.5,
    "dbt": 13.3,
    "acq_date": "2026-09-06",
    "acq_time": "2129 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (33.55\u00b0N, 71.55\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00749",
    "latitude": 33.2961,
    "longitude": 71.1871,
    "region": "Registered Industrial Facility #9769",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 313.3,
    "confidence": 100,
    "classification": "OFFSHORE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 6,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.5,
    "dbt": 19.5,
    "acq_date": "2026-09-06",
    "acq_time": "2129 UTC",
    "shap_reasons": [
      "maritime offshore coordinates",
      "isolated platform flaring signature"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #9769",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00750",
    "latitude": 33.298,
    "longitude": 71.1844,
    "region": "India Point (33.30\u00b0N, 71.18\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 307.3,
    "confidence": 53,
    "classification": "UNKNOWN",
    "classificationConfidence": 53,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.9,
    "dbt": 14.4,
    "acq_date": "2026-09-06",
    "acq_time": "2129 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (33.30\u00b0N, 71.18\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00751",
    "latitude": 32.8888,
    "longitude": 71.6173,
    "region": "India Point (32.89\u00b0N, 71.62\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 309.4,
    "confidence": 63,
    "classification": "UNKNOWN",
    "classificationConfidence": 63,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 7,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.6,
    "dbt": 14.4,
    "acq_date": "2026-09-06",
    "acq_time": "2129 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (32.89\u00b0N, 71.62\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00752",
    "latitude": 32.5733,
    "longitude": 72.5639,
    "region": "India Point (32.57\u00b0N, 72.56\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 308.1,
    "confidence": 67,
    "classification": "UNKNOWN",
    "classificationConfidence": 67,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 8,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.9,
    "dbt": 12.5,
    "acq_date": "2026-09-06",
    "acq_time": "2129 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (32.57\u00b0N, 72.56\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00753",
    "latitude": 32.6544,
    "longitude": 70.4734,
    "region": "Registered Industrial Facility #5195",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 307.3,
    "confidence": 100,
    "classification": "OFFSHORE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 4,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 1.1,
    "dbt": 14.0,
    "acq_date": "2026-09-06",
    "acq_time": "2129 UTC",
    "shap_reasons": [
      "maritime offshore coordinates",
      "isolated platform flaring signature"
    ],
    "context": [
      {
        "label": "Registered Industrial Facility #5195",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-VIIRS-00754",
    "latitude": 32.2894,
    "longitude": 70.7401,
    "region": "India Point (32.29\u00b0N, 70.74\u00b0E)",
    "satellite": "VIIRS NOAA-21 (J2)",
    "brightness": 308.9,
    "confidence": 67,
    "classification": "UNKNOWN",
    "classificationConfidence": 67,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 5,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 1.3,
    "dbt": 15.1,
    "acq_date": "2026-09-06",
    "acq_time": "2129 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (32.29\u00b0N, 70.74\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS VIIRS NOAA-21 (J2) Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00755",
    "latitude": 28.569,
    "longitude": 96.9546,
    "region": "India Point (28.57\u00b0N, 96.95\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 27,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.7,
    "dbt": 35.0,
    "acq_date": "2026-09-06",
    "acq_time": "247 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 9.2 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (28.57\u00b0N, 96.95\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00756",
    "latitude": 22.3774,
    "longitude": 87.2796,
    "region": "India Point (22.38\u00b0N, 87.28\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 83,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 83,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 52,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 12.9,
    "dbt": 35.0,
    "acq_date": "2026-09-06",
    "acq_time": "249 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+3137 multi-year detections in cell",
      "-20.0km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (22.38\u00b0N, 87.28\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00757",
    "latitude": 22.3641,
    "longitude": 87.3046,
    "region": "India Point (22.36\u00b0N, 87.30\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 86,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 34,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 8.5,
    "dbt": 35.0,
    "acq_date": "2026-09-06",
    "acq_time": "249 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 8.6 peak diurnal clearing",
      "12 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (22.36\u00b0N, 87.30\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00758",
    "latitude": 21.0741,
    "longitude": 85.0447,
    "region": "India Point (21.07\u00b0N, 85.04\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 92,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 51,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 12.8,
    "dbt": 35.0,
    "acq_date": "2026-09-06",
    "acq_time": "249 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+205 multi-year detections in cell",
      "-3.9km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.07\u00b0N, 85.04\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00759",
    "latitude": 20.9523,
    "longitude": 86.0466,
    "region": "India Point (20.95\u00b0N, 86.05\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 81,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 81,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 46,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 11.6,
    "dbt": 35.0,
    "acq_date": "2026-09-06",
    "acq_time": "249 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+3128 multi-year detections in cell",
      "-13.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.95\u00b0N, 86.05\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00760",
    "latitude": 20.9696,
    "longitude": 85.1692,
    "region": "India Point (20.97\u00b0N, 85.17\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 67,
    "classification": "UNKNOWN",
    "classificationConfidence": 67,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 54,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 13.4,
    "dbt": 35.0,
    "acq_date": "2026-09-06",
    "acq_time": "249 UTC",
    "shap_reasons": [
      "confidence < 0.70 abstained to UNKNOWN"
    ],
    "context": [
      {
        "label": "India Point (20.97\u00b0N, 85.17\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00761",
    "latitude": 35.4793,
    "longitude": 70.5268,
    "region": "India Point (35.48\u00b0N, 70.53\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 26,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.6,
    "dbt": 35.0,
    "acq_date": "2026-09-06",
    "acq_time": "423 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 9.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (35.48\u00b0N, 70.53\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00762",
    "latitude": 12.6788,
    "longitude": 77.0656,
    "region": "India Point (12.68\u00b0N, 77.07\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 92,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 92,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 20,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.0,
    "dbt": 35.0,
    "acq_date": "2026-09-06",
    "acq_time": "1518 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 20.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (12.68\u00b0N, 77.07\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00763",
    "latitude": 15.18,
    "longitude": 76.6739,
    "region": "India Point (15.18\u00b0N, 76.67\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 23,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 5.6,
    "dbt": 35.0,
    "acq_date": "2026-09-06",
    "acq_time": "1518 UTC",
    "shap_reasons": [
      "+-0.57 high built industrial contrast",
      "+240 multi-year detections in cell",
      "-1.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.18\u00b0N, 76.67\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00764",
    "latitude": 15.1786,
    "longitude": 76.6642,
    "region": "India Point (15.18\u00b0N, 76.66\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 100,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.7,
    "dbt": 35.0,
    "acq_date": "2026-09-06",
    "acq_time": "1518 UTC",
    "shap_reasons": [
      "+-0.16 high built industrial contrast",
      "+518 multi-year detections in cell",
      "-0.7km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (15.18\u00b0N, 76.66\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00765",
    "latitude": 20.7957,
    "longitude": 85.2622,
    "region": "India Point (20.80\u00b0N, 85.26\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 74,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 74,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 20,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 5.0,
    "dbt": 35.0,
    "acq_date": "2026-09-06",
    "acq_time": "2201 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+37 multi-year detections in cell",
      "-5.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.80\u00b0N, 85.26\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00766",
    "latitude": 23.6899,
    "longitude": 87.114,
    "region": "India Point (23.69\u00b0N, 87.11\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 87,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 87,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 42,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 10.4,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "328 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+31 multi-year detections in cell",
      "-5.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (23.69\u00b0N, 87.11\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00767",
    "latitude": 23.7754,
    "longitude": 86.2083,
    "region": "India Point (23.78\u00b0N, 86.21\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 78,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 78,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 41,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 10.3,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "328 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+1522 multi-year detections in cell",
      "-9.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (23.78\u00b0N, 86.21\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00768",
    "latitude": 21.9201,
    "longitude": 83.3491,
    "region": "India Point (21.92\u00b0N, 83.35\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 96,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 24,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 5.9,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "330 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+3121 multi-year detections in cell",
      "-7.3km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.92\u00b0N, 83.35\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00769",
    "latitude": 21.7502,
    "longitude": 83.8498,
    "region": "India Point (21.75\u00b0N, 83.85\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 98,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 98,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 33,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 8.2,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "330 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 9.1 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (21.75\u00b0N, 83.85\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00770",
    "latitude": 21.7425,
    "longitude": 83.8371,
    "region": "India Point (21.74\u00b0N, 83.84\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 91,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 91,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 34,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 8.6,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "330 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+50 multi-year detections in cell",
      "-6.4km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.74\u00b0N, 83.84\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00771",
    "latitude": 21.7408,
    "longitude": 83.8481,
    "region": "India Point (21.74\u00b0N, 83.85\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 86,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 86,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 40,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 10.1,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "330 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 9.1 peak diurnal clearing",
      "5 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (21.74\u00b0N, 83.85\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00772",
    "latitude": 20.9617,
    "longitude": 86.0148,
    "region": "India Point (20.96\u00b0N, 86.01\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 72,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 72,
    "risk": "Moderate",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 75,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 18.6,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "330 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+536 multi-year detections in cell",
      "-11.2km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (20.96\u00b0N, 86.01\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00773",
    "latitude": 21.1774,
    "longitude": 81.3874,
    "region": "India Point (21.18\u00b0N, 81.39\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 87,
    "classification": "PERSISTENT_INDUSTRIAL",
    "classificationConfidence": 87,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 19,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 4.7,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "330 UTC",
    "shap_reasons": [
      "+0.00 high built industrial contrast",
      "+83 multi-year detections in cell",
      "-3.8km from industrial park"
    ],
    "context": [
      {
        "label": "India Point (21.18\u00b0N, 81.39\u00b0E)",
        "distance": "0 m",
        "type": "industrial"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00774",
    "latitude": 19.0953,
    "longitude": 82.164,
    "region": "India Point (19.10\u00b0N, 82.16\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 80,
    "classification": "FOREST",
    "classificationConfidence": 80,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 20,
    "nearbyIndustrialArea": false,
    "populationExposure": "Moderate",
    "frp": 5.1,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "330 UTC",
    "shap_reasons": [
      "-20000m from forest reserve edge",
      "elevation 150m terrain",
      "zero repeat persistence in prior years"
    ],
    "context": [
      {
        "label": "India Point (19.10\u00b0N, 82.16\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00775",
    "latitude": 17.3519,
    "longitude": 82.4341,
    "region": "India Point (17.35\u00b0N, 82.43\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 20,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 5.0,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "330 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 9.0 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (17.35\u00b0N, 82.43\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00776",
    "latitude": 15.2975,
    "longitude": 79.9092,
    "region": "India Point (15.30\u00b0N, 79.91\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 25,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.2,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "330 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 8.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (15.30\u00b0N, 79.91\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00777",
    "latitude": 15.2963,
    "longitude": 79.9182,
    "region": "India Point (15.30\u00b0N, 79.92\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 39,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 9.8,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "330 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 8.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (15.30\u00b0N, 79.92\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00778",
    "latitude": 14.8267,
    "longitude": 79.6608,
    "region": "India Point (14.83\u00b0N, 79.66\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 28,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 6.9,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "330 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 8.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.83\u00b0N, 79.66\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00779",
    "latitude": 12.5193,
    "longitude": 79.08,
    "region": "India Point (12.52\u00b0N, 79.08\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 28,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 7.1,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "330 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 8.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (12.52\u00b0N, 79.08\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00780",
    "latitude": 10.9327,
    "longitude": 78.4949,
    "region": "India Point (10.93\u00b0N, 78.49\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 58,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 14.4,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "332 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 8.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.93\u00b0N, 78.49\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00781",
    "latitude": 27.8773,
    "longitude": 96.9074,
    "region": "India Point (27.88\u00b0N, 96.91\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 80,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 80,
    "risk": "Moderate",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 54,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 13.5,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "854 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 15.4 peak diurnal clearing",
      "2 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (27.88\u00b0N, 96.91\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00782",
    "latitude": 9.5416,
    "longitude": 77.898,
    "region": "India Point (9.54\u00b0N, 77.90\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 55,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 13.7,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "1028 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 15.7 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (9.54\u00b0N, 77.90\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00783",
    "latitude": 10.9466,
    "longitude": 78.7894,
    "region": "India Point (10.95\u00b0N, 78.79\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 64,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 16.0,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "1028 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 15.7 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (10.95\u00b0N, 78.79\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00784",
    "latitude": 14.6201,
    "longitude": 79.2697,
    "region": "India Point (14.62\u00b0N, 79.27\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 94,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 94,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 52,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 12.9,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "1028 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 15.8 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.62\u00b0N, 79.27\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00785",
    "latitude": 14.6497,
    "longitude": 75.647,
    "region": "India Point (14.65\u00b0N, 75.65\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 154,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 38.5,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "1030 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 15.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.65\u00b0N, 75.65\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00786",
    "latitude": 14.6484,
    "longitude": 75.6381,
    "region": "India Point (14.65\u00b0N, 75.64\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 97,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 97,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 30,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 7.6,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "1030 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 15.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (14.65\u00b0N, 75.64\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00787",
    "latitude": 18.5698,
    "longitude": 72.2401,
    "region": "India Point (18.57\u00b0N, 72.24\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 100,
    "classification": "OFFSHORE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": true,
    "abnormal": false,
    "historicalFrequency": 88,
    "thermalDeviation": 75,
    "nearbyIndustrialArea": true,
    "populationExposure": "Moderate",
    "frp": 18.8,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "1032 UTC",
    "shap_reasons": [
      "maritime offshore coordinates",
      "isolated platform flaring signature"
    ],
    "context": [
      {
        "label": "India Point (18.57\u00b0N, 72.24\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00788",
    "latitude": 23.1767,
    "longitude": 68.8634,
    "region": "India Point (23.18\u00b0N, 68.86\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 82,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 20.4,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "1032 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 15.1 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (23.18\u00b0N, 68.86\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00789",
    "latitude": 30.6185,
    "longitude": 72.1363,
    "region": "India Point (30.62\u00b0N, 72.14\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 100,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 35,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 8.8,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "1034 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 15.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (30.62\u00b0N, 72.14\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00790",
    "latitude": 31.2589,
    "longitude": 74.1398,
    "region": "India Point (31.26\u00b0N, 74.14\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 100,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 100,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 34,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 8.4,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "1034 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 15.5 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (31.26\u00b0N, 74.14\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  },
  {
    "id": "FIRMS-MODIS-00791",
    "latitude": 31.3294,
    "longitude": 72.213,
    "region": "India Point (31.33\u00b0N, 72.21\u00b0E)",
    "satellite": "MODIS Terra/Aqua",
    "brightness": 330.0,
    "confidence": 96,
    "classification": "CROP_RESIDUE",
    "classificationConfidence": 96,
    "risk": "High",
    "persistent": false,
    "abnormal": false,
    "historicalFrequency": 15,
    "thermalDeviation": 69,
    "nearbyIndustrialArea": false,
    "populationExposure": "High",
    "frp": 17.2,
    "dbt": 35.0,
    "acq_date": "2026-09-07",
    "acq_time": "1034 UTC",
    "shap_reasons": [
      "+0.00 agricultural landscape context",
      "local hour 15.4 peak diurnal clearing",
      "1 active months (ephemeral stubble)"
    ],
    "context": [
      {
        "label": "India Point (31.33\u00b0N, 72.21\u00b0E)",
        "distance": "0 m",
        "type": "environmental"
      },
      {
        "label": "Real NASA FIRMS MODIS Terra/Aqua Sensor",
        "distance": "Verified",
        "type": "infrastructure"
      }
    ]
  }
];
