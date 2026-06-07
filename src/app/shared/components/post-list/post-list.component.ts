import { Component, OnInit } from '@angular/core';
import { Ipost } from '../../models/IPost';
import { PostService } from '../../services/postService.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { SnackBarService } from '../../services/snackBar';

@Component({
  selector: 'app-post-list',
  templateUrl: './post-list.component.html',
  styleUrls: ['./post-list.component.scss']
})
export class PostListComponent implements OnInit {
  constructor(private _postService:PostService ,
     private _matDialog:MatDialog,
    private _snackBar:SnackBarService){}
ngOnInit(): void {
  this.getAll()
}

getAllPosts! :Ipost[];

TrackByFun(index:number, item:Ipost){
  return item.serviceId

}
getAll(){
this._postService.fetchAllPosts().subscribe({
  next: (data)=>{
    this.getAllPosts=data;
  }
})

}
onEditPost(editObj:Ipost){
  this._postService.emitEditObj(editObj);
 
}
onRemovePost(removeId:string){
  let config= new MatDialogConfig();
  config.width='400px';
  config.disableClose=true;
  config.data= `Are You sure you to remove the post with id ${removeId}...?`;

  let _matRef= this._matDialog.open(GetConfirmComponent, config);
  _matRef.afterClosed().subscribe((getConfirm=>{
    if(getConfirm){
      this._postService.removePostObj(removeId).subscribe({
        next:(data)=>{
          this._snackBar.openSnackBar(data.msg);
        },
        error: (err)=>{
          this._snackBar.openSnackBar(err)
        }
      })
    }
  }))

}
}