import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { BreakpointObserver } from '@angular/cdk/layout';
import { map, shareReplay } from 'rxjs/operators';
import { Song } from '../../services/song';

@Component({
  selector: 'app-home-component',
  standalone: false,
  styleUrl: './home-component.css',
  templateUrl: './home-component.html',
})
export class homeComponent {
  onAudioError(_t3: any) {
throw new Error('Method not implemented.');
}

 songs: any[] = [];
isHandset$: Observable<boolean>;
constructor(private songService: Song,private breakpointObserver: BreakpointObserver) {
  this.isHandset$ = this.breakpointObserver
    .observe('(max-width: 650px)')
    .pipe(
      map(result => result.matches),
      shareReplay()
    );
}

ngOnInit(): void {
  this.getSongs();
}

getSongs(): void {
  this.songService.getSongs().subscribe({
    next: (response) => {
      this.songs = response;

      console.log('Songs:', response);
      console.log('Audio URL:', response[0]?.audioUrl);
    },
    error: (error) => {
      console.error('Error fetching songs:', error);
    }
  });
}
}
