import { ReactElement, useState, useEffect, useRef, useCallback, memo, useMemo, forwardRef, useImperativeHandle } from "react";
import {
    TextInput,
    View,
    Text,
    TouchableOpacity,
    TextStyle,
    ViewStyle
} from "react-native";
import { Big } from "big.js";
import { Icon } from "mendix/components/native/Icon";
import { TextInputAdvancedProps } from "../../typings/TextInputAdvancedProps";
import { Style, mergeNativeStyles } from "@mendix/pluggable-widgets-tools";

export interface CustomStyle extends Style {
    container: ViewStyle;
    label: TextStyle;
    inputContainer: ViewStyle;
    inputContainerFocused: ViewStyle;
    inputContainerError: ViewStyle;
    inputContainerDisabled: ViewStyle;
    input: TextStyle & { placeholderTextColor?: string };
    inputMultiline: TextStyle;
    leftIconContainer: ViewStyle;
    rightIconContainer: ViewStyle;
    leftIcon: any;
    rightIcon: any;
    helperText: TextStyle;
    errorText: TextStyle;
}

const defaultStyle: CustomStyle = {
    container: {
        width: "100%"
    },
    label: {
        fontSize: 14,
        color: "#3E3E3E",
        textAlign: "auto",
        marginBottom: 8
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#E6E6E6",
        borderRadius: 8,
        backgroundColor: "#FFFFFF",
        paddingHorizontal: 10,
        minHeight: 44
    },
    inputContainerFocused: {
        borderColor: "#B3B3B3"
    },
    inputContainerError: {
        borderColor: "#E53E3E"
    },
    inputContainerDisabled: {
        backgroundColor: "#F2F2F2",
        borderColor: "#CCCCCC"
    },
    input: {
        flex: 1,
        fontSize: 14,
        color: "#000000",
        textAlignVertical: "center",
        textAlign: "auto",
        placeholderTextColor: "#999999"
    },
    inputMultiline: {
        textAlignVertical: "top",
        minHeight: 80
    },
    leftIconContainer: {
        marginRight: 8,
        justifyContent: "center",
        alignItems: "center"
    },
    rightIconContainer: {
        marginLeft: 8,
        justifyContent: "center",
        alignItems: "center"
    },
    helperText: {
        fontSize: 12,
        color: "#718096",
        marginTop: 4,
        textAlign: "auto",
    },
    errorText: {
        fontSize: 14,
        color: "#FF0F00",
        marginTop: 4,
        textAlign: "auto",
    },
    leftIcon: {
        size: 20,
        color: "#718096"
    },
    rightIcon: {
        size: 20,
        color: "#718096"
    }
};

const cleanAlphanumeric = (val: string | undefined | null) => {
    if (!val) {
        return "";
    }
    return val.replace(/[^a-zA-Z0-9]/g, "");
};

export function applyInputMask(
    text: string,
    pattern: string,
    previousText: string
): string {
    if (!pattern) {
        return text;
    }

    const prevUnmasked = cleanAlphanumeric(previousText);
    let currentUnmasked = cleanAlphanumeric(text);

    // If the user deleted a character (text is shorter than previousText)
    // but the unmasked alphanumeric content length has NOT decreased,
    // it means they deleted a formatting/literal character.
    // In this case, we manually delete the last alphanumeric character to allow backspacing.
    if (text.length < previousText.length && currentUnmasked.length >= prevUnmasked.length && currentUnmasked.length > 0) {
        currentUnmasked = currentUnmasked.slice(0, -1);
    }

    // Helper: check if a pattern character is a placeholder slot
    const isSlot = (ch: string) => ch === "9" || ch === "A" || ch === "*";

    // Filter currentUnmasked so that each character matches the pattern slot
    // it would fill. This prevents infinite loops when input types don't match.
    const filtered: string[] = [];
    let filterPatIdx = 0;
    for (let vi = 0; vi < currentUnmasked.length && filterPatIdx < pattern.length; vi++) {
        // Skip literal pattern chars
        while (filterPatIdx < pattern.length && !isSlot(pattern[filterPatIdx])) {
            filterPatIdx++;
        }
        if (filterPatIdx >= pattern.length) break;

        const slot = pattern[filterPatIdx];
        const ch = currentUnmasked[vi];

        if (slot === "9" && /[0-9]/.test(ch)) {
            filtered.push(ch);
            filterPatIdx++;
        } else if (slot === "A" && /[a-zA-Z]/.test(ch)) {
            filtered.push(ch);
            filterPatIdx++;
        } else if (slot === "*" && /[a-zA-Z0-9]/.test(ch)) {
            filtered.push(ch);
            filterPatIdx++;
        }
        // else: skip the character (it doesn't match the slot type)
    }

    // Now build the result by interleaving literals with filtered values
    let result = "";
    let fIdx = 0;

    for (let i = 0; i < pattern.length; i++) {
        if (fIdx >= filtered.length) {
            break;
        }

        const patternChar = pattern[i];

        if (isSlot(patternChar)) {
            result += filtered[fIdx];
            fIdx++;
        } else {
            // Literal character — only emit if there are still valid input
            // characters that will fill a subsequent slot in the pattern.
            // This prevents trailing literals like "(123) " when only 3 digits typed.
            let hasMoreInput = false;
            for (let j = i + 1; j < pattern.length; j++) {
                if (isSlot(pattern[j])) {
                    if (fIdx < filtered.length) {
                        hasMoreInput = true;
                    }
                    break;
                }
            }
            if (!hasMoreInput) {
                break;
            }
            result += patternChar;
        }
    }

    return result;
}

