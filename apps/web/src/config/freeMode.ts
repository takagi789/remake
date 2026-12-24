export interface FreeModeSettings {
    freeTalent: boolean
    unlimitedPoints: boolean
    unlockAchievements: boolean
}

const KEY = 'remake-free-mode-settings'

const defaults: FreeModeSettings = {
    freeTalent: false,
    unlimitedPoints: false,
    unlockAchievements: false,
}

export function getFreeModeSettings(): FreeModeSettings {
    try {
        const saved = localStorage.getItem(KEY)
        return saved
            ? { ...defaults, ...JSON.parse(saved) }
            : { ...defaults }
    } catch {
        return { ...defaults }
    }
}

export function updateFreeModeSetting(
    key: keyof FreeModeSettings,
    value: boolean,
): FreeModeSettings {
    const settings = {
        ...getFreeModeSettings(),
        [key]: value,
    }
    localStorage.setItem(KEY, JSON.stringify(settings))
    return settings
}
