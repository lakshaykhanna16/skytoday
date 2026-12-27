
export function getWeatherDescription(code) {
    switch (code) {
        case 0:
            return 'Clear sky'
        case 1:
            return 'Mainly clear'
        case 2:
            return 'Partly cloudy'
        case 3:
            return 'Overcast'
        case 45:
        case 48:
            return 'Fog'
        case 51:
        case 53:
        case 55:
            return 'Drizzle'
        case 56:
        case 57:
            return 'Freezing drizzle'
        case 61:
        case 63:
        case 65:
            return 'Rain'
        case 66:
        case 67:
            return 'Freezing rain'
        case 71:
        case 73:
        case 75:
        case 77:
            return 'Snow'
        case 80:
        case 81:
        case 82:
            return 'Rain showers'
        case 85:
        case 86:
            return 'Snow showers'
        case 95:
            return 'Thunderstorm'
        case 96:
        case 99:
            return 'Thunderstorm with hail'

        default:
            return 'Unknown conditions'
    }
}

export function getWeatherIcon(code) {
    switch (code) {
        case 0:
            return '☀️'
        case 1:
        case 2:
            return '🌤️'
        case 3:
            return '☁️'
        case 45:
        case 48:
            return '🌫️'
        case 51:
        case 53:
        case 55:
        case 56:
        case 57:
            return '🌦️'
        case 61:
        case 63:
        case 65:
        case 66:
        case 67:
            return '🌧️'
        case 71:
        case 73:
        case 75:
        case 77:
            return '❄️'
        case 80:
        case 81:
        case 82:
            return '🌦️'
        case 85:
        case 86:
            return '🌨️'
        case 95:
        case 96:
        case 99:
            return '⛈️'
        default:
            return '❔'
    }
}

export function getWindDirection(degrees) {
    const directions = [
        'N', 'NNE', 'NE', 'ENE',
        'E', 'ESE', 'SE', 'SSE',
        'S', 'SSW', 'SW', 'WSW',
        'W', 'WNW', 'NW', 'NNW',
    ]

    const index = Math.round(degrees / 22.5) % 16
    return directions[index]
}
