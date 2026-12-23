import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PostHogProvider } from '@posthog/react'
import './index.css'
import App from './App.jsx'
import { isRecordingAllowed } from './lib/recording.js'
import { maskReplayRequest } from './lib/replayPrivacy.js'
import { preloadRoute, prefetchLikelyPages } from './lib/routeChunks.jsx'

// A página da URL de entrada é baixada antes de montar: enquanto isso fica a capa do pré-render.
preloadRoute(window.location.pathname).then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <PostHogProvider
        apiKey={import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN}
        options={{
          api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST,
          // SPA: registra $pageview a cada troca de rota, não só no carregamento inicial
          capture_pageview: 'history_change',
          session_recording: { maskCapturedNetworkRequestFn: maskReplayRequest },
          // Desligada pela pessoa em /privacidade: nem grava nem gera mapa de calor.
          ...(!isRecordingAllowed() && { disable_session_recording: true, capture_heatmaps: false }),
        }}
      >
        <App />
      </PostHogProvider>
    </StrictMode>,
  )
  prefetchLikelyPages()
})
