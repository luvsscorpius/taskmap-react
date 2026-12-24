const brand = {
    navy: '#263169',      // cor principal no tema claro
    navyLight: '#4A5BB5', // mesma família, visível no fundo escuro
}

export const lightTheme = {
    colors: {
        inputfocus: brand.navyLight,
        fontcolor: '#323232',
        fontcolorsub: '#666666',
        bgcolor: '#FFFFFF',
        maincolor: brand.navyLight,
        bgcoloritens: '#FFFFFF',
        content: '#F5F5F5',
        taskinfo: '#FFFFFF',
        btnColor: brand.navy,
        inputColor: brand.navy,
        headerFontColor: '#FFFFFF',
        border: '#E4E4E4',
        gridLine: '#ECEBE8'
    }
}

export const darkTheme = {
    colors: {
        inputfocus: '#8C9BE8',
        fontcolor: '#F2F2F2',
        fontcolorsub: '#B8B8B8',
        bgcolor: '#121212',
        maincolor: brand.navy,
        bgcoloritens: '#1E1E1E',
        content: '#121212',
        taskinfo: '#1E1E1E',
        btnColor: brand.navyLight,
        inputColor: '#CCCCCC',
        headerFontColor: '#FFFFFF',
        border: '#333333',
        gridLine: '#222222',
    }
}