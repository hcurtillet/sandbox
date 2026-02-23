import { useEffect, useState } from 'react';

const uri =
    'https://sastdusrweuprd.blob.core.windows.net/medias/1/1/PLAN/4fe96cc2-572f-4ff1-8f43-a53578668550?sv=2023-11-03&se=2025-09-29T16%3A16%3A26Z&sr=c&sp=r&sig=vuAyHXlw0ZwlfuO0pGTrdIpb5lBUBTN7mdTdSRVd7t0%3D';
export function PrdReader() {
    const [localBlobUri, setLocalBlobUri] = useState<string | null>(null);
    useEffect(() => {
        fetch(uri)
            .then(res => res.blob())
            .then(blob => {
                const blobUrl = URL.createObjectURL(blob);
                setLocalBlobUri(blobUrl);
            });
    }, []);
    return (
        <div>
            prd-reader
            <object
                width="600"
                height="400"
                data={localBlobUri}
                type="application/pdf">
                {' '}
            </object>
        </div>
    );
}
