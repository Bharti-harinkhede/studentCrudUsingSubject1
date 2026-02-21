import { Component, OnInit } from '@angular/core';
import { Istd } from '../../models/student';
import { StudentService } from '../../service/student.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {
  stdArr: Array<Istd> = []
  constructor(
    private _stdService: StudentService
  ) { }

  ngOnInit(): void {
    this.getPost()
    this.onCreate()
    this.onRemove()
    this.onUpdate()
  }


  getPost() {
    this._stdService.fetchStd()
      .subscribe(data => {
        this.stdArr = data
      })
  }

  onCreate(){
    this._stdService._stdObs$
    .subscribe(res => {
      this.stdArr.unshift(res)
    })
  }

  onRemove(){
   this._stdService._removeStdObs$.subscribe(id =>{
    let getIndex = this.stdArr.findIndex(s => s.stdId === id )
   this.stdArr.splice(getIndex, 1)

   })
  }

  onUpdate(){
 this._stdService._updateStdObs$.subscribe(res =>{
  let getIndex = this.stdArr.findIndex(t => t.stdId == res.stdId )
  this.stdArr[getIndex] = res
 })
  }
}
