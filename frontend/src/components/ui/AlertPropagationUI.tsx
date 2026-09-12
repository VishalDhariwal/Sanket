"use client";

/**
 * AlertPropagationUI — Phase 13 Geospatial Intelligence Map
 *
 * Real NASA Satellite Imagery Hero View:
 *   - Central hero: Real 2048x2048 NASA Blue Marble satellite terrain + VIIRS night lights
 *     (public/maps/india-satellite.jpg) in authentic EPSG:4326 geospatial projection
 *   - Thin subtle state administrative boundaries & coastline depth
 *   - NASA FIRMS-style thermal anomaly detections across India
 *   - High-priority Jharkhand target epicenter with telemetry & reticle
 *   - 3 curved alert propagation routes from Jharkhand to District, State, and National nodes
 *   - Compact left-side Sensor Telemetry panel
 *   - Compact right-side Incident Intelligence packet (SANKET-TH-001)
 *   - Zero React re-renders during motion (deterministic scrollStore-driven RAF loop)
 */

import React, { useCallback, useEffect, useRef, useState } from "react";
import { scrollStore } from "@/lib/three/scrollStore";
import { THERMAL_HOTSPOTS } from "@/config/hotspots.config";

export interface HotspotIncidentProfile {
  id: string;
  incidentId: string;
  name: string;
  location?: string; // alias for name
  region: string;
  state: string;
  coordinates: string;
  severity: "CRITICAL" | "ELEVATED" | "MODERATE" | "ACTIVE";
  thermalIntensity: string;
  landUse: string;
  status: string;
  incidentType: string;
  confidence: string;
  initialAssessment: {
    line1: string;
    line2: string;
  };
  possibleCause?: string;
  evidenceRows?: Array<{
    label: string;
    value: string;
    status: string;
    isAlert: boolean;
  }>;
  nearestFireResponse: string;
  nearestPoliceResponse: string;
  districtControl: string;
  responseDistance: string;
  estimatedResponse: string;
}

