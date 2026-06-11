import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../model/todo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {

  isineditmode : boolean = false
@ViewChild('todoform') todoform !: NgForm
@Output() emitnewobj : EventEmitter<Itodo> = new EventEmitter<Itodo>()
@Input() getEdittodo! : Itodo
@Output() emitupdatedObj : EventEmitter<Itodo> = new EventEmitter<Itodo>()

 
constructor() { }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getEdittodo'].currentValue){
      this.isineditmode = true
      this.todoform.form.patchValue(this.getEdittodo)
    }
  }

  ngOnInit(): void {
  }

  onAddtodo(){
    if(this.todoform.valid){
      let newObj : Itodo= {
        ...this.todoform.value, todoId : Date.now().toString()
      }
  this.emitnewobj.emit(newObj)
      this.todoform.reset()
    }
  }

   onUpdate(){
    if(this.todoform.valid){
      let updatedObj : Itodo = {
      ...this.todoform.value , todoId: this.getEdittodo.todoId
    }
    this.emitupdatedObj.emit(updatedObj)

    this.isineditmode = false
    this.todoform.reset()
    }
   }

 
  }
  