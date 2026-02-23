import React, { FC } from 'react';
import { Grid } from '@eneance/biebog-core/ui/containers';
import { Column } from '@eneance/biebog-core/ui/containers';

export const AsymmetricLayoutExample: FC = () => {
    return (
        <Grid columns={4}>
            {/* Hero section - full width */}
            <Column
                span={4}
                padding={'2rem'}
                backgroundColor={'#1976d2'}
                align={'center'}
                justify={'center'}
                style={{ minHeight: '200px' }}>
                <h1 style={{ color: 'white' }}>Hero Section</h1>
            </Column>

            {/* Featured item - 3 columns */}
            <Column span={3} padding={'1.5rem'} backgroundColor={'#e3f2fd'}>
                <h2>Featured Content</h2>
                <p>This takes up 3/4 of the width</p>
            </Column>

            {/* Sidebar - 1 column */}
            <Column padding={'1.5rem'} backgroundColor={'#f3e5f5'}>
                <h3>Sidebar</h3>
                <p>1/4 width</p>
            </Column>

            {/* Three equal columns */}
            <Column padding={'1rem'} backgroundColor={'#e8f5e9'}>
                <h4>Column 1</h4>
            </Column>

            <Column padding={'1rem'} backgroundColor={'#fff3e0'}>
                <h4>Column 2</h4>
            </Column>

            <Column padding={'1rem'} backgroundColor={'#fce4ec'}>
                <h4>Column 3</h4>
            </Column>
        </Grid>
    );
};

export default AsymmetricLayoutExample;
