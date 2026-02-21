import { Component, Input, OnInit } from '@angular/core';
import { Istd } from '../../models/student';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { StudentService } from '../../service/student.service';
import { filter, switchMap } from 'rxjs';
import { SnackBarService } from '../../service/snack-bar.service';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {
@Input() stdInfo !: Istd[]

  constructor(
 private _stdService : StudentService,
    private _matDialog : MatDialog,
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
  }

trackById(index : number, item : Istd): string{
return item.stdId
}


onRemove(stdId : string){
 let matConfig = new MatDialogConfig()
 matConfig.width = `500px`
 matConfig.disableClose = true
 matConfig.data = `Are You Sure ? You Want To Remove This Student??`
 this._matDialog.open(GetConfirmComponent, matConfig)
 .afterClosed()
.pipe(
  filter(res => res === true),
  switchMap(() => this._stdService.removeStd(stdId))
)
.subscribe(() => {
  this._stdService.emitRemoveStd(stdId);  
 this._snackBar.openSnackbar(`The Student Removed Successfully!!!`)
});


 }


 onEdit(std : Istd){
return this._stdService.emitEditStd(std)
 }
}


