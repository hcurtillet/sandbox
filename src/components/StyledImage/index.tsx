import { FC, ImgHTMLAttributes, useEffect, useState } from 'react';
import styled from 'styled-components';
import convert from 'heic-convert/browser';
import axios from 'axios';

interface StyledImageProps extends ImgHTMLAttributes<HTMLImageElement> {
    aspectRatio?: string;
    file?: File;
    width?: number | string;
    height?: number | string;
    maxWidth?: number | string;
    maxHeight?: number | string;
    minWidth?: number | string;
    minHeight?: number | string;
}

export const StyledImage: FC<StyledImageProps> = ({ src, file, ...props }) => {
    const [usedSrc, setUsedSrc] = useState<string | undefined>(src);
    useEffect(() => {
        convertHeicToJpeg(src, file)
            .then(convertedSrc => setUsedSrc(convertedSrc))
            .catch((error: Error) => {
                console.error('Error converting HEIC to JPEG:', error);
                setUsedSrc(src); // Fallback to original src if conversion fails
            });
    }, [src, file]);
    console.log('StyledImage', src);
    return <StyledImageRender src={usedSrc} {...props} />;
};

const convertHeicToJpeg = async (
    src?: string,
    file?: File,
): Promise<string> => {
    if (!isHEIC(src, file)) {
        return src || '';
    }
    if (!src) {
        return src || '';
    }
    if (file === undefined) {
        try {
            const response = await axios.get(src, {
                headers: {
                    'Access-Control-Allow-Origin': '*',
                    'Content-Type': 'application/octet-stream',
                },
                responseType: 'blob',
            });
            file = new File([response.data], 'image.heic', {
                type: 'image/heic',
            });
        } catch (error) {
            console.error('Error fetching HEIC image:', error);
            return src || '';
        }
    }
    if (file === undefined) {
        return src || '';
    }
    const buffer = new Uint8Array(await file.arrayBuffer());
    const convertedImage = await convert({
        buffer,
        format: 'JPEG',
        quality: 1,
    });

    return URL.createObjectURL(
        new Blob([convertedImage], { type: 'image/jpeg' }),
    );
};

const isHEIC = (src?: string, file?: File): boolean => {
    if (file !== undefined) {
        return file.type === 'image/heic';
    }
    if (!src || !File) {
        return false;
    }
    return src.split('?')[0].split('.').pop()?.toLowerCase() === 'heic';
};

const StyledImageRender = styled.img<StyledImageProps>`
    ${({ width }) => width && `width: ${width};`}
    ${({ height }) => height && `height: ${height};`}
    ${({ maxWidth }) => maxWidth && `max-width: ${maxWidth};`}
    ${({ maxHeight }) => maxHeight && `max-height: ${maxHeight};`}
    ${({ minWidth }) => minWidth && `min-width: ${minWidth};`}
    ${({ minHeight }) => minHeight && `min-height: ${minHeight};`}
    padding: 0.5rem;
    aspect-ratio: ${({ aspectRatio }) => aspectRatio || 'auto'};
    object-fit: contain;
`;
