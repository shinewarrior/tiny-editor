import * as React from "react";
import { I18nProvider, useLocale } from "react-aria-components";
declare function DirectionProvider(props: React.ComponentProps<typeof I18nProvider> & {
    direction?: "ltr" | "rtl";
}): React.JSX.Element;
declare function useDirection(): "ltr" | "rtl";
export { DirectionProvider, I18nProvider, useDirection, useLocale };
