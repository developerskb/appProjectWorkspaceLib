import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { InputText } from "./input-text/input-text";
import { CommonModule } from "@angular/common";
import { IonicModule } from "@ionic/angular";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

@NgModule({
    declarations: [
        InputText
    ],
    imports: [
        CommonModule,
        IonicModule,
        FormsModule,
        ReactiveFormsModule
    ],
    exports: [
        InputText
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppprojectControlsLibModule {

}