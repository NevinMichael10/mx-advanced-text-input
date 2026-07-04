import { ReactElement } from "react";
import { TextInputAdvancedProps } from "../typings/TextInputAdvancedProps";
import { TextInputField, CustomStyle } from "./components/TextInputField";

export function TextInputAdvanced(props: TextInputAdvancedProps<CustomStyle>): ReactElement {
    return <TextInputField {...props} />;
}
