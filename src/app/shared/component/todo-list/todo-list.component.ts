import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../model/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
@Input() gettodoArr !: Array<Itodo>
@Output() emitremoveid: EventEmitter<string> = new EventEmitter<string>()
@Output() emiteditObj: EventEmitter<Itodo> = new EventEmitter<Itodo>()
 

 constructor(
  private _matdialog: MatDialog
 ) { }

  ngOnInit(): void {
  }

   trackbyfun(index: number, item: Itodo) {
    return item.todoId
  }


  onRemove(id: string) {
  let config = new MatDialogConfig();
  config.width = '300px';
  config.disableClose = true;
  config.data = 'Are you sure do you want to remove this todo item';
  
   this._matdialog.open(GetConfirmComponent, config)
    .afterClosed()
    .subscribe({
      next: res => {
        if (res === true) {
          this.emitremoveid.emit(id);
        }
      },
      error: err => {
        console.log(err);
      }
    })
}

  onEdit(todo:Itodo){
    this.emiteditObj.emit(todo)
  }
 }

