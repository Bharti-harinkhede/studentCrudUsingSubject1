import { Injectable } from '@angular/core';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SppinerService {

  constructor(
   
  ) { }

  private _sppinerSub$ : Subject<boolean> = new Subject<boolean>()
  _sppineObs$ : Observable<boolean> = this._sppinerSub$.asObservable()

  setSppinerStaus(flag : boolean){
    this._sppinerSub$.next(flag)
  }

}
