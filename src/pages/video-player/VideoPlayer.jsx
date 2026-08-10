import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./VideoPlayer.css";


import speakerActive from "../../assets/svg-global/speaker-aktive.svg";
import speakerNonActive from "../../assets/svg-global/speaker-nonaktive.svg";
import iconSpeaker from "../../assets/svg-vidio-player/icon-chat.svg";
import iconFullscreen from "../../assets/svg-vidio-player/icon-fullscreen.svg";
import iconMenuList from "../../assets/svg-vidio-player/icon-menu-list.svg";
import iconPause from "../../assets/svg-vidio-player/icon-pause.svg";
import iconRewindBack from "../../assets/svg-vidio-player/icon-rewind-up-10s.svg";
import iconRewindUp from "../../assets/svg-vidio-player/icon-rewind-back-10s.svg";
import iconSkipForward from "../../assets/svg-vidio-player/icon-skip-forward.svg";
import iconSpeedometer from "../../assets/svg-vidio-player/icon-speedometer.svg";
import iconVolume from "../../assets/svg-vidio-player/icon-volume.svg";

import PremiumPopup from "../../component/PremiumPopup";
import tedLassoImg from "../../assets/img-dasboar-film/tedlasso.png";


const daftarEpisode = [
  {
    id: 1,
    judul: "Pilot",
    durasi: "30m",
    desc: "It's Ted's first day of coaching, and fans aren't happy. He makes little...",
  },
  {
    id: 2,
    judul: "Biscuits",
    durasi: "29m",
    desc: "Ted tries to win over the team owner, Rebecca, with biscuits.",
  },
  {
    id: 3,
    judul: "Trent Crimm",
    durasi: "30m",
    desc: "Ted arranges a tell-all interview with a tough local journalist.",
  },
  {
    id: 4,
    judul: "For The Children",
    durasi: "33m",
    desc: "Rebecca hosts the team's annual charity gala.",
  },
];

export default function VideoPlayer() {
  const navigate = useNavigate();
  const videoRef = useRef(null);


  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(80);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);


  const [showSpeed, setShowSpeed] = useState(false);
  const [showEpisodes, setShowEpisodes] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [showNextEp, setShowNextEp] = useState(false);
  const [selectedSpeed, setSelectedSpeed] = useState(1);
  const [selectedAudio, setSelectedAudio] = useState("Bahasa Inggris");
  const [selectedSub, setSelectedSub] = useState("Bahasa Indonesia");
  const [showPremium, setShowPremium] = useState(false);

  const controlsTimer = useRef(null);

  /* Video Controls */
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    setCurrentTime(videoRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration);
  };

  const handleProgressClick = (e) => {
    if (!videoRef.current) return;
    const bar = e.currentTarget;
    const rect = bar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newTime = (clickX / rect.width) * duration;
    videoRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const skip = (seconds) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = Math.max(
      0,
      Math.min(duration, videoRef.current.currentTime + seconds),
    );
  };

  const handleVolumeChange = (val) => {
    const v = Number(val);
    setVolume(v);
    if (videoRef.current) videoRef.current.volume = v / 100;
    if (v > 0) setIsMuted(false);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    videoRef.current.muted = newMuted;
  };

  const handleSpeedChange = (speed) => {
    if (!videoRef.current) return;
    videoRef.current.playbackRate = speed;
    setSelectedSpeed(speed);
    setShowSpeed(false);
  };

  const toggleFullscreen = () => {
    const el = document.querySelector(".video-player-container");
    if (!document.fullscreenElement) {
      el?.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  const closeAllPopups = () => {
    setShowSpeed(false);
    setShowEpisodes(false);
    setShowTranslation(false);
    setShowNextEp(false);
  };

  const togglePanel = (setter, current) => {
    closeAllPopups();
    setter(!current);
  };

  const resetControlsTimer = () => {
    setShowControls(true);
    clearTimeout(controlsTimer.current);
    controlsTimer.current = setTimeout(() => {
      if (
        isPlaying &&
        !showSpeed &&
        !showEpisodes &&
        !showTranslation &&
        !showNextEp
      ) {
        setShowControls(false);
      }
    }, 3000);
  };

  useEffect(() => {
    return () => clearTimeout(controlsTimer.current);
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = volume / 100;
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  }, [volume]);

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      className="video-player-container"
      onMouseMove={resetControlsTimer}
      onClick={(e) => {
        if (
          e.target.classList.contains("video-player-media") ||
          e.target.classList.contains("video-player-container")
        ) {
          closeAllPopups();
        }
      }}
    >
      <video
        ref={videoRef}
        className="video-player-media"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        loop
        playsInline
        poster={tedLassoImg}
        onClick={togglePlay}
      >
        <source
          src="https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4"
          type="video/mp4"
        />
      </video>

      <div
        className={`video-player-overlay ${showControls ? "" : "hidden-overlay"}`}
      ></div>

      <button
        className={`btn-back-player ${showControls ? "" : "hidden-ctrl"}`}
        onClick={() => navigate(-1)}
      >
        ←
      </button>

      {/* Center Play/Pause */}
      <div
        className={`video-center-controls ${showControls ? "" : "hidden-ctrl"}`}
      >
        <button className="center-btn-large" onClick={togglePlay}>
          {isPlaying ? (
            <img src={iconPause} alt="pause" className="center-icon" />
          ) : (
            <svg width="40" height="40" viewBox="0 0 24 24" fill="white">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
      </div>

      {/* Popup Panels */}

      {/* Speed Panel */}
      {showSpeed && (
        <div className="vp-panel vp-panel-speed">
          <h4>Kecepatan</h4>
          {[0.5, 0.75, 1, 1.25, 1.5].map((spd) => (
            <div
              key={spd}
              className={`vp-panel-item ${selectedSpeed === spd ? "active" : ""}`}
              onClick={() => handleSpeedChange(spd)}
            >
              {spd === 1 ? "1x (Normal)" : `${spd}x`}
            </div>
          ))}
        </div>
      )}

      {/* Translation Panel */}
      {showTranslation && (
        <div className="vp-panel vp-panel-translation">
          <div className="vp-panel-cols">
            <div className="vp-panel-col">
              <h4>Audio</h4>
              {["Bahasa Inggris"].map((lang) => (
                <div
                  key={lang}
                  className={`vp-panel-item ${selectedAudio === lang ? "active" : ""}`}
                  onClick={() => setSelectedAudio(lang)}
                >
                  {selectedAudio === lang && <span className="check">✓</span>}{" "}
                  {lang}
                </div>
              ))}
            </div>
            <div className="vp-panel-col">
              <h4>Terjemahan</h4>
              {["Bahasa Indonesia", "Bahasa Inggris"].map((lang) => (
                <div
                  key={lang}
                  className={`vp-panel-item ${selectedSub === lang ? "active" : ""}`}
                  onClick={() => setSelectedSub(lang)}
                >
                  {selectedSub === lang && <span className="check">✓</span>}{" "}
                  {lang}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Next Episode Panel */}
      {showNextEp && (
        <div className="vp-panel vp-panel-next">
          <h4>Episode Selanjutnya</h4>
          <div className="vp-next-card">
            <div className="vp-next-thumbnail">
              <span className="vp-next-play">▶</span>
            </div>
            <div className="vp-next-info">
              <strong>Episode 2: Biscuits</strong>
              <p>
                Ted tries to win over the team owner, Rebecca, with biscuits.
                It's Ted's first day of coaching...
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Episode List Panel */}
      {showEpisodes && (
        <div className="vp-panel vp-panel-episodes">
          <div className="vp-ep-header">
            <span className="vp-ep-back" onClick={() => setShowEpisodes(false)}>
              ← Episode Selanjutnya
            </span>
          </div>
          <div className="vp-ep-list-container">
            {daftarEpisode.map((ep) => (
              <div
                key={ep.id}
                className={`vp-ep-item ${ep.id === 1 ? "active" : ""}`}
              >
                <span className="vp-ep-label">Episode {ep.id}</span>
                {ep.id === 1 && (
                  <div className="vp-ep-detail">
                    <div className="vp-ep-thumb"></div>
                    <div className="vp-ep-text">
                      <strong>{ep.judul}</strong>
                      <p>{ep.desc}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Bar */}
      <div className={`video-bottom-bar ${showControls ? "" : "hidden-ctrl"}`}>
        <div className="video-progress-bar" onClick={handleProgressClick}>
          <div
            className="video-progress-fill"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        <div className="video-controls-row">
          {/* Left Controls */}
          <div className="controls-left">
            <button className="ctrl-btn" onClick={togglePlay}>
              {isPlaying ? (
                <img src={iconPause} alt="pause" className="bottom-icon" />
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
            <button
              className="ctrl-btn"
              onClick={() => skip(-10)}
              title="Mundur 10s"
            >
              <img
                src={iconRewindBack}
                alt="rewind 10s"
                className="bottom-icon"
              />
            </button>
            <button
              className="ctrl-btn"
              onClick={() => skip(10)}
              title="Maju 10s"
            >
              <img
                src={iconRewindUp}
                alt="forward 10s"
                className="bottom-icon"
              />
            </button>
            <div className="volume-wrapper">
              <button className="ctrl-btn" onClick={toggleMute}>
                <img
                  src={
                    isMuted || volume === 0 ? speakerNonActive : speakerActive
                  }
                  alt="volume"
                  className="bottom-icon"
                />
              </button>
              <input
                type="range"
                min="0"
                max="100"
                value={isMuted ? 0 : volume}
                onChange={(e) => handleVolumeChange(e.target.value)}
                className="volume-slider"
              />
            </div>
          </div>

          {/* Episode Title */}
          <div className="controls-center">
            <span className="video-episode-title">
              TED Lasso Episode 1: Pilot
            </span>
          </div>

          {/* Right Controls */}
          <div className="controls-right">
            <button
              className="ctrl-btn"
              onClick={() => togglePanel(setShowNextEp, showNextEp)}
              title="Episode Selanjutnya"
            >
              <img src={iconSkipForward} alt="next" className="bottom-icon" />
            </button>
            <button
              className="ctrl-btn"
              onClick={() => togglePanel(setShowEpisodes, showEpisodes)}
              title="Daftar Episode"
            >
              <img src={iconMenuList} alt="episodes" className="bottom-icon" />
            </button>
            <button
              className="ctrl-btn"
              onClick={() => togglePanel(setShowTranslation, showTranslation)}
              title="Terjemahan"
            >
              <img src={iconSpeaker} alt="subtitles" className="bottom-icon" />
            </button>
            <button
              className="ctrl-btn"
              onClick={() => togglePanel(setShowSpeed, showSpeed)}
              title="Kecepatan"
            >
              <img src={iconSpeedometer} alt="speed" className="bottom-icon" />
            </button>
            <button
              className="ctrl-btn"
              onClick={toggleFullscreen}
              title="Layar Penuh"
            >
              <img
                src={iconFullscreen}
                alt="fullscreen"
                className="bottom-icon"
              />
            </button>
          </div>
        </div>
      </div>

      <PremiumPopup
        isOpen={showPremium}
        onClose={() => setShowPremium(false)}
      />
    </div>
  );
}
