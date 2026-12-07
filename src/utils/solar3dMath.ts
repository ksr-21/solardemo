/**
 * Pure solar geometry & irradiance helper calculations for the 3D Architectural Solar Visualizer.
 */

export interface SunSimulationState {
  /** Sun position in Three.js world space (X = East/West, Y = Altitude, Z = South bias) */
  sunPosition: { x: number; y: number; z: number };
  /** Sun altitude above horizon in degrees (0 - 90) */
  altitudeDeg: number;
  /** Indicative relative solar capture efficiency (0 - 100%) based on incidence angle & air mass */
  captureEfficiencyPct: number;
  /** Indicative instantaneous output (kW) for a reference 8 kW residential architectural array */
  indicativeOutputKw: number;
  /** Warm-to-daylight interpolation factor (0 = golden hour, 1 = midday zenith) */
  daylightFactor: number;
  /** Formatted 12-hour clock label (e.g., "11:30 AM") */
  formattedTime: string;
}

const REFERENCE_ARRAY_KW = 8.0;
const SUN_ORBIT_RADIUS = 18;

export function formatSolarHour(hour: number): string {
  const clamped = Math.max(6, Math.min(18, hour));
  const wholeHours = Math.floor(clamped);
  const minutes = Math.round((clamped - wholeHours) * 60);
  const adjHour = minutes === 60 ? wholeHours + 1 : wholeHours;
  const adjMin = minutes === 60 ? 0 : minutes;
  const period = adjHour >= 12 ? 'PM' : 'AM';
  const displayHour = adjHour % 12 === 0 ? 12 : adjHour % 12;
  return `${displayHour}:${adjMin.toString().padStart(2, '0')} ${period}`;
}

/**
 * Computes 3D sun position, altitude, angle-of-incidence solar capture, and indicative output
 * for a South-facing tilted rooftop array in India (~20 deg N seasonal average).
 */
export function computeSunSimulation(solarHour: number, panelTiltDeg: number): SunSimulationState {
  const hour = Math.max(6.5, Math.min(17.5, solarHour));
  const tiltDeg = Math.max(5, Math.min(35, panelTiltDeg));

  // Progress across the 12-hour solar day (6:00 AM -> 0, 12:00 PM -> 0.5, 6:00 PM -> 1)
  const dayProgress = (hour - 6) / 12;
  const arcAngle = dayProgress * Math.PI; // 0 to PI

  // East (+X) at morning, West (-X) at evening, South (+Z) bias for Northern Hemisphere India
  const x = Math.cos(arcAngle) * SUN_ORBIT_RADIUS;
  const elevationRad = Math.sin(arcAngle) * (Math.PI * 0.42); // Peaks ~75 deg altitude
  const y = Math.max(1.2, Math.sin(elevationRad) * SUN_ORBIT_RADIUS);
  const z = 5.5 + Math.sin(arcAngle) * 2.5; // Southern sky bias

  const dist = Math.hypot(x, y, z);
  const sunDirX = x / dist;
  const sunDirY = y / dist;
  const sunDirZ = z / dist;

  const altitudeDeg = Math.round((Math.asin(Math.max(0, sunDirY)) * 180) / Math.PI);

  // Panel surface normal for a South-facing (+Z) tilted solar panel
  const tiltRad = (tiltDeg * Math.PI) / 180;
  const normalY = Math.cos(tiltRad);
  const normalZ = Math.sin(tiltRad);

  // Dot product between sun direction and panel normal
  const cosIncidence = Math.max(0, sunDirY * normalY + sunDirZ * normalZ);

  // Atmospheric attenuation at low sun angles (gentle air-mass factor)
  const airMassFactor = Math.min(1, Math.pow(Math.sin(arcAngle), 0.45));

  // Overall capture percentage (scaled cleanly to ~96% peak under optimal alignment)
  const rawCapture = cosIncidence * airMassFactor * 0.96;
  const captureEfficiencyPct = Math.round(Math.max(0, Math.min(100, rawCapture * 100)));
  const indicativeOutputKw = Math.round(REFERENCE_ARRAY_KW * rawCapture * 10) / 10;

  // 0 at sunrise/sunset, 1 near noon
  const daylightFactor = Math.max(0, Math.min(1, Math.sin(arcAngle)));

  return {
    sunPosition: { x, y, z },
    altitudeDeg,
    captureEfficiencyPct,
    indicativeOutputKw,
    daylightFactor,
    formattedTime: formatSolarHour(hour),
  };
}