const HOTSPOT_INCIDENT_PROFILES: Record<string, HotspotIncidentProfile> = {
  primary: {
    id: "primary",
    incidentId: "SANKET-TH-001",
    name: "JHARKHAND INDUSTRIAL BASIN",
    location: "JHARKHAND INDUSTRIAL BASIN",
    region: "CHOTA NAGPUR COAL BELT",
    state: "JHARKHAND",
    coordinates: "23.8241° N / 86.4428° E",
    severity: "CRITICAL",
    thermalIntensity: "~900°C+",
    landUse: "INDUSTRIAL / COAL WASH",
    status: "ACTIVE",
    incidentType: "INDUSTRIAL FIRE",
    confidence: "94.8%",
    initialAssessment: {
      line1: "High-intensity thermal activity detected within the selected sector.",
      line2: "Persistent heat signatures indicate an active anomaly requiring ground verification.",
    },
    possibleCause: "Heavy industrial furnace containment failure or surface coal flare",
    evidenceRows: [
      { label: "THERMAL INTENSITY", value: "~900°C+", status: "STRONG", isAlert: true },
      { label: "PERSISTENCE", value: "HIGH", status: "MATCH", isAlert: false },
      { label: "INDUSTRIAL LAND USE", value: "VERIFIED", status: "MATCH", isAlert: false },
      { label: "FACILITY PROXIMITY", value: "CONFIRMED", status: "MATCH", isAlert: false },
    ],
    nearestFireResponse: "BOKARO FIRE & EMERGENCY UNIT",
    nearestPoliceResponse: "SECTOR IV POLICE DISPATCH",
    districtControl: "BOKARO DISTRICT CONTROL ROOM",
    responseDistance: "6.4 KM",
    estimatedResponse: "08 MIN",
  },
  "hotspot-primary": {
    id: "primary",
    incidentId: "SANKET-TH-001",
    name: "JHARKHAND INDUSTRIAL BASIN",
    location: "JHARKHAND INDUSTRIAL BASIN",
    region: "CHOTA NAGPUR COAL BELT",
    state: "JHARKHAND",
    coordinates: "23.8241° N / 86.4428° E",
    severity: "CRITICAL",
    thermalIntensity: "~900°C+",
    landUse: "INDUSTRIAL / COAL WASH",
    status: "ACTIVE",
    incidentType: "INDUSTRIAL FIRE",
    confidence: "94.8%",
    initialAssessment: {
      line1: "High-intensity thermal activity detected within the selected sector.",
      line2: "Persistent heat signatures indicate an active anomaly requiring ground verification.",
    },
    possibleCause: "Heavy industrial furnace containment failure or surface coal flare",
    evidenceRows: [
      { label: "THERMAL INTENSITY", value: "~900°C+", status: "STRONG", isAlert: true },
      { label: "PERSISTENCE", value: "HIGH", status: "MATCH", isAlert: false },
      { label: "INDUSTRIAL LAND USE", value: "VERIFIED", status: "MATCH", isAlert: false },
      { label: "FACILITY PROXIMITY", value: "CONFIRMED", status: "MATCH", isAlert: false },
    ],
    nearestFireResponse: "BOKARO FIRE & EMERGENCY UNIT",
    nearestPoliceResponse: "SECTOR IV POLICE DISPATCH",
    districtControl: "BOKARO DISTRICT CONTROL ROOM",
    responseDistance: "6.4 KM",
    estimatedResponse: "08 MIN",
  },
  "hotspot-dhanbad": {
    id: "hotspot-dhanbad",
    incidentId: "SANKET-TH-002",
    name: "DHANBAD COAL CORRIDOR",
    location: "DHANBAD COAL CORRIDOR",
    region: "JHARIA SECTOR",
    state: "JHARKHAND",
    coordinates: "23.7920° N / 86.4310° E",
    severity: "ELEVATED",
    thermalIntensity: "~710°C",
    landUse: "OPENCAST COAL SEAM",
    status: "ACTIVE",
    incidentType: "INDUSTRIAL HEAT ANOMALY",
    confidence: "91.2%",
    initialAssessment: {
      line1: "Persistent subsurface thermal dissipation detected along open colliery perimeter.",
      line2: "Heat plume confirms spontaneous combustion within active pit coal face.",
    },
    possibleCause: "Spontaneous subsurface coal seam combustion",
    nearestFireResponse: "DHANBAD CENTRAL FIRE STATION",
    nearestPoliceResponse: "JHARIA REGIONAL POLICE OUTPOST",
    districtControl: "DHANBAD EMERGENCY OPS ROOM",
    responseDistance: "5.8 KM",
    estimatedResponse: "09 MIN",
  },
  "hotspot-rourkela": {
    id: "hotspot-rourkela",
    incidentId: "SANKET-TH-003",
    name: "ROURKELA STEEL BASIN",
    location: "ROURKELA STEEL BASIN",
    region: "SUNDARGARH SECTOR",
    state: "ODISHA",
    coordinates: "22.2510° N / 84.8520° E",
    severity: "ELEVATED",
    thermalIntensity: "~670°C",
    landUse: "HEAVY METALLURGY",
    status: "ACTIVE",
    incidentType: "INDUSTRIAL HEAT ANOMALY",
    confidence: "89.7%",
    initialAssessment: {
      line1: "Concentrated thermal output aligned with blast furnace slag disposal sector.",
      line2: "Spectral emissions verify cyclic molten slag discharge with normal plume dispersal.",
    },
    possibleCause: "Molten slag dumping and tapping heat release",
    nearestFireResponse: "ROURKELA STEEL PLANT FIRE WING",
    nearestPoliceResponse: "PLANT SITE POLICE STATION",
    districtControl: "SUNDARGARH DISTRICT CONTROL",
    responseDistance: "7.2 KM",
    estimatedResponse: "10 MIN",
  },
  "hotspot-korba": {
    id: "hotspot-korba",
    incidentId: "SANKET-TH-004",
    name: "KORBA ENERGY COMPLEX",
    location: "KORBA ENERGY COMPLEX",
    region: "HASDEO BASIN",
    state: "CHHATTISGARH",
    coordinates: "22.3610° N / 82.7130° E",
    severity: "ELEVATED",
    thermalIntensity: "~690°C",
    landUse: "THERMAL POWER GENERATION",
    status: "ACTIVE",
    incidentType: "INDUSTRIAL HEAT ANOMALY",
    confidence: "90.5%",
    initialAssessment: {
      line1: "High thermal flux detected from cooling channels and flue gas emission stacks.",
      line2: "Heat signature consistent with full-load baseload utility turbine operation.",
    },
    possibleCause: "Baseload turbine exhaust and ash discharge",
    nearestFireResponse: "KORBA NTPC FIRE COMMAND",
    nearestPoliceResponse: "DARRI POLICE STATION",
    districtControl: "KORBA DISTRICT CONTROL CENTRE",
    responseDistance: "6.1 KM",
    estimatedResponse: "08 MIN",
  },
  "hotspot-singrauli": {
    id: "hotspot-singrauli",
    incidentId: "SANKET-TH-005",
    name: "SINGRAULI ENERGY BASIN",
    location: "SINGRAULI ENERGY BASIN",
    region: "RIHAND RESERVOIR BELT",
    state: "MADHYA PRADESH",
    coordinates: "24.2015° N / 82.6720° E",
    severity: "ELEVATED",
    thermalIntensity: "~640°C",
    landUse: "MINING & POWER UTILITY",
    status: "ACTIVE",
    incidentType: "INDUSTRIAL HEAT ANOMALY",
    confidence: "88.3%",
    initialAssessment: {
      line1: "Multiple moderate-intensity heat points along open cast conveyor transit route.",
      line2: "Thermal dispersion profile conforms to active surface haulage and transfer station.",
    },
    possibleCause: "Conveyor friction and coal transit heating",
    nearestFireResponse: "WAIDHAN FIRE DIVISION",
    nearestPoliceResponse: "SINGRAULI INDUSTRIAL POLICE",
    districtControl: "SINGRAULI EMERGENCY CONTROL",
    responseDistance: "8.5 KM",
    estimatedResponse: "12 MIN",
  },
  "hotspot-angul": {
    id: "hotspot-angul",
    incidentId: "SANKET-TH-006",
    name: "ANGUL SMELTER SECTOR",
    location: "ANGUL SMELTER SECTOR",
    region: "BRAHMANI BASIN",
    state: "ODISHA",
    coordinates: "20.9510° N / 85.2230° E",
    severity: "MODERATE",
    thermalIntensity: "~615°C",
    landUse: "ALUMINIUM SMELTING",
    status: "ACTIVE",
    incidentType: "INDUSTRIAL HEAT ANOMALY",
    confidence: "87.4%",
    initialAssessment: {
      line1: "Sustained thermal plateau detected across electrolytic reduction cell potlines.",
      line2: "No uncontrolled flame front detected beyond factory security perimeter.",
    },
    possibleCause: "Reduction potline operational thermal release",
    nearestFireResponse: "NALCO SECTOR FIRE BRIGADE",
    nearestPoliceResponse: "BANARPAL POLICE OUTPOST",
    districtControl: "ANGUL DISASTER CONTROL ROOM",
    responseDistance: "9.4 KM",
    estimatedResponse: "13 MIN",
  },
  "hotspot-durgapur": {
    id: "hotspot-durgapur",
    incidentId: "SANKET-TH-007",
    name: "DURGAPUR INDUSTRIAL BELT",
    location: "DURGAPUR INDUSTRIAL BELT",
    region: "DAMODAR VALLEY",
    state: "WEST BENGAL",
    coordinates: "23.5210° N / 87.3120° E",
    severity: "ELEVATED",
    thermalIntensity: "~635°C",
    landUse: "ALLOY STEEL & CHEMICALS",
    status: "ACTIVE",
    incidentType: "INDUSTRIAL HEAT ANOMALY",
    confidence: "89.1%",
    initialAssessment: {
      line1: "Distinct infrared bloom localized over heavy rolling mill and coke oven batteries.",
      line2: "Continuous thermal output verified across consecutive sensor acquisitions.",
    },
    possibleCause: "Coke battery heat quench and alloy casting",
    nearestFireResponse: "DURGAPUR STEEL FIRE STATION",
    nearestPoliceResponse: "DAMODAR POLICE POST",
    districtControl: "PASCHIM BARDHAMAN OPS ROOM",
    responseDistance: "4.8 KM",
    estimatedResponse: "07 MIN",
  },
  "hotspot-bhilai": {
    id: "hotspot-bhilai",
    incidentId: "SANKET-TH-008",
    name: "BHILAI METALLURGICAL COMPLEX",
    location: "BHILAI METALLURGICAL COMPLEX",
    region: "DURG-BHILAI SECTOR",
    state: "CHHATTISGARH",
    coordinates: "21.1920° N / 81.3810° E",
    severity: "MODERATE",
    thermalIntensity: "~620°C",
    landUse: "STEEL & RAIL FABRICATION",
    status: "ACTIVE",
    incidentType: "INDUSTRIAL HEAT ANOMALY",
    confidence: "88.0%",
    initialAssessment: {
      line1: "High-heat thermal locus recorded within oxygen converter and rail mill section.",
      line2: "Controlled industrial process signature with no anomaly escalation alerts.",
    },
    possibleCause: "Oxygen converter operational exhaust",
    nearestFireResponse: "BHILAI SECTOR 1 FIRE DEPOT",
    nearestPoliceResponse: "BHILAI BHATTI POLICE",
    districtControl: "DURG DISTRICT DISASTER CENTRE",
    responseDistance: "5.5 KM",
    estimatedResponse: "08 MIN",
  },
  "hotspot-chandrapur": {
    id: "hotspot-chandrapur",
    incidentId: "SANKET-TH-009",
    name: "CHANDRAPUR THERMAL BASIN",
    location: "CHANDRAPUR THERMAL BASIN",
    region: "VIDARBHA INDUSTRIAL BELT",
    state: "MAHARASHTRA",
    coordinates: "19.9612° N / 79.3024° E",
    severity: "ELEVATED",
    thermalIntensity: "~680°C",
    landUse: "COAL POWER & CEMENT",
    status: "ACTIVE",
    incidentType: "INDUSTRIAL HEAT ANOMALY",
    confidence: "91.5%",
    initialAssessment: {
      line1: "Intense thermal radiance recorded over kiln exhaust and open coal storage yard.",
      line2: "Continuous heat signature verified across multiple satellite orbital overpasses.",
    },
    possibleCause: "Rotary cement kiln clinker processing",
    nearestFireResponse: "CHANDRAPUR MIDC FIRE STATION",
    nearestPoliceResponse: "RAMNAGAR INDUSTRIAL POLICE",
    districtControl: "CHANDRAPUR DISASTER OPERATIONS",
    responseDistance: "7.8 KM",
    estimatedResponse: "11 MIN",
  },
  "hotspot-nagpur": {
    id: "hotspot-nagpur",
    incidentId: "SANKET-TH-010",
    name: "NAGPUR INDUSTRIAL CORRIDOR",
    location: "NAGPUR INDUSTRIAL CORRIDOR",
    region: "MIHAN ECONOMIC ZONE",
    state: "MAHARASHTRA",
    coordinates: "21.1510° N / 79.0820° E",
    severity: "MODERATE",
    thermalIntensity: "~605°C",
    landUse: "MANUFACTURING & WAREHOUSING",
    status: "ACTIVE",
    incidentType: "URBAN THERMAL ANOMALY",
    confidence: "85.6%",
    initialAssessment: {
      line1: "Thermal radiance elevated within engineering and manufacturing fabrication zone.",
      line2: "Sub-pixel detection analysis shows localized furnace and fabrication heat.",
    },
    possibleCause: "Fabrication furnace and high-density industrial heating",
    nearestFireResponse: "MIHAN FIRE & RESCUE SQUAD",
    nearestPoliceResponse: "HINGNA POLICE DISPATCH",
    districtControl: "NAGPUR METRO CONTROL ROOM",
    responseDistance: "6.9 KM",
    estimatedResponse: "09 MIN",
  },
  "hotspot-bellary": {
    id: "hotspot-bellary",
    incidentId: "SANKET-TH-011",
    name: "BELLARY MINERAL EXTRACTION ZONE",
    location: "BELLARY MINERAL EXTRACTION ZONE",
    region: "TUNGABHADRA BASIN",
    state: "KARNATAKA",
    coordinates: "15.1420° N / 76.9215° E",
    severity: "MODERATE",
    thermalIntensity: "~585°C",
    landUse: "SURFACE MINING & PELLETIZATION",
    status: "ACTIVE",
    incidentType: "FOREST FIRE INDICATOR",
    confidence: "86.8%",
    initialAssessment: {
      line1: "Localized thermal anomaly identified within quarry blast and ore sintering perimeter.",
      line2: "Signature matches diurnal processing cycle with steady shortwave emission.",
    },
    possibleCause: "Sinter plant discharge and scrub ridge flare",
    nearestFireResponse: "BALLARI CENTRAL FIRE STATION",
    nearestPoliceResponse: "CANTONMENT POLICE BALLARI",
    districtControl: "BALLARI DISTRICT DISASTER CELL",
    responseDistance: "12.4 KM",
    estimatedResponse: "16 MIN",
  },
  "hotspot-jharia": {
    id: "hotspot-jharia",
    incidentId: "SANKET-TH-012",
    name: "JHARIA COLLIERY SECTOR",
    location: "JHARIA COLLIERY SECTOR",
    region: "DHANBAD MINING BASIN",
    state: "JHARKHAND",
    coordinates: "23.7510° N / 86.4210° E",
    severity: "CRITICAL",
    thermalIntensity: "~735°C",
    landUse: "SUB-SURFACE COAL SEAM",
    status: "ACTIVE",
    incidentType: "INDUSTRIAL FIRE",
    confidence: "93.4%",
    initialAssessment: {
      line1: "Uncontrolled sub-surface coal seam fire breaching ground surface in pit VI.",
      line2: "High carbon monoxide and thermal IR plume requiring active nitrogen capping.",
    },
    possibleCause: "Deep colliery spontaneous coal oxidation",
    nearestFireResponse: "BCCL MINING FIRE STATION",
    nearestPoliceResponse: "JHARIA COLLIERY POLICE",
    districtControl: "DHANBAD MINING CRISIS CELL",
    responseDistance: "4.3 KM",
    estimatedResponse: "06 MIN",
  },
  "hotspot-talcher": {
    id: "hotspot-talcher",
    incidentId: "SANKET-TH-013",
    name: "TALCHER THERMAL BELT",
    location: "TALCHER THERMAL BELT",
    region: "MAHANADI BASIN",
    state: "ODISHA",
    coordinates: "20.9520° N / 85.2310° E",
    severity: "MODERATE",
    thermalIntensity: "~575°C",
    landUse: "COAL POWER UTILITY",
    status: "ACTIVE",
    incidentType: "INDUSTRIAL HEAT ANOMALY",
    confidence: "86.1%",
    initialAssessment: {
      line1: "Routine thermal emission detected from boiler exhaust and ash disposal plant.",
      line2: "Telemetry indicates normal operational conditions with no external fire spread.",
    },
    possibleCause: "Superheater boiler thermal dissipation",
    nearestFireResponse: "MCL COALFIELD FIRE SERVICE",
    nearestPoliceResponse: "TALCHER TOWNSHIP POLICE",
    districtControl: "ANGUL DISTRICT EMERGENCY OPS",
    responseDistance: "8.1 KM",
    estimatedResponse: "11 MIN",
  },
  "hotspot-vindhyachal": {
    id: "hotspot-vindhyachal",
    incidentId: "SANKET-TH-014",
    name: "VINDHYACHAL BASIN",
    location: "VINDHYACHAL BASIN",
    region: "SONE RIVER VALLEY",
    state: "MADHYA PRADESH",
    coordinates: "24.1020° N / 82.6510° E",
    severity: "MODERATE",
    thermalIntensity: "~590°C",
    landUse: "THERMAL SUPERCENTER",
    status: "ACTIVE",
    incidentType: "INDUSTRIAL HEAT ANOMALY",
    confidence: "87.2%",
    initialAssessment: {
      line1: "Thermal baseline consistent with super thermal power station boiler operation.",
      line2: "No localized anomaly flags triggered by remote sensing spectral analysis.",
    },
    possibleCause: "Baseload boiler combustion and steam venting",
    nearestFireResponse: "VINDHYANAGAR FIRE POST",
    nearestPoliceResponse: "MORWA POLICE STATION",
    districtControl: "NORTHERN COALFIELDS CONTROL",
    responseDistance: "7.0 KM",
    estimatedResponse: "10 MIN",
  },
  "hotspot-ramagundam": {
    id: "hotspot-ramagundam",
    incidentId: "SANKET-TH-015",
    name: "RAMAGUNDAM ENERGY SECTOR",
    location: "RAMAGUNDAM ENERGY SECTOR",
    region: "GODAVARI VALLEY",
    state: "TELANGANA",
    coordinates: "18.7610° N / 79.4820° E",
    severity: "MODERATE",
    thermalIntensity: "~560°C",
    landUse: "THERMAL POWER & FERTILIZER",
    status: "ACTIVE",
    incidentType: "INDUSTRIAL HEAT ANOMALY",
    confidence: "85.0%",
    initialAssessment: {
      line1: "Thermal output mapped to fertilizer gasification unit and power boilers.",
      line2: "Normal plume dissipation with consistent day-night thermal balance.",
    },
    possibleCause: "Gasification plant exothermic reactions",
    nearestFireResponse: "NTPC RAMAGUNDAM FIRE COMMAND",
    nearestPoliceResponse: "GODAVARIKHANI POLICE STATION",
    districtControl: "PEDDAPALLI DISTRICT CONTROL",
    responseDistance: "6.7 KM",
    estimatedResponse: "09 MIN",
  },
  "hotspot-neyveli": {
    id: "hotspot-neyveli",
    incidentId: "SANKET-TH-016",
    name: "NEYVELI LIGNITE BASIN",
    location: "NEYVELI LIGNITE BASIN",
    region: "COROMANDEL PLAINS",
    state: "TAMIL NADU",
    coordinates: "11.6015° N / 79.4820° E",
    severity: "MODERATE",
    thermalIntensity: "~545°C",
    landUse: "LIGNITE MINING & GENERATION",
    status: "ACTIVE",
    incidentType: "FOREST FIRE INDICATOR",
    confidence: "83.4%",
    initialAssessment: {
      line1: "Low-level surface thermal anomaly noted along southern open pit boundary.",
      line2: "Infrared profile suggests controlled vegetation burn or pit perimeter flare.",
    },
    possibleCause: "Perimeter brush clearance and open pit heating",
    nearestFireResponse: "NLC THERMAL FIRE STATION",
    nearestPoliceResponse: "NEYVELI TOWNSHIP POLICE",
    districtControl: "CUDDALORE DISTRICT OPS ROOM",
    responseDistance: "5.2 KM",
    estimatedResponse: "07 MIN",
  },
  "scatter-5": {
    id: "scatter-5",
    incidentId: "SANKET-TH-021",
    name: "THANE-BELAPUR INDUSTRIAL CORRIDOR",
    location: "THANE-BELAPUR INDUSTRIAL CORRIDOR",
    region: "KONKAN COASTAL REGION",
    state: "MAHARASHTRA",
    coordinates: "19.1220° N / 73.1840° E",
    severity: "MODERATE",
    thermalIntensity: "~510°C",
    landUse: "URBAN MANUFACTURING",
    status: "ACTIVE",
    incidentType: "URBAN THERMAL ANOMALY",
    confidence: "86.4%",
    initialAssessment: {
      line1: "Elevated IR emissivity detected within high-density chemical packaging hub.",
      line2: "Sensor telemetry confirms localized heating with no radiant flame propagation.",
    },
    possibleCause: "Factory furnace exhaust and industrial steam discharge",
    nearestFireResponse: "TURBHE MIDC FIRE STATION",
    nearestPoliceResponse: "NAVI MUMBAI POLICE COMMAND",
    districtControl: "THANE DISASTER MANAGEMENT CELL",
    responseDistance: "3.8 KM",
    estimatedResponse: "06 MIN",
  },
  "scatter-6": {
    id: "scatter-6",
    incidentId: "SANKET-TH-022",
    name: "GULF OF KHAMBHAT INDUSTRIAL SECTOR",
    location: "GULF OF KHAMBHAT INDUSTRIAL SECTOR",
    region: "WESTERN MARITIME ZONE",
    state: "GUJARAT",
    coordinates: "22.1540° N / 72.2810° E",
    severity: "ELEVATED",
    thermalIntensity: "~710°C",
    landUse: "PETROCHEMICAL / REFINERY",
    status: "ACTIVE",
    incidentType: "INDUSTRIAL HEAT ANOMALY",
    confidence: "89.6%",
    initialAssessment: {
      line1: "High-radiance thermal cluster observed near coastal chemical storage installation.",
      line2: "Continuous IR spectral response indicates elevated flare-stack or process vessel heat.",
    },
    possibleCause: "Petrochemical refinery gas flaring and cracking",
    nearestFireResponse: "DAHEJ INDUSTRIAL FIRE BRIGADE",
    nearestPoliceResponse: "BHARUCH SEAPORT POLICE",
    districtControl: "BHARUCH DISTRICT EMERGENCY HQ",
    responseDistance: "11.5 KM",
    estimatedResponse: "14 MIN",
  },
  "scatter-8": {
    id: "scatter-8",
    incidentId: "SANKET-TH-024",
    name: "HOSPET RIDGE CANOPY SECTOR",
    location: "HOSPET RIDGE CANOPY SECTOR",
    region: "TUNGABHADRA HIGHLANDS",
    state: "KARNATAKA",
    coordinates: "15.3810° N / 76.6230° E",
    severity: "MODERATE",
    thermalIntensity: "~560°C",
    landUse: "DECIDUOUS FOREST RIDGE",
    status: "ACTIVE",
    incidentType: "FOREST FIRE INDICATOR",
    confidence: "85.2%",
    initialAssessment: {
      line1: "Brushland heat signature observed along rocky ridge with rising smoke column.",
      line2: "Thermal gradient indicates slow-moving surface fire in dry undergrowth.",
    },
    possibleCause: "Dry timber and brush fire along forest ridge",
    nearestFireResponse: "HOSPET EMERGENCY RESPONSE SQUAD",
    nearestPoliceResponse: "VIJAYANAGARA POLICE DIVISION",
    districtControl: "VIJAYANAGARA DISTRICT DISASTER CELL",
    responseDistance: "13.8 KM",
    estimatedResponse: "17 MIN",
  },
  "scatter-10": {
    id: "scatter-10",
    incidentId: "SANKET-TH-026",
    name: "INDO-GANGETIC AGRICULTURAL BELT",
    location: "INDO-GANGETIC AGRICULTURAL BELT",
    region: "NORTHERN PLAINS",
    state: "HARYANA / DELHI NCR",
    coordinates: "28.5210° N / 77.2540° E",
    severity: "ELEVATED",
    thermalIntensity: "~520°C",
    landUse: "AGRICULTURAL CROP RESIDUE",
    status: "ACTIVE",
    incidentType: "AGRICULTURAL BURN",
    confidence: "93.1%",
    initialAssessment: {
      line1: "Widespread crop residue combustion detected across adjoining agricultural plots.",
      line2: "Strong aerosol particulate and PM2.5 co-indicators verified by MODIS spectral bands.",
    },
    possibleCause: "Seasonal paddy stubble post-harvest field burning",
    nearestFireResponse: "FARIDABAD SECTOR 15 FIRE STATION",
    nearestPoliceResponse: "DELHI-AGRA HIGHWAY PATROL",
    districtControl: "NCR CRISIS MANAGEMENT CELL",
    responseDistance: "16.2 KM",
    estimatedResponse: "20 MIN",
  },
  "scatter-11": {
    id: "scatter-11",
    incidentId: "SANKET-TH-027",
    name: "HOOGHLY RIVER INDUSTRIAL BELT",
    location: "HOOGHLY RIVER INDUSTRIAL BELT",
    region: "LOWER GANGETIC METRO",
    state: "WEST BENGAL",
    coordinates: "22.6520° N / 88.2540° E",
    severity: "MODERATE",
    thermalIntensity: "~490°C",
    landUse: "URBAN LOGISTICS / JUTE MILLS",
    status: "ACTIVE",
    incidentType: "URBAN THERMAL ANOMALY",
    confidence: "84.3%",
    initialAssessment: {
      line1: "Elevated surface heat anomaly detected within dense logistics and recycling zone.",
      line2: "IR emissivity suggests contained industrial furnace or scrap reclamation burn.",
    },
    possibleCause: "Metal reclamation and municipal scrap processing",
    nearestFireResponse: "HOWRAH FIRE & RESCUE HEADQUARTERS",
    nearestPoliceResponse: "HOWRAH POLICE COMMISSIONERATE",
    districtControl: "KOLKATA METRO EMERGENCY CONTROL",
    responseDistance: "4.2 KM",
    estimatedResponse: "06 MIN",
  },
};

