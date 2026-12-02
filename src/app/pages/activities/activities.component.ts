import { Component } from '@angular/core';

@Component({
  selector: 'app-activities',
  standalone: true,
  templateUrl: './activities.component.html',
  styleUrl: './activities.component.scss'
})
export class ActivitiesComponent {
  clubs = [
    {
      name: 'Genesis',
      subtitle: 'Branch Chapter — Industrial & Production Engineering',
      org: 'G.B. Pant University of Agriculture & Technology',
      icon: '🏭',
      description:
        'Active member of the departmental chapter, participating in technical events, workshops, and industry outreach activities related to industrial engineering.',
    },
    {
      name: 'Anugraha — The Music Club',
      subtitle: 'Guitarist & Performer',
      org: 'G.B. Pant University of Agriculture & Technology',
      icon: '🎸',
      description:
        'Member of the university music club; performed as a guitarist at multiple college events and cultural programmes.',
    },
  ];

  involvements = [
    {
      title: 'Campus Event Coordinator',
      description:
        'Coordinated cultural and technical events on campus, overseeing logistics, scheduling, and stage management to ensure seamless execution.',
      icon: '🎯',
    },
  ];

  hobbies = [
    { name: 'Playing Guitar', icon: '🎸' },
    { name: "Solving Rubik's Cubes", icon: '🧩' },
  ];
}
