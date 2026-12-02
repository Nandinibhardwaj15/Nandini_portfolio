import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  education = [
    { exam: 'Class X (CBSE)',  university: 'CBSE Board',      year: '2021', marks: '92.4%',      division: 'First' },
    { exam: 'Class XII (CBSE)',university: 'CBSE Board',      year: '2023', marks: '79.2%',      division: 'First' },
    { exam: 'B.Tech (IPE)',    university: 'GBPUA&T, Pantnagar', year: '2027', marks: '7.85 CGPA', division: 'First' },
  ];
}