export function getHotspotProfile(id: string): HotspotIncidentProfile {
  if (HOTSPOT_INCIDENT_PROFILES[id]) {
    return HOTSPOT_INCIDENT_PROFILES[id];
  }
  if (id === "primary" || id === "hotspot-primary") {
    return HOTSPOT_INCIDENT_PROFILES["primary"];
  }
  // Generic deterministic profile for any additional unmapped scatter detection
  const num = parseInt(id.replace(/[^0-9]/g, "") || "1", 10);
  return {
    id,
    incidentId: `SANKET-TH-${String(num + 10).padStart(3, "0")}`,
    name: "REGIONAL THERMAL SECTOR",
    location: "REGIONAL THERMAL SECTOR",
    region: "CENTRAL OBSERVATION ZONE",
    state: "INDIA GEOSPATIAL SECTOR",
    coordinates: `${(20 + (num % 8)).toFixed(4)}° N / ${(78 + (num % 10)).toFixed(4)}° E`,
    severity: "MODERATE",
    thermalIntensity: `~${520 + (num % 5) * 40}°C`,
    landUse: "SURFACE MIXED",
    status: "ACTIVE",
    incidentType: num % 3 === 0 ? "AGRICULTURAL BURN" : num % 3 === 1 ? "FOREST FIRE INDICATOR" : "URBAN THERMAL ANOMALY",
    confidence: `${(83.0 + (num % 10) * 1.2).toFixed(1)}%`,
    initialAssessment: {
      line1: "Moderate infrared radiance detected within the monitored observation sector.",
      line2: "Telemetry indicates steady thermal signature under active surveillance tracking.",
    },
    possibleCause: "Surface operational heat or controlled vegetation clearance",
    nearestFireResponse: `SECTOR-${num} EMERGENCY FIRE UNIT`,
    nearestPoliceResponse: `REGIONAL POLICE DIVISION ${num}`,
    districtControl: `DISTRICT DISASTER CONTROL ${((num % 4) + 1)}`,
    responseDistance: `${(4.0 + (num % 9) * 1.5).toFixed(1)} KM`,
    estimatedResponse: `${String(6 + (num % 8)).padStart(2, "0")} MIN`,
  };
}

function ss(x: number, lo: number, hi: number): number {
  const t = Math.max(0, Math.min(1, (x - lo) / (hi - lo)));
  return t * t * (3 - 2 * t);
}

// Equirectangular projection mapping geographic (lon, lat) to 2048x2048 raster coordinates
// Bounding box: 65.0°E - 99.0°E (34.0° span), 5.0°N - 38.0°N (33.0° span)
function geoToSvg(lon: number, lat: number): { x: number; y: number } {
  const x = ((lon - 65.0) / 34.0) * 2048;
  const y = ((38.0 - lat) / 33.0) * 2048;
  return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
}

// NASA FIRMS sub-pixel scatter detections for realistic thermal coverage density
const SCATTER_DETECTIONS: Array<{ lon: number; lat: number; s: number }> = [
  { lon: 86.12, lat: 23.55, s: 2.8 },
  { lon: 85.58, lat: 23.84, s: 2.4 },
  { lon: 86.48, lat: 23.72, s: 2.0 },
  { lon: 84.85, lat: 21.35, s: 1.8 },
  { lon: 82.72, lat: 22.42, s: 1.6 },
  { lon: 73.18, lat: 19.12, s: 1.5 },
  { lon: 72.28, lat: 22.15, s: 1.4 },
  { lon: 83.35, lat: 17.65, s: 1.5 },
  { lon: 76.62, lat: 15.38, s: 1.3 },
  { lon: 79.42, lat: 13.12, s: 1.3 },
  { lon: 77.25, lat: 28.52, s: 1.6 },
  { lon: 88.25, lat: 22.65, s: 1.7 },
];

const FONT = "'SF Mono', 'Fira Code', 'Consolas', monospace";
const C_AMBER = "rgba(249, 115, 22, 0.95)";
const C_EMERALD = "rgba(61, 220, 132, 0.95)";
const C_TEXT = "rgba(225, 225, 225, 0.85)";
const C_TEXT_DIM = "rgba(160, 160, 160, 0.45)";

export function AlertPropagationUI() {
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotIncidentProfile | null>(null);

  // Interactive Emergency Dispatch (Part 4C - 3 Destinations)
  const [dispatchStatus, setDispatchStatus] = useState<"idle" | "dispatching" | "dispatched">("idle");
  // Route 1: Bokaro Fire & Emergency Unit
  const interactiveRouteRef = useRef<SVGPathElement>(null);
  const interactivePacketRef = useRef<SVGCircleElement>(null);
  const interactiveDestRef = useRef<SVGGElement>(null);
  const interactiveDestPulseRef = useRef<SVGCircleElement>(null);
  const interactiveDestStatusRef = useRef<SVGTextElement>(null);

  // Route 2: District Control Room
  const interactiveRoute2Ref = useRef<SVGPathElement>(null);
  const interactivePacket2Ref = useRef<SVGCircleElement>(null);
  const interactiveDest2Ref = useRef<SVGGElement>(null);
  const interactiveDestPulse2Ref = useRef<SVGCircleElement>(null);
  const interactiveDestStatus2Ref = useRef<SVGTextElement>(null);

  // Route 3: Central Monitoring
  const interactiveRoute3Ref = useRef<SVGPathElement>(null);
  const interactivePacket3Ref = useRef<SVGCircleElement>(null);
  const interactiveDest3Ref = useRef<SVGGElement>(null);
  const interactiveDestPulse3Ref = useRef<SVGCircleElement>(null);
  const interactiveDestStatus3Ref = useRef<SVGTextElement>(null);

  const dispatchRafRef = useRef<number>(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const transitionScrimRef = useRef<HTMLDivElement>(null);
  const holdStatusRef = useRef<HTMLDivElement>(null);
  const confirmedTextRef = useRef<HTMLSpanElement>(null);
  const alertInitiatedTextRef = useRef<HTMLSpanElement>(null);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const finalBannerRef = useRef<HTMLDivElement>(null);
  const finalFooterRef = useRef<HTMLDivElement>(null);

  // Routes
  const route1PathRef = useRef<SVGPathElement>(null);
  const route2PathRef = useRef<SVGPathElement>(null);
  const route3PathRef = useRef<SVGPathElement>(null);
  const pulse1DotRef = useRef<SVGCircleElement>(null);
  const pulse2DotRef = useRef<SVGCircleElement>(null);
  const pulse3DotRef = useRef<SVGCircleElement>(null);

  // Response node readouts
  const node1StatusRef = useRef<SVGTSpanElement>(null);
  const node1AckRef = useRef<SVGTSpanElement>(null);
  const node2StatusRef = useRef<SVGTSpanElement>(null);
  const node2AckRef = useRef<SVGTSpanElement>(null);
  const node3StatusRef = useRef<SVGTSpanElement>(null);
  const node3AckRef = useRef<SVGTSpanElement>(null);

  // Group collapses for Phase 14
  const mapGroupRef = useRef<SVGGElement>(null);
  const routesGroupRef = useRef<SVGGElement>(null);
  const nodesGroupRef = useRef<SVGGElement>(null);
  const epicenterGroupRef = useRef<SVGGElement>(null);
  const hotspotsGroupRef = useRef<SVGGElement>(null);

  const rafRef = useRef<number>(0);

  // Reset interactive dispatch when closing dossier or switching hotspot
  useEffect(() => {
    if (!selectedHotspot || selectedHotspot.id !== "primary") {
      if (dispatchRafRef.current) {
        cancelAnimationFrame(dispatchRafRef.current);
        dispatchRafRef.current = 0;
      }
      setDispatchStatus("idle");
      // Reset Route 1
      if (interactiveRouteRef.current) {
        interactiveRouteRef.current.style.opacity = "0";
        interactiveRouteRef.current.style.strokeDashoffset = "106";
      }
      if (interactivePacketRef.current) interactivePacketRef.current.style.opacity = "0";
      if (interactiveDestRef.current) interactiveDestRef.current.style.opacity = "0";
      if (interactiveDestPulseRef.current) interactiveDestPulseRef.current.setAttribute("opacity", "0");
      if (interactiveDestStatusRef.current) interactiveDestStatusRef.current.style.opacity = "0";

      // Reset Route 2
      if (interactiveRoute2Ref.current) {
        interactiveRoute2Ref.current.style.opacity = "0";
        interactiveRoute2Ref.current.style.strokeDashoffset = "100";
      }
      if (interactivePacket2Ref.current) interactivePacket2Ref.current.style.opacity = "0";
      if (interactiveDest2Ref.current) interactiveDest2Ref.current.style.opacity = "0";
      if (interactiveDestPulse2Ref.current) interactiveDestPulse2Ref.current.setAttribute("opacity", "0");
      if (interactiveDestStatus2Ref.current) interactiveDestStatus2Ref.current.style.opacity = "0";

      // Reset Route 3
      if (interactiveRoute3Ref.current) {
        interactiveRoute3Ref.current.style.opacity = "0";
        interactiveRoute3Ref.current.style.strokeDashoffset = "142";
      }
      if (interactivePacket3Ref.current) interactivePacket3Ref.current.style.opacity = "0";
      if (interactiveDest3Ref.current) interactiveDest3Ref.current.style.opacity = "0";
      if (interactiveDestPulse3Ref.current) interactiveDestPulse3Ref.current.setAttribute("opacity", "0");
      if (interactiveDestStatus3Ref.current) interactiveDestStatus3Ref.current.style.opacity = "0";
    }
  }, [selectedHotspot]);

  // Clean up dispatch RAF on unmount
  useEffect(() => {
    return () => {
      if (dispatchRafRef.current) {
        cancelAnimationFrame(dispatchRafRef.current);
      }
    };
  }, []);

  const handlePrepareDispatch = useCallback(() => {
    if (dispatchStatus !== "idle") return; // Double click protected

    const isReduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isReduced) {
      setDispatchStatus("dispatched");
      [interactiveRouteRef, interactiveRoute2Ref, interactiveRoute3Ref].forEach((ref) => {
        if (ref.current) {
          ref.current.style.opacity = "1";
          ref.current.style.strokeDashoffset = "0";
        }
      });
      [interactiveDestRef, interactiveDest2Ref, interactiveDest3Ref].forEach((ref) => {
        if (ref.current) ref.current.style.opacity = "1";
      });
      [interactiveDestStatusRef, interactiveDestStatus2Ref, interactiveDestStatus3Ref].forEach((ref) => {
        if (ref.current) ref.current.style.opacity = "1";
      });
      return;
    }

    setDispatchStatus("dispatching");
    const L1 = 106;
    const L2 = 100;
    const L3 = 142;
    const startTime = performance.now();

    const runDispatch = (now: number) => {
      const elapsed = now - startTime;

      // ── 1. Bokaro Fire & Emergency Unit (0 - 1200ms) ──
      const r1Prog = Math.min(1, elapsed / 500);
      if (interactiveRouteRef.current) {
        interactiveRouteRef.current.style.opacity = r1Prog > 0 ? "1" : "0";
        interactiveRouteRef.current.style.strokeDashoffset = String(L1 * (1 - r1Prog));
      }
      const p1Prog = elapsed < 450 ? 0 : Math.min(1, (elapsed - 450) / 500);
      if (interactivePacketRef.current) {
        if (p1Prog > 0 && p1Prog < 1) {
          const t = p1Prog;
          const mt = 1 - t;
          const px = mt * mt * 1256 + 2 * mt * t * 1310 + t * t * 1345;
          const py = mt * mt * 889 + 2 * mt * t * 850 + t * t * 835;
          interactivePacketRef.current.setAttribute("cx", String(px));
          interactivePacketRef.current.setAttribute("cy", String(py));
          interactivePacketRef.current.style.opacity = "1";
        } else {
          interactivePacketRef.current.style.opacity = "0";
        }
      }
      if (interactiveDestRef.current) {
        interactiveDestRef.current.style.opacity = elapsed >= 950 ? "1" : "0";
      }
      if (interactiveDestPulseRef.current) {
        if (elapsed >= 950 && elapsed < 1350) {
          const pulseT = (elapsed - 950) / 400;
          interactiveDestPulseRef.current.setAttribute("r", String(7 + 7 * pulseT));
          interactiveDestPulseRef.current.setAttribute("opacity", String(0.85 * (1 - pulseT)));
        } else {
          interactiveDestPulseRef.current.setAttribute("opacity", "0");
        }
      }
      if (interactiveDestStatusRef.current) {
        interactiveDestStatusRef.current.style.opacity = elapsed >= 950 ? "1" : "0";
      }

      // ── 2. District Control Room (1200 - 2250ms) ──
      // Route draws 1200 - 1650ms
      const r2Prog = elapsed < 1200 ? 0 : Math.min(1, (elapsed - 1200) / 450);
      if (interactiveRoute2Ref.current) {
        interactiveRoute2Ref.current.style.opacity = r2Prog > 0 ? "1" : "0";
        interactiveRoute2Ref.current.style.strokeDashoffset = String(L2 * (1 - r2Prog));
      }
      // Packet travels 1600 - 2050ms
      const p2Prog = elapsed < 1600 ? 0 : Math.min(1, (elapsed - 1600) / 450);
      if (interactivePacket2Ref.current) {
        if (p2Prog > 0 && p2Prog < 1) {
          const t = p2Prog;
          const mt = 1 - t;
          const px = mt * mt * 1256 + 2 * mt * t * 1225 + t * t * 1220;
          const py = mt * mt * 889 + 2 * mt * t * 930 + t * t * 980;
          interactivePacket2Ref.current.setAttribute("cx", String(px));
          interactivePacket2Ref.current.setAttribute("cy", String(py));
          interactivePacket2Ref.current.style.opacity = "1";
        } else {
          interactivePacket2Ref.current.style.opacity = "0";
        }
      }
      // Node activates ~2050ms
      if (interactiveDest2Ref.current) {
        interactiveDest2Ref.current.style.opacity = elapsed >= 2050 ? "1" : "0";
      }
      if (interactiveDestPulse2Ref.current) {
        if (elapsed >= 2050 && elapsed < 2450) {
          const pulseT = (elapsed - 2050) / 400;
          interactiveDestPulse2Ref.current.setAttribute("r", String(7 + 7 * pulseT));
          interactiveDestPulse2Ref.current.setAttribute("opacity", String(0.85 * (1 - pulseT)));
        } else {
          interactiveDestPulse2Ref.current.setAttribute("opacity", "0");
        }
      }
      if (interactiveDestStatus2Ref.current) {
        interactiveDestStatus2Ref.current.style.opacity = elapsed >= 2050 ? "1" : "0";
      }

      // ── 3. Central Monitoring (2300 - 3250ms) ──
      // Route draws 2300 - 2750ms
      const r3Prog = elapsed < 2300 ? 0 : Math.min(1, (elapsed - 2300) / 450);
      if (interactiveRoute3Ref.current) {
        interactiveRoute3Ref.current.style.opacity = r3Prog > 0 ? "1" : "0";
        interactiveRoute3Ref.current.style.strokeDashoffset = String(L3 * (1 - r3Prog));
      }
      // Packet travels 2700 - 3150ms
      const p3Prog = elapsed < 2700 ? 0 : Math.min(1, (elapsed - 2700) / 450);
      if (interactivePacket3Ref.current) {
        if (p3Prog > 0 && p3Prog < 1) {
          const t = p3Prog;
          const mt = 1 - t;
          const px = mt * mt * 1256 + 2 * mt * t * 1280 + t * t * 1270;
          const py = mt * mt * 889 + 2 * mt * t * 810 + t * t * 750;
          interactivePacket3Ref.current.setAttribute("cx", String(px));
          interactivePacket3Ref.current.setAttribute("cy", String(py));
          interactivePacket3Ref.current.style.opacity = "1";
        } else {
          interactivePacket3Ref.current.style.opacity = "0";
        }
      }
      // Node activates ~3150ms
      if (interactiveDest3Ref.current) {
        interactiveDest3Ref.current.style.opacity = elapsed >= 3150 ? "1" : "0";
      }
      if (interactiveDestPulse3Ref.current) {
        if (elapsed >= 3150 && elapsed < 3550) {
          const pulseT = (elapsed - 3150) / 400;
          interactiveDestPulse3Ref.current.setAttribute("r", String(7 + 7 * pulseT));
          interactiveDestPulse3Ref.current.setAttribute("opacity", String(0.85 * (1 - pulseT)));
        } else {
          interactiveDestPulse3Ref.current.setAttribute("opacity", "0");
        }
      }
      if (interactiveDestStatus3Ref.current) {
        interactiveDestStatus3Ref.current.style.opacity = elapsed >= 3150 ? "1" : "0";
      }

      // ~3200ms: All 3 acknowledged -> dossier updates
      if (elapsed >= 3200) {
        setDispatchStatus("dispatched");
      }

      if (elapsed < 3650) {
        dispatchRafRef.current = requestAnimationFrame(runDispatch);
      }
    };

    dispatchRafRef.current = requestAnimationFrame(runDispatch);
  }, [dispatchStatus]);

  useEffect(() => {
    // Exact route curve lengths for stroke-dasharray (2048x2048 space)
    const L1 = 229; // District Hazmat
    const L2 = 261; // State SEOC
    const L3 = 605; // Central New Delhi

    if (route1PathRef.current) {
      route1PathRef.current.style.strokeDasharray = `${L1}`;
      route1PathRef.current.style.strokeDashoffset = `${L1}`;
    }
    if (route2PathRef.current) {
      route2PathRef.current.style.strokeDasharray = `${L2}`;
      route2PathRef.current.style.strokeDashoffset = `${L2}`;
    }
    if (route3PathRef.current) {
      route3PathRef.current.style.strokeDasharray = `${L3}`;
      route3PathRef.current.style.strokeDashoffset = `${L3}`;
    }

    function tick() {
      rafRef.current = requestAnimationFrame(tick);
      const p = scrollStore.getSmoothed();

      // Only mount during Phase 13 window: p: 0.998 to 1.46
      if (rootRef.current) {
        rootRef.current.style.display = p >= 0.998 && p < 1.46 ? "block" : "none";
      }
      if (p < 0.998 || p >= 1.46) return;

      /* ── 1. Classification Hold & Announcements (1.000 - 1.055) ── */
      const holdAlpha = ss(p, 1.002, 1.012) * (1 - ss(p, 1.055, 1.085));
      if (holdStatusRef.current) {
        holdStatusRef.current.style.opacity = String(holdAlpha);
      }
      if (confirmedTextRef.current) {
        confirmedTextRef.current.style.opacity = p >= 1.005 ? "1" : "0";
      }
      if (alertInitiatedTextRef.current) {
        alertInitiatedTextRef.current.style.opacity = p >= 1.022 ? "1" : "0";
      }

      /* ── 2. Transition Scrim (fades ground fire into deep satellite space) ── */
      const scrimOpacity = ss(p, 1.035, 1.080) * (1 - ss(p, 1.44, 1.48));
      if (transitionScrimRef.current) {
        transitionScrimRef.current.style.opacity = String(scrimOpacity);
      }

      /* ── 3. Geospatial India Satellite Map Layer (emerges 1.070 - 1.115) ── */
      const mapOpacity = ss(p, 1.070, 1.115);
      if (mapContainerRef.current) {
        mapContainerRef.current.style.opacity = String(mapOpacity);
      }

      /* ── 4. Alert Routes Progressive Draw & Signal Pulses ── */

      // Route 1: Local District HAZMAT Command (1256, 889 -> 1420, 1040)
      const r1Progress = ss(p, 1.120, 1.160);
      if (route1PathRef.current) {
        route1PathRef.current.style.strokeDashoffset = String(L1 * (1 - r1Progress));
      }
      if (pulse1DotRef.current) {
        pulse1DotRef.current.style.opacity = r1Progress > 0 && r1Progress < 1 ? "1" : "0";
        // Quadratic Bezier: P0=(1256,889), P1=(1380,940), P2=(1420,1040)
        const t = r1Progress;
        const mt = 1 - t;
        const px = mt * mt * 1256 + 2 * mt * t * 1380 + t * t * 1420;
        const py = mt * mt * 889 + 2 * mt * t * 940 + t * t * 1040;
        pulse1DotRef.current.setAttribute("cx", String(px));
        pulse1DotRef.current.setAttribute("cy", String(py));
      }
      if (node1StatusRef.current) {
        if (p < 1.120) {
          node1StatusRef.current.textContent = "STANDBY";
          node1StatusRef.current.style.color = C_TEXT_DIM;
        } else if (p < 1.160) {
          node1StatusRef.current.textContent = "TRANSMITTING...";
          node1StatusRef.current.style.color = C_AMBER;
        } else {
          node1StatusRef.current.textContent = "RECEIVED";
          node1StatusRef.current.style.color = C_EMERALD;
        }
      }
      if (node1AckRef.current) {
        node1AckRef.current.style.opacity = p >= 1.160 ? "1" : "0";
      }

      // Route 2: State Emergency Control SEOC (1256, 889 -> 1020, 780)
      const r2Progress = ss(p, 1.160, 1.210);
      if (route2PathRef.current) {
        route2PathRef.current.style.strokeDashoffset = String(L2 * (1 - r2Progress));
      }
      if (pulse2DotRef.current) {
        pulse2DotRef.current.style.opacity = r2Progress > 0 && r2Progress < 1 ? "1" : "0";
        // Quadratic Bezier: P0=(1256,889), P1=(1120,800), P2=(1020,780)
        const t = r2Progress;
        const mt = 1 - t;
        const px = mt * mt * 1256 + 2 * mt * t * 1120 + t * t * 1020;
        const py = mt * mt * 889 + 2 * mt * t * 800 + t * t * 780;
        pulse2DotRef.current.setAttribute("cx", String(px));
        pulse2DotRef.current.setAttribute("cy", String(py));
      }
      if (node2StatusRef.current) {
        if (p < 1.160) {
          node2StatusRef.current.textContent = "STANDBY";
          node2StatusRef.current.style.color = C_TEXT_DIM;
        } else if (p < 1.210) {
          node2StatusRef.current.textContent = "TRANSMITTING...";
          node2StatusRef.current.style.color = C_AMBER;
        } else {
          node2StatusRef.current.textContent = "RECEIVED";
          node2StatusRef.current.style.color = C_EMERALD;
        }
      }
      if (node2AckRef.current) {
        node2AckRef.current.style.opacity = p >= 1.210 ? "1" : "0";
      }

      // Route 3: Central National Monitoring New Delhi (1256, 889 -> 735, 583)
      const r3Progress = ss(p, 1.200, 1.250);
      if (route3PathRef.current) {
        route3PathRef.current.style.strokeDashoffset = String(L3 * (1 - r3Progress));
      }
      if (pulse3DotRef.current) {
        pulse3DotRef.current.style.opacity = r3Progress > 0 && r3Progress < 1 ? "1" : "0";
        // Quadratic Bezier: P0=(1256,889), P1=(960,680), P2=(735,583)
        const t = r3Progress;
        const mt = 1 - t;
        const px = mt * mt * 1256 + 2 * mt * t * 960 + t * t * 735;
        const py = mt * mt * 889 + 2 * mt * t * 680 + t * t * 583;
        pulse3DotRef.current.setAttribute("cx", String(px));
        pulse3DotRef.current.setAttribute("cy", String(py));
      }
      if (node3StatusRef.current) {
        if (p < 1.200) {
          node3StatusRef.current.textContent = "STANDBY";
          node3StatusRef.current.style.color = C_TEXT_DIM;
        } else if (p < 1.250) {
          node3StatusRef.current.textContent = "TRANSMITTING...";
          node3StatusRef.current.style.color = C_AMBER;
        } else {
          node3StatusRef.current.textContent = "RECEIVED";
          node3StatusRef.current.style.color = C_EMERALD;
        }
      }
      if (node3AckRef.current) {
        node3AckRef.current.style.opacity = p >= 1.250 ? "1" : "0";
      }

      /* ── 5. Left Sensor Panel & Right Incident Panel (p: 1.180 to 1.280) ── */
      const panelsAlpha = ss(p, 1.180, 1.220) * (1 - ss(p, 1.33, 1.36));
      if (leftPanelRef.current) leftPanelRef.current.style.opacity = String(panelsAlpha);
      if (rightPanelRef.current) {
        rightPanelRef.current.style.opacity = selectedHotspot ? "0" : String(panelsAlpha);
      }

      /* ── 6. Final Distribution Banner & Footer (p: 1.250 to 1.300) ── */
      const bannerAlpha = ss(p, 1.250, 1.275) * (1 - ss(p, 1.35, 1.39));
      if (finalBannerRef.current) finalBannerRef.current.style.opacity = String(bannerAlpha);
      if (finalFooterRef.current) finalFooterRef.current.style.opacity = String(bannerAlpha);

      /* ── 7. Phase 14 Progressive Collapse (p: 1.34 to 1.44) ── */
      if (nodesGroupRef.current) {
        nodesGroupRef.current.style.opacity = String(1 - ss(p, 1.35, 1.38));
      }
      if (routesGroupRef.current) {
        routesGroupRef.current.style.opacity = String(1 - ss(p, 1.36, 1.39));
      }
      if (hotspotsGroupRef.current) {
        hotspotsGroupRef.current.style.opacity = String(1 - ss(p, 1.37, 1.40));
      }
      if (mapGroupRef.current) {
        mapGroupRef.current.style.opacity = String(1 - ss(p, 1.37, 1.41));
      }
      if (epicenterGroupRef.current) {
        const epiAlpha = 1 - ss(p, 1.41, 1.44);
        const epiScale = 1 - ss(p, 1.39, 1.44) * 0.45;
        epicenterGroupRef.current.style.opacity = String(epiAlpha);
        epicenterGroupRef.current.setAttribute(
          "transform",
          `translate(1256, 889) scale(${epiScale})`
        );
      }
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const base: React.CSSProperties = {
    fontFamily: FONT,
    letterSpacing: "0.22em",
    userSelect: "none",
  };

  return (
    <div
      ref={rootRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 30,
        pointerEvents: "none",
        display: "none",
      }}
    >
      {/* ── Transition Scrim (recedes thermal footage into deep space / night satellite) ── */}
      <div
        ref={transitionScrimRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 5,
          background:
            "radial-gradient(circle at 50% 50%, rgba(4, 9, 20, 0.92) 0%, rgba(2, 5, 12, 0.98) 70%, #010307 100%)",
          opacity: 0,
          pointerEvents: "none",
        }}
      />

      {/* ── Classification Hold Announcements (top center, p: 1.000 - 1.050) ── */}
      <div
        ref={holdStatusRef}
        style={{
          position: "fixed",
          top: "16%",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 35,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          opacity: 0,
          ...base,
        }}
      >
        <span
          ref={confirmedTextRef}
          style={{
            color: C_EMERALD,
            fontSize: "10px",
            letterSpacing: "0.36em",
            fontWeight: 400,
            opacity: 0,
            transition: "opacity 0.3s ease",
            display: "flex",
            alignItems: "center",
            gap: 7,
          }}
        >
          <span
            style={{
              width: 5,
              height: 5,
              borderRadius: "50%",
              background: "#3ddc84",
              boxShadow: "0 0 6px #3ddc84",
              display: "inline-block",
            }}
          />
          CLASSIFICATION CONFIRMED
        </span>

        <span
          ref={alertInitiatedTextRef}
          style={{
            color: C_AMBER,
            fontSize: "9px",
            letterSpacing: "0.32em",
            opacity: 0,
            transition: "opacity 0.3s ease",
          }}
        >
          ALERT PROTOCOL INITIATED // GEOSPATIAL DISPATCH
        </span>
      </div>

      {/* ── Central Hero: Real NASA Satellite Intelligence Map (SVG, z-20) ── */}
      <div
        ref={mapContainerRef}
        style={{
          position: "fixed",
          inset: 0,
          paddingTop: 20,
          zIndex: 20,
          opacity: 0,
          pointerEvents: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox="200 180 1650 1650"
          preserveAspectRatio="xMidYMid meet"
          style={{
            position: "absolute",
            inset: 0,
            maxHeight: "88vh",
            maxWidth: "88vw",
            margin: "auto",
          }}
        >
          <defs>
            {/* Alert Route Gradient */}
            <linearGradient id="p13RouteAmber" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(249, 115, 22, 1.0)" />
              <stop offset="100%" stopColor="rgba(255, 180, 50, 0.65)" />
            </linearGradient>

            {/* Hotspot Pulse Radial Gradient */}
            <radialGradient id="p13PrimaryPulse" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(249, 115, 22, 0.85)" />
              <stop offset="45%" stopColor="rgba(249, 115, 22, 0.28)" />
              <stop offset="100%" stopColor="rgba(249, 115, 22, 0.0)" />
            </radialGradient>

            {/* Edge Vignette Filter */}
            <radialGradient id="p13Vignette" cx="50%" cy="50%" r="52%">
              <stop offset="0%" stopColor="rgba(0, 0, 0, 0)" />
              <stop offset="72%" stopColor="rgba(0, 0, 0, 0)" />
              <stop offset="100%" stopColor="rgba(2, 5, 12, 0.85)" />
            </radialGradient>

            {/* Map Clip to Viewport */}
            <clipPath id="p13MapClip">
              <rect x="0" y="0" width="2048" height="2048" rx="8" />
            </clipPath>
          </defs>

          {/* ── 1. Map Base & Satellite Imagery Group ── */}
          <g ref={mapGroupRef} clipPath="url(#p13MapClip)">
            {/* Real NASA Satellite Imagery Raster (Blue Marble Shaded Relief + VIIRS Night Lights) */}
            <image
              href="/maps/india-satellite.jpg"
              x="0"
              y="0"
              width="2048"
              height="2048"
              preserveAspectRatio="none"
            />

            {/* Restrained cinematic dark grade overlay */}
            <rect x="0" y="0" width="2048" height="2048" fill="rgba(2, 6, 16, 0.25)" />

            {/* Deep edge vignette fading into app background */}
            <rect x="0" y="0" width="2048" height="2048" fill="url(#p13Vignette)" />

            {/* Coordinate Graticules (restrained hairlines) */}
            <g stroke="rgba(255, 255, 255, 0.04)" strokeWidth="0.8" strokeDasharray="4 6">
              <line x1="200" y1="341" x2="1850" y2="341" /> {/* 32.5° N */}
              <line x1="200" y1="807" x2="1850" y2="807" /> {/* 25.0° N */}
              <line x1="200" y1="1273" x2="1850" y2="1273" /> {/* 17.5° N */}
              <line x1="200" y1="1738" x2="1850" y2="1738" /> {/* 10.0° N */}
              <line x1="452" y1="180" x2="452" y2="1830" /> {/* 72.5° E */}
              <line x1="904" y1="180" x2="904" y2="1830" /> {/* 80.0° E */}
              <line x1="1355" y1="180" x2="1355" y2="1830" /> {/* 87.5° E */}
              <line x1="1807" y1="180" x2="1807" y2="1830" /> {/* 95.0° E */}
            </g>

            {/* Graticule Latitude/Longitude Labels */}
            <g fontFamily={FONT} fontSize="8.5" fill="rgba(160, 160, 160, 0.32)" letterSpacing="0.18em">
              <text x="215" y="335">32°30&apos; N</text>
              <text x="215" y="801">25°00&apos; N</text>
              <text x="215" y="1267">17°30&apos; N</text>
              <text x="215" y="1732">10°00&apos; N</text>
              <text x="458" y="210">72°30&apos; E</text>
              <text x="910" y="210">80°00&apos; E</text>
              <text x="1361" y="210">87°30&apos; E</text>
              <text x="1790" y="210">95°00&apos; E</text>
            </g>

            {/* Internal State Administrative Boundaries (Thin subtle overlays on real terrain) */}
            <g stroke="rgba(180, 210, 240, 0.14)" strokeWidth="1.1" fill="none">
              {/* Maharashtra / Madhya Pradesh */}
              <path d="M 470,1105 L 572,1024 L 693,1030 L 843,1018 L 934,1043" />
              {/* Karnataka / Andhra */}
              <path d="M 590,1427 L 753,1489 L 904,1458" />
              {/* Tamil Nadu / Kerala */}
              <path d="M 693,1645 L 813,1614 L 916,1564" />
              {/* Odisha / Chhattisgarh */}
              <path d="M 1054,1241 L 1114,1148 L 1193,1086 L 1295,1024" />
              {/* Gujarat boundary */}
              <path d="M 434,1148 C 450,1050 490,980 540,940" />
              {/* Rajasthan / Punjab / Haryana */}
              <path d="M 630,550 C 660,600 700,680 735,740" />
              {/* West Bengal / Bihar / UP */}
              <path d="M 1373,838 C 1410,880 1440,930 1420,1040" />
              {/* Jharkhand State Boundary (Highlight Sector) */}
              <path
                d="M 1108,850 L 1175,819 L 1235,832 L 1355,794 L 1373,838 L 1313,900 L 1295,974 L 1217,987 L 1157,956 L 1120,900 Z"
                stroke="rgba(249, 115, 22, 0.40)"
                strokeWidth="1.3"
                strokeDasharray="4 3"
              />
            </g>

            {/* Oceanic & Regional Telemetry Annotations */}
            <g fontFamily={FONT} fontSize="8" fill="rgba(140, 160, 180, 0.20)" letterSpacing="0.26em">
              <text x="240" y="1450">ARABIAN SEA</text>
              <text x="1450" y="1400">BAY OF BENGAL</text>
              <text x="850" y="1800">INDIAN OCEAN</text>
              <text x="960" y="740">INDO-GANGETIC PLAIN</text>
              <text x="680" y="1250">DECCAN PLATEAU</text>
            </g>

            {/* Subtle map dimming overlay when a hotspot is inspected */}
            <rect
              x="0"
              y="0"
              width="2048"
              height="2048"
              fill="rgba(0, 0, 0, 0.35)"
              opacity={selectedHotspot ? 1 : 0}
              style={{
                transition: "opacity 0.25s ease",
                pointerEvents: "none",
              }}
            />
          </g>

          {/* ── 2. NASA FIRMS-Style Thermal Hotspots Group (16 Real Detections) ── */}
          <g ref={hotspotsGroupRef}>
            {/* Primary config-driven hotspots across India */}
            {THERMAL_HOTSPOTS.filter((h) => !h.isPrimary).map((hotspot) => {
              const { x, y } = geoToSvg(hotspot.longitude, hotspot.latitude);
              const s = 2.2 + (hotspot.intensity || 0.5) * 1.8;
              const isSelected = selectedHotspot?.id === hotspot.id;
              const opacity = selectedHotspot ? (isSelected ? 1.0 : 0.40) : 1.0;

              return (
                <g
                  key={hotspot.id}
                  transform={`translate(${x}, ${y})`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedHotspot(getHotspotProfile(hotspot.id));
                  }}
                  style={{
                    cursor: "pointer",
                    pointerEvents: "auto",
                    opacity,
                    transition: "opacity 0.25s ease",
                    filter: isSelected ? "drop-shadow(0 0 6px #ff6622)" : "none",
                  }}
                >
                  {/* Invisible hit area for effortless clicking/tapping */}
                  <circle cx="0" cy="0" r="16" fill="transparent" pointerEvents="all" />

                  {/* Radiant halo */}
                  <rect
                    x={-s * (isSelected ? 3.0 : 2.5)}
                    y={-s * (isSelected ? 3.0 : 2.5)}
                    width={s * (isSelected ? 6 : 5)}
                    height={s * (isSelected ? 6 : 5)}
                    fill="rgba(234, 88, 12, 0.22)"
                    rx="1"
                  />
                  {/* FIRMS detection pixel */}
                  <rect
                    x={-s}
                    y={-s}
                    width={s * 2}
                    height={s * 2}
                    fill={isSelected ? "#ff7828" : "#ea580c"}
                    opacity={isSelected ? 1.0 : (0.85 + (hotspot.intensity || 0.5) * 0.12)}
                    rx="0.5"
                  />
                  {/* High intensity white-hot core */}
                  {(isSelected || (hotspot.intensity || 0) > 0.5) && (
                    <rect
                      x={-s * 0.38}
                      y={-s * 0.38}
                      width={s * 0.76}
                      height={s * 0.76}
                      fill="#ffffff"
                      opacity="0.95"
                    />
                  )}
                </g>
              );
            })}

            {/* Additional NASA FIRMS scatter detections for dense coverage */}
            {SCATTER_DETECTIONS.map((det, i) => {
              const { x, y } = geoToSvg(det.lon, det.lat);
              const scatterId = `scatter-${i}`;
              const isSelected = selectedHotspot?.id === scatterId;
              const opacity = selectedHotspot ? (isSelected ? 1.0 : 0.40) : 1.0;

              return (
                <g
                  key={scatterId}
                  transform={`translate(${x}, ${y})`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedHotspot(getHotspotProfile(scatterId));
                  }}
                  style={{
                    cursor: "pointer",
                    pointerEvents: "auto",
                    opacity,
                    transition: "opacity 0.25s ease",
                    filter: isSelected ? "drop-shadow(0 0 5px #ff6622)" : "none",
                  }}
                >
                  <circle cx="0" cy="0" r="14" fill="transparent" pointerEvents="all" />
                  <rect
                    x={-det.s}
                    y={-det.s}
                    width={det.s * 2}
                    height={det.s * 2}
                    fill={isSelected ? "#ff6622" : "#c2410c"}
                    opacity={isSelected ? 1.0 : 0.65}
                    rx="0.4"
                  />
                </g>
              );
            })}
          </g>

          {/* ── 3. Alert Propagation Routes Group (Curved routes from Jharkhand) ── */}
          <g ref={routesGroupRef}>
            {/* Route 1: Local District Response (Dhanbad-Bokaro HAZMAT) */}
            <path
              ref={route1PathRef}
              d="M 1256,889 Q 1380,940 1420,1040"
              fill="none"
              stroke="url(#p13RouteAmber)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle ref={pulse1DotRef} cx="1256" cy="889" r="3.2" fill="#ffaa44" opacity="0" />

            {/* Route 2: State Emergency Control (SEOC Regional Disaster Ops) */}
            <path
              ref={route2PathRef}
              d="M 1256,889 Q 1120,800 1020,780"
              fill="none"
              stroke="url(#p13RouteAmber)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle ref={pulse2DotRef} cx="1256" cy="889" r="3.2" fill="#ffaa44" opacity="0" />

            {/* Route 3: Central National Monitoring (New Delhi Disaster Ops) */}
            <path
              ref={route3PathRef}
              d="M 1256,889 Q 960,680 735,583"
              fill="none"
              stroke="url(#p13RouteAmber)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle ref={pulse3DotRef} cx="1256" cy="889" r="4.0" fill="#ffcc66" opacity="0" />
          </g>

          {/* ── 3b. Interactive Emergency Response Route (Part 4B) ── */}
          <g id="interactive-dispatch-layer">
            {/* Route: Jharkhand Hotspot (1256,889) -> Bokaro Fire & Emergency Unit (1345,835) */}
            <path
              ref={interactiveRouteRef}
              d="M 1256,889 Q 1310,850 1345,835"
              fill="none"
              stroke="#ea580c"
              strokeWidth="1.4"
              strokeLinecap="round"
              style={{
                strokeDasharray: "106",
                strokeDashoffset: "106",
                opacity: 0,
              }}
            />

            {/* Response Packet */}
            <circle
              ref={interactivePacketRef}
              cx="1256"
              cy="889"
              r="2.8"
              fill="#ffffff"
              stroke="#f97316"
              strokeWidth="1.2"
              style={{ opacity: 0 }}
            />

            {/* Destination Node: Bokaro Fire & Emergency Unit */}
            <g
              ref={interactiveDestRef}
              transform="translate(1345, 835)"
              style={{ opacity: 0, pointerEvents: "none" }}
            >
              {/* Subtle activation pulse ring ONCE */}
              <circle
                ref={interactiveDestPulseRef}
                cx="0"
                cy="0"
                r="7"
                fill="none"
                stroke="#3ddc84"
                strokeWidth="1"
                opacity="0"
              />
              {/* Thin outer ring */}
              <circle
                cx="0"
                cy="0"
                r="6"
                fill="rgba(5, 10, 8, 0.85)"
                stroke="rgba(61, 220, 132, 0.85)"
                strokeWidth="1"
              />
              {/* Small operational green point */}
              <circle cx="0" cy="0" r="2.5" fill="#3ddc84" />
              {/* Destination labels */}
              <g fontFamily={FONT} fontSize="7.5" letterSpacing="0.16em" transform="translate(14, -8)">
                <text y="0" fill="rgba(255, 255, 255, 0.95)" fontWeight="600">
                  BOKARO FIRE & EMERGENCY
                </text>
                <text y="9" fill="rgba(180, 180, 180, 0.70)" fontSize="6.5">
                  UNIT 01
                </text>
                <text ref={interactiveDestStatusRef} y="19" fill="#3ddc84" fontWeight="600" opacity="0">
                  ACKNOWLEDGED
                </text>
              </g>
            </g>

            {/* Route 2: Jharkhand (1256,889) -> District Control Room (1220,980) */}
            <path
              ref={interactiveRoute2Ref}
              d="M 1256,889 Q 1225,930 1220,980"
              fill="none"
              stroke="#ea580c"
              strokeWidth="1.4"
              strokeLinecap="round"
              style={{
                strokeDasharray: "100",
                strokeDashoffset: "100",
                opacity: 0,
              }}
            />
            <circle
              ref={interactivePacket2Ref}
              cx="1256"
              cy="889"
              r="2.8"
              fill="#ffffff"
              stroke="#f97316"
              strokeWidth="1.2"
              style={{ opacity: 0 }}
            />
            <g
              ref={interactiveDest2Ref}
              transform="translate(1220, 980)"
              style={{ opacity: 0, pointerEvents: "none" }}
            >
              <circle
                ref={interactiveDestPulse2Ref}
                cx="0"
                cy="0"
                r="7"
                fill="none"
                stroke="#3ddc84"
                strokeWidth="1"
                opacity="0"
              />
              <circle
                cx="0"
                cy="0"
                r="6"
                fill="rgba(5, 10, 8, 0.85)"
                stroke="rgba(61, 220, 132, 0.85)"
                strokeWidth="1"
              />
              <circle cx="0" cy="0" r="2.5" fill="#3ddc84" />
              <g fontFamily={FONT} fontSize="7.5" letterSpacing="0.16em" transform="translate(14, -4)">
                <text y="0" fill="rgba(255, 255, 255, 0.95)" fontWeight="600">
                  DISTRICT CONTROL ROOM
                </text>
                <text ref={interactiveDestStatus2Ref} y="11" fill="#3ddc84" fontWeight="600" opacity="0">
                  ACKNOWLEDGED
                </text>
              </g>
            </g>

            {/* Route 3: Jharkhand (1256,889) -> Central Monitoring (1270,750) */}
            <path
              ref={interactiveRoute3Ref}
              d="M 1256,889 Q 1280,810 1270,750"
              fill="none"
              stroke="#ea580c"
              strokeWidth="1.4"
              strokeLinecap="round"
              style={{
                strokeDasharray: "142",
                strokeDashoffset: "142",
                opacity: 0,
              }}
            />
            <circle
              ref={interactivePacket3Ref}
              cx="1256"
              cy="889"
              r="2.8"
              fill="#ffffff"
              stroke="#f97316"
              strokeWidth="1.2"
              style={{ opacity: 0 }}
            />
            <g
              ref={interactiveDest3Ref}
              transform="translate(1270, 750)"
              style={{ opacity: 0, pointerEvents: "none" }}
            >
              <circle
                ref={interactiveDestPulse3Ref}
                cx="0"
                cy="0"
                r="7"
                fill="none"
                stroke="#3ddc84"
                strokeWidth="1"
                opacity="0"
              />
              <circle
                cx="0"
                cy="0"
                r="6"
                fill="rgba(5, 10, 8, 0.85)"
                stroke="rgba(61, 220, 132, 0.85)"
                strokeWidth="1"
              />
              <circle cx="0" cy="0" r="2.5" fill="#3ddc84" />
              <g fontFamily={FONT} fontSize="7.5" letterSpacing="0.16em" transform="translate(14, -4)">
                <text y="0" fill="rgba(255, 255, 255, 0.95)" fontWeight="600">
                  CENTRAL MONITORING
                </text>
                <text ref={interactiveDestStatus3Ref} y="11" fill="#3ddc84" fontWeight="600" opacity="0">
                  ACKNOWLEDGED
                </text>
              </g>
            </g>
          </g>

          {/* ── 4. Primary Epicenter: Jharkhand Basin Anomaly (1256, 889) ── */}
          {(() => {
            const isSelected = selectedHotspot?.id === "primary";
            const opacity = selectedHotspot ? (isSelected ? 1.0 : 0.40) : 1.0;

            return (
              <g
                ref={epicenterGroupRef}
                transform="translate(1256, 889)"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedHotspot(getHotspotProfile("primary"));
                }}
                style={{
                  cursor: "pointer",
                  pointerEvents: "auto",
                  opacity,
                  transition: "opacity 0.25s ease",
                  filter: isSelected ? "drop-shadow(0 0 8px #ff7722)" : "none",
                }}
              >
                {/* Invisible hit area for effortless clicking/tapping */}
                <circle cx="0" cy="0" r="28" fill="transparent" pointerEvents="all" />

                {/* Restrained Concentric Thermal Pulse */}
                <circle cx="0" cy="0" r="32" fill="url(#p13PrimaryPulse)">
                  <animate attributeName="r" values="20;40;20" dur="2.4s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.95;0.25;0.95" dur="2.4s" repeatCount="indefinite" />
                </circle>

                {/* Target Crosshair & Reticle */}
                <line x1="-18" y1="0" x2="-6" y2="0" stroke="rgba(249, 115, 22, 0.85)" strokeWidth="1.0" />
                <line x1="6" y1="0" x2="18" y2="0" stroke="rgba(249, 115, 22, 0.85)" strokeWidth="1.0" />
                <line x1="0" y1="-18" x2="0" y2="-6" stroke="rgba(249, 115, 22, 0.85)" strokeWidth="1.0" />
                <line x1="0" y1="6" x2="0" y2="18" stroke="rgba(249, 115, 22, 0.85)" strokeWidth="1.0" />
                <circle cx="0" cy="0" r="11" fill="none" stroke="rgba(249, 115, 22, 0.95)" strokeWidth="1.1" />

                {/* Primary FIRMS Detection Square */}
                <rect x="-4.5" y="-4.5" width="9" height="9" fill="#ea580c" rx="0.8" />
                <rect x="-2" y="-2" width="4" height="4" fill="#ffffff" />

                {/* Primary Annotation */}
                <g fontFamily={FONT} fontSize="9.5" letterSpacing="0.20em">
                  <text x="22" y="-12" fill="rgba(249, 115, 22, 0.98)" fontWeight="600">
                    PRIMARY INCIDENT // JHARKHAND
                  </text>
                  <text x="22" y="3" fill="rgba(235, 235, 235, 0.85)" fontSize="8">
                    23.67°N / 85.85°E · INDUSTRIAL FIRE · 842K
                  </text>
                  <text x="22" y="15" fill="rgba(160, 160, 160, 0.50)" fontSize="7">
                    CONFIDENCE 94.8% · SANKET-TH-001
                  </text>
                </g>
              </g>
            );
          })()}

          {/* ── 5. Response Destination Nodes Group ── */}
          <g ref={nodesGroupRef}>
            {/* Node 1: District Response (1420, 1040) */}
            <g transform="translate(1420, 1040)">
              <circle cx="0" cy="0" r="7" fill="rgba(8, 16, 32, 0.95)" stroke="rgba(249, 115, 22, 0.75)" strokeWidth="1.2" />
              <circle cx="0" cy="0" r="3.2" fill="#3ddc84" />
              <g fontFamily={FONT} fontSize="9" letterSpacing="0.18em">
                <text x="16" y="-3" fill="rgba(235, 235, 235, 0.92)">DISTRICT RESPONSE</text>
                <text x="16" y="10" fill="rgba(160, 160, 160, 0.60)" fontSize="8">
                  STATUS: <tspan ref={node1StatusRef} fill={C_TEXT_DIM}>STANDBY</tspan>
                  <tspan ref={node1AckRef} fill={C_EMERALD} opacity="0"> · ACK 0.04s</tspan>
                </text>
                <text x="16" y="22" fill="rgba(140, 140, 140, 0.40)" fontSize="7">
                  DHANBAD HAZMAT UNIT
                </text>
              </g>
            </g>

            {/* Node 2: State Emergency Control (1020, 780) */}
            <g transform="translate(1020, 780)">
              <circle cx="0" cy="0" r="7" fill="rgba(8, 16, 32, 0.95)" stroke="rgba(249, 115, 22, 0.75)" strokeWidth="1.2" />
              <circle cx="0" cy="0" r="3.2" fill="#3ddc84" />
              <g fontFamily={FONT} fontSize="9" letterSpacing="0.18em">
                <text x="16" y="-3" fill="rgba(235, 235, 235, 0.92)">STATE EMERGENCY CONTROL</text>
                <text x="16" y="10" fill="rgba(160, 160, 160, 0.60)" fontSize="8">
                  STATUS: <tspan ref={node2StatusRef} fill={C_TEXT_DIM}>STANDBY</tspan>
                  <tspan ref={node2AckRef} fill={C_EMERALD} opacity="0"> · ACK 0.08s</tspan>
                </text>
                <text x="16" y="22" fill="rgba(140, 140, 140, 0.40)" fontSize="7">
                  SEOC DISASTER OPS
                </text>
              </g>
            </g>

            {/* Node 3: Central National Monitoring (735, 583 - New Delhi) */}
            <g transform="translate(735, 583)">
              <circle cx="0" cy="0" r="8" fill="rgba(8, 16, 32, 0.95)" stroke="rgba(249, 115, 22, 0.90)" strokeWidth="1.4" />
              <circle cx="0" cy="0" r="3.8" fill="#3ddc84" />
              <g fontFamily={FONT} fontSize="9.5" letterSpacing="0.18em">
                <text x="18" y="-4" fill="rgba(245, 245, 245, 0.98)">CENTRAL MONITORING</text>
                <text x="18" y="10" fill="rgba(160, 160, 160, 0.60)" fontSize="8">
                  STATUS: <tspan ref={node3StatusRef} fill={C_TEXT_DIM}>STANDBY</tspan>
                  <tspan ref={node3AckRef} fill={C_EMERALD} opacity="0"> · ACK 0.14s</tspan>
                </text>
                <text x="18" y="22" fill="rgba(140, 140, 140, 0.40)" fontSize="7">
                  NDMC // NEW DELHI HQ
                </text>
              </g>
            </g>
          </g>
        </svg>
      </div>

      {/* ── 5. Left-Side Sensor Telemetry Panel (z-35) ── */}
      <div
        ref={leftPanelRef}
        style={{
          position: "fixed",
          left: 32,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 35,
          width: 260,
          background:
            "linear-gradient(to right, rgba(4, 8, 16, 0.94) 0%, rgba(3, 6, 12, 0.75) 85%, transparent 100%)",
          padding: "18px 22px 18px 20px",
          borderLeft: "1px solid rgba(249, 115, 22, 0.35)",
          opacity: 0,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          ...base,
        }}
      >
        {/* Panel Header */}
        <div
          style={{
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
            paddingBottom: 7,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ color: C_TEXT, fontSize: "8.5px", letterSpacing: "0.28em", fontWeight: 500 }}>
            SENSOR TELEMETRY
          </span>
          <span style={{ color: C_AMBER, fontSize: "7.5px" }}>BAND 10 / TIRS</span>
        </div>

        <DataRow label="PLATFORM" value="LANDSAT-8" />
        <DataRow label="ORBIT" value="LEO 705 KM" />
        <DataRow label="SPECTRAL BAND" value="10.60 – 11.19 µm" />
        <DataRow label="GROUND RESOLUTION" value="30 METERS" />

        {/* Mini Thermal Radiance Sparkline Curve */}
        <div style={{ marginTop: 4, marginBottom: 2 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "7px",
              color: "rgba(160, 160, 160, 0.45)",
              marginBottom: 4,
            }}
          >
            <span>INFRARED RADIANCE PROFILE</span>
            <span style={{ color: C_AMBER }}>PEAK: 842K</span>
          </div>
          <svg width="100%" height="32" viewBox="0 0 200 32" style={{ overflow: "visible" }}>
            <line x1="0" y1="16" x2="200" y2="16" stroke="rgba(255, 255, 255, 0.05)" strokeDasharray="2 3" />
            <path
              d="M 0,26 Q 40,25 70,24 T 100,25 Q 125,18 140,5 T 155,24 Q 175,25 200,26"
              fill="none"
              stroke="rgba(249, 115, 22, 0.85)"
              strokeWidth="1.2"
            />
            <circle cx="140" cy="5" r="2.5" fill="#ffeedd" />
            <circle cx="140" cy="5" r="5.5" fill="rgba(249, 115, 22, 0.3)" />
          </svg>
        </div>

        <DataRow label="ANOMALY COUNT" value="16 DETECTED" accent />
        <DataRow label="PAYLOAD STATUS" value="ACTIVE SENSING" success />
      </div>

      {/* ── 6. Right-Side Incident Intelligence Detail Panel (z-35) ── */}
      <div
        ref={rightPanelRef}
        style={{
          position: "fixed",
          right: 32,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 35,
          width: 290,
          background:
            "linear-gradient(to left, rgba(4, 8, 16, 0.94) 0%, rgba(3, 6, 12, 0.75) 85%, transparent 100%)",
          padding: "18px 20px 18px 24px",
          borderRight: "1px solid rgba(249, 115, 22, 0.35)",
          opacity: 0,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          ...base,
        }}
      >
        {/* Panel Header */}
        <div
          style={{
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
            paddingBottom: 7,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ color: C_TEXT, fontSize: "8.5px", letterSpacing: "0.28em", fontWeight: 500 }}>
            INCIDENT DETAILS
          </span>
          <span style={{ color: C_AMBER, fontSize: "7.5px" }}>SANKET-TH-001</span>
        </div>

        <DataRow label="INCIDENT" value="SANKET-TH-001" accent />
        <DataRow label="TYPE" value="INDUSTRIAL FIRE" alert />
        <DataRow label="CONFIDENCE" value="94.8%" accent />
        <DataRow label="LOCATION" value="JHARKHAND BASIN" />
        <DataRow label="THERMAL CORE" value=">900°C" accent />
        <DataRow label="COORDINATES" value="23.67°N, 85.85°E" />
        <DataRow label="STATUS" value="ALERT DISTRIBUTED" success />

        {/* Telemetry hash footer */}
        <div
          style={{
            borderTop: "1px solid rgba(255, 255, 255, 0.05)",
            paddingTop: 7,
            marginTop: 3,
            display: "flex",
            justifyContent: "space-between",
            color: "rgba(140, 140, 140, 0.35)",
            fontSize: "6.5px",
          }}
        >
          <span>HASH: 7F4A-99B2</span>
          <span>DISASTER RESPONSE PROTOCOL</span>
        </div>
      </div>

      {/* ── 7. Final Top Distribution Complete Banner (z-35) ── */}
      <div
        ref={finalBannerRef}
        style={{
          position: "fixed",
          top: 22,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 35,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 5,
          opacity: 0,
          ...base,
        }}
      >
        <div
          style={{
            width: 140,
            height: 1,
            background: "linear-gradient(to right, transparent, rgba(61, 220, 132, 0.6), transparent)",
            marginBottom: 3,
          }}
        />

        <span
          style={{
            color: C_EMERALD,
            fontSize: "12px",
            letterSpacing: "0.38em",
            fontWeight: 400,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span
            style={{
              width: 5,
              height: 5,
              borderRadius: "50%",
              background: "#3ddc84",
              boxShadow: "0 0 8px #3ddc84",
              display: "inline-block",
            }}
          />
          ALERT DISTRIBUTION COMPLETE
        </span>

        <span
          style={{
            color: "rgba(200, 200, 200, 0.50)",
            fontSize: "8px",
            letterSpacing: "0.30em",
          }}
        >
          ALL 3 GEOSPATIAL RESPONSE NODES ACKNOWLEDGED
        </span>

        <div
          style={{
            width: 100,
            height: 1,
            background: "linear-gradient(to right, transparent, rgba(61, 220, 132, 0.4), transparent)",
            marginTop: 3,
          }}
        />
      </div>

      {/* ── 8. Final Bottom Telemetry Footer (z-35) ── */}
      <div
        ref={finalFooterRef}
        style={{
          position: "fixed",
          bottom: 24,
          left: 48,
          right: 48,
          zIndex: 35,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: 0,
          ...base,
          fontSize: "8px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: C_AMBER }}>
          <span
            style={{
              display: "inline-block",
              width: 4,
              height: 4,
              borderRadius: "50%",
              background: "#f97316",
              boxShadow: "0 0 6px #f97316",
            }}
          />
          <span>INCIDENT PRIORITY // HIGH</span>
        </div>

        <div style={{ color: "rgba(160, 160, 160, 0.45)" }}>
          NETWORK LATENCY: 142 MS · SECURE PROTOCOL ACTIVE
        </div>
      </div>

      {/* ── 9. Right-Side Intelligence Panel: Incident Dossier (Hotspot Inspection) ── */}
      <div
        style={{
          position: "fixed",
          right: 32,
          top: "50%",
          transform: selectedHotspot
            ? "translateY(-50%) translateX(0)"
            : "translateY(-50%) translateX(calc(100% + 48px))",
          opacity: selectedHotspot ? 1 : 0,
          transition: "transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.22s ease",
          pointerEvents: selectedHotspot ? "auto" : "none",
          zIndex: 50,
          width: 430,
          maxWidth: "calc(100vw - 48px)",
          boxSizing: "border-box",
          maxHeight: "82vh",
          overflowX: "hidden",
          overflowY: "auto",
          background: "#05070c",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          borderLeft: "2px solid rgba(234, 88, 12, 0.9)",
          padding: "15px 22px 15px 22px",
          borderRadius: 0,
          boxShadow: "none",
          scrollbarWidth: "thin",
          scrollbarColor: "rgba(255, 255, 255, 0.15) transparent",
          fontFamily: FONT,
          userSelect: "none",
        }}
      >
        {/* Broken / technical corner accents */}
        <div
          style={{
            position: "absolute",
            top: -1,
            right: -1,
            width: 8,
            height: 8,
            borderTop: "2px solid rgba(249, 115, 22, 0.8)",
            borderRight: "2px solid rgba(249, 115, 22, 0.8)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -1,
            right: -1,
            width: 8,
            height: 8,
            borderBottom: "2px solid rgba(249, 115, 22, 0.8)",
            borderRight: "2px solid rgba(249, 115, 22, 0.8)",
          }}
        />

        {/* Header & Minimal Close Control */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
            paddingBottom: 7,
            marginBottom: 8,
            boxSizing: "border-box",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                width: 4.5,
                height: 4.5,
                background: "#ea580c",
                boxShadow: "0 0 6px #ea580c",
                display: "inline-block",
              }}
            />
            <span
              style={{
                color: "rgba(249, 115, 22, 0.90)",
                fontSize: "11px",
                letterSpacing: "0.22em",
                fontWeight: 600,
              }}
            >
              SANKET // INCIDENT DOSSIER
            </span>
          </div>

          <button
            onClick={() => setSelectedHotspot(null)}
            style={{
              background: "transparent",
              border: "none",
              color: "rgba(160, 160, 160, 0.60)",
              fontFamily: FONT,
              fontSize: "11px",
              letterSpacing: "0.18em",
              cursor: "pointer",
              padding: "2px 4px",
              transition: "color 0.15s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255, 255, 255, 0.95)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(160, 160, 160, 0.60)")}
          >
            CLOSE [×]
          </button>
        </div>

        {/* Incident Location (Dominant Headline Area) & Telemetry */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6, boxSizing: "border-box", width: "100%" }}>
          <div>
            <div
              style={{
                color: "rgba(160, 160, 160, 0.60)",
                fontSize: "11px",
                letterSpacing: "0.20em",
                marginBottom: 2,
              }}
            >
              TARGET LOCATION // {selectedHotspot?.state || "INCIDENT ZONE"}
            </div>
            <div
              style={{
                color: "#ffffff",
                fontSize: "18px",
                letterSpacing: "0.06em",
                fontWeight: 700,
                lineHeight: 1.25,
              }}
            >
              {selectedHotspot?.name || "INCIDENT TARGET SECTOR"}
            </div>
          </div>

          {/* Technical Metadata Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "4px 16px",
              padding: "2px 0 0 0",
              boxSizing: "border-box",
              width: "100%",
            }}
          >
            <div>
              <div
                style={{
                  color: "rgba(160, 160, 160, 0.60)",
                  fontSize: "11px",
                  letterSpacing: "0.18em",
                  marginBottom: 2,
                }}
              >
                INCIDENT ID
              </div>
              <div
                style={{
                  color: "rgba(235, 235, 235, 0.92)",
                  fontSize: "12.5px",
                  letterSpacing: "0.12em",
                  fontWeight: 500,
                }}
              >
                {selectedHotspot?.incidentId || "SANKET-TH-001"}
              </div>
            </div>

            <div>
              <div
                style={{
                  color: "rgba(160, 160, 160, 0.60)",
                  fontSize: "11px",
                  letterSpacing: "0.18em",
                  marginBottom: 2,
                }}
              >
                STATUS
              </div>
              <div
                style={{
                  color: "#3ddc84",
                  fontSize: "12.5px",
                  letterSpacing: "0.14em",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: "#3ddc84",
                    boxShadow: "0 0 6px #3ddc84",
                    display: "inline-block",
                  }}
                />
                {selectedHotspot?.status || "ACTIVE"}
              </div>
            </div>

            <div style={{ gridColumn: "1 / -1" }}>
              <div
                style={{
                  color: "rgba(160, 160, 160, 0.60)",
                  fontSize: "11px",
                  letterSpacing: "0.18em",
                  marginBottom: 2,
                }}
              >
                COORDINATES
              </div>
              <div
                style={{
                  color: "rgba(249, 115, 22, 0.95)",
                  fontSize: "12.5px",
                  letterSpacing: "0.12em",
                  fontWeight: 500,
                }}
              >
                {selectedHotspot?.coordinates || "23.8241° N / 86.4428° E"}
              </div>
            </div>
          </div>

          {/* Hairline divider before assessment reveal */}
          <div
            style={{
              height: 1,
              background: "rgba(255, 255, 255, 0.07)",
              marginTop: 4,
              marginBottom: 4,
            }}
          />

          {/* Cinematic Text Reveal Section */}
          <DossierTextReveal
            profile={selectedHotspot || getHotspotProfile("primary")}
            dispatchStatus={dispatchStatus}
            onPrepareDispatch={handlePrepareDispatch}
          />
        </div>
      </div>
    </div>
  );
}

function DossierTextReveal({
  profile,
  dispatchStatus,
  onPrepareDispatch,
}: {
  profile: HotspotIncidentProfile;
  dispatchStatus: "idle" | "dispatching" | "dispatched";
  onPrepareDispatch: () => void;
}) {
  const isPrimary = profile.id === "primary" || profile.id === "hotspot-primary";
  const hotspotKey = profile.id;
  const [elapsed, setElapsed] = useState(0);
  const [isReduced, setIsReduced] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      setIsReduced(mq.matches);
    }
  }, []);

  useEffect(() => {
    if (isReduced) {
      setElapsed(99999);
      return;
    }

    setElapsed(0);
    const startTime = performance.now();
    let animId: number;
    const maxDuration = isPrimary ? 3800 : 1800;

    const tick = (now: number) => {
      const dt = now - startTime;
      setElapsed(dt);
      if (dt < maxDuration) {
        animId = requestAnimationFrame(tick);
      }
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [hotspotKey, isPrimary, isReduced]);

  const t = isReduced ? 99999 : elapsed;

  const assessHeading = "INITIAL ASSESSMENT";
  const bodyLine1 = profile.initialAssessment.line1;
  const bodyLine2 = profile.initialAssessment.line2;

  const classHeading = "PRELIMINARY CLASSIFICATION";
  const classResult = profile.incidentType;
  const classConfidence = `CONFIDENCE ${profile.confidence}`;

  const Caret = () => (
    <span
      style={{
        display: "inline-block",
        width: 4,
        height: 13,
        backgroundColor: "rgba(249, 115, 22, 0.9)",
        marginLeft: 5,
        verticalAlign: "middle",
      }}
    />
  );

  if (isPrimary) {
    // 0 - 300ms: classHeading typewriter
    const cHeadProgress = Math.min(1, t / 300);
    const cHeadChars = Math.floor(cHeadProgress * classHeading.length);
    const cHeadText = classHeading.slice(0, cHeadChars);
    const isCHeadTyping = t < 300;

    // 300 - 520ms: classResult typewriter
    const cResProgress = t < 300 ? 0 : Math.min(1, (t - 300) / 220);
    const cResChars = Math.floor(cResProgress * classResult.length);
    const cResText = classResult.slice(0, cResChars);
    const isCResTyping = t >= 300 && t < 520;

    // 520 - 650ms: classConfidence
    const showConfidence = t >= 520;

    // 650 - 950ms: assessHeading typewriter
    const aHeadProgress = t < 650 ? 0 : Math.min(1, (t - 650) / 300);
    const aHeadChars = Math.floor(aHeadProgress * assessHeading.length);
    const aHeadText = assessHeading.slice(0, aHeadChars);
    const isAHeadTyping = t >= 650 && t < 950;

    // 950 - 1250ms: bodyLine1 word reveal
    const words1 = bodyLine1.split(" ");
    const line1Progress = t < 950 ? 0 : Math.min(1, (t - 950) / 300);
    const line1WordCount = Math.ceil(line1Progress * words1.length);
    const line1Text = words1.slice(0, line1WordCount).join(" ");
    const isLine1Typing = t >= 950 && t < 1250;

    // 1250 - 1550ms: bodyLine2 word reveal
    const words2 = bodyLine2.split(" ");
    const line2Progress = t < 1250 ? 0 : Math.min(1, (t - 1250) / 300);
    const line2WordCount = Math.ceil(line2Progress * words2.length);
    const line2Text = words2.slice(0, line2WordCount).join(" ");
    const isLine2Typing = t >= 1250 && t < 1550;

    // 1550 - 1750ms: whyHeading typewriter
    const whyHeading = "WHY THIS CLASSIFICATION";
    const whyHeadProgress = t < 1550 ? 0 : Math.min(1, (t - 1550) / 200);
    const whyHeadChars = Math.floor(whyHeadProgress * whyHeading.length);
    const whyHeadText = whyHeading.slice(0, whyHeadChars);
    const isWhyHeadTyping = t >= 1550 && t < 1750;

    const evidenceRows = profile.evidenceRows || [
      { label: "THERMAL INTENSITY", value: "~900°C+", status: "STRONG", isAlert: true },
      { label: "PERSISTENCE", value: "HIGH", status: "MATCH", isAlert: false },
      { label: "INDUSTRIAL LAND USE", value: "VERIFIED", status: "MATCH", isAlert: false },
      { label: "FACILITY PROXIMITY", value: "CONFIRMED", status: "MATCH", isAlert: false },
    ];

    // LOCAL RESPONSE CONTEXT (2350ms+)
    const showResponseContext = t >= 2350;

    const primaryTelemetry = [
      { label: "NEAREST FIRE RESPONSE", value: profile.nearestFireResponse },
      { label: "NEAREST POLICE RESPONSE", value: profile.nearestPoliceResponse },
      { label: "DISTRICT CONTROL", value: profile.districtControl },
      { label: "EST. RESPONSE DISTANCE", value: profile.responseDistance },
      { label: "EST. RESPONSE TIME", value: profile.estimatedResponse },
      { label: "STATUS", value: dispatchStatus === "dispatched" ? "ACKNOWLEDGED" : "AVAILABLE", isAvailable: true },
    ];

    // 2900ms+: Action button reveal
    const showDispatchAction = t >= 2900;

    return (
      <div style={{ display: "flex", flexDirection: "column", marginTop: 2, boxSizing: "border-box", width: "100%" }}>
        {/* Preliminary Classification */}
        <div>
          <div
            style={{
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.18em",
              color: "rgba(249, 115, 22, 0.92)",
              marginBottom: 3,
            }}
          >
            {cHeadText}
            {isCHeadTyping && <Caret />}
          </div>

          {cResText && (
            <div
              style={{
                fontSize: "24px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: "#ef4444",
                lineHeight: 1.15,
                marginTop: 1,
              }}
            >
              {cResText}
              {isCResTyping && <Caret />}
            </div>
          )}

          {showConfidence && (
            <div
              style={{
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.16em",
                color: "#3ddc84",
                marginTop: 3,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  background: "#3ddc84",
                  boxShadow: "0 0 6px #3ddc84",
                  display: "inline-block",
                }}
              />
              {classConfidence}
            </div>
          )}
        </div>

        {/* Separator between classification and assessment */}
        {t >= 650 && (
          <div
            style={{
              height: 1,
              background: "rgba(255, 255, 255, 0.07)",
              margin: "8px 0 6px 0",
            }}
          />
        )}

        {/* Initial Assessment */}
        {aHeadText && (
          <div>
            <div
              style={{
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.16em",
                color: "rgba(245, 245, 245, 0.95)",
                marginBottom: 5,
              }}
            >
              {aHeadText}
              {isAHeadTyping && <Caret />}
            </div>

            {line1Text && (
              <div
                style={{
                  fontSize: "14px",
                  lineHeight: 1.6,
                  letterSpacing: "normal",
                  color: "rgba(225, 225, 225, 0.88)",
                  marginBottom: 5,
                }}
              >
                {line1Text}
                {isLine1Typing && <Caret />}
              </div>
            )}

            {line2Text && (
              <div
                style={{
                  fontSize: "14px",
                  lineHeight: 1.6,
                  letterSpacing: "normal",
                  color: "rgba(185, 185, 185, 0.80)",
                }}
              >
                {line2Text}
                {isLine2Typing && <Caret />}
              </div>
            )}
          </div>
        )}

        {/* Separator between assessment and why-classification */}
        {t >= 1550 && (
          <div
            style={{
              height: 1,
              background: "rgba(255, 255, 255, 0.07)",
              margin: "8px 0 6px 0",
            }}
          />
        )}

        {/* Why This Classification */}
        {whyHeadText && (
          <div>
            <div
              style={{
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.16em",
                color: "rgba(245, 245, 245, 0.95)",
                marginBottom: 5,
              }}
            >
              {whyHeadText}
              {isWhyHeadTyping && <Caret />}
            </div>

            {/* Evidence Rows (Standardized Telemetry Grid) */}
            <div style={{ display: "flex", flexDirection: "column", boxSizing: "border-box", width: "100%" }}>
              {evidenceRows.map((row, idx) => {
                const rowStart = 1750 + idx * 130;
                if (t < rowStart) return null;
                const showValue = t >= rowStart + 40;
                const showStatus = t >= rowStart + 85;

                return (
                  <div
                    key={row.label}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "175px 1fr 65px",
                      alignItems: "center",
                      gap: 8,
                      padding: "4px 0",
                      borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
                      boxSizing: "border-box",
                      width: "100%",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "12px",
                        letterSpacing: "0.12em",
                        color: "rgba(160, 160, 160, 0.65)",
                        fontWeight: 500,
                        minWidth: 0,
                      }}
                    >
                      {row.label}
                    </span>
                    <span
                      style={{
                        fontSize: "12.5px",
                        letterSpacing: "0.08em",
                        color: row.isAlert ? "#f97316" : "rgba(235, 235, 235, 0.92)",
                        fontWeight: 600,
                        textAlign: "right",
                        minWidth: 0,
                        opacity: showValue ? 1 : 0,
                        transition: "opacity 0.08s ease",
                      }}
                    >
                      {row.value}
                    </span>
                    <span
                      style={{
                        fontSize: "12px",
                        letterSpacing: "0.12em",
                        color: row.isAlert ? "#f97316" : "#3ddc84",
                        fontWeight: 600,
                        minWidth: 56,
                        textAlign: "right",
                        opacity: showStatus ? 1 : 0,
                        transition: "opacity 0.08s ease",
                      }}
                    >
                      {row.status}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}


        {/* LOCAL RESPONSE CONTEXT Section (2350ms+) */}
        {showResponseContext && (
          <div style={{ display: "flex", flexDirection: "column", boxSizing: "border-box", width: "100%" }}>
            <div
              style={{
                height: 1,
                background: "rgba(255, 255, 255, 0.07)",
                margin: "8px 0 6px 0",
              }}
            />

            <div>
              {/* Section Header */}
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  letterSpacing: "0.16em",
                  color: "rgba(245, 245, 245, 0.95)",
                  marginBottom: 5,
                }}
              >
                LOCAL RESPONSE CONTEXT
              </div>

              {/* Aligned Technical Telemetry Grid (matching label width: 175px) */}
              <div style={{ display: "flex", flexDirection: "column", boxSizing: "border-box", width: "100%" }}>
                {primaryTelemetry.map((item, idx) => {
                  const itemStart = 2400 + idx * 75;
                  if (t < itemStart) return null;

                  const isStatusRow = item.label === "STATUS";
                  const displayValue = isStatusRow && dispatchStatus === "dispatched" ? "ACKNOWLEDGED" : item.value;

                  return (
                    <div
                      key={item.label}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "175px 1fr",
                        alignItems: "center",
                        gap: 8,
                        padding: "4px 0",
                        borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
                        boxSizing: "border-box",
                        width: "100%",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "11.5px",
                          letterSpacing: "0.12em",
                          color: "rgba(160, 160, 160, 0.65)",
                          fontWeight: 500,
                          minWidth: 0,
                        }}
                      >
                        {item.label}
                      </span>
                      <span
                        style={{
                          fontSize: "12.5px",
                          letterSpacing: "0.08em",
                          color: item.isAvailable ? "#3ddc84" : "rgba(235, 235, 235, 0.92)",
                          fontWeight: item.isAvailable ? 600 : 500,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "flex-end",
                          gap: item.isAvailable ? 6 : 0,
                          textAlign: "right",
                          minWidth: 0,
                          lineHeight: 1.3,
                        }}
                      >
                        {item.isAvailable && (
                          <span
                            style={{
                              width: 4.5,
                              height: 4.5,
                              borderRadius: "50%",
                              background: "#3ddc84",
                              boxShadow: "0 0 6px #3ddc84",
                              display: "inline-block",
                              flexShrink: 0,
                            }}
                          />
                        )}
                        <span>{displayValue}</span>
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Action Button: Prepare Dispatch */}
              {showDispatchAction && (
                <button
                  onClick={onPrepareDispatch}
                  disabled={dispatchStatus !== "idle"}
                  style={{
                    marginTop: 8,
                    width: "100%",
                    padding: "8px 12px",
                    background:
                      dispatchStatus === "dispatched"
                        ? "rgba(61, 220, 132, 0.12)"
                        : dispatchStatus === "dispatching"
                        ? "rgba(249, 115, 22, 0.18)"
                        : "rgba(249, 115, 22, 0.10)",
                    border:
                      dispatchStatus === "dispatched"
                        ? "1px solid rgba(61, 220, 132, 0.6)"
                        : dispatchStatus === "dispatching"
                        ? "1px solid rgba(249, 115, 22, 0.75)"
                        : "1px solid rgba(249, 115, 22, 0.45)",
                    color: dispatchStatus === "dispatched" ? "#3ddc84" : "#f97316",
                    fontFamily: FONT,
                    fontSize: "11.5px",
                    fontWeight: 600,
                    letterSpacing: "0.16em",
                    cursor: dispatchStatus === "idle" ? "pointer" : "default",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    borderRadius: 0,
                    transition: "all 0.15s ease",
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                  onMouseEnter={(e) => {
                    if (dispatchStatus === "idle") {
                      e.currentTarget.style.background = "rgba(249, 115, 22, 0.18)";
                      e.currentTarget.style.borderColor = "rgba(249, 115, 22, 0.75)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (dispatchStatus === "idle") {
                      e.currentTarget.style.background = "rgba(249, 115, 22, 0.10)";
                      e.currentTarget.style.borderColor = "rgba(249, 115, 22, 0.45)";
                    }
                  }}
                >
                  {dispatchStatus === "dispatched"
                    ? "DISPATCH COMPLETE ✓"
                    : dispatchStatus === "dispatching"
                    ? "DISPATCHING..."
                    : "PREPARE DISPATCH →"}
                </button>
              )}

              {/* Response Summary (After all 3 acknowledge) */}
              {dispatchStatus === "dispatched" && (
                <div
                  style={{
                    marginTop: 6,
                    padding: "7px 10px",
                    background: "rgba(61, 220, 132, 0.05)",
                    border: "1px solid rgba(61, 220, 132, 0.22)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                    boxSizing: "border-box",
                    width: "100%",
                  }}
                >
                  <div style={{ display: "grid", gridTemplateColumns: "175px 1fr", alignItems: "center" }}>
                    <span style={{ fontSize: "11px", letterSpacing: "0.14em", color: "rgba(160, 160, 160, 0.70)", fontWeight: 500 }}>
                      RESPONSE NETWORK
                    </span>
                    <span style={{ fontSize: "11.5px", letterSpacing: "0.10em", color: "#3ddc84", fontWeight: 600, textAlign: "right" }}>
                      3 / 3 ACKNOWLEDGED
                    </span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "175px 1fr", alignItems: "center" }}>
                    <span style={{ fontSize: "11px", letterSpacing: "0.14em", color: "rgba(160, 160, 160, 0.70)", fontWeight: 500 }}>
                      DISPATCH STATUS
                    </span>
                    <span style={{ fontSize: "11.5px", letterSpacing: "0.10em", color: "#3ddc84", fontWeight: 600, textAlign: "right" }}>
                      COMPLETE
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Non-primary hotspot reveal (1.8s total)
  // 0 - 200ms: classHeading typewriter
  const cHeadProgress = Math.min(1, t / 200);
  const cHeadChars = Math.floor(cHeadProgress * classHeading.length);
  const cHeadText = classHeading.slice(0, cHeadChars);
  const isCHeadTyping = t < 200;

  // 200 - 380ms: classResult typewriter
  const cResProgress = t < 200 ? 0 : Math.min(1, (t - 200) / 180);
  const cResChars = Math.floor(cResProgress * classResult.length);
  const cResText = classResult.slice(0, cResChars);
  const isCResTyping = t >= 200 && t < 380;

  // 380 - 480ms: classConfidence
  const showConfidence = t >= 380;

  // 480 - 680ms: assessHeading typewriter
  const aHeadProgress = t < 480 ? 0 : Math.min(1, (t - 480) / 200);
  const aHeadChars = Math.floor(aHeadProgress * assessHeading.length);
  const aHeadText = assessHeading.slice(0, aHeadChars);
  const isAHeadTyping = t >= 480 && t < 680;

  // 680 - 920ms: bodyLine1 word reveal
  const words1 = bodyLine1.split(" ");
  const line1Progress = t < 680 ? 0 : Math.min(1, (t - 680) / 240);
  const line1WordCount = Math.ceil(line1Progress * words1.length);
  const line1Text = words1.slice(0, line1WordCount).join(" ");
  const isLine1Typing = t >= 680 && t < 920;

  // 920 - 1160ms: bodyLine2 word reveal
  const words2 = bodyLine2.split(" ");
  const line2Progress = t < 920 ? 0 : Math.min(1, (t - 920) / 240);
  const line2WordCount = Math.ceil(line2Progress * words2.length);
  const line2Text = words2.slice(0, line2WordCount).join(" ");
  const isLine2Typing = t >= 920 && t < 1160;

  // 1160ms+: LOCAL RESPONSE CONTEXT section reveal
  const showResponseContext = t >= 1160;

  const secondaryTelemetry = [
    { label: "NEAREST FIRE RESPONSE", value: profile.nearestFireResponse },
    { label: "NEAREST POLICE RESPONSE", value: profile.nearestPoliceResponse },
    { label: "DISTRICT CONTROL", value: profile.districtControl },
    { label: "EST. RESPONSE DISTANCE", value: profile.responseDistance },
    { label: "EST. RESPONSE TIME", value: profile.estimatedResponse },
    { label: "STATUS", value: "AVAILABLE", isAvailable: true },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", marginTop: 2, boxSizing: "border-box", width: "100%" }}>
      {/* Preliminary Classification */}
      <div>
        <div
          style={{
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.18em",
            color: "rgba(249, 115, 22, 0.92)",
            marginBottom: 4,
          }}
        >
          {cHeadText}
          {isCHeadTyping && <Caret />}
        </div>

        {cResText && (
          <div
            style={{
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: profile.severity === "CRITICAL" ? "#ef4444" : "rgba(249, 115, 22, 0.95)",
              lineHeight: 1.15,
              marginTop: 2,
            }}
          >
            {cResText}
            {isCResTyping && <Caret />}
          </div>
        )}

        {showConfidence && (
          <div
            style={{
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.16em",
              color: "#3ddc84",
              marginTop: 6,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <span
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: "#3ddc84",
                boxShadow: "0 0 6px #3ddc84",
                display: "inline-block",
              }}
            />
            {classConfidence}
          </div>
        )}
      </div>

      {/* Separator between classification and assessment */}
      {t >= 480 && (
        <div
          style={{
            height: 1,
            background: "rgba(255, 255, 255, 0.07)",
            margin: "8px 0 6px 0",
          }}
        />
      )}

      {/* Initial Assessment */}
      {aHeadText && (
        <div>
          <div
            style={{
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.16em",
              color: "rgba(245, 245, 245, 0.95)",
              marginBottom: 5,
            }}
          >
            {aHeadText}
            {isAHeadTyping && <Caret />}
          </div>

          {line1Text && (
            <div
              style={{
                fontSize: "14px",
                lineHeight: 1.6,
                letterSpacing: "normal",
                color: "rgba(225, 225, 225, 0.88)",
                marginBottom: 5,
              }}
            >
              {line1Text}
              {isLine1Typing && <Caret />}
            </div>
          )}

          {line2Text && (
            <div
              style={{
                fontSize: "14px",
                lineHeight: 1.6,
                letterSpacing: "normal",
                color: "rgba(185, 185, 185, 0.80)",
              }}
            >
              {line2Text}
              {isLine2Typing && <Caret />}
            </div>
          )}
        </div>
      )}

      {/* Separator before local response context */}
      {showResponseContext && (
        <div
          style={{
            height: 1,
            background: "rgba(255, 255, 255, 0.07)",
            margin: "8px 0 6px 0",
          }}
        />
      )}

      {/* LOCAL RESPONSE CONTEXT Section (1160ms+) */}
      {showResponseContext && (
        <div>
          <div
            style={{
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.16em",
              color: "rgba(245, 245, 245, 0.95)",
              marginBottom: 5,
            }}
          >
            LOCAL RESPONSE CONTEXT
          </div>

          <div style={{ display: "flex", flexDirection: "column", boxSizing: "border-box", width: "100%" }}>
            {secondaryTelemetry.map((item, idx) => {
              const itemStart = 1200 + idx * 60;
              if (t < itemStart) return null;

              return (
                <div
                  key={item.label}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "175px 1fr",
                    alignItems: "center",
                    gap: 8,
                    padding: "4px 0",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
                    boxSizing: "border-box",
                    width: "100%",
                  }}
                >
                  <span
                    style={{
                      fontSize: "11.5px",
                      letterSpacing: "0.12em",
                      color: "rgba(160, 160, 160, 0.65)",
                      fontWeight: 500,
                      minWidth: 0,
                    }}
                  >
                    {item.label}
                  </span>
                  <span
                    style={{
                      fontSize: "12.5px",
                      letterSpacing: "0.08em",
                      color: item.isAvailable ? "#3ddc84" : "rgba(235, 235, 235, 0.92)",
                      fontWeight: item.isAvailable ? 600 : 500,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "flex-end",
                      gap: item.isAvailable ? 6 : 0,
                      textAlign: "right",
                      minWidth: 0,
                      lineHeight: 1.3,
                    }}
                  >
                    {item.isAvailable && (
                      <span
                        style={{
                          width: 4.5,
                          height: 4.5,
                          borderRadius: "50%",
                          background: "#3ddc84",
                          boxShadow: "0 0 6px #3ddc84",
                          display: "inline-block",
                          flexShrink: 0,
                        }}
                      />
                    )}
                    <span>{item.value}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function DataRow({
  label,
  value,
  accent,
  alert,
  success,
}: {
  label: string;
  value: string;
  accent?: boolean;
  alert?: boolean;
  success?: boolean;
}) {
  let valColor = "rgba(220, 220, 220, 0.75)";
  if (accent) valColor = "rgba(249, 115, 22, 0.95)";
  if (alert) valColor = "rgba(239, 68, 68, 0.95)";
  if (success) valColor = "rgba(61, 220, 132, 0.95)";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        justifyContent: "space-between",
        fontFamily: FONT,
        fontSize: "8px",
        letterSpacing: "0.18em",
      }}
    >
      <span style={{ color: "rgba(160, 160, 160, 0.45)", minWidth: 90 }}>{label}</span>
      <span
        style={{
          flex: 1,
          borderBottom: "1px dotted rgba(249, 115, 22, 0.15)",
          margin: "0 6px",
          height: "0.8em",
        }}
      />
      <span style={{ color: valColor, fontWeight: accent || alert || success ? 500 : 400 }}>
        {value}
      </span>
    </div>
  );
}

export default AlertPropagationUI;
