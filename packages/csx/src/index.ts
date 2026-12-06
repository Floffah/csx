import { clsx } from "clsx";

export type CSXStyle = Readonly<Record<string, string>>;

type StyleInput = CSXStyle | false | null | undefined;

export function props(...styles: StyleInput[]) {
    const classes = new Map<string, string>();

    for (const style of styles) {
        if (!style) continue;
        for (const [key, className] of Object.entries(style)) {
            classes.set(key, className);
        }
    }

    return { className: clsx([...classes.values()]) };
}

props.with = function withExternalProps<Style extends object = never>(
    {
        className,
        style,
    }: { className?: string | null | undefined; style?: Style | undefined },
    ...styles: StyleInput[]
) {
    return { className: clsx(props(...styles).className, className), style };
};
