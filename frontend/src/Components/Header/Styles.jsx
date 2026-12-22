import styled from "styled-components";

export const Header = styled.header`
    background-color: ${(props) => props.theme.colors.maincolor};
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-direction: row;
    box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.4);
    position: relative;
`

export const nav = styled.nav`
    position: absolute;
    top: 0px;
    right: 0px;
    width: 50%;
    height: 100vh;
    border-radius: 10px 0 0 10px;
    background-color: ${({ theme }) => theme.colors.bgcoloritens};
    box-shadow: rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px 2px;
    overflow: hidden;
    z-index: 10000;
    display: flex;
    flex-direction: column;
    align-items: start;
    justify-content: space-between;

    .closeIcon {
        padding: 5px;
    }

    hr {
        width: 100%;
    }

    transform: ${({ open }) => (open ? "translateX(0)" : "translateX(100%)")};
    opacity: ${({ open }) => (open ? "1" : "0")};
    transition: transform 0.5s ease, opacity 0.5s ease;

    ul {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        width: 100%;
        justify-content: flex-start;  
        height: 100vh;
  
        li {
            list-style: none;
            padding: 8px;
        
            a {
                text-decoration: none;
                color: ${(props) => props.theme.colors.fontcolor};
                width: 100%;
            }
        }
    }
`

export const logoContent = styled.div`
    width: 100%;
    display: flex;
    align-items: center;
    padding: 10px;

    p {
     font-weight: bold;
     font-size: 1.5rem;
     color: ${(props) => props.theme.colors.headerFontColor}
    }
`

export const iconsContent = styled.div`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: end;
    padding: 10px;

    .logouticon, .menuicon {
        color: ${(props) => props.theme.colors.headerFontColor}
    }

    .logouticon:hover {
        opacity: 0.9;
        cursor: pointer;
    }
`