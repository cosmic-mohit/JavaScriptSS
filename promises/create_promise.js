// creating promise in js in synchronous as promises are native to js
// ans can be found in the official documentation of ecmascript

//  just the creation of promise is sync not the functionality inside it


/*

We have two properties in promise: 1. State 2. Value

:) Till the state is pending the value is undefined and can be changed
   when the promise goes in fullfilled or rejected state

   The updated value will contain the value of argument that is passed 
   to resolve or reject funtion inside the promise

There are a total of three stages in creating a promise :

  1. Pending  --> default state while creating a object, it represents work in progress
  2. Fullfilled --> default state will migrate to fullfilled once the task is carried
                    out succesfully
  3. Rejected --> if the operation failed it migrated to rejected state 

  */
