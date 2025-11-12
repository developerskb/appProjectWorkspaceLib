import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { InputText } from "./input-text/input-text";
import { CommonModule } from "@angular/common";

@NgModule({
    declarations: [
        InputText
    ],
    imports: [
        CommonModule
    ],
    exports: [
        InputText
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppprojectControlsLibModule {

}