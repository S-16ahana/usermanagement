export interface FormFieldConfig {
  name: string;
  label: string;
  type: string;
  placeholder: string;
}

export const userFormFields: FormFieldConfig[] = [
  {
    name: "firstName",
    label: "First Name",
    type: "text",
    placeholder: "Enter first name",
  },
  {
    name: "lastName",
    label: "Last Name",
    type: "text",
    placeholder: "Enter last name",
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "text",
    placeholder: "Enter 10-digit phone number",
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    placeholder: "Enter email address",
  },
];
