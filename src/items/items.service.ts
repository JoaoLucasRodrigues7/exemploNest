import { Injectable } from "@nestjs/common";
import { SearchDto } from "./dto/search.dto";

@Injectable()
export class ItemsService{


    async searchItemsOnDB(input: SearchDto){
        console.log('INPUT RECEBIDO', input);
        const myObject = {...input};
        return myObject;
    }
}