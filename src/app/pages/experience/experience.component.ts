import { Component } from '@angular/core';

export interface Internship {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
  tags: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {
  internships: Internship[] = [
    {
      role: 'Assembly Line & Quality Testing Intern',
      company: 'Chheda Electricals and Electronics Pvt. Ltd.',
      location: 'Roorkee',
      period: 'Jun 2026 – Jul 2026',
      highlights: [
        'Worked on assembly line operations for electrical and electronic components',
        'Performed quality testing and inspection to ensure product compliance',
        'Gained hands-on experience with quality control workflows in a manufacturing environment',
      ],
      tags: ['Assembly Line', 'Quality Testing', 'Inspection', 'Electronics'],
    },
    {
      role: 'Assembly & Calibration Intern',
      company: 'Prince Engineering Technology',
      location: 'Roorkee',
      period: 'Jul 2025 – Aug 2025',
      highlights: [
        'Assisted in assembly of engineering components and sub-assemblies',
        'Supported calibration activities to maintain measurement accuracy and product standards',
        'Applied knowledge of manufacturing processes in a real production environment',
      ],
      tags: ['Assembly', 'Calibration', 'Manufacturing', 'Metrology'],
    },
    {
      role: 'Precision Manufacturing Intern',
      company: 'Austin Instruments',
      location: 'Roorkee',
      period: 'Jun 2024 – Jul 2024',
      highlights: [
        'Observed and participated in precision machining and manufacturing operations',
        'Learned tolerance control and quality assurance practices in precision instrument manufacturing',
        'Applied classroom knowledge of manufacturing processes to live production scenarios',
      ],
      tags: ['Precision Machining', 'Tolerance Control', 'Quality Assurance', 'CNC'],
    },
  ];
}
