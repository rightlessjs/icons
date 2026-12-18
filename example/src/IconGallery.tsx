// The gallery renders every React icon exported through svgIconComponents —
// the package's own discovery map — so the deployed site cannot drift from
// the public API. Each card pairs the rendered icon with its registry name.
import { styledComponent } from '@presource/react';
import { svgIconComponents } from '@rightless/icons';

const Page = styledComponent('main', {
    boxSizing: 'border-box',
    minHeight: '100vh',
    padding: 24,
    background: '#111318',
    color: '#f4f5f7',
    fontFamily: 'system-ui, sans-serif'
});

const Header = styledComponent('header', {
    margin: '0 auto 24px',
    maxWidth: 1100
});

const Title = styledComponent('h1', {
    margin: 0,
    fontSize: 28
});

const Summary = styledComponent('p', {
    margin: '8px 0 0',
    color: '#aeb4c2'
});

const Grid = styledComponent('ul', {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
    gap: 12,
    margin: '0 auto',
    maxWidth: 1100,
    padding: 0,
    listStyle: 'none'
});

const Card = styledComponent('li', {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
    padding: 16,
    border: '1px solid #2b303b',
    borderRadius: 8,
    background: '#181b22'
});

const Name = styledComponent('span', {
    color: '#c8ceda',
    fontSize: 12,
    textAlign: 'center',
    overflowWrap: 'anywhere'
});

export const IconGallery = () => {
    const icons = Object.entries(svgIconComponents);

    return (
        <Page>
            <Header>
                <Title>@rightless/icons</Title>
                <Summary data-testid="gallery-count">{icons.length} exported React icons</Summary>
            </Header>
            <Grid>
                {icons.map(([name, Icon]) => (
                    <Card key={name} data-gallery-icon={name}>
                        <Icon size={24} />
                        <Name>{name}</Name>
                    </Card>
                ))}
            </Grid>
        </Page>
    );
};