interface MemoInputProps {
    value: string;
    onChangeText: (text: string) => void;
    onFocus: () => void;
    onBlur: () => void;
    onSubmitEditing: () => void;
    editable: boolean;
    placeholder: string;
    placeholderTextColor: string;
    secureTextEntry: boolean;
    multiline: boolean;
    numberOfLines: number | undefined;
    maxLength: number | undefined;
    keyboardType: any;
    autoComplete: any;
    textContentType: any;
    autoCapitalize: any;
    autoCorrect: boolean;
    returnKeyType: any;
    style: any;
}

const MemoInput = memo(
    forwardRef<any, MemoInputProps>((props, ref) => {
        const localInputRef = useRef<any>(null);
        useImperativeHandle(ref, () => localInputRef.current);

        return (
            <TextInput
                ref={localInputRef}
                key={props.secureTextEntry ? "secure" : "plain"}
                selectTextOnFocus={false}
                clearTextOnFocus={false}
                value={props.value}
                onChangeText={props.onChangeText}
                onFocus={props.onFocus}
                onBlur={props.onBlur}
                onSubmitEditing={props.onSubmitEditing}
                editable={props.editable}
                placeholder={props.placeholder}
                placeholderTextColor={props.placeholderTextColor}
                secureTextEntry={props.secureTextEntry}
                multiline={props.multiline}
                numberOfLines={props.numberOfLines}
                maxLength={props.maxLength}
                keyboardType={props.keyboardType}
                autoComplete={props.autoComplete}
                textContentType={props.textContentType}
                autoCapitalize={props.autoCapitalize}
                autoCorrect={props.autoCorrect}
                returnKeyType={props.returnKeyType}
                style={props.style}
            />
        );
    })
);

