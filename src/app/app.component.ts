import { Component, inject, OnInit } from '@angular/core';
import { SppinerService } from './shared/service/sppiner.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'studentCrudUsingSubject1';
  isLoading : boolean = false

 private sppiner = inject(SppinerService)


ngOnInit(): void {
this.sppiner._sppineObs$.subscribe({
  next : res => {
    this.isLoading = res
  },
  error : err => {
    console.log(err);
    
  }
})
}
}
