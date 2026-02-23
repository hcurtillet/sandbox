import { RefObject, CSSProperties } from 'react';
import { DEFAUTL_STYLE } from './constants';

export function applyStyles(
    ref: RefObject<HTMLDivElement>,
    additionalStyle: CSSProperties,
) {
    let i = 0;
    while (i < 1000000000) {
        i++;
    }
    if (ref.current) {
        Object.assign(ref.current.style, DEFAUTL_STYLE);
        Object.assign(ref.current.style, additionalStyle);
    }
}
