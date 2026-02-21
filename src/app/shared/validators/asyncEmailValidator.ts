import { AbstractControl, ValidationErrors } from "@angular/forms";


export class asyncEmailValidators {
    static isEmailExist(control: AbstractControl): Promise<ValidationErrors | null> {
        let val: string = control.value

        return new Promise((resolve, reject) => {
            setTimeout(() => {
               if(val === 'johnDoe@gmail.com'){
                resolve({
                   emailIdExistError : `The Email Id ${val} ALready In Use`
                })
               }else{
                resolve(null)
               }
            }, 1500);
        })
    }
}