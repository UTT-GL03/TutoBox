import { useState } from 'react'
import { decimal } from './format'

// Zone de diffusion du tutoriel (maquette : Images/visionnage.svg).
// Rien n'est chargé au montage : la vidéo demande un clic, la résolution par
// défaut est sobre et aucun média n'est lu automatiquement.
function Player({ tutorial }) {
  const [loaded, setLoaded] = useState(false)
  const { video_url, duration_seconds, eco_metrics } = tutorial
  const minutes = Math.round((duration_seconds ?? 0) / 60)
  const resolution = eco_metrics?.default_resolution ?? '480p'
  const megabytes = decimal(eco_metrics?.data_transferred_mb ?? 0)
  const emissions = decimal(eco_metrics?.co2e_grams ?? 0)

  return (
    <section className="block" aria-labelledby="player-title">
      <h2 id="player-title">Lecteur vidéo</h2>

      <div className="player-zone">
        {loaded && video_url ? (
          <video controls preload="metadata" src={video_url}>
            Votre navigateur ne peut pas lire cette vidéo.
          </video>
        ) : (
          <>
            <p>
              {minutes} min en {resolution}, soit environ {megabytes} Mo et{' '}
              {emissions} gCO₂e à la lecture.
            </p>
            {video_url ? (
              <button type="button" onClick={() => setLoaded(true)}>
                Charger la vidéo ({megabytes} Mo)
              </button>
            ) : (
              <p className="hint">
                Cet échantillon ne contient aucun média. La fiche écrite
                ci-dessous donne le geste sans télécharger de vidéo.
              </p>
            )}
          </>
        )}
      </div>

      <div className="player-controls">
        <button type="button" disabled>
          Lecture / Pause
        </button>
        <progress
          max={duration_seconds}
          value={0}
          aria-label={`Progression sur ${minutes} min`}
        />
        <button type="button" disabled>
          Audio seul
        </button>
        <button type="button" disabled>
          {resolution}
        </button>
      </div>
      <p className="hint">
        Contrôles inactifs tant qu'aucune vidéo n'est chargée : le prototype ne
        diffuse pas de média.
      </p>
    </section>
  )
}

export default Player
