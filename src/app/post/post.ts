import { Component } from '@angular/core';
import { RestdataserService } from '../../services/restdataser';
 
@Component({
  selector: 'app-post',
  imports: [],
  templateUrl: './post.html',
  styleUrl: './post.css'
})
export class Post {
  _restdataser:RestdataserService
  constructor(restdata:RestdataserService){
    this._restdataser=restdata;
  }
}