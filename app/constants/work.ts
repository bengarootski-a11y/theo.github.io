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
    point: new THREE.Vector3(-4, -3, -8.5),
    year: '2025-Present',
    title: 'Oakwood beyond the classroom',
    subtitle: 'Model United Nations · JV Tennis',
    description:
      'Drafting directives in fast-moving crisis simulations—and competing for Oakwood on the tennis court.',
    position: 'right',
  },
  {
    point: new THREE.Vector3(-1, 0, -11),
    year: '2026-Present',
    title: 'Oakwood Student Admission Committee',
    subtitle: 'Student Member',
    description:
      'Welcoming prospective students and families, answering questions, and sharing an honest view of life at Oakwood.',
    position: 'left',
  },
  {
    point: new THREE.Vector3(-3, 1, -13.5),
    year: '2026',
    title: 'Project: WonderWorks',
    subtitle: 'Engineering Team · First Place',
    description:
      'Programmed and prototyped an Arduino-based device for The Quest. Oakwood\'s team earned first place.',
    position: 'right',
  },
  {
    point: new THREE.Vector3(0, -1, -16),
    year: '2026',
    title: 'Stanford Pre-Collegiate',
    subtitle: 'Student Leadership Panel · 1 of 20 selected from 720',
    description:
      'Shared lessons on launching student initiatives, working through leadership challenges, and building ideas into real projects.',
    position: 'left',
  },
  {
    point: new THREE.Vector3(1, 1, -18.5),
    year: new Date().toLocaleDateString('default', { year: 'numeric' }),
    title: 'Building...',
    subtitle: 'Next chapter ↓',
    description:
      'Continuing to create new products, ventures, and opportunities.',
    position: 'right',
  },
];
