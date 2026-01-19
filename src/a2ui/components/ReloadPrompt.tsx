import { useRegisterSW } from 'virtual:pwa-register/react'

function ReloadPrompt() {
    const {
        offlineReady: [offlineReady, setOfflineReady],
        needRefresh: [needRefresh, setNeedRefresh],
        updateServiceWorker,
    } = useRegisterSW({
        onRegistered(r) {
            console.log('SW Registrado: ' + r)
        },
        onRegisterError(error) {
            console.log('SW Error registro', error)
        },
    })

    const close = () => {
        setOfflineReady(false)
        setNeedRefresh(false)
    }

    // Si no hay nada que notificar, no renderizamos nada
    if (!offlineReady && !needRefresh) return null

    return (
        <div className="reload-prompt-container">
            <div className="reload-prompt-toast">
                <div className="reload-prompt-message">
                    {offlineReady
                        ? 'App lista para trabajar offline.'
                        : 'Nueva versión disponible de QueBot.'}
                </div>
                {needRefresh && (
                    <button
                        className="reload-btn"
                        onClick={() => updateServiceWorker(true)}
                    >
                        Actualizar
                    </button>
                )}
                <button className="close-btn" onClick={close}>
                    Cerrar
                </button>
            </div>
        </div>
    )
}

export default ReloadPrompt