export function TextInputField(props: TextInputAdvancedProps<CustomStyle>): ReactElement {
    const {
        textAttribute,
        placeholder,
        editable,
        secureTextEntry,
        showPasswordToggle,
        multiline,
        numberOfLines,
        maxLength,
        keyboardType,
        autoComplete,
        textContentType,
        autoCapitalize,
        autoCorrect,
        returnKeyType,
        leftIcon,
        rightIcon,
        onLeftIconPress,
        onRightIconPress,
        showValidation,
        customErrorText,
        helperText,
        style,
        showLabel,
        labelText
    } = props;

    // Keep a reference to the latest props so callbacks have a stable identity but get fresh data
    const propsRef = useRef(props);
    const inputRef = useRef<any>(null);
    useEffect(() => {
        propsRef.current = props;
    });

    // Resolve dynamic expressions
    const isEditable = editable && editable.value !== undefined ? editable.value : true;
    const isSecure = secureTextEntry && secureTextEntry.value !== undefined ? secureTextEntry.value : false;
    const isAutoCorrect = autoCorrect && autoCorrect.value !== undefined ? autoCorrect.value : true;
    const placeholderStr = placeholder ? placeholder.value || "" : "";
    const helperTextStr = helperText ? helperText.value || "" : "";
    const customErrorStr = customErrorText ? customErrorText.value || "" : "";
    const labelTextStr = labelText ? labelText.value || "" : "";

    // Password visibility toggle state
    const [passwordVisible, setPasswordVisible] = useState(false);
    const actualSecureTextEntry = isSecure && !passwordVisible;

    // Reset passwordVisible when secureTextEntry expression dynamically changes to false
    useEffect(() => {
        if (!isSecure) {
            setPasswordVisible(false);
        }
    }, [isSecure]);

    // Format helper: formats attribute value (string or Big) to string
    const formatValue = (val: string | Big | undefined): string => {
        const attr = propsRef && propsRef.current ? propsRef.current.textAttribute : textAttribute;
        if (val === undefined || val === null) {
            return "";
        }
        let strVal = "";
        if (attr.formatter && typeof attr.formatter.format === "function") {
            strVal = attr.formatter.format(val);
        } else {
            strVal = val.toString();
        }

        // Apply mask if enabled
        const currentProps = propsRef && propsRef.current ? propsRef.current : props;
        const pattern = currentProps.useMask && currentProps.maskPattern ? currentProps.maskPattern.value || "" : "";
        if (pattern) {
            return applyInputMask(strVal, pattern, "");
        }
        return strVal;
    };

    // Parse helper: parses typed string back to original type (string or Big)
    const parseValue = (text: string): string | Big | undefined => {
        const currentProps = propsRef && propsRef.current ? propsRef.current : props;
        const attr = currentProps.textAttribute;
        
        let processText = text;
        if (currentProps.useMask && !currentProps.saveMaskedValue && currentProps.maskPattern) {
            processText = cleanAlphanumeric(text);
        }

        if (processText === "") {
            return undefined;
        }
        if (attr.formatter && typeof attr.formatter.parse === "function") {
            const result = attr.formatter.parse(processText);
            if (result.valid) {
                return result.value;
            } else {
                throw new Error("Invalid format");
            }
        }
        return processText;
    };

    // Local input state
    const [localValue, setLocalValue] = useState<string>(() => formatValue(textAttribute.value));
    const [isFocused, setIsFocused] = useState(false);

    // Ref to track the last value sent to Mendix to prevent asynchronous echo resets/flickering
    const lastSentValueRef = useRef<string>(localValue);

    // Sync from Mendix value changes externally (e.g. from microflows/nanoflows)
    useEffect(() => {
        if (textAttribute.status === "available") {
            const formattedVal = formatValue(textAttribute.value);
            if (formattedVal !== lastSentValueRef.current) {
                lastSentValueRef.current = formattedVal;
                setLocalValue(formattedVal);
            }
        }
    }, [textAttribute.value, textAttribute.status]);

    // Handle character typing and autofill
    const handleChangeText = useCallback((text: string) => {
        const currentProps = propsRef.current;
        const pattern = currentProps.useMask && currentProps.maskPattern ? currentProps.maskPattern.value || "" : "";

        let newText = text;
        if (pattern) {
            newText = applyInputMask(text, pattern, lastSentValueRef.current);
        }

        setLocalValue(newText);
        lastSentValueRef.current = newText;

        const attr = currentProps.textAttribute;
        if (attr && !attr.readOnly && attr.status === "available") {
            try {
                const parsed = parseValue(newText);
                attr.setValue(parsed);
            } catch (e) {
                // Keep local state updated while typing incomplete inputs (e.g. decimals)
            }
        }

        if (currentProps.onChange && currentProps.onChange.canExecute) {
            currentProps.onChange.execute();
        }
    }, []);

    // Mappings for React Native TextInput settings
    const getKeyboardType = () => {
        switch (keyboardType) {
            case "emailAddress":
                return "email-address";
            case "numeric":
                return "numeric";
            case "phonePad":
                return "phone-pad";
            case "decimalPad":
                return "decimal-pad";
            case "numberPad":
                return "number-pad";
            case "url":
                return "url";
            case "webSearch":
                return "web-search";
            default:
                return "default";
        }
    };

    const getAutoCompleteType = () => {
        switch (autoComplete) {
            case "off":
                return "off";
            case "username":
                return "username";
            case "password":
                return "password";
            case "email":
                return "email";
            case "name":
                return "name";
            case "tel":
                return "tel";
            case "postalCode":
                return "postal-code";
            case "ccNumber":
                return "cc-number";
            case "newPassword":
                return "new-password";
            case "oneTimeCode":
                return "one-time-code";
            default:
                return undefined;
        }
    };

    const getReturnKeyType = () => {
        return returnKeyType;
    };

    // Event Handlers
    const handleFocus = useCallback(() => {
        // Defer state update using setTimeout to let iOS keyboard transitions and focus settle
        setTimeout(() => {
            setIsFocused(true);
        }, 50);

        const currentProps = propsRef.current;
        if (currentProps.onFocus && currentProps.onFocus.canExecute) {
            currentProps.onFocus.execute();
        }
    }, []);

    const handleBlur = useCallback(() => {
        // Defer state update using setTimeout to let selection transitions settle
        setTimeout(() => {
            setIsFocused(false);
        }, 50);

        const currentProps = propsRef.current;
        if (currentProps.onLeave && currentProps.onLeave.canExecute) {
            currentProps.onLeave.execute();
        }
    }, []);

    const handleSubmitEditing = useCallback(() => {
        const currentProps = propsRef.current;
        if (currentProps.onEnter && currentProps.onEnter.canExecute) {
            currentProps.onEnter.execute();
        }
    }, []);

    // Merge styles
    const styles = useMemo(() => mergeNativeStyles(defaultStyle, style), [style]);

    // Validation messages
    const hasValidationError = showValidation && !!textAttribute.validation;
    const validationMessage = hasValidationError ? (customErrorStr || textAttribute.validation) : "";

    // Determine input container styling depending on state
    const inputContainerStyle = [
        styles.inputContainer,
        isFocused && styles.inputContainerFocused,
        !!validationMessage && styles.inputContainerError,
        !isEditable && styles.inputContainerDisabled
    ];

    // Determine input styling depending on multi-line settings
    const inputStyle = useMemo(() => [
        styles.input,
        multiline && styles.inputMultiline
    ], [styles.input, styles.inputMultiline, multiline]);

    return (
        <View style={styles.container}>
            {/* Label Rendering */}
            {showLabel && (
                <Text style={styles.label}>{labelTextStr || props.name}</Text>
            )}

            {/* Input Border Wrapper */}
            <View style={inputContainerStyle}>
                {/* Left Icon */}
                {leftIcon && leftIcon.status === "available" && leftIcon.value && (
                    <TouchableOpacity
                        disabled={!onLeftIconPress || !onLeftIconPress.canExecute}
                        onPress={() => onLeftIconPress && onLeftIconPress.execute()}
                        style={styles.leftIconContainer}
                    >
                        <Icon
                            icon={leftIcon.value}
                            color={styles.leftIcon?.color}
                            size={styles.leftIcon?.size}
                        />
                    </TouchableOpacity>
                )}

                {/* Text Input */}
                <MemoInput
                    ref={inputRef}
                    value={localValue}
                    onChangeText={handleChangeText}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    onSubmitEditing={handleSubmitEditing}
                    editable={isEditable && !textAttribute.readOnly}
                    placeholder={placeholderStr}
                    placeholderTextColor={styles.input?.placeholderTextColor || "#A0AEC0"}
                    secureTextEntry={actualSecureTextEntry}
                    multiline={multiline}
                    numberOfLines={numberOfLines && numberOfLines > 0 ? numberOfLines : undefined}
                    maxLength={
                        props.useMask && props.maskPattern?.value
                            ? undefined
                            : (maxLength && maxLength > 0 ? maxLength : undefined)
                    }
                    keyboardType={getKeyboardType()}
                    autoComplete={getAutoCompleteType()}
                    textContentType={textContentType === "none" ? undefined : textContentType}
                    autoCapitalize={autoCapitalize}
                    autoCorrect={isAutoCorrect}
                    returnKeyType={getReturnKeyType()}
                    style={inputStyle}
                />

                {/* Right Icon / Password Toggle */}
                {isSecure && showPasswordToggle ? (
                    <TouchableOpacity
                        onPress={() => {
                            const wasFocused = isFocused;
                            setPasswordVisible(prev => !prev);
                            if (wasFocused) {
                                setTimeout(() => {
                                    inputRef.current?.focus();
                                }, 50);
                            }
                        }}
                        style={styles.rightIconContainer}
                    >
                        <Icon
                            icon={{
                                type: "glyph",
                                iconClass: passwordVisible ? "glyphicon-eye-close" : "glyphicon-eye-open"
                            }}
                            color={styles.rightIcon?.color}
                            size={styles.rightIcon?.size}
                        />
                    </TouchableOpacity>
                ) : rightIcon && rightIcon.status === "available" && rightIcon.value ? (
                    <TouchableOpacity
                        disabled={!onRightIconPress || !onRightIconPress.canExecute}
                        onPress={() => onRightIconPress && onRightIconPress.execute()}
                        style={styles.rightIconContainer}
                    >
                        <Icon
                            icon={rightIcon.value}
                            color={styles.rightIcon?.color}
                            size={styles.rightIcon?.size}
                        />
                    </TouchableOpacity>
                ) : null}
            </View>

            {/* Validation Message */}
            {!!validationMessage && (
                <Text style={styles.errorText}>{validationMessage}</Text>
            )}

            {/* Helper/Hint Text */}
            {!!helperTextStr && !validationMessage && (
                <Text style={styles.helperText}>{helperTextStr}</Text>
            )}
        </View>
    );
}
