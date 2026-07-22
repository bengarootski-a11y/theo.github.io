import * as THREE from "three";
import { WorkTimelinePoint } from "../types";

export const WORK_TIMELINE: WorkTimelinePoint[] = [
  {
    point: new THREE.Vector3(0, 0, 0),
    year: '2023',
    title: 'Oakwood Tech Camp',
    subtitle: 'Technology Camp Volunteer',
    description:
      'Helped younger students explore coding, digital tools, and hands-on technology projects.',
    position: 'right',
  },
  {
    point: new THREE.Vector3(-4, -4, -3),
    year: '2025',
    title: 'Camp Wildfolk',
    subtitle: 'Counselor in Training',
    description:
      'Supported counselors with activities, supervised campers, and helped create a positive and welcoming camp environment.',
    position: 'left',
  },
  {
    point: new THREE.Vector3(-3, -1, -6),
    year: '2026',
    title: 'Discovery Cube LA',
    subtitle: 'Exhibit Host',
    description:
      'Engage visitors with interactive STEM exhibits while providing educational support and customer service.',
    position: 'left',
  },
  {
  point: new THREE.Vector3(0, -1, -10),
  year: '2026',
  title: 'Stanford Pre-Collegiate',
  subtitle: 'Student Leadership Panel',
  description:
    'Selected to speak with other students about starting and growing clubs, overcoming leadership challenges, and lessons from building LockIn, Vida Fresca, and my entrepreneurship club.',
  position: 'left',
},
  {
    point: new THREE.Vector3(1, 1, -12),
    year: new Date().toLocaleDateString('default', { year: 'numeric' }),
    title: 'Building...',
    subtitle: 'Next chapter ↓',
    description:
      'Continuing to create new products, ventures, and opportunities.',
    position: 'right',
  },
];