import styled from 'styled-components'

export const home = styled.main`
    background-color: ${(props) => props.theme.colors.bgcolor} 250px;
    height: 100vh;
    width: 100%;
    background-image:
    linear-gradient(${(props) => props.theme.colors.gridLine} 1px, transparent 1px),
    linear-gradient(90deg, ${(props) => props.theme.colors.gridLine} 1px, transparent 1px);
    background-size: 40px 40px;
    margin-top: -79px;  /* altura do seu header */
    padding-top: 79px;
    z-index: 0;
`

export const homeContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 20px;

    .imgContainer {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        padding: 20px;

        img {
            width: 250px;
        }
    }

    .titles {
        text-align: center;
        z-index: 3;

        h1 {
            font-size: 2.5rem;
            color: ${(props) => props.theme.colors.fontcolorsub};
        }

        h2 {
            font-size: 2rem;
            color: ${(props) => props.theme.colors.fontcolorsub};
        }
    }

    .description {
        text-align: center;
        margin-top: 2rem;
        z-index: 3;

        p {
            font-size: 1rem;
            line-height: 1.5;
            color: ${(props) => props.theme.colors.fontcolorsub};
        }
    }

`