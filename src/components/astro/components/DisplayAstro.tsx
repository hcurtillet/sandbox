import { FC, memo } from 'react';
import { dateToAstroSign } from '../helpers';

interface DisplayAstroProps {
    date: Date;
}

export const DisplayAstro: FC<DisplayAstroProps> = memo(({ date }) => {
    const astroSign = dateToAstroSign(date);
    return <div>Your astrological sign is: {astroSign}</div>;
});
