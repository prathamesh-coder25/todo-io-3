import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../model/todo';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

   todoArr: Array<Itodo> = [
    {
  todoItem: 'Learn Route Guards',
  todoId: '27',
  isConfirm: true
},
{
  todoItem: 'Implement Lazy Loading',
  todoId: '28',
  isConfirm: false
},
{
  todoItem: 'Practice TypeScript Generics',
  todoId: '29',
  isConfirm: true
},
{
  todoItem: 'Deploy Angular Project',
  todoId: '30',
  isConfirm: false
}
  ]

  constructor(private _snakbar: SnackbarService) { }
  getEdittodo !: Itodo

  ngOnInit(): void {
  }


  onAddtodo(todo: Itodo) {
    this.todoArr.push(todo)
    this._snakbar.Opensnakbar(`New Todo Added Successfullty`)
  }

  onRemovetodo(id: string) {
    let getindex = this.todoArr.findIndex(t => (t.todoId === id))
    this.todoArr.splice(getindex, 1)
    this._snakbar.Opensnakbar(`Todo Removed Successfullty`)

  }

  getEditobj(todo: Itodo) {
    this.getEdittodo = todo
  }

  UpdateTodo(todo: Itodo) {
    let getindex = this.todoArr.findIndex((s) => s.todoId === todo.todoId)
    this.todoArr[getindex] = todo
    this._snakbar.Opensnakbar(`The todo item is updated successfully!!!`)

  }


}



