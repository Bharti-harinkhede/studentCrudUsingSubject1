import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment.prod';
import { Istd } from '../models/student';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class StudentService {


  BASE_URL: string = environment.BASE_URL
  STD_URL: string = `${this.BASE_URL}/students.json`

  private _stdSub$: Subject<Istd> = new Subject<Istd>()
  _stdObs$: Observable<Istd> = this._stdSub$.asObservable()

  private _removeStdSub$: Subject<string> = new Subject<string>()
  _removeStdObs$: Observable<string> = this._removeStdSub$.asObservable()


  private _editStdSub$: Subject<Istd> = new Subject<Istd>()
  _editStdObs$: Observable<Istd> = this._editStdSub$.asObservable()

  private _updateStdSub$: Subject<Istd> = new Subject<Istd>()
  _updateStdObs$: Observable<Istd> = this._updateStdSub$.asObservable()



  constructor(private _http: HttpClient) { }

  fetchStd(): Observable<any> {
    return this._http.get<any>(this.STD_URL)
      .pipe(
        map(obj => {
          let stdArr: Array<Istd> = []
          for (const key in obj) {
            stdArr.unshift({ ...obj[key], stdId: key })
          }
          return stdArr
        })
      )
  }

  emitNewStd(std: Istd) {
    this._stdSub$.next(std)
  }

  createStd(std: Istd): Observable<Istd> {
    return this._http.post<Istd>(this.STD_URL, std)
  }

  removeStd(id: string): Observable<any> {
    let remove_url = `${this.BASE_URL}/students/${id}.json`
    return this._http.delete<string>(remove_url)
  }

  emitRemoveStd(id: string) {
    return this._removeStdSub$.next(id)
  }

  emitEditStd(std: Istd) {
    return this._editStdSub$.next(std)

  }

  updatedStd(std: Istd): Observable<Istd> {
    let updated_url = `${this.BASE_URL}/students/${std.stdId}.json`
    return this._http.patch<Istd>(updated_url, std)
  }

  emitUpdatStd(std: Istd) {
    this._updateStdSub$.next(std)
  }


}
