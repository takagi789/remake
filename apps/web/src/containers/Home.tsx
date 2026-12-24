import { useState } from 'react'
import { useRemake, useFeatures, useGoAchv, useGoThanks, useProfile } from '@remake/hooks'
import { achievements } from '@remake/data'
import { TextSvg } from '@/components/TextSvg'
import ThemeToggle from '@/components/ThemeToggle'
import Github from '@/components/Github'
import { getFreeModeSettings, updateFreeModeSetting } from '@/config/freeMode'
import type { FreeModeSettings } from '@/config/freeMode'
import './Home.css'

export default function Home() {
    const remake = useRemake()
    const features = useFeatures()
    const goAchv = useGoAchv()
    const goThanks = useGoThanks()
    const [settings, setSettings] = useState(getFreeModeSettings)
    const [, setProfile] = useProfile()

    const changeSetting = (key: keyof FreeModeSettings, value: boolean) => {
        setSettings(updateFreeModeSetting(key, value))

        if (key === 'unlockAchievements' && value) {
            setProfile(profile => ({
                ...profile,
                achievements: new Set([
                    ...profile.achievements,
                    ...achievements.keys(),
                ]),
            }))
        }
    }

    return (
        <div className="screen home">
            <div className="title">
                <TextSvg text="人生重开模拟器" className="main" />
                <TextSvg text="这垃圾人生一秒也不想待了" className="sub" />
            </div>

            <div className="controls">
                <div>
                    <button className="primary focus" onClick={remake}>
                        立即重开
                    </button>
                </div>
                {features && (
                    <div>
                        <button className="secondary" onClick={goAchv}>
                            成就
                        </button>
                        <button className="secondary" onClick={goThanks}>
                            感谢
                        </button>
                    </div>
                )}
            </div>

            <div className="free-mode">
                <h3>自定义玩法</h3>
                <label>
                    <input
                        type="checkbox"
                        checked={settings.freeTalent}
                        onChange={e => changeSetting('freeTalent', e.target.checked)}
                    />
                    <span>全部天赋自由选择（包含稀有天赋）</span>
                </label>
                <label>
                    <input
                        type="checkbox"
                        checked={settings.unlimitedPoints}
                        onChange={e => changeSetting('unlimitedPoints', e.target.checked)}
                    />
                    <span>无限分配属性点</span>
                </label>
                <label>
                    <input
                        type="checkbox"
                        checked={settings.unlockAchievements}
                        onChange={e => changeSetting('unlockAchievements', e.target.checked)}
                    />
                    <span>成就全解锁</span>
                </label>
            </div>

            <div className="actions">
                {features && <Github />}
                <ThemeToggle />
            </div>
        </div>
    )
}
