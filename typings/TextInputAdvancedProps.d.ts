/**
 * This file was generated from TextInputAdvanced.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ActionValue, DynamicValue, EditableValue, NativeIcon } from "mendix";
import { Big } from "big.js";
import { CSSProperties } from "react";

export type KeyboardTypeEnum =
    | "default"
    | "emailAddress"
    | "numeric"
    | "phonePad"
    | "decimalPad"
    | "numberPad"
    | "url"
    | "webSearch";

export type AutoCompleteEnum =
    | "off"
    | "username"
    | "password"
    | "email"
    | "name"
    | "tel"
    | "postalCode"
    | "ccNumber"
    | "newPassword"
    | "oneTimeCode";

export type TextContentTypeEnum =
    | "none"
    | "URL"
    | "addressCity"
    | "addressState"
    | "countryName"
    | "creditCardNumber"
    | "emailAddress"
    | "familyName"
    | "fullStreetAddress"
    | "givenName"
    | "location"
    | "name"
    | "postalCode"
    | "telephoneNumber"
    | "username"
    | "password"
    | "newPassword"
    | "oneTimeCode";

export type AutoCapitalizeEnum = "none" | "sentences" | "words" | "characters";

export type ReturnKeyTypeEnum = "default" | "done" | "go" | "next" | "search" | "send";

export interface TextInputAdvancedProps<Style> {
    name: string;
    style: Style[];
    textAttribute: EditableValue<string | Big>;
    showLabel: boolean;
    labelText?: DynamicValue<string>;
    placeholder?: DynamicValue<string>;
    editable?: DynamicValue<boolean>;
    secureTextEntry?: DynamicValue<boolean>;
    showPasswordToggle: boolean;
    multiline: boolean;
    numberOfLines: number;
    maxLength: number;
    useMask: boolean;
    maskPattern?: DynamicValue<string>;
    saveMaskedValue: boolean;
    keyboardType: KeyboardTypeEnum;
    autoComplete: AutoCompleteEnum;
    textContentType: TextContentTypeEnum;
    autoCapitalize: AutoCapitalizeEnum;
    autoCorrect?: DynamicValue<boolean>;
    returnKeyType: ReturnKeyTypeEnum;
    leftIcon?: DynamicValue<NativeIcon>;
    rightIcon?: DynamicValue<NativeIcon>;
    onLeftIconPress?: ActionValue;
    onRightIconPress?: ActionValue;
    showValidation: boolean;
    customErrorText?: DynamicValue<string>;
    helperText?: DynamicValue<string>;
    onChange?: ActionValue;
    onLeave?: ActionValue;
    onEnter?: ActionValue;
    onFocus?: ActionValue;
}

export interface TextInputAdvancedPreviewProps {
    /**
     * @deprecated Deprecated since version 9.18.0. Please use class property instead.
     */
    className: string;
    class: string;
    style: string;
    styleObject?: CSSProperties;
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    textAttribute: string;
    showLabel: boolean;
    labelText: string;
    placeholder: string;
    editable: string;
    secureTextEntry: string;
    showPasswordToggle: boolean;
    multiline: boolean;
    numberOfLines: number | null;
    maxLength: number | null;
    useMask: boolean;
    maskPattern: string;
    saveMaskedValue: boolean;
    keyboardType: KeyboardTypeEnum;
    autoComplete: AutoCompleteEnum;
    textContentType: TextContentTypeEnum;
    autoCapitalize: AutoCapitalizeEnum;
    autoCorrect: string;
    returnKeyType: ReturnKeyTypeEnum;
    leftIcon:
        | { type: "glyph"; iconClass: string }
        | { type: "image"; imageUrl: string; iconUrl: string }
        | { type: "icon"; iconClass: string }
        | undefined;
    rightIcon:
        | { type: "glyph"; iconClass: string }
        | { type: "image"; imageUrl: string; iconUrl: string }
        | { type: "icon"; iconClass: string }
        | undefined;
    onLeftIconPress: {} | null;
    onRightIconPress: {} | null;
    showValidation: boolean;
    customErrorText: string;
    helperText: string;
    onChange: {} | null;
    onLeave: {} | null;
    onEnter: {} | null;
    onFocus: {} | null;
}
