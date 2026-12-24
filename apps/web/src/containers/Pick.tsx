
import { useTalentPuller, useTalentPicker } from '@remake/hooks'
import { useTalentSubmit, useSubmitIsEnable } from '@remake/hooks'
import { talents } from '@remake/data'
import { PullCount, dev } from '@/config'
import { getFreeModeSettings } from '@/config/freeMode'
import { toastMsg } from '@/toast'
import Talent from '@/components/Talent'
import './Pick.css'

export function Pick() {
    const freeTalent = getFreeModeSettings().freeTalent

    const [pulled, puller] = useTalentPuller()
    const [selected, picker] = useTalentPicker(freeTalent)
    const { enabled, min, max } = useSubmitIsEnable(freeTalent)
    const submit = useTalentSubmit(freeTalent)

    const msg = enabled
        ? '下一步'
        : freeTalent
            ? '请至少选择 1 个天赋'
            : `请选取 ${min == max ? min : `${min}~${max}`} 个天赋`

    const handleSubmit = () => {
        if (enabled) return submit()
        toastMsg(msg, 'pick-toast')
    }

    if (!freeTalent && !pulled)
        return (
            <div className="screen talent-pick">
                <button
                    className="primary font-mono focus"
                    onClick={() => puller()}
                >
                    {PullCount} 连抽!
                </button>
            </div>
        )

    const ps = freeTalent
        ? Array.from(talents.keys())
        : dev.locked
            ? Array.from(new Set([...dev.locked, ...pulled!]))
            : pulled!

    return (
        <div className="screen talent-pick">
            <ul className="talent-list">
                {ps.map(id => (
                    <li key={id} onClick={() => picker(id)}>
                        <Talent id={id} selected={selected.has(id)} />
                    </li>
                ))}
            </ul>
            <button
                className={enabled ? 'primary' : 'error'}
                onClick={handleSubmit}
            >
                {msg}
            </button>
        </div>
    )
}

export default Pick
