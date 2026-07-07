# Text Input Advanced (Native Pluggable Widget)

A highly customizable, reusable, and robust text input widget for Mendix Native applications. It is designed to eliminate common native input issues (such as text flickering during state updates or fast typing) and provides advanced input masking, autocomplete/autofill configurations, icons, helper text, and flexible styling.

---

## Features

- **Anti-Flickering State Sync:** Built-in mechanisms to prevent asynchronous echo resets and input flickering when typing fast.
- **Input Masking:** Pattern-based formatting as the user types (e.g., `(999) 999-9999` or `AA-9999`). Supports saving either the raw alphanumeric or the fully formatted value.
- **Password Mode with Visibility Toggle:** Easily mask text inputs with a built-in eye icon to show/hide the password.
- **Rich Keyboard configurations:** Configure native keyboards (Default, Email, Numeric, Phone, Decimal, URL, Web Search) and Auto-completion hints for iOS (Text Content Type) and Android (Autofill).
- **Left and Right Icons:** Show custom glyph/image icons inside the input frame, with optional press actions.
- **Validation & Helpers:** Integrated support for custom helper texts and validation feedback styled automatically based on validation errors.
- **Fully Customizable Styles:** Control every single aspect of the UI (borders, focus borders, errors, disabled backgrounds, text colors, helper text styles, etc.) using class names or theme configuration files.

---

## Styling & Theme Customization

This widget leverages the `@mendix/pluggable-widgets-tools` styling model to combine internal default styles with class-based custom styles defined in your Mendix project.

### Styling Structure (`CustomStyle`)

The styling configuration uses a structured JavaScript object with the following customizable nodes:

| Style Key | Target Element Type | Description |
| :--- | :--- | :--- |
| `container` | `ViewStyle` | Outermost container wrapping the label, text input box, and helper/error texts. |
| `label` | `TextStyle` | Styling for the text label above the input field. |
| `inputContainer` | `ViewStyle` | Border wrapper enclosing the input field and icons. |
| `inputContainerFocused` | `ViewStyle` | Styling applied to the border wrapper when the input is focused. |
| `inputContainerError` | `ViewStyle` | Styling applied to the border wrapper when a validation error is present. |
| `inputContainerDisabled` | `ViewStyle` | Styling applied to the border wrapper when the field is not editable. |
| `input` | `TextStyle` & `placeholderTextColor` | Style for the text input component. Includes a special key `placeholderTextColor` to change placeholder color. |
| `inputMultiline` | `TextStyle` | Styling applied to the input component when multiline mode is active (e.g., minimum height, vertical alignment). |
| `leftIconContainer` | `ViewStyle` | Layout styling for the touchable wrapper containing the left icon. |
| `rightIconContainer` | `ViewStyle` | Layout styling for the touchable wrapper containing the right icon (or password eye toggle). |
| `leftIcon` | `{ size, color }` | Dimensions and tint color for the left icon. |
| `rightIcon` | `{ size, color }` | Dimensions and tint color for the right icon. |
| `helperText` | `TextStyle` | Style for the hint/helper text displayed below the input. |
| `errorText` | `TextStyle` | Style for the validation error message displayed below the input. |

---

### Default Styles Reference

If no custom styling classes are applied, the widget falls back to the following default stylesheet:

```typescript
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
        textAlign: "auto"
    },
    errorText: {
        fontSize: 14,
        color: "#FF0F00",
        marginTop: 4,
        textAlign: "auto"
    },
    leftIcon: {
        size: 20,
        color: "#000000"
    },
    rightIcon: {
        size: 20,
        color: "#000000"
    }
};
```

---

### How to Modify and Apply Custom Styles

To override the default styling rules in your Mendix Native application:

#### Step 1: Define Styles in Your Theme Files
Open your Mendix project's native theme configurations (normally located under `theme/native/main.js` or `theme/native/widgets.js`) and define your custom style object. 

For example, to create a premium dark-themed or card-themed text input with blue borders on focus:

```javascript
// theme/native/widgets.js

export const textInputAdvancedPremium = {
    container: {
        marginVertical: 12
    },
    label: {
        color: "#2D3748",
        fontSize: 13,
        fontWeight: "600",
        textTransform: "uppercase",
        letterSpacing: 0.8
    },
    inputContainer: {
        borderColor: "#E2E8F0",
        borderWidth: 1.5,
        borderRadius: 10,
        backgroundColor: "#F7FAFC",
        paddingHorizontal: 12,
        minHeight: 48
    },
    inputContainerFocused: {
        borderColor: "#3182CE",
        backgroundColor: "#FFFFFF",
        shadowColor: "#3182CE",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2
    },
    inputContainerError: {
        borderColor: "#E53E3E",
        backgroundColor: "#FFF5F5"
    },
    input: {
        color: "#1A202C",
        fontSize: 15,
        placeholderTextColor: "#718096" // <-- Note how placeholder color is specified inside input style
    },
    leftIcon: {
        size: 22,
        color: "#4A5568"
    },
    rightIcon: {
        size: 22,
        color: "#4A5568"
    },
    helperText: {
        fontSize: 11,
        color: "#718096",
        marginTop: 6
    },
    errorText: {
        fontSize: 12,
        color: "#E53E3E",
        fontWeight: "500",
        marginTop: 6
    }
};
```

#### Step 2: Apply the Class in Studio Pro
1. Open your project in Mendix Studio Pro.
2. Drag/select the **Text Input Advanced** native widget on a page or layout.
3. In the properties pane, go to the **Appearance** tab.
4. Add the class name corresponding to the variable you exported in your theme JavaScript file. For the example above, you would add:
   ```text
   textInputAdvancedPremium
   ```
5. Save your changes and re-run/sync the application on your mobile device or emulator to view the styled component.

---

## Detailed Configuration Settings

| Property Group | Property | Type | Description |
| :--- | :--- | :--- | :--- |
| **Data Source** | `textAttribute` | Attribute (String/Int/Dec/Long) | The Mendix attribute linked to the input field. |
| **Configuration** | `showLabel` | Boolean | Toggles whether the label is visible above the input. |
| | `labelText` | Text Template | Custom label text template (defaults to property name if empty). |
| | `placeholder` | Text Template | Placeholders shown inside the text input before user starts typing. |
| | `editable` | Expression (Boolean) | Dynamic expression determining if the field is active or disabled. |
| | `secureTextEntry`| Expression (Boolean) | Masks the input text (e.g. for password inputs). |
| | `showPasswordToggle`| Boolean | If true (and `secureTextEntry` is active), overlays an eye icon to toggle visibility. |
| | `multiline` | Boolean | Expands input to allow carriage returns and multi-line content. |
| | `numberOfLines` | Integer | Sets the initial visible lines for multiline text input. |
| | `maxLength` | Integer | Limits character inputs (ignored when masking is active). |
| | `useMask` | Boolean | Activates pattern mask layout overlay. |
| | `maskPattern` | Expression (String) | Mask pattern template: `9` for digits, `A` for alphabetic letters, `*` for alphanumeric. E.g., `(999) 999-9999`. |
| | `saveMaskedValue` | Boolean | If true, formatting literals are saved into database attribute. If false, saves only alphanumeric text. |
| **Keyboard** | `keyboardType` | Enumeration | Keyboard UI layout. Options: Default, Email, Numeric, Phone, Decimal, Number Pad, URL, Web Search. |
| | `autoComplete` | Enumeration | Specifies Android autofill behaviors (username, password, email, credit card, OTP, etc.). |
| | `textContentType` | Enumeration | Specifies iOS autofill targets (URL, address, email, card, OTP, etc.). |
| | `autoCapitalize` | Enumeration | Caps behavior: None, Sentences, Words, Characters. |
| | `autoCorrect` | Expression (Boolean) | Enables native keyboard auto-correct text suggestions. |
| | `returnKeyType` | Enumeration | Configures Enter/Return key label (Done, Go, Next, Search, Send, etc.). |
| **Icons** | `leftIcon` / `rightIcon` | Icon | Interactive visual icons placed on left or right end inside input border. |
| | `onLeftIconPress` / `onRightIconPress` | Action | Microflow, nanoflow, or page navigations triggered on tapping icon. |
| **Validation** | `showValidation` | Boolean | Direct validation feedback rendering block. |
| | `customErrorText` | Text Template | Overrides default validation error text from Mendix validation. |
| | `helperText` | Text Template | Optional secondary text shown underneath the input wrapper. |

---

## Development and Contribution

To modify or contribute to this pluggable widget:

1. **Install Dependencies:**
   Install local NPM packages and matching dependencies by running:
   ```bash
   npm install
   ```
   *(Note: If utilizing NPM v7+, pass the legacy peer dependency flag: `npm install --legacy-peer-deps`)*

2. **Run in Development Watch Mode:**
   To auto-build the widget as you make code changes:
   ```bash
   npm start
   ```
   This will watch the files and automatically:
   - Bundle the pluggable widget.
   - Include output `.mpk` inside the `./dist` folder.
   - Deploy the updated build to your test project's `deployment` and `widgets` folders if configured in `package.json` (`config.projectPath`).

   > [!IMPORTANT]
   > **Configure Your Test Project Path:**
   > In [package.json](file:///c:/MendixProjects/textInputAdvanced/package.json), the widget points to a local test Mendix project directory:
   > ```json
   > "config": {
   >   "projectPath": "C:\\\\MendixProjects\\\\AWNIC Mobile App-FNOLJourney"
   > }
   > ```
   > Remember to replace this path with the actual absolute path to your Mendix test project directory. Ensure that you use escaped backslashes (`\\\\`) for the path separators.


3. **Production Build:**
   Compile the release bundle with minification and production settings:
   ```bash
   npm run build
   ```
