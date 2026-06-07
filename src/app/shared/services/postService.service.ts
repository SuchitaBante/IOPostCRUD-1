import { Injectable } from "@angular/core";
import { Ipost, Ires } from "../models/IPost";
import { Observable, Subject } from "rxjs";
import { of } from "rxjs";

@Injectable({
    providedIn:'root'
})
export class PostService{

  private editObjSub$: Subject<Ipost>= new Subject<Ipost>();
  editObjects:Observable<Ipost>=this.editObjSub$.asObservable()

    postArr:Array<Ipost>=[
     
  {
    "serviceId": "S101",
    "serviceName": "Web Development",
    "price": 15000
  },
  {
    "serviceId": "S102",
    "serviceName": "Mobile App Development",
    "price": 25000
  },
  {
    "serviceId": "S103",
    "serviceName": "UI/UX Design",
    "price": 10000
  },
  {
    "serviceId": "S104",
    "serviceName": "Digital Marketing",
    "price": 12000
  },
  {
    "serviceId": "S105",
    "serviceName": "Cloud Deployment",
    "price": 18000
  }
]
fetchAllPosts():Observable<Ipost[]>{
  return of(this.postArr)
    
}
createPost(newObj:Ipost):Observable <Ires<Ipost>> {
this.postArr.unshift(newObj);
return of({
  msg:`The new post with Id ${newObj.serviceId } is created Successfully...!!!`,
  data:newObj
})

}
emitEditObj(editObj:Ipost){
  this.editObjSub$.next(editObj)
}

updatePostObj(updatedObj:Ipost):Observable<Ires<Ipost>>{
  let GETINDEX=this.postArr.findIndex((p)=>p.serviceId===updatedObj.serviceId)
  this.postArr[GETINDEX]=updatedObj;
  return of({
    msg:`The Post with Id ${updatedObj.serviceId} is updated Successfully...!!`,
    data:updatedObj
  })

  }
  removePostObj(removeId: string):Observable<Ires<Ipost>>{
    let GETINDEX= this.postArr.findIndex((p)=>p.serviceId===removeId)
    let arr =this.postArr.splice(GETINDEX,1);
    return of ({
      msg:`The post with Id ${removeId}is removed successfully...!!!`,
      data:arr[0]
    })

  }


}



    
