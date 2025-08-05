## Setup Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/kristinapunko/react-component-library.git
   cd your-repo-name
   ```

Install dependencies:
npm install


Run Storybook:
npm run storybook


Open your browser and go to http://localhost:6006 to view the components.

 Component Overview
1. Input Component
Supports multiple types: text, password, number.
Password inputs have a visibility toggle icon.
Clearable input shows a small "X" button to clear the field.
Demonstrates props such as type and clearable.

2. Toast Component
Displays at the bottom right of the screen.
Auto-dismisses after a set duration.
Includes smooth fade/slide animations.
Supports different types (success, error, info).
Optional manual close button.

3. Sidebar Menu Component
Slides in from the right with animation.
Supports nested submenu items with accordion expand/collapse behavior.
Closes when clicking outside on the backdrop.

📸 Screenshots
Input Component
Text input with clearable:
![Input Component](./public/TextInputWithClearable.png)

Password input with visibility toggle:
![Input Component](./public/PasswordInputWithVisibilityToggle.png)

Form:
![Form](./public/form.png)

Toast Component
Success toast manual close button:
![Toast Component](./public/SuccessToastManualCloseButton.png)

Error toast with auto-dismiss:
![Toast Component](./public/ErrorToastWithAuto-dismiss.png)

Sidebar Menu Component
Sidebar with 1-level nested items:
![Sidebar Menu Component](./public/SidebarWith1-levelNestedItems.png)

Sidebar with 2-level nested items:
![Sidebar Menu Component](./public/SidebarWith2-levelNestedItems.png)