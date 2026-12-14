/*
 * Clerk's sign-in screens, dressed in Poocho's creator palette so signing in
 * doesn't feel like leaving the product.
 */
export const clerkAppearance = {
  variables: {
    colorPrimary: "#6234bd",
    colorForeground: "#19171b",
    colorMutedForeground: "#504c57",
    colorBackground: "#FFFFFF",
    colorInput: "#FFFFFF",
    colorInputForeground: "#19171b",
    colorNeutral: "#19171b",
    colorDanger: "#C42A46",
    colorSuccess: "#0E8A5C",
    fontFamily: '"Anek Devanagari Variable", "Anek Devanagari", ui-sans-serif, system-ui, sans-serif',
    fontSize: "1rem",
    borderRadius: "10px",
  },
  elements: {
    card: "shadow-none border-0",
    cardBox: "shadow-none border-2 border-navy rounded-[16px]",
    headerTitle: "stretch-wide font-extrabold tracking-[-0.02em]",
    formButtonPrimary: "rounded-full font-semibold",
    socialButtonsBlockButton: "rounded-full border-2 border-navy",
    formFieldInput: "border-2 border-navy",
  },
};
