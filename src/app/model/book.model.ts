export interface Book {
  id?: number | string, //  union "|"  'abcd1212' 121
   name:string,
  price: number ,
  quantity : number ,
  image : string,
  author : string | null
}

export interface RegisterModel{
  id?: string | number,
  username: string, 
  email:string,
  password:string,
  role: Role
}


export type Role = "user" | "admin"

export interface Author {
  id?: number | string, //  union "|"  
  name:string,
  bio:string,
  image : string,
}