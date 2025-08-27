import { Expose } from "class-transformer";

export class getCategoryDto{
    @Expose()
    id:string
    @Expose()
    title:string
}