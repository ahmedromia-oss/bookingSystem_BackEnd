import { Client } from "src/Client/cleint.model";
import { IBaseRepository } from "./IBaseRepository";
import { Category } from "src/Category/Category.model";

export interface ICategoryRepository extends IBaseRepository<Category>{}