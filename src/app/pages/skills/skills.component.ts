import { Component } from '@angular/core';

export interface SkillGroup {
  title: string;
  icon: string;
  description: string;
  items: string[];
  accent: 'primary' | 'accent' | 'teal';
}

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  groups: SkillGroup[] = [
    {
      title: 'Programming & Databases',
      icon: '💻',
      description: 'Languages and database tools used in academic and project work.',
      items: ['Java', 'C', 'Python (Basic)', 'MySQL'],
      accent: 'primary',
    },
    {
      title: 'Design & Engineering Tools',
      icon: '📐',
      description: 'CAD and productivity software for engineering design and analysis.',
      items: ['AutoCAD', 'Fusion 360', 'Microsoft Excel'],
      accent: 'accent',
    },
    {
      title: 'Core Engineering Competencies',
      icon: '⚙️',
      description: 'Domain knowledge in industrial and production engineering.',
      items: [
        'Manufacturing Processes',
        'Six Sigma',
        'Total Quality Management (TQM)',
        'Operations Research',
        'Reliability Engineering',
      ],
      accent: 'teal',
    },
  ];
}
