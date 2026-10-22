import { useCallback, useEffect, useState } from 'react'
import { OneSignal, initOneSignal } from '../lib/onesignal'
import { canReceivePush } from '../lib/platform'
import { suivre } from '../lib/mesure'
import { tr } from '../lib/langue'

function envSupport() {
  return {
    secureContext: typeof window.isSecureContext === 'boolean' ? window.isSecureContext : 'n/a',
    serviceWorker: 'serviceWorker' in navigator,
    pushManager: 'PushManager' in window,
    notification: 'Notification' in window,
  }
}

export function usePushSubscription() {
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'unavailable'
  const [permission, setPermission] = useState(false)
  const [optedIn, setOptedIn] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    let cleanup = () => {}

    // Desktop is deliberately out of scope for push — bail before touching
    // the SDK so nothing ever subscribes from a computer.
    if (!canReceivePush()) {
      setStatus('unavailable')
      return
    }

    initOneSignal()
      .then((available) => {
        if (cancelled) return
        if (!available) {
          setError('VITE_ONESIGNAL_APP_ID manquant')
          setStatus('unavailable')
          return
        }

        setPermission(Boolean(OneSignal.Notifications.permission))
        setOptedIn(Boolean(OneSignal.User.PushSubscription.optedIn))
        setStatus('ready')

        const onPermissionChange = (value) => setPermission(Boolean(value))
        const onSubscriptionChange = (event) => setOptedIn(Boolean(event.current.optedIn))

        OneSignal.Notifications.addEventListener('permissionChange', onPermissionChange)
        OneSignal.User.PushSubscription.addEventListener('change', onSubscriptionChange)

        cleanup = () => {
          OneSignal.Notifications.removeEventListener('permissionChange', onPermissionChange)
          OneSignal.User.PushSubscription.removeEventListener('change', onSubscriptionChange)
        }
      })
      .catch((err) => {
        console.error('OneSignal init failed', err)
        if (cancelled) return
        const support = envSupport()
        const supportStr = Object.entries(support)
          .map(([k, v]) => `${k}=${v}`)
          .join(', ')
        setError(`${err?.message || String(err)} · ${supportStr}`)
        setStatus('unavailable')
      })

    return () => {
      cancelled = true
      cleanup()
    }
  }, [])

  const subscribe = useCallback(async () => {
    // No `await initOneSignal()` here on purpose: this function is only
    // ever called once `ready` is true, meaning init already finished — and
    // on iOS Safari, an extra await before requestPermission() burns the
    // "real tap" activation window, so the native prompt never appears and
    // permission silently comes back denied.
    const granted = await OneSignal.Notifications.requestPermission()
    if (!granted) {
      throw new Error(tr('Permission refusée par le système', 'Permission denied by the system'))
    }

    // Granting permission should auto-create the push subscription, but
    // that happens asynchronously — poll briefly instead of assuming
    // it's instant.
    let id = OneSignal.User.PushSubscription.id
    for (let i = 0; i < 10 && !id; i++) {
      await new Promise((resolve) => setTimeout(resolve, 500))
      id = OneSignal.User.PushSubscription.id
    }

    if (!id) {
      // Fallback in case auto-subscribe didn't fire.
      await OneSignal.User.PushSubscription.optIn()
      await new Promise((resolve) => setTimeout(resolve, 800))
      id = OneSignal.User.PushSubscription.id
    }

    if (!id) {
      throw new Error(tr('Permission accordée mais aucun abonnement créé (id vide)', 'Permission granted but no subscription created (empty id)'))
    }

    suivre('abonnement_notifications')
    return id
  }, [])

  const unsubscribe = useCallback(async () => {
    await initOneSignal()
    await OneSignal.User.PushSubscription.optOut()
  }, [])

  return {
    ready: status === 'ready',
    loading: status === 'loading',
    unavailable: status === 'unavailable',
    error,
    permission,
    optedIn,
    subscribe,
    unsubscribe,
  }
